(()=>{
const $=s=>document.querySelector(s),R=document.documentElement;
const IC={home:'<circle cx="12" cy="12" r="2.6"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-28 12 12)"/><circle cx="19.5" cy="7.2" r="1.3"/>',
math:'<path d="M12 3.5 21 20H3z"/><path d="M8 15h8"/><circle cx="12" cy="10.5" r="1.2"/>',
chem:'<path d="M9 3h6M10 3v6l-5.5 10a1.6 1.6 0 0 0 1.4 2.3h12.2a1.6 1.6 0 0 0 1.4-2.3L14 9V3M7.5 15h9"/>',
phys:'<circle cx="12" cy="12" r="1.7"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
bio:'<path d="M5 20C4.5 11 10 4.5 20 4c.5 9.5-5 15.5-15 16zM5 20l9-9"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>'};
const svg=k=>`<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
const S={math:{n:'الرياضيات',w:'عالم الخوارزمي',t:'دقّة الأرقام وجمال البرهان'},chem:{n:'الكيمياء',w:'مختبر جابر',t:'عالم جابر بن حيان: عناصر وتفاعلات'},phys:{n:'الفيزياء',w:'عالم ابن الهيثم',t:'الضوء والحركة والطاقة'},bio:{n:'الأحياء',w:'عالم ابن سينا',t:'نظام الحياة بتفاصيله'}};
const G=[['g1','أولى ثانوي'],['g2','ثاني ثانوي'],['g3','ثالث ثانوي']],T=[['t1','الفصل الأول'],['t2','الفصل الثاني']];
/* المقررات: ts = الترمات التي يُدرَّس فيها الكتاب، o = عدد فصول الكتب السابقة (لترقيم الفصول) */
const BK=[
{id:'m11',s:'math',g:'g1',ts:['t1'],n:'رياضيات 1-1',ch:['التبرير والبرهان','التوازي والتعامد','المثلثات المتطابقة','العلاقات في المثلث']},
{id:'m12',s:'math',g:'g1',ts:['t2'],o:4,n:'رياضيات 1-2',ch:['الأشكال الرباعية','التشابه','التحويلات الهندسية والتماثل','الدائرة']},
{id:'c1',s:'chem',g:'g1',ts:['t1'],n:'كيمياء 1',ch:['مقدمة في علم الكيمياء','المادة: الخواص والتغيرات','تركيب الذرة','التفاعلات الكيميائية','المول']},
{id:'b1',s:'bio',g:'g1',ts:['t1'],n:'أحياء 1',ch:['دراسة الحياة','تنظيم تنوع الحياة','البكتيريا والفيروسات','الطلائعيات','الفطريات','مدخل إلى الحيوانات','الديدان والرخويات','المفصليات']},
{id:'e1',s:'bio',g:'g1',ts:['t2'],n:'علم البيئة',ch:['مبادئ علم البيئة','المجتمعات والمناطق الحيوية والأنظمة البيئية','علم بيئة الجماعات الحيوية والتنوع الحيوي']},
{id:'p1',s:'phys',g:'g1',ts:['t2'],n:'فيزياء 1',ch:['مدخل إلى علم الفيزياء','تمثيل الحركة','الحركة المتسارعة','القوى في بُعد واحد','القوى في بُعدين','الحركة في بُعدين']},
{id:'m21',s:'math',g:'g2',ts:['t1'],n:'رياضيات 2-1',ch:['الدوال والمتباينات','المصفوفات','كثيرات الحدود ودوالها','العلاقات والدوال العكسية والجذرية']},
{id:'m22',s:'math',g:'g2',ts:['t2'],o:4,n:'رياضيات 2-2',ch:['العلاقات والدوال النسبية','المتتابعات والمتسلسلات','الاحتمالات','حساب المثلثات']},
{id:'p2',s:'phys',g:'g2',ts:['t1','t2'],n:'فيزياء 2',ch:['الجاذبية','الحركة الدورانية','الزخم وحفظه','الشغل والطاقة والآلات البسيطة','الطاقة الحرارية','حالات المادة']},
{id:'c2',s:'chem',g:'g2',ts:['t1','t2'],n:'كيمياء 2',ch:['الإلكترونات في الذرات','الجدول الدوري والتدرج في خواص العناصر','المركبات الأيونية والفلزات','الروابط التساهمية','الحسابات الكيميائية','حالات المادة','الغازات','الهيدروكربونات ومشتقاتها','الطاقة والتغيرات الكيميائية','سرعة التفاعل والاتزان']},
{id:'b2',s:'bio',g:'g2',ts:['t1','t2'],n:'أحياء 2',ch:['شوكيات الجلد واللافقاريات الحبلية','الأسماك والبرمائيات','الزواحف والطيور','الثدييات','مقدمة في النباتات','تركيب النبات ووظائف أجزائه','التكاثر في النباتات الزهرية','أجهزة جسم الإنسان']},
{id:'m31',s:'math',g:'g3',ts:['t1'],n:'رياضيات 3-1',ch:['تحليل الدوال','العلاقات والدوال الأسية واللوغاريتمية','المتطابقات والمعادلات المثلثية','القطوع المخروطية']},
{id:'m32',s:'math',g:'g3',ts:['t2'],o:4,n:'رياضيات 3-2',ch:['المتجهات','الإحداثيات القطبية والأعداد المركبة','الاحتمال والإحصاء','النهايات والاشتقاق']},
{id:'p3',s:'phys',g:'g3',ts:['t1','t2'],n:'فيزياء 3',ch:['الاهتزازات والموجات','الصوت','أساسيات الضوء','الانعكاس والمرايا','الانكسار والعدسات','التداخل والحيود','الكهرباء الساكنة','المجالات الكهربائية','الكهرباء التيارية','دوائر التوالي والتوازي','المجالات المغناطيسية والحث الكهرومغناطيسي','الفيزياء الحديثة: الكم والذرة والنواة']},
{id:'c3',s:'chem',g:'g3',ts:['t1'],n:'كيمياء 3',ch:['المخاليط والمحاليل','الأحماض والقواعد','تفاعلات الأكسدة والاختزال','الكيمياء الكهربائية','المركبات العضوية الحيوية']},
{id:'b3',s:'bio',g:'g3',ts:['t1'],n:'أحياء 3',ch:['التركيب الخلوي ووظائفه','الطاقة الخلوية','التكاثر الخلوي','الوراثة الجزيئية','التقنية الحيوية']}
];
const bl=o=>!o?{}:o.drive?{pv:`https://drive.google.com/file/d/${o.drive}/preview`,vw:`https://drive.google.com/file/d/${o.drive}/view`,dl:`https://drive.google.com/uc?export=download&id=${o.drive}`}:o.pdf?{pv:o.pdf,vw:o.pdf,dl:o.pdf}:{};
const bk=r=>BK.find(b=>b.g==r.g&&b.s==r.s&&b.ts.includes(r.t));
const subs=(g,t)=>Object.keys(S).filter(s=>BK.some(b=>b.g==g&&b.s==s&&b.ts.includes(t)));
const nm=(L,id)=>(L.find(x=>x[0]==id)||[])[1];

/* ===== قاعدة المحتوى: كل إضافة جديدة سطر واحد هنا ===== */
const CUR={},BOOKS={},LES={},LN={},WS={}; /* LN: أسماء دروس فصل = LN['رمز_الكتاب c رقم_الفصل'] */
const curriculum=(k,c)=>CUR[k]=c,book=(k,o)=>BOOKS[k]=o,lesson=(id,o)=>LES[id]=o,sheets=(k,a)=>WS[k]=a;
book('g1|t1|math',{drive:'1V_ee5TCHu0xR_mwripjZcYzy7ZaQQwVa'});
book('g1|t2|math',{drive:'1OyXrkwwUBe4zmQP_os3A-4tdxXb-jv8P'});
book('g2|t1|math',{drive:'1j_tYcFiDsPGx3yq-1_GhEL2Ima05O9ZS'});
book('g2|t2|math',{drive:'1nu4WGWrRFWotv-F2NAKPiLSCgdwSqgOh'});
book('g3|t1|math',{drive:'1GHyFWZh_b3tfJsbvQmTs4SWaRknT5XXN'});
book('g3|t2|math',{drive:'1TNMNWQNlQNn-Eczrimk17IophThekLrg'});
book('g1|t2|phys',{drive:'1_zocYJkK4uU4mKQQuJtTvMmGb6OC-hRw'});
book('g2|t1|phys',{drive:'1l2RZhv3TKtAGQq4BSDRAL0JqFt4vFVha'});
book('g2|t2|phys',{drive:'1l2RZhv3TKtAGQq4BSDRAL0JqFt4vFVha'});
book('g3|t1|phys',{drive:'1aUSd0COpY_UjmhEzPFIdRmpB0hBt5wUg'});
book('g3|t2|phys',{drive:'1LODDQoaUNjqLuxFQK7fEY0rpTl-UavJy'});
book('g1|t1|bio',{drive:'1olGzIM8xQ2boYeThvNsAWC62NPJO6JEL'});
book('g1|t2|bio',{drive:'1wluhiKgpDup2lkLvGLSJs_RxYXPG1ArR'});
book('g2|t1|bio',{drive:'1QxloL99MQjtBb3zjyLeUtMwcQaY7qZa2'});
book('g2|t2|bio',{drive:'1ngJUyjQHz96szp59B26bU_EaMlOf9eQz'});
book('g1|t1|chem',{drive:'14iDBVN5RsQdg1-elGjLaDqsb-AExoSJW'});
book('g2|t1|chem',{drive:'1wW7FV4EDt4IkH9SqAsi1Infc6fXY8_Mb'});
book('g2|t2|chem',{drive:'1Vv2RGlUXshb6z9yPg2GmNyof-QntF3sN'});
book('g3|t1|chem',{drive:'1VznJASeslF-6-FvYT3BRSSiWI3I8UrO9'});
// أحياء 3 (g3|t1|bio): بانتظار الملف
/* أوراق الترم: sheets('الصف|الترم|المادة',[{t:'العنوان',drive:'معرّف الملف'}]) */
sheets('g1|t1|chem',[{t:'أوراق عمل الكيمياء — الفصل الأول',drive:'1Qy-6sEVhXqEplEz-iJmULRAs945AZ-H_'}]);
// قالب إضافة كتاب: book('الصف|الترم|المادة',{drive:'معرّف الملف في درايف'}); مثال: g2|t1|chem
LN['m11c1']=[['1-1 التبرير الاستقرائي والتخمين'],['1-2 المنطق'],['1-3 العبارات الشرطية'],['1-4 التبرير الاستنتاجي'],['1-5 المسلمات والبراهين الحرة'],['1-6 البرهان الجبري'],['1-7 إثبات علاقات بين القطع المستقيمة'],['1-8 إثبات علاقات بين الزوايا']];
LN['m11c2']=[['2-1 المستقيمان والقاطع'],['2-2 الزوايا والمستقيمات المتوازية'],['2-3 إثبات توازي مستقيمين'],['2-4 ميل المستقيم'],['2-5 صيغ معادلة المستقيم'],['2-6 الأعمدة والمسافة']];
LN['m11c3']=[['3-1 تصنيف المثلثات'],['3-2 زوايا المثلثات'],['3-3 المثلثات المتطابقة'],['3-4 إثبات تطابق المثلثات SAS, SSS'],['3-5 إثبات تطابق المثلثات AAS, ASA'],['3-6 المثلثات المتطابقة الضلعين والمثلثات المتطابقة الأضلاع'],['3-7 المثلثات والبرهان الإحداثي']];
LN['m11c4']=[['4-1 المنصفات في المثلث'],['4-2 القطع المتوسطة والارتفاعات في المثلث'],['4-3 المتباينات في المثلث'],['4-4 البرهان غير المباشر'],['4-5 متباينة المثلث'],['4-6 المتباينات في مثلثين']];
LN['m12c5']=[['5-1 زوايا المضلع'],['5-2 متوازي الأضلاع'],['5-3 تمييز متوازي الأضلاع'],['5-4 المستطيل'],['5-5 المعيّن والمربع'],['5-6 شبه المنحرف وشكل الطائرة الورقية']];
LN['m12c6']=[['6-1 المضلعات المتشابهة'],['6-2 المثلثات المتشابهة'],['6-3 المستقيمات المتوازية والأجزاء المتناسبة'],['6-4 عناصر المثلثات المتشابهة']];
LN['m12c7']=[['7-1 الانعكاس'],['7-2 الإزاحة (الانسحاب)'],['7-3 الدوران'],['7-4 تركيب التحويلات الهندسية'],['7-5 التماثل'],['7-6 التمدد']];
LN['p1c1']=[['1-1 الرياضيات والفيزياء'],['1-2 القياس']];
LN['p1c2']=[['2-1 تصوير الحركة'],['2-2 الموقع والزمن'],['2-3 منحنى (الموقع - الزمن)'],['2-4 السرعة المتجهة']];
LN['p1c3']=[['3-1 التسارع (العجلة)'],['3-2 الحركة بتسارع ثابت'],['3-3 السقوط الحر']];
LN['p1c4']=[['4-1 القوة والحركة'],['4-2 استخدام قوانين نيوتن'],['4-3 قوى التأثير المتبادل']];
LN['p1c5']=[['5-1 المتجهات'],['5-2 الاحتكاك'],['5-3 القوة والحركة في بُعدين']];
LN['p1c6']=[['6-1 حركة المقذوف'],['6-2 الحركة الدائرية'],['6-3 السرعة المتجهة النسبية']];
LN['m32c6']=[['مقدمة في الأعداد المركبة',72],['العمليات على الأعداد المركبة',64],['الصورة القطبية للأعداد المركبة',48]]; // مثال تجريبي
lesson('m32c6l1',{ayn:'',
tq:[{q:'ما قيمة <span class="m">i¹⁰</span>؟',o:['1','−1','i','−i'],a:1},{q:'مرافق العدد <span class="m">3 − 4i</span> هو:',o:['3 + 4i','−3 + 4i','−3 − 4i','4 − 3i'],a:0}],
ex:[['الوحدة التخيلية','نعرّف <span class="m">i = √(−1)</span>، ومنها <span class="m">i² = −1</span>. هذه هي اللبنة التي تسمح لنا بحل معادلات لا حل لها في الأعداد الحقيقية.'],
['الشكل العام','كل عدد مركب يُكتب <span class="m">z = a + bi</span>؛ العدد a هو الجزء الحقيقي، والعدد b هو الجزء التخيلي.'],
['قوى i تتكرر كل أربع','i¹ = i، i² = −1، i³ = −i، i⁴ = 1 ثم تعيد الدورة. لحساب iⁿ اقسم n على 4 وخذ الباقي.'],
['المرافق','مرافق <span class="m">a + bi</span> هو <span class="m">a − bi</span>، وحاصل ضربهما <span class="m">a² + b²</span> عدد حقيقي دائماً.']],
qz:[{q:'ما قيمة <span class="m">i²</span>؟',o:['1','−1','i','−i'],a:1,e:'لأن i هو الجذر التربيعي لـ −1، فمربعه −1.'},
{q:'ما قيمة <span class="m">i⁷</span>؟',o:['i','−i','1','−1'],a:1,e:'7 ÷ 4 باقيها 3، و i³ = −i.'},
{q:'ناتج <span class="m">(3 + 2i) + (1 − 5i)</span> يساوي:',o:['4 − 3i','4 + 7i','2 + 7i','4 − 7i'],a:0,e:'نجمع الحقيقي مع الحقيقي (4) والتخيلي مع التخيلي (−3i).'}],
ws:[]});
/* ===== نهاية قاعدة المحتوى ===== */

const key=r=>[r.g,r.t,r.s].join('|');
/* ===== عالم الخوارزمي: دمج موقع الرياضيات ===== */
const MX=()=>window.MathApp,enc=id=>String(id).replace(/-/g,'x'),dec=id=>String(id).replace(/x/g,'-');
const mxOn=r=>r.s=='math'&&r.t=='t1'&&MX()&&MX().has(+r.g[1]);
function mxChapters(r){if(!mxOn(r))return null;return MX().chapters(+r.g[1]).map(c=>({n:'الفصل '+c.n+': '+c.title,ls:c.lessons.map(l=>({id:enc(l.id),mid:l.ready?l.id:null,n:l.title}))}))}
const chapters=r=>{if(CUR[key(r)])return CUR[key(r)];const mc=mxChapters(r);if(mc)return mc;const b=bk(r),n=b.ch.length;let a=0,z=n;if(b.ts.length>1){const h=Math.ceil(n/2);if(r.t==b.ts[0])z=h;else a=h}
return b.ch.slice(a,z).map((c,i)=>{const ci=(b.o||0)+a+i+1,id=b.id+'c'+ci;return{n:'الفصل '+ci+': '+c,ls:(LN[id]||[['الدرس الأول'],['الدرس الثاني'],['الدرس الثالث']]).map(([t,imp],j)=>({id:id+'l'+(j+1),n:t,imp}))}})};
const route=()=>{const [g,t,s,l]=location.hash.slice(1).split('-');if(!nm(G,g))return{};if(!nm(T,t))return{g};if(!subs(g,t).includes(s))return{g,t};return{g,t,s,l:l||''}};
const nt=t=>`<p class="nt">${t}</p>`;
const choice=(h,ic,t,d,s)=>`<button class="ch" data-h="${h}"${s?` data-s="${s}"`:''}><div class="lg">${svg(ic)}</div><h3>${t}</h3><p>${d}</p></button>`;
const sec=(n,t,b)=>`<section class="sc"><div class="sh"><span class="sn">${n}</span><h3>${t}</h3></div>${b}</section>`;

function head(r){const s=r.s;R.dataset.s=s||'';
$('#lab').hidden=s!='chem';$('#lg').innerHTML=svg(s||'home');$('#bn').textContent=s?S[s].w:'مدار العلوم';$('#bt').textContent=s?S[s].t:'المنصة العلمية للمرحلة الثانوية';
document.title=s?S[s].w+' | مدار العلوم':'مدار العلوم — المنصة العلمية للمرحلة الثانوية';
const cr=[['مدار العلوم','']];if(r.g)cr.push([nm(G,r.g),r.g]);if(r.t)cr.push([nm(T,r.t),r.g+'-'+r.t]);if(r.s)cr.push([S[r.s].n,[r.g,r.t,r.s].join('-')]);
$('#cr').innerHTML=cr.length<2?'':cr.map(([a,h],i)=>i==cr.length-1&&!r.l?`<b>${a}</b>`:`<button data-h="${h}">${a}</button>`).join('<i>‹</i>')}

function bookPanel(r){const b=bl(BOOKS[key(r)]),ttl=`كتاب ${bk(r).n} — ${nm(G,r.g)}`;
return `<aside class="bk"><div class="bh"><b>${ttl}</b><span><button class="btn" data-share data-t="${ttl}" data-u="${b.vw||''}" data-d="${b.dl||''}">مشاركة</button>${b.vw?`<a class="btn" href="${b.vw}" target="_blank" rel="noopener">فتح</a>`:''}</span></div>`+
(b.pv?`<iframe src="${b.pv}" title="${ttl}" loading="lazy"></iframe>`:`<div class="ph">${svg('book')}<h4>الكتاب المدرسي</h4><p>سيظهر ملف الـ PDF هنا فور إضافته.</p></div>`)+'</aside>'}

function wsView(r){const W=WS[key(r)]||[];if(!W.length)return'';return `<section class="sc"><div class="sh"><span class="sn">✎</span><h3>أوراق العمل</h3></div>`+W.map(w=>{const f=bl(w);return `<div class="ws"><a href="${f.vw}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none">${w.t}</a><div><a class="btn" href="${f.vw}" target="_blank" rel="noopener">فتح</a><button class="btn" data-share data-t="${w.t}" data-u="${f.vw}" data-d="${f.dl}">مشاركة</button></div></div>`}).join('')+'</section>'}
function listView(r){return mxOn(r)?mxList(r):listViewStd(r)}
function mxList(r){return `<div class="ttl"><h2>${S[r.s].w}</h2><p>${bk(r).n} — ${nm(G,r.g)} — ${nm(T,r.t)}</p></div><div class="sp">${bookPanel(r)}<div>`+wsView(r)+`<div class="mx"><div class="kx"><a class="btn" href="#/fix">معالجة الأخطاء</a></div>${MX().courseHtml(+r.g[1])}</div></div></div>`}
function listViewStd(r){return `<div class="ttl"><h2>${S[r.s].w}</h2><p>${bk(r).n} — ${nm(G,r.g)} — ${nm(T,r.t)}</p></div><div class="sp">${bookPanel(r)}<div>`+wsView(r)+nt('أسماء الدروس تُضاف تباعاً مع ملفات كل درس.')+
chapters(r).map(c=>`<details class="cp" open><summary>${c.n}<small>${c.ls.length} دروس</small></summary>`+c.ls.map(l=>`<button class="ls" data-h="${[r.g,r.t,r.s,l.id].join('-')}"><span>${l.n}</span>${l.imp?`<em>تحصيلي ${l.imp}%</em>`:'<em>قيد الإضافة</em>'}</button>`).join('')+'</details>').join('')+'</div></div>'}

function lessonView(r){const m=chapters(r).flatMap(c=>c.ls).find(l=>l.id==r.l);if(!m)return listView(r);
const D=LES[r.l]||{},imp=m.imp,lv=imp>=70?'عالية':imp>=45?'متوسطة':'منخفضة';
const ayn=sec(1,'منصة عين',`<p class="nt">تحتاج شرحاً إضافياً؟ شاهد الدرس كاملاً على منصة عين.</p>`+(D.ayn?`<a class="btn p" href="${D.ayn}" target="_blank" rel="noopener">افتح الشرح على منصة عين</a>`:'<span class="btn" aria-disabled="true">رابط الشرح قيد الإضافة</span>'));
const tah=sec(2,'أسئلة التحصيلي المتوقعة',(typeof imp=='number'?`<div>أهمية الدرس في التحصيلي: <b>${lv} (${imp}%)</b></div><div class="mt"><i style="width:${imp}%"></i></div>`:nt('نسبة الأهمية قيد التحديد.'))+
(D.tq&&D.tq.length?`<details class="dt"><summary class="btn p">عرض الأسئلة المتوقعة (${D.tq.length})</summary>`+D.tq.map(q=>`<details class="tq"><summary>${q.q}</summary><ul>${q.o.map(o=>`<li>${o}</li>`).join('')}</ul><b>الإجابة: ${q.o[q.a]}</b></details>`).join('')+'</details>':nt('الأسئلة قيد الإضافة.')));
const X=m.mid&&MX(),exp=X?sec(3,'شرح مبسط وشامل',X.lessonBody(m.mid)):sec(3,'شرح مبسط وشامل',D.ex&&D.ex.length?D.ex.map(([t,b])=>`<div class="st"><span class="sn">•</span><div><b>${t}</b><p>${b}</p></div></div>`).join(''):nt('الشرح قيد الإضافة.'));
const qz=X?sec(4,'اختبر نفسك',X.quizCard(m.mid)):sec(4,'اختبر نفسك','<div class="qz" id="qz"></div>');
const ws=sec(5,'أوراق العمل',D.ws&&D.ws.length?D.ws.map(w=>`<div class="ws"><span>${w.t}</span><div><a class="btn" href="${w.u}" target="_blank" rel="noopener">فتح</a><button class="btn" data-share data-t="${w.t}" data-u="${w.u}">مشاركة</button></div></div>`).join(''):nt('أوراق العمل قيد الإضافة.'));
return `<div class="sp">${bookPanel(r)}<div><div class="lh"><h2>${m.n}</h2><button class="btn" data-share data-t="${m.n}" data-u="">مشاركة الدرس</button></div>${ayn+tah+exp+qz+ws}</div></div>`}

function quiz(id){const Q=(LES[id]||{}).qz||[],box=$('#qz');if(!box)return;if(!Q.length){box.innerHTML=nt('الاختبار قيد الإضافة.');return}
let i=0,sc=0;const show=()=>{if(i>=Q.length){box.innerHTML=`<div class="res"><b>${sc} / ${Q.length}</b><p>${sc==Q.length?'أحسنت، أتقنت الدرس.':'راجع الشرح ثم أعد المحاولة.'}</p><button class="btn p" id="rt">إعادة الاختبار</button></div>`;$('#rt').onclick=()=>{i=0;sc=0;show()};return}
const q=Q[i];box.innerHTML=`<div class="qh">سؤال ${i+1} من ${Q.length}</div><div class="mt"><i style="width:${i/Q.length*100}%"></i></div><h4>${q.q}</h4>`+q.o.map((o,k)=>`<button class="opt" data-k="${k}">${o}</button>`).join('')+'<div id="fb"></div>';
box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;box.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.k==q.a)x.classList.add('ok')});if(k==q.a)sc++;else b.classList.add('no');
$('#fb').innerHTML=`<p class="fb">${q.e||''}</p><button class="btn p" id="nx">${i+1<Q.length?'السؤال التالي':'عرض النتيجة'}</button>`;$('#nx').onclick=()=>{i++;show()}})};show()}

const PX=$('#mx');
function enterPractice(){PX.hidden=false;$('#app').hidden=true}
function exitPractice(){PX.hidden=true;$('#app').hidden=false}
window.MadarHook=seg=>{const r=route();
if(seg[0]=='lesson'){exitPractice();const h=[r.g,r.t,'math',enc(seg[1])].join('-');location.hash.slice(1)==h?render():location.hash=h;return true}
if(!seg.length||seg[0]=='course'){exitPractice();render();return true}
enterPractice();return false};
$('#px-back').onclick=()=>{exitPractice();render()};
function render(){const r=route();head(r);let h;
if(r.s)h=r.l?lessonView(r):listView(r);
else if(r.t)h=`<div class="ttl"><h2>اختر المادة</h2><p>${nm(G,r.g)} — ${nm(T,r.t)}</p></div><div class="grid">`+subs(r.g,r.t).map(k=>choice([r.g,r.t,k].join('-'),k,S[k].w,bk({g:r.g,t:r.t,s:k}).n,k)).join('')+'</div>';
else if(r.g)h=`<div class="ttl"><h2>اختر الفصل الدراسي</h2><p>${nm(G,r.g)}</p></div><div class="grid">`+T.map(([i,n])=>choice(r.g+'-'+i,'home',n,subs(r.g,i).map(k=>S[k].n).join('، '))).join('')+'</div>';
else h='<section class="hero"><h1>مدار العلوم</h1><p>أربع مواد علمية في ثلاث مراحل، ومسار واحد واضح من الكتاب المدرسي إلى إتقان الدرس.</p></section><div class="grid">'+G.map(([i,n])=>choice(i,'book',n,'الرياضيات والكيمياء والفيزياء والأحياء')).join('')+'</div>';
exitPractice();$('#app').innerHTML=h;scrollTo(0,0);if(r.l)quiz(r.l);if(MX())$('#app').querySelectorAll('.mx').forEach(e=>MX().typeset(e))}

function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
async function copy(u){
try{await navigator.clipboard.writeText(u);toast('تم نسخ الرابط')}catch(e){const a=document.createElement('textarea');a.value=u;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('تم نسخ الرابط')}catch(_){toast(u)}a.remove()}}
function share(t,u,d){u=u||location.href;const e=encodeURIComponent,o=$('#so');
o.innerHTML='<button class="btn" data-a="cp">نسخ الرابط</button>'+(navigator.share?'<button class="btn" data-a="ns">مشاركة عبر التطبيقات…</button>':'')+`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${e(t+' '+u)}">واتساب</a><a class="btn" target="_blank" rel="noopener" href="https://t.me/share/url?url=${e(u)}&text=${e(t)}">تيليجرام</a>`+(d?`<a class="btn p" target="_blank" rel="noopener" href="${d}">تحميل PDF</a>`:'');
$('#st').textContent='مشاركة: '+t;$('#sh').showModal();
o.onclick=async x=>{const a=x.target.closest('[data-a]');if(!a)return;if(a.dataset.a=='cp'){await copy(u);$('#sh').close()}else{try{await navigator.share({title:t,url:u})}catch(_){}}}}
document.addEventListener('click',e=>{const h=e.target.closest('[data-h]');if(h){location.hash=h.dataset.h;return}const s=e.target.closest('[data-share]');if(s)share(s.dataset.t,s.dataset.u,s.dataset.d)});
$('#th').onclick=()=>{const d=R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;R.dataset.theme=d?'light':'dark';try{localStorage.setItem('mdr-th',R.dataset.theme)}catch(e){}};
try{const v=localStorage.getItem('mdr-th');if(v)R.dataset.theme=v}catch(e){}
$('#sx').onclick=()=>$('#sh').close();
addEventListener('hashchange',render);render();if(MX())MX().ready.then(render);

})();
