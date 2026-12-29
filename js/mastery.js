(()=>{
'use strict';
const E=window.MathEngine,app=document.getElementById('app'),KEY='madar.mastery.v2',PASS=.85;
const GRADES={g2:{name:'رياضيات ثاني ثانوي',re:/^[1-4]$/,old:'exams/math.html'},g3:{name:'رياضيات ثالث ثانوي',re:/^b[1-4]$/,old:'exams/math3.html'}};
const chapters=g=>window.CURRICULUM.filter(c=>GRADES[g].re.test(c.id));
const lessons=g=>chapters(g).flatMap(c=>c.lessons);
let best={},preview=false;try{best=JSON.parse(localStorage.getItem(KEY))||{}}catch(x){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(best))}catch(x){}};
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const btn=(text,fn,cls)=>{const b=el('button',cls,text);b.type='button';b.onclick=fn;return b};
const add=(...n)=>app.append(...n);
const clear=()=>{app.replaceChildren();scrollTo(0,0)};

/* يفصل كل معادلة $...$ عن النص العربي ويضعها في صندوق مستقل */
function rich(box,s){String(s).split(/(\$\$[^$]+\$\$|\$[^$]+\$)/).forEach(p=>{
 if(p[0]==='$'){const d=el('div','eq');d.dir='ltr';katex.render(p.replace(/^\$+|\$+$/g,''),d,{throwOnError:false,displayMode:true});box.append(d)}
 else{const x=p.replace(/\*\*/g,'').replace(/^[\s.،؛:؟=]+|\s+$/g,'');if(x)box.append(el('p','',x))}});return box}
const figure=(box,svg)=>{if(svg){const d=el('div','mx fig');d.innerHTML=svg;box.append(d)}};

let audio;
function sound(good){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();
 (good?[523,659,784,1047]:[220,185]).forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),s=audio.currentTime+i*(good?.09:.16);
 o.frequency.value=f;g.gain.setValueAtTime(.001,s);g.gain.exponentialRampToValueAtTime(.18,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+.3);o.connect(g).connect(audio.destination);o.start(s);o.stop(s+.32)})}catch(x){}}

/* يعرض القائمة خطوة خطوة */
function stepper(box,steps){const body=el('div');let k=0;rich(body,steps[0]);
 const more=btn('الخطوة التالية',()=>{rich(body,steps[++k]);if(k>=steps.length-1)more.hidden=true});more.hidden=steps.length<2;box.append(body,more)}

function home(){clear();add(el('h1','','مدار الرياضيات'),el('p','','أتقن درسًا، ينفتح لك الذي بعده.'));
 const grid=el('div','courses');Object.entries(GRADES).forEach(([g,c])=>{const ls=lessons(g),done=ls.filter(l=>best[l.id]>=PASS).length;
  const b=btn('',()=>map(g),'course');b.append(el('b','',c.name),el('small','',`أتقنت ${done} من ${ls.length} درسًا`));
  const f=btn('',()=>finalIntro(g),'course');f.append(el('b','','الاختبار النهائي'),el('small','',c.name));grid.append(b,f)});
 const a=el('a','b','العودة إلى الموقع');a.href='index.html';add(grid,el('p'),a)}

function map(g){clear();add(btn('رجوع',home),el('h1','',GRADES[g].name));let open=true,n=0;
 chapters(g).forEach(c=>{add(el('h2','',c.title));const list=el('div','orbit');c.lessons.forEach(l=>{n++;const ok=best[l.id]>=PASS,can=preview||open;
  const b=btn('',()=>lesson(g,l,0),'node'+(ok?' done':'')),s=el('span','',l.title);s.append(el('small','',ok?'متقن':can?'متاح الآن':'أتقن الدرس السابق أولًا'));
  b.append(el('i','',ok?'✓':can?String(n):'🔒'),s);b.disabled=!can;list.append(b);open=ok});add(list)});
 add(btn('الاختبار النهائي',()=>finalIntro(g),'main'))}

function lesson(g,l,stage){clear();const c=window.LESSON_CONTENT[l.id];add(btn('رجوع للخريطة',()=>map(g)),el('h1','',l.title));
 const tabs=el('div','tabs');['الشرح','الأمثلة','الاختبار'].forEach((t,i)=>{const b=btn(t,()=>lesson(g,l,i));if(i===stage)b.setAttribute('aria-current','step');tabs.append(b)});add(tabs);
 if(stage===0){(c.summary||[]).forEach(s=>add(rich(el('div'),s)));(c.sections||[]).forEach(s=>{const box=el('section');box.append(el('h2','',s.h));(s.p||[]).concat(s.ul||[]).forEach(x=>rich(box,x));add(box)});
  add(btn('فهمت، أرني الأمثلة',()=>lesson(g,l,1),'main'))}
 else if(stage===1){(c.examples||[]).slice().sort((a,b)=>a.lv-b.lv).forEach((x,i)=>{const box=el('section');box.append(el('h2','','مثال '+(i+1)));rich(box,x.q);stepper(box,x.steps);add(box)});
  add(btn('جاهز للاختبار',()=>lesson(g,l,2),'main'))}
 else add(el('p','','سبعة أسئلة، والإتقان من خمسة وثمانين بالمئة. تُحسب الإجابة الصحيحة من أول محاولة فقط.'),btn('ابدأ الاختبار الآن',()=>start(g,l),'main'))}

const start=(g,l)=>ask({g,l,title:l.title,qs:E.makeLessonQuiz(l.id,7,E.emptyHist()),j:0,score:0});

function finalIntro(g){clear();add(btn('رجوع',home),el('h1','','الاختبار النهائي'),el('p','',GRADES[g].name),el('p','','عشرون سؤالًا من دروس الفصل الأول كلها، ومفتوح بدون قفل. كل محاولة بأسئلة مختلفة.'));
 add(btn('ابدأ الاختبار النهائي',()=>{const ids=lessons(g).map(l=>l.id).sort(()=>Math.random()-.5).slice(0,20);
  ask({g,title:'الاختبار النهائي',qs:ids.map(id=>E.makeLessonQuiz(id,1,E.emptyHist())[0]),j:0,score:0})},'main'));
 const a=el('a','b','أسئلة الاختبار السابقة في الموقع');a.href=GRADES[g].old;add(el('p'),a)}

function ask(S){const q=S.qs[S.j],n=S.qs.length;if(!q)return result(S);clear();let missed=false;
 add(btn('خروج',()=>map(S.g)),el('h1','',S.title));
 const bar=el('div','bar'),fill=el('i'),info=el('p');bar.append(fill,el('b'));
 const paint=()=>{const p=Math.round(S.score/n*100);fill.style.width=p+'%';info.textContent=`الإتقان: ${p}% | الهدف: 85% | السؤال ${S.j+1} من ${n}`};paint();add(bar,info);
 const stem=rich(el('div'),q.stem);figure(stem,q.figure);
 const box=el('div','opts'),msg=el('p'),help=el('div');msg.setAttribute('role','status');add(stem,box,msg,help);
 const why=btn('اشرح لي حبة حبة 💡',()=>{why.hidden=true;const p=el('div','panel');stepper(p,[].concat(q.solution));help.append(p)},'main');why.hidden=true;help.append(why);
 q.options.forEach((o,i)=>{const b=btn('',()=>{const right=i===q.answer;sound(right);
   if(!right){missed=true;b.classList.add('no');b.disabled=true;msg.textContent='إجابة غير صحيحة، حاول مرة أخرى';if(!help.querySelector('.panel'))why.hidden=false;return}
   box.querySelectorAll('button').forEach(x=>x.disabled=true);b.classList.add('ok');why.hidden=true;if(!missed){S.score++;paint()}
   msg.textContent=missed?'صحيح، لكن النقطة تُحسب من أول محاولة فقط.':'إجابة صحيحة';
   add(btn(S.j+1<n?'السؤال التالي':'اعرض النتيجة',()=>{S.j++;ask(S)},'main'))});
  if(String(o).startsWith('<svg'))figure(b,o);else rich(b,o);box.append(b)})}

function result(S){const r=S.score/S.qs.length,ok=r>=PASS;if(S.l){best[S.l.id]=Math.max(best[S.l.id]||0,r);save()}
 clear();add(el('h1','',ok?'أتقنت 🎉':'اقتربت، أعد المحاولة'),el('p','','نتيجتك:'),rich(el('div'),`$${Math.round(r*100)}\\%$`));
 add(btn('أعد المحاولة',()=>S.l?start(S.g,S.l):finalIntro(S.g),'main'));if(S.l)add(btn('راجع الشرح',()=>lesson(S.g,S.l,0),'main'));add(btn('العودة للخريطة',()=>map(S.g),'main'))}

const t=document.getElementById('teacher');t.onclick=()=>{preview=!preview;t.textContent=preview?'إيقاف المعاينة':'وضع المعاينة للمعلم';home()};
const h=location.hash.slice(1);GRADES[h]?map(h):GRADES[h.replace('final-','')]?finalIntro(h.replace('final-','')):home();
})();
