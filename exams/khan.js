/* نظام التعلم المتقن فوق أسئلة وشروحات صفحة الاختبار النفسها */
(()=>{
'use strict';
const G2=typeof Q!=='undefined',KEY='madar.khan.'+(G2?'g2':'g3'),PASS=.85;
const node=(tag,cls,html)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(html!=null)n.innerHTML=html;return n};
const btn=(html,fn,cls='')=>{const b=node('button','kbtn '+cls,html);b.type='button';b.onclick=fn;return b};

/* ١. جمع الدروس */
const lessons=[];
if(G2){
 let qi=0,cur={title:'1-1 · خصائص الأعداد الحقيقية',info:[],qs:[]};lessons.push(cur);
 const flat=n=>n.tagName==='DIV'&&!n.className?[...n.children].flatMap(flat):[n];
 const top=[...document.querySelector('#l11').children];
 [...document.querySelector('#app').children].forEach(n=>{
  if(n.tagName==='H2'&&n.textContent.trim().startsWith('الدرس ')){cur={title:n.textContent.trim().replace(/^الدرس /,''),info:[],qs:[]};lessons.push(cur)}
  else if(n.classList.contains('q')){const q=Q[qi++];cur.qs.push({stem:q.t+(q.g?q.g():''),num:q.n,opts:q.o,wrongMsg:q.e,steps:[...q.h,q.w+(q.a?q.a():'')]})}
  else cur.info.push(...flat(n))});
 lessons[0].info=top.flatMap(flat).filter(n=>!(n.tagName==='H2'&&n.textContent.startsWith('الدرس '))).concat(lessons[0].info);
}else{
 T.forEach(([title,idea,ex,steps,data])=>{const L={title,qs:[],info:[node('div','box rule','<h3>افهم الفكرة</h3><p>'+idea+'</p>')]};
  const box=node('div','box','<b>مثال محلول: '+ex+'</b>'),list=node('div');let i=0;
  const more=btn('الخطوة التالية',()=>{const p=node('p','',steps[i++]);list.append(p);math(p);more.hidden=i===steps.length});box.append(list,more);L.ex=[box];
  const fig=s=>{const m=s.match(/^@(\w+) /);return m?g[m[1]]()+s.slice(m[0].length):s};
  data.split('\n').forEach(line=>{const [q,o,h,y,vq,vo]=line.split('~');
   [[q,o],[vq,vo]].forEach(([s,list])=>{if(s&&list)L.qs.push({stem:fig(s),opts:list.split('|').map(x=>[fmt(x)]),steps:[h,y]})})});
  lessons.push(L)});
}
lessons.forEach(L=>{if(!L.ex){const k=L.info.findIndex(n=>n.tagName==='H2'&&n.textContent.includes('أمثلة'));L.ex=k<0?[]:L.info.slice(k);if(k>=0)L.info=L.info.slice(0,k)}
 const keep=n=>!(n.tagName==='H2'&&/اختبر/.test(n.textContent));L.info=L.info.filter(keep);L.ex=L.ex.filter(keep)});

/* محتوى المنهج الموجود في الموقع */
const md=(s,tag='p')=>node(tag,'',String(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'));
function site(id){const c=window.LESSON_CONTENT[id],info=[],ex=[];
 if(c.fundamentals)info.push(node('h2','','قبل ما تبدأ'),...c.fundamentals.map(x=>md(x)));
 info.push(node('h2','','ملخص الدرس'),...(c.summary||[]).map(x=>md(x)));
 (c.sections||[]).forEach(x=>info.push(node('h2','',x.h),...(x.p||[]).concat(x.ul||[]).map(t=>md(t))));
 (c.examples||[]).slice().sort((a,b)=>a.lv-b.lv).forEach((x,k)=>{const box=node('div','box','<b>مثال '+(k+1)+'</b>'),list=node('div');let i=0;box.append(md(x.q),list);
  const more=btn('الخطوة التالية',()=>{const p=md(x.steps[i++]);list.append(p);math(p);more.hidden=i===x.steps.length});box.append(more);ex.push(box)});
 return{info,ex}}
if(G2){const ids=window.CURRICULUM.filter(c=>/^[1-4]$/.test(c.id)).flatMap(c=>c.lessons);lessons.forEach((L,k)=>{const x=site(ids[k].id);L.id=ids[k].id;L.info.push(...x.info);L.ex.push(...x.ex);L.group='الدروس'})}
else{lessons.forEach((L,k)=>{L.id='teacher-'+k;L.group='أسئلة مراجعة المعلم'});}

/* شرح ثالث ثانوي المفصل قبل الملخص */
if(!G2&&window.STORY)lessons.forEach((L,k)=>{if(window.STORY[k])L.info.unshift(...node('div','',window.STORY[k]).children)});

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
 clear(node('h1','',document.title),node('p','',`أتقنت ${n} من ${lessons.length} ${G2?'درسًا. أتقن الدرس':'أقسام. أتقن القسم'} لينفتح الذي بعده.`),
  btn('مراجعة شاملة من كل '+(G2?'الدروس':'الأقسام')+' (بدون قفل)',()=>{const all=lessons.flatMap(L=>L.qs).map(q=>[Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,20).map(x=>x[1]);ask({title:'مراجعة شاملة',qs:all,j:0,score:0})},'kmain'),
  path,btn(preview?'إيقاف معاينة المعلم':'وضع المعاينة للمعلم',()=>{preview=!preview;home()}))}

function lesson(i,stage){const L=lessons[i],tabs=node('div','tabs');
 ['الشرح','الأمثلة','الاختبار'].forEach((t,k)=>{const b=btn(t,()=>lesson(i,k));if(k===stage)b.setAttribute('aria-current','step');tabs.append(b)});
 const body=stage===0?L.info:stage===1?L.ex:[node('p','',`عدد الأسئلة: ${L.qs.length}. المطلوب إتقان 85% من أول محاولة.`)];
 clear(btn(G2?'رجوع للدروس':'رجوع للأقسام',home),node('h1','',L.title),tabs,...body,
  stage<2?btn(stage?'جاهز للاختبار':'فهمت، التالي',()=>lesson(i,stage+1),'kmain'):btn('ابدأ الاختبار الآن',()=>ask({i,title:L.title,qs:L.qs,j:0,score:0}),'kmain'))}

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
  ...(S.i!=null?[btn('أعد الاختبار',()=>ask({...S,j:0,score:0}),'kmain'),btn('راجع الشرح',()=>lesson(S.i,0),'kmain')]:[]),btn(G2?'العودة للدروس':'العودة للأقسام',home,'kmain'))}
home();
})();
