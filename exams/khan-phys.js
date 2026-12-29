/* التعلم المتقن للفيزياء: أسئلة مراجعة المعلم من صفحة الاختبار */
(()=>{
'use strict';
const G2=!!document.querySelector('nav'),KEY='madar.khan.phys.'+(G2?'g2':'g3'),PASS=.85;
const node=(tag,cls,html)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(html!=null)n.innerHTML=html;return n};
const btn=(html,fn,cls='')=>{const b=node('button','kbtn '+cls,html);b.type='button';b.onclick=fn;return b};
if(typeof math==='undefined')window.math=()=>{};
/* يضع كل معادلة في سطر مستقل من اليسار لليمين (بدون المساس بالرسوم) */
const F='[A-Za-zΔλθρπμτωηΩ0-9₀-₉⁰-⁹²³⁻¹½¼.×÷+−*/()√|^-]';
const EQ=new RegExp(F+'+(?:[ \\t]*[=≈∝<>][ \\t]*(?:'+F+'+[ \\t]*)+)+','g');
const sep=h=>String(h).split(/(<svg[\s\S]*?<\/svg>|<[^>]+>|\$[^$]*\$)/).map((p,i)=>i%2?p:p.replace(EQ,m=>'<span class="eq" dir="ltr">'+m.trim()+'</span>')).join('');
const P=t=>node('p','',sep(t));
function example(q,steps){const box=node('div','box','<b>مثال محلول</b>'),list=node('div');let i=0;box.append(P(q),list);
 const more=btn('الخطوة التالية',()=>{list.append(P(steps[i++]));more.hidden=i===steps.length});box.append(more);return box}

const lessons=[];

/* أسئلة مراجعة المعلم من الصفحة نفسها */
if(G2){const S=[...document.querySelector('#app').children],N=[...document.querySelectorAll('nav button')];
 S.slice(0,4).forEach((s,i)=>{const qs=[...s.querySelectorAll('.q')].map(q=>{const all=[...q.querySelectorAll('.opts button')].map(b=>b.textContent),a=q.dataset.a;
   return{stem:sep(q.firstElementChild.innerHTML),opts:[a,...all.filter(o=>o!==a)].map(o=>[sep(o),'']),steps:['ارجع لقانون أو تعريف هذا الجزء: '+N[i].textContent.replace('🔒 ',''),'الإجابة الصحيحة: '+sep(a)]}});
  const info=[...s.children].filter(n=>!n.matches('.q,.sc,.gate,.es,h2'));
  lessons.push({id:'teacher-'+i,title:N[i].textContent.replace('🔒 ',''),group:'أسئلة مراجعة المعلم',info,ex:[...s.querySelectorAll('.es')].map(e=>{e.querySelector('.nx').onclick=()=>{const n=e.querySelector('.st[hidden]');if(n)n.hidden=false;e.querySelector('.nx').hidden=!e.querySelector('.st[hidden]')};return e}),qs})})}
else{const essays=document.querySelector('#ideas').previousElementSibling;
 TOP.forEach(([t,idea,st],k)=>{const qs=[];Q.filter(q=>+q[0]===k).forEach(([,q,o,why,vq,vo])=>[[q,o],[vq,vo]].forEach(([s,l])=>{if(!s||!l)return;const m=s.match(/^@(\w+) /);
   qs.push({stem:m?g[m[1]]()+sep(s.slice(m[0].length)):sep(s),opts:l.split('|').map(v=>[sep(fmt(v)),'']),steps:['موضوع السؤال: '+t,sep(why)]})}));
  if(qs.length)lessons.push({id:'teacher-'+k,title:t,group:'أسئلة مراجعة المعلم',info:[P(idea)],ex:[example(st[0],st.slice(1))],qs})});
 if(essays&&lessons.length)lessons[lessons.length-1].essays=essays}
/* ٢. الواجهة */
const old=document.querySelector('main'),root=node('main');root.id='kh';old.after(root);old.hidden=true;old.style.display='none';
const head=old.querySelector('header');
let best={},preview=false;try{best=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const clear=(...n)=>{root.replaceChildren(...(head?[head]:[]),...n);math(root);scrollTo(0,0)};
let audio;
function sound(good){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();
 (good?[523,659,784,1047]:[220,185]).forEach((f,i)=>{const o=audio.createOscillator(),v=audio.createGain(),s=audio.currentTime+i*(good?.09:.16);
 o.frequency.value=f;v.gain.setValueAtTime(.001,s);v.gain.exponentialRampToValueAtTime(.18,s+.02);v.gain.exponentialRampToValueAtTime(.001,s+.3);o.connect(v).connect(audio.destination);o.start(s);o.stop(s+.32)})}catch(e){}}

function home(){const path=node('div','path');let open=true,group='';
 lessons.forEach((L,i)=>{if(L.group!==group){group=L.group;open=true;path.append(node('h2','',group))}const done=best[L.id]>=PASS,can=preview||open;
  const b=btn(`<i>${done?'✓':can?i+1:'🔒'}</i><span>${L.title}</span>`,()=>lesson(i,0),'node'+(done?' done':''));b.disabled=!can;path.append(b);open=done});
 const n=lessons.filter(L=>best[L.id]>=PASS).length;
 clear(node('h1','',document.title),node('p','',`أتقنت ${n} من ${lessons.length} أقسام. أتقن القسم لينفتح الذي بعده.`),
  btn('مراجعة شاملة من كل الأقسام (بدون قفل)',()=>{const all=lessons.flatMap(L=>L.qs).map(q=>[Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,20).map(x=>x[1]);ask({title:'مراجعة شاملة',qs:all,j:0,score:0})},'kmain'),
  ...lessons.filter(L=>L.essays).map(L=>btn('المسائل المقالية',()=>clear(btn('رجوع للأقسام',home),L.essays),'kmain')),
  path,btn(preview?'إيقاف معاينة المعلم':'وضع المعاينة للمعلم',()=>{preview=!preview;home()}))}

/* قسم مقالي (بدون أسئلة اختيار): يكتمل بعد إظهار كل خطوات الحل */
function finishEssay(i){const L=lessons[i],msg=node('p','','أظهر كل خطوات الحل في «الأمثلة»، ثم ارجع واضغط الزر.');msg.setAttribute('role','status');
 const go=btn('أتممت مراجعة المقالي ✓',()=>{if(L.ex.some(e=>e.querySelector('.st[hidden]'))){msg.textContent='باقي خطوات ما أظهرتها. ارجع إلى «الأمثلة» وأظهرها كلها.';return}
  best[L.id]=1;try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}home()},'kmain');return[msg,go]}

function lesson(i,stage){const L=lessons[i],tabs=node('div','tabs');
 ['الشرح','الأمثلة','الاختبار'].forEach((t,k)=>{const b=btn(t,()=>lesson(i,k));if(k===stage)b.setAttribute('aria-current','step');tabs.append(b)});
 const essay=!L.qs.length,body=stage===0?L.info:stage===1?L.ex:essay?finishEssay(i):[node('p','',`عدد الأسئلة: ${L.qs.length}. المطلوب إتقان 85% من أول محاولة.`)];
 clear(btn('رجوع للأقسام',home),node('h1','',L.title),tabs,...body,
  stage<2?btn(stage?'جاهز للاختبار':'فهمت، التالي',()=>lesson(i,stage+1),'kmain'):essay?'':btn('ابدأ الاختبار الآن',()=>ask({i,title:L.title,qs:L.qs,j:0,score:0}),'kmain'))}

function ask(S){const q=S.qs[S.j],n=S.qs.length;if(!q)return result(S);let missed=false;
 const bar=node('div','kbar','<i></i><b></b>'),info=node('p'),opts=node('div','opts'),msg=node('p'),help=node('div');msg.setAttribute('role','status');
 const paint=()=>{const p=Math.round(S.score/n*100);bar.firstChild.style.width=p+'%';info.textContent=`الإتقان ${p}% من 85% | السؤال ${S.j+1} من ${n}`};paint();
 const why=btn('اشرح لي حبة حبة 💡',()=>{why.hidden=true;const p=node('div','panel'),list=node('div');let k=0;
   const more=btn('الخطوة التالية',()=>show());const show=()=>{const s=node('div','',`<b>الخطوة ${k+1}</b><div>${q.steps[k++]}</div>`);list.append(s);math(s);more.hidden=k===q.steps.length};
   p.append(list,more);help.append(p);show()},'kmain');why.hidden=true;help.append(why);
 const answer=(ok,el,note)=>{sound(ok);
  if(!ok){missed=true;if(el){el.classList.add('no');el.disabled=true}msg.innerHTML='إجابة غير صحيحة، حاول مرة أخرى'+(note?`<br>${note}`:'');math(msg);if(!help.querySelector('.panel'))why.hidden=false;return}
  opts.querySelectorAll('button,input').forEach(x=>x.disabled=true);if(el)el.classList.add('ok');why.hidden=true;if(!missed){S.score++;paint()}
  help.replaceChildren();const full=node('div','panel','<b>تحليل الحل</b>');q.steps.forEach(t=>full.append(node('div','',t)));
  const others=(q.opts||[]).slice(1).filter(o=>o[1]);if(others.length)full.append(node('b','','لماذا الخيارات الأخرى خاطئة؟'),...others.map(o=>node('div','',o[0]+'<br>'+o[1])));help.append(full);math(full);
  msg.textContent=missed?'صحيح، لكن النقطة من أول محاولة فقط.':'إجابة صحيحة';help.append(btn(S.j+1<n?'السؤال التالي':'اعرض النتيجة',()=>{S.j++;ask(S)},'kmain'))};
 if(q.num!=null){const x=node('input');x.inputMode='decimal';x.setAttribute('aria-label','إجابتك');
  const go=btn('تحقق',()=>{const v=x.value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.').replace('−','-').trim();if(v)answer(msame(v,q.num),null,q.wrongMsg)});opts.append(x,go)}
 else q.opts.map(([t,note],k)=>[t,note,k,Math.random()]).sort((a,b)=>a[3]-b[3]).forEach(([t,note,k])=>{const b=btn(t,()=>answer(k===0,b,note));opts.append(b)});
 clear(btn('خروج',home),node('h1','',S.title),bar,info,node('div','box',q.stem),opts,msg,help)}

function result(S){const r=S.score/S.qs.length,ok=r>=PASS;if(S.i!=null){const id=lessons[S.i].id;best[id]=Math.max(best[id]||0,r);try{localStorage.setItem(KEY,JSON.stringify(best))}catch(e){}}
 clear(node('h1','',ok?'أتقنت 🎉':'اقتربت، أعد المحاولة'),node('p','',`إتقانك ${Math.round(r*100)}% (${S.score} من ${S.qs.length})`),
  ...(S.i!=null?[btn('أعد الاختبار',()=>ask({...S,j:0,score:0}),'kmain'),btn('راجع الشرح',()=>lesson(S.i,0),'kmain')]:[]),btn('العودة للأقسام',home,'kmain'))}
home();
})();
