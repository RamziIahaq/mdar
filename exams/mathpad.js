/* كيبورد رياضي + قارئ إجابات (بدون eval) */
(()=>{
function mnum(t){
 const s=String(t).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').replace(/[−–—]/g,'-')
  .replace(/×/g,'*').replace(/÷/g,'/').replace(/sqrt/gi,'√').replace(/pi/gi,'π').replace(/\s/g,'');
 let i=0,bar=0;
 const eat=c=>s[i]===c&&++i>0;
 const expr=()=>{let v=term();for(;;){if(eat('+'))v+=term();else if(eat('-'))v-=term();else return v}};
 const term=()=>{let v=unary();for(;;){if(eat('*'))v*=unary();else if(eat('/'))v/=unary();
  else if(s[i]==='('||s[i]==='√'||s[i]==='π'||(s[i]==='|'&&!bar))v*=unary();else return v}};
 const unary=()=>eat('-')?-unary():eat('+')?unary():power();
 const power=()=>{const b=atom();return eat('^')?b**unary():b};
 const atom=()=>{
  if(eat('√'))return Math.sqrt(power());
  if(eat('π'))return Math.PI;
  if(eat('(')){const o=bar;bar=0;const v=expr();bar=o;if(!eat(')')&&i<s.length)return NaN;return v}
  if(eat('|')){bar++;const v=Math.abs(expr());bar--;return eat('|')||i>=s.length?v:NaN}
  const m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(!m)return NaN;i+=m[0].length;return +m[0]};
 const v=expr();return s&&i===s.length?v:NaN;
}
/* مطابقة دقيقة للأعداد، وتقريب ±0.005 فقط لمن كتب جذر أو π أو كسر */
window.mnum=mnum;
window.msame=(t,a)=>Math.abs(mnum(t)-a)<=(/[√π÷\/]|sqrt|pi/i.test(t)?0.005:1e-9*Math.max(1,Math.abs(a)));

if(!window.document||!matchMedia('(pointer:coarse)').matches)return;
const css=document.createElement('style');
css.textContent=`#mp{position:fixed;left:0;right:0;bottom:0;z-index:9999;direction:ltr;background:#101012;padding:6px 6px calc(6px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(10,1fr);gap:4px}
#mp[hidden]{display:none}#mp button{all:unset;box-sizing:border-box;height:44px;border-radius:6px;background:#000;border:1px solid #2a2a2e;color:#fff;text-align:center;font:19px/42px system-ui;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#mp button:active{filter:brightness(2.2)}#mp .n{background:#2c2c2e}#mp .go{background:#d18f22;color:#000}`;
document.head.append(css);
const pad=document.createElement('div');pad.id='mp';pad.hidden=true;
/* [الظاهر، المكتوب، الشكل، العرض] */
const K=[['x'],['y'],['a²','^2'],['aᵇ','^'],['7','7','n'],['8','8','n'],['9','9','n'],['÷'],['⌫','del','n',2],
['('],[')'],['<'],['>'],['4','4','n'],['5','5','n'],['6','6','n'],['×'],['←','left','n'],['→','right','n'],
['|a|','|'],[','],['≤'],['≥'],['1','1','n'],['2','2','n'],['3','3','n'],['−'],['إغلاق','close','n',2],
['√','√('],['π'],['0','0','n',2],['.','.','n'],['='],['+'],['↵','enter','go',3]];
let cur=null;
const hide=()=>{pad.hidden=true;document.body.style.paddingBottom='';cur=null};
for(const [label,val=label,cls='',w=1] of K){
 const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.style.gridColumn='span '+w;
 b.onpointerdown=e=>e.preventDefault();b.onmousedown=e=>e.preventDefault();
 b.onclick=()=>{const x=cur;if(!x||!x.isConnected)return hide();
  let a=x.selectionStart,z=x.selectionEnd;
  if(val==='close'){x.blur();return hide()}
  if(val==='enter'){const go=x.nextElementSibling;x.blur();hide();go&&go.click();return}
  if(val==='left'||val==='right'){const p=val==='left'?Math.max(0,a-1):z+1;x.setSelectionRange(p,p);return}
  if(val==='del'){if(a===z)a=Math.max(0,a-1);x.setRangeText('',a,z,'end')}else x.setRangeText(val,a,z,'end');
 };
 pad.append(b);
}
const prep=()=>document.querySelectorAll('input[inputmode=decimal]').forEach(x=>{x.inputMode='none';x.dataset.mp=1;x.dir='ltr';x.autocomplete='off'});
addEventListener('DOMContentLoaded',()=>{document.body.append(pad);prep();
 new MutationObserver(()=>{prep();if(cur&&!cur.isConnected)hide()}).observe(document.body,{childList:true,subtree:true})});
document.addEventListener('focusin',e=>{if(!e.target.dataset||!e.target.dataset.mp)return hide();
 cur=e.target;pad.hidden=false;document.body.style.paddingBottom=pad.offsetHeight+'px';
 setTimeout(()=>cur&&cur.scrollIntoView({block:'center',behavior:'smooth'}),50)});
document.addEventListener('focusout',()=>setTimeout(()=>{if(cur&&document.activeElement!==cur)hide()},150));
})();
