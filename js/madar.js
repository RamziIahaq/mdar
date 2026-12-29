(()=>{
const $=s=>document.querySelector(s),R=document.documentElement;
const IC={home:'<circle cx="12" cy="12" r="2.6"/><ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(-28 12 12)"/><circle cx="19.5" cy="7.2" r="1.3"/>',
math:'<path d="M12 3.5 21 20H3z"/><path d="M8 15h8"/><circle cx="12" cy="10.5" r="1.2"/>',
chem:'<path d="M9 3h6M10 3v6l-5.5 10a1.6 1.6 0 0 0 1.4 2.3h12.2a1.6 1.6 0 0 0 1.4-2.3L14 9V3M7.5 15h9"/>',
phys:'<circle cx="12" cy="12" r="1.7"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
bio:'<path d="M5 20C4.5 11 10 4.5 20 4c.5 9.5-5 15.5-15 16zM5 20l9-9"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>'};
/* أيقونات بكسل 7×7 */
const PIX={home:IC.home,book:IC.book,math:'<path d="M18 5H6l7 7-7 7h12"/>',
chem:'<path d="M9 3h6M10 3v6l-5 9.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>',
phys:'<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
bio:'<path d="M7 3c0 7 10 11 10 18M17 3c0 7-10 11-10 18M8.5 6h7M8.5 18h7M10 9.5h4M10 14.5h4"/>',
cup:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>'};
PIX.scope=PIX.chem;PIX.planet=PIX.bio;
const svg=k=>`<svg class="px" viewBox="0 0 24 24" aria-hidden="true">${PIX[k]||PIX.book}</svg>`;
/* رسومات العوالم: كل صف من البكسلات نص، و# بكسل ملوّن */
const ART={
phys:{rocket:'...#...|..###..|..#.#..|..###..|.#####.|##.#.##|..#.#..',planet:'.....##|..###.#|.#####.|#######|.#####.|#.###..|##.....',magnet:'##...##|##...##|.......|##...##|##...##|###.###|.#####.',atom:'.#####.|##...##|#.#.#.#|#..#..#|#.#.#.#|##...##|.#####.',star:'...#...|...#...|..###..|#######|..###..|...#...|...#...'},
math:{pi:'.......|#######|.#...#.|.#...#.|.#...#.|.#...#.|##...##',sigma:'#######|.#.....|..#....|...#...|..#....|.#.....|#######',ruler:'#......|##.....|#.#....|#..#...|#...#..|#....#.|#######',plus:'..###..|..###..|#######|#######|#######|..###..|..###..',root:'...####|...#...|...#...|...#...|#..#...|.#.#...|..#....'},
chem:{flask:'..###..|...#...|...#...|..#.#..|.#...#.|#######|#######',tube:'#####..|.#.#...|.#.#...|.#.#...|.###...|.###...|..#....',molecule:'##.....|##.....|..#....|...##..|...##.#|.....##|.....##',beaker:'#.....#|#######|#.....#|#.....#|#######|#######|.#####.',bubble:'..###..|.#...#.|#.#...#|#.....#|#.....#|.#...#.|..###..'},
bio:{dna:'#.....#|.#...#.|..###..|...#...|..###..|.#...#.|#.....#',leaf:'....###|..#####|.###.##|.##.###|##.###.|#.###..|#......',scope:'..##...|...##..|....##.|.#.##..|.#.....|.##..#.|#######',cell:'..###..|.#...#.|#..##.#|#.###.#|#..#..#|.#...#.|..###..',heart:'.##.##.|#######|#######|#######|.#####.|..###..|...#...'}};
const art=a=>`<svg class="px" viewBox="0 0 7 7" aria-hidden="true">${a.split('|').map((r,y)=>[...r].map((c,x)=>c=='#'?`<rect x="${x}" y="${y}" width="1" height="1"/>`:'').join('')).join('')}</svg>`;
const SAY={math:'دخلت عالم الأرقام والأشكال',phys:'انطلقت إلى فضاء الحركة والطاقة',chem:'أنت الآن داخل المختبر',bio:'استكشف أسرار الحياة'};
/* لوحة علوية + رسومات خلفية على الأطراف */
const scene=s=>`<div class="scene"><div class="row">${svg(s)}</div><p>${SAY[s]}</p><div class="floor"></div></div>`;
const decor=s=>s?Array.from({length:10},(_,i)=>`<span style="top:${8+Math.floor(i/2)*19}%;${i%2?'left':'right'}:${1+(i*3)%7}%;animation-delay:-${i*.7}s">${art(Object.values(ART[s])[i%5])}</span>`).join(''):'';
const done=()=>{try{return JSON.parse(localStorage.getItem('mdr-done'))||{}}catch(e){return{}}};
const S={math:{n:'الرياضيات',w:'عالم الخوارزمي',t:'دقّة الأرقام وجمال البرهان'},chem:{n:'الكيمياء',w:'مختبر جابر',t:'عالم جابر بن حيان: عناصر وتفاعلات'},phys:{n:'الفيزياء',w:'عالم ابن الهيثم',t:'الضوء والحركة والطاقة'},bio:{n:'الأحياء',w:'عالم ابن سينا',t:'نظام الحياة بتفاصيله'}};
const CH={math:{n:'محمد الحربي',u:''},phys:{n:'أحمد الحربي',u:''},chem:{n:'أحمد الحربي',u:''},bio:{n:'محمد زيادة',u:''}};
const G=[['g1','أولى ثانوي'],['g2','ثاني ثانوي'],['g3','ثالث ثانوي']],T=[['t1','الفصل الأول'],['t2','الفصل الثاني']];
/* المقررات: ts = الترمات التي يُدرَّس فيها الكتاب، o = عدد فصول الكتب السابقة (لترقيم الفصول) */
const BK=[
{id:'m11',s:'math',g:'g1',ts:['t1'],n:'رياضيات 1-1',ch:['التبرير والبرهان','التوازي والتعامد','المثلثات المتطابقة','العلاقات في المثلث']},
{id:'m12',s:'math',g:'g1',ts:['t2'],o:4,n:'رياضيات 1-2',ch:['الأشكال الرباعية','التشابه','التحويلات الهندسية والتماثل','الدائرة']},
{id:'c1',s:'chem',g:'g1',ts:['t1'],n:'كيمياء 1',ch:["مقدمة في علم الكيمياء", "المادة: الخواص والتغيرات", "تركيب الذرة", "التفاعلات الكيميائية", "المول"]},
{id:'b1',s:'bio',g:'g1',ts:['t1'],n:'أحياء 1',ch:["دراسة الحياة", "تنظيم تنوع الحياة", "البكتيريا والفيروسات", "الطلائعيات", "الفطريات", "مدخل إلى الحيوانات", "الديدان والرخويات", "المفصليات", "شوكيات الجلد واللافقاريات الحبليات"]},
{id:'e1',s:'bio',g:'g1',ts:['t2'],n:'علم البيئة',ch:["مبادئ علم البيئة", "المجتمعات والمناطق الحيوية والأنظمة البيئية", "علم بيئة الجماعات الحيوية", "التنوع الحيوي والمحافظة عليه"]},
{id:'p1',s:'phys',g:'g1',ts:['t2'],n:'فيزياء 1',ch:['مدخل إلى علم الفيزياء','تمثيل الحركة','الحركة المتسارعة','القوى في بُعد واحد','القوى في بُعدين','الحركة في بُعدين']},
{id:'m21',s:'math',g:'g2',ts:['t1'],n:'رياضيات 2-1',ch:['الدوال والمتباينات','المصفوفات','كثيرات الحدود ودوالها','العلاقات والدوال العكسية والجذرية']},
{id:'m22',s:'math',g:'g2',ts:['t2'],o:4,n:'رياضيات 2-2',ch:['العلاقات والدوال النسبية','المتتابعات والمتسلسلات','الاحتمالات','حساب المثلثات']},
{id:'p2',s:'phys',g:'g2',ts:['t1'],n:'فيزياء 2',ch:['الجاذبية','الحركة الدورانية','الزخم وحفظه','الشغل والطاقة والآلات البسيطة','الطاقة وحفظها','الطاقة الحرارية']},
{id:'c2',s:'chem',g:'g2',ts:['t1','t2'],h:4,n:'كيمياء 2',ch:["الصيغ والحسابات الكيميائية", "الإلكترونات في الذرات", "الجدول الدوري والتدرج في خواص العناصر", "المركبات الأيونية والفلزات", "الروابط التساهمية", "حالات المادة", "الطاقة والتغيرات الكيميائية", "الهيدروكربونات ومشتقاتها", "سرعة التفاعل والاتزان"]},
{id:'b2',s:'bio',g:'g2',ts:['t1','t2'],h:4,n:'أحياء 2',ch:["الأسماك والبرمائيات", "الزواحف والطيور", "الثدييات", "الجهاز الهيكلي والجهاز العضلي", "الجهاز العصبي", "أجهزة الدوران والتنفس والإخراج", "جهازا الهضم والغدد الصم", "جهازا التكاثر والنمو في الإنسان", "جهاز المناعة"]},
{id:'m31',s:'math',g:'g3',ts:['t1'],n:'رياضيات 3-1',ch:['تحليل الدوال','العلاقات والدوال الأسية واللوغاريتمية','المتطابقات والمعادلات المثلثية','القطوع المخروطية']},
{id:'m32',s:'math',g:'g3',ts:['t2'],o:4,n:'رياضيات 3-2',ch:['المتجهات','الإحداثيات القطبية والأعداد المركبة','الاحتمال والإحصاء','النهايات والاشتقاق']},
{id:'p3',s:'phys',g:'g3',ts:['t1','t2'],n:'فيزياء 3',h:9,ch:['حالات المادة','الاهتزازات والموجات','الصوت','أساسيات الضوء','الانعكاس والمرايا','الانكسار والعدسات','التداخل والحيود','الكهرباء الساكنة','المجالات الكهربائية','الكهرباء التيارية','دوائر التوالي والتوازي الكهربائية','المجالات المغناطيسية','الحث الكهرومغناطيسي','الكهرومغناطيسية','نظرية الكم','الذرة','إلكترونيات الحالة الصلبة','الفيزياء النووية']},
{id:'c3',s:'chem',g:'g3',ts:['t1'],n:'كيمياء 3',ch:["المخاليط والمحاليل", "الأحماض والقواعد", "تفاعلات الأكسدة والاختزال", "الكيمياء الكهربائية", "المركبات العضوية الحيوية"]}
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
sheets('g1|t1|chem',[{t:'أوراق عمل الكيمياء — الجزء الأول',drive:'1iYz2CLid0rcl4FidkTw3AsQnukRfbItw'},{t:'أوراق عمل الكيمياء — الجزء الثاني',drive:'1Qy-6sEVhXqEplEz-iJmULRAs945AZ-H_'}]);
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
LN['p2c1']=[['1-1 حركة الكواكب والجاذبية'],['1-2 استخدام قانون الجذب الكوني']];
LN['p2c2']=[['2-1 وصف الحركة الدورانية'],['2-2 ديناميكا الحركة الدورانية'],['2-3 الاتزان']];
LN['p2c3']=[['3-1 الدفع والزخم'],['3-2 حفظ الزخم']];
LN['p2c4']=[['4-1 الطاقة والشغل'],['4-2 الآلات']];
LN['p2c5']=[['5-1 الأشكال المتعددة للطاقة'],['5-2 حفظ الطاقة']];
LN['p2c6']=[['6-1 درجة الحرارة والطاقة الحرارية'],['6-2 تغيرات حالة المادة وقوانين الديناميكا الحرارية']];
LN['p3c1']=[['1-1 خصائص الموائع'],['1-2 القوى داخل السوائل'],['1-3 الموائع الساكنة والموائع المتحركة'],['1-4 المواد الصلبة']];
LN['p3c2']=[['2-1 الحركة الدورية'],['2-2 خصائص الموجات'],['2-3 سلوك الموجات']];
LN['p3c3']=[['3-1 خصائص الصوت والكشف عنه'],['3-2 الرنين في الأعمدة الهوائية والأوتار']];
LN['p3c4']=[['4-1 الاستضاءة'],['4-2 الطبيعة الموجية للضوء']];
LN['p3c5']=[['5-1 الانعكاس عن المرايا المستوية'],['5-2 المرايا الكروية']];
LN['p3c6']=[['6-1 انكسار الضوء'],['6-2 العدسات المحدبة والمقعرة'],['6-3 تطبيقات العدسات']];
LN['p3c7']=[['7-1 التداخل'],['7-2 الحيود']];
LN['p3c8']=[['8-1 الشحنة الكهربائية'],['8-2 القوة الكهربائية']];
LN['p3c9']=[['9-1 توليد المجالات الكهربائية وقياسها'],['9-2 تطبيقات المجالات الكهربائية']];
LN['p3c10']=[['1-1 التيار الكهربائي والدوائر الكهربائية'],['1-2 استخدام الطاقة الكهربائية']];
LN['p3c11']=[['2-1 الدوائر الكهربائية البسيطة'],['2-2 تطبيقات الدوائر الكهربائية']];
LN['p3c12']=[['3-1 المغانط: الدائمة والمؤقتة'],['3-2 القوى الناتجة عن المجالات المغناطيسية']];
LN['p3c13']=[['4-1 التيار الكهربائي الناتج عن تغير المجالات المغناطيسية'],['4-2 تغير المجالات المغناطيسية يولد قوة دافعة كهربائية حثية']];
LN['p3c14']=[['5-1 تفاعلات المجالات الكهربائية والمغناطيسية والمادة'],['5-2 المجالات الكهربائية والمغناطيسية في الفضاء']];
LN['p3c15']=[['6-1 النموذج الجسيمي للموجات'],['6-2 موجات المادة']];
LN['p3c16']=[['7-1 نموذج بور الذري'],['7-2 النموذج الكمي للذرة']];
LN['p3c17']=[['8-1 التوصيل الكهربائي في المواد الصلبة'],['8-2 الأدوات الإلكترونية']];
LN['p3c18']=[['9-1 النواة'],['9-2 الاضمحلال النووي والتفاعلات النووية'],['9-3 وحدات بناء المادة']];
LN['m12c8']=[['8-1 الدائرة ومحيطها'],['8-2 قياس الزوايا والأقواس'],['8-3 الأقواس والأوتار'],['8-4 الزوايا المحيطية'],['8-5 المماسات'],['8-6 القاطع والمماس وقياسات الزوايا'],['8-7 قطع مستقيمة خاصة في الدائرة'],['8-8 معادلة الدائرة']];
LN['m21c1']=[['1-1 خصائص الأعداد الحقيقية'],['1-2 العلاقات والدوال'],['1-3 دوال خاصة'],['1-4 تمثيل المتباينات الخطية ومتباينات القيمة المطلقة بيانياً'],['1-5 حل أنظمة المتباينات الخطية بيانياً'],['1-6 البرمجة الخطية والحل الأمثل']];
LN['m21c2']=[['2-1 مقدمة في المصفوفات'],['2-2 العمليات على المصفوفات'],['2-3 ضرب المصفوفات'],['2-4 المحددات وقاعدة كرامر'],['2-5 النظير الضربي للمصفوفة وأنظمة المعادلات الخطية']];
LN['m21c3']=[['3-1 الأعداد المركبة'],['3-2 القانون العام والمميز'],['3-3 العمليات على كثيرات الحدود'],['3-4 قسمة كثيرات الحدود'],['3-5 دوال كثيرات الحدود'],['3-6 حل معادلات كثيرات الحدود'],['3-7 نظريتا الباقي والعوامل'],['3-8 الجذور والأصفار']];
LN['m21c4']=[['4-1 العمليات على الدوال'],['4-2 العلاقات والدوال العكسية'],['4-3 دوال ومتباينات الجذر التربيعي'],['4-4 الجذر النوني'],['4-5 العمليات على العبارات الجذرية'],['4-6 الأسس النسبية'],['4-7 حل المعادلات والمتباينات الجذرية']];
LN['m22c5']=[['5-1 ضرب العبارات النسبية وقسمتها'],['5-2 جمع العبارات النسبية وطرحها'],['5-3 تمثيل دوال المقلوب بيانياً'],['5-4 تمثيل الدوال النسبية بيانياً'],['5-5 دوال التغير'],['5-6 حل المعادلات والمتباينات النسبية']];
LN['m22c6']=[['6-1 المتتابعات بوصفها دوال'],['6-2 المتتابعات والمتسلسلات الحسابية'],['6-3 المتتابعات والمتسلسلات الهندسية'],['6-4 المتسلسلات الهندسية اللانهائية'],['6-5 نظرية ذات الحدين'],['6-6 البرهان باستعمال مبدأ الاستقراء الرياضي']];
LN['m22c7']=[['7-1 تمثيل فضاء العينة'],['7-2 الاحتمال باستعمال التباديل والتوافيق'],['7-3 الاحتمال الهندسي'],['7-4 احتمالات الحوادث المستقلة والحوادث غير المستقلة'],['7-5 احتمالات الحوادث المتنافية']];
LN['m22c8']=[['8-1 الدوال المثلثية في المثلثات القائمة الزاوية'],['8-2 الزوايا وقياساتها'],['8-3 الدوال المثلثية للزوايا'],['8-4 قانون الجيوب'],['8-5 قانون جيوب التمام'],['8-6 الدوال الدائرية'],['8-7 تمثيل الدوال المثلثية بيانياً'],['8-8 الدوال المثلثية العكسية']];
LN['m31c1']=[['1-1 الدوال'],['1-2 تحليل التمثيلات البيانية للدوال والعلاقات'],['1-3 الاتصال والنهايات'],['1-4 القيم القصوى ومتوسط معدل التغير'],['1-5 الدوال الرئيسية (الأم) والتحويلات الهندسية'],['1-6 العمليات على الدوال وتركيب دالتين'],['1-7 العلاقات والدوال العكسية']];
LN['m31c2']=[['2-1 الدوال الأسية'],['2-2 حل المعادلات والمتباينات الأسية'],['2-3 اللوغاريتمات والدوال اللوغاريتمية'],['2-4 خصائص اللوغاريتمات'],['2-5 حل المعادلات والمتباينات اللوغاريتمية'],['2-6 اللوغاريتمات العشرية']];
LN['m31c3']=[['3-1 المتطابقات المثلثية'],['3-2 إثبات صحة المتطابقات المثلثية'],['3-3 المتطابقات المثلثية لمجموع زاويتين والفرق بينهما'],['3-4 المتطابقات المثلثية لضعف الزاوية ونصفها'],['3-5 حل المعادلات المثلثية']];
LN['m31c4']=[['4-1 القطوع المكافئة'],['4-2 القطوع الناقصة والدوائر'],['4-3 القطوع الزائدة'],['4-4 تحديد أنواع القطوع المخروطية']];
LN['m32c5']=[['5-1 مقدمة في المتجهات'],['5-2 المتجهات في المستوى الإحداثي'],['5-3 الضرب الداخلي'],['5-4 المتجهات في الفضاء الثلاثي الأبعاد'],['5-5 الضرب الداخلي والضرب الاتجاهي للمتجهات في الفضاء']];
LN['m32c6']=[['6-1 الإحداثيات القطبية'],['6-2 الصورة القطبية والصورة الديكارتية للمعادلات'],['6-3 الأعداد المركبة ونظرية ديموافر']];
LN['m32c7']=[['7-1 الدراسات التجريبية والمسحية والقائمة على الملاحظة'],['7-2 التحليل الإحصائي'],['7-3 الاحتمال المشروط'],['7-4 الاحتمال والتوزيعات الاحتمالية'],['7-5 التوزيع الطبيعي'],['7-6 التوزيعات ذات الحدين']];
LN['m32c8']=[['8-1 تقدير النهايات بيانياً'],['8-2 حساب النهايات جبرياً'],['8-3 المماس والسرعة المتجهة'],['8-4 المشتقات'],['8-5 المساحة تحت المنحنى والتكامل'],['8-6 النظرية الأساسية في التفاضل والتكامل']];
lesson('m32c6l3',{ayn:'',
tq:[{q:'ما قيمة <span class="m">i¹⁰</span>؟',o:['1','−1','i','−i'],a:1},{q:'مرافق العدد <span class="m">3 − 4i</span> هو:',o:['3 + 4i','−3 + 4i','−3 − 4i','4 − 3i'],a:0}],
ex:[['الوحدة التخيلية','نعرّف <span class="m">i = √(−1)</span>، ومنها <span class="m">i² = −1</span>. هذه هي اللبنة التي تسمح لنا بحل معادلات لا حل لها في الأعداد الحقيقية.'],
['الشكل العام','كل عدد مركب يُكتب <span class="m">z = a + bi</span>؛ العدد a هو الجزء الحقيقي، والعدد b هو الجزء التخيلي.'],
['قوى i تتكرر كل أربع','i¹ = i، i² = −1، i³ = −i، i⁴ = 1 ثم تعيد الدورة. لحساب iⁿ اقسم n على 4 وخذ الباقي.'],
['المرافق','مرافق <span class="m">a + bi</span> هو <span class="m">a − bi</span>، وحاصل ضربهما <span class="m">a² + b²</span> عدد حقيقي دائماً.']],
qz:[{q:'ما قيمة <span class="m">i²</span>؟',o:['1','−1','i','−i'],a:1,e:'لأن i هو الجذر التربيعي لـ −1، فمربعه −1.'},
{q:'ما قيمة <span class="m">i⁷</span>؟',o:['i','−i','1','−1'],a:1,e:'7 ÷ 4 باقيها 3، و i³ = −i.'},
{q:'ناتج <span class="m">(3 + 2i) + (1 − 5i)</span> يساوي:',o:['4 − 3i','4 + 7i','2 + 7i','4 − 7i'],a:0,e:'نجمع الحقيقي مع الحقيقي (4) والتخيلي مع التخيلي (−3i).'}],
ws:[]});
/* بنك أسئلة الفيزياء: يُضاف إلى «أسئلة التحصيلي المتوقعة» في كل درس */
for(const [id,a] of Object.entries(window.PHYS_BANK||{}))LES[id]={...LES[id],tq:[...((LES[id]||{}).tq||[]),...a]};
/* مصادر التحصيلي: ضع في u رابطاً رسمياً (أو مأذوناً به) فيظهر زر «فتح» */
const SRC=[{t:'كتاب ناصر عبدالكريم للتحصيلي',u:''}];
const srcBox=()=>'<p class="nt"><b>مصادر التحصيلي</b></p>'+SRC.map(x=>`<div class="ws"><span>${x.t}</span><div>${x.u?`<a class="btn" href="${x.u}" target="_blank" rel="noopener">فتح</a>`:''}</div></div>`).join('');
/* ===== نهاية قاعدة المحتوى ===== */

LN['b1c1']=[["مدخل إلى علم الأحياء"], ["طبيعة العلم وطرائقه"]];
LN['b1c2']=[["تاريخ التصنيف"], ["التصنيف الحديث"]];
LN['b1c3']=[["البكتيريا"], ["الفيروسات والبريونات"]];
LN['b1c4']=[["مدخل إلى الطلائعيات"], ["تنوع الطلائعيات"]];
LN['b1c5']=[["مدخل إلى الفطريات"], ["تنوع الفطريات وبيئتها"]];
LN['b1c6']=[["خصائص الحيوانات"], ["مستويات بناء جسم الحيوان"], ["الإسفنجيات واللاسعات"]];
LN['b1c7']=[["الديدان المفلطحة"], ["الديدان الأسطوانية والدوارات"], ["الرخويات"], ["الديدان الحلقية"]];
LN['b1c8']=[["خصائص المفصليات"], ["تنوع المفصليات"], ["الحشرات وأشباهها"]];
LN['b1c9']=[["خصائص شوكيات الجلد"], ["تنوع شوكيات الجلد"], ["اللافقاريات الحبلية"]];
LN['e1c1']=[["المخلوقات الحية وعلاقاتها المتبادلة"], ["انتقال الطاقة في النظام البيئي"], ["تدوير المواد"]];
LN['e1c2']=[["علم بيئة المجتمعات الحيوية"], ["المناطق الحيوية البرية"], ["الأنظمة البيئية المائية"]];
LN['e1c3']=[["ديناميكية الجماعة الحيوية"], ["الجماعة البشرية (السكانية)"]];
LN['e1c4']=[["التنوع الحيوي"], ["أخطار تواجه التنوع الحيوي"], ["المحافظة على التنوع الحيوي"]];
LN['b2c1']=[["الأسماك"], ["البرمائيات"]];
LN['b2c2']=[["الزواحف"], ["الطيور"]];
LN['b2c3']=[["خصائص الثدييات"], ["تنوع الثدييات"]];
LN['b2c4']=[["الجهاز الهيكلي"], ["الجهاز العضلي"]];
LN['b2c5']=[["تركيب الجهاز العصبي"], ["تنظيم الجهاز العصبي"], ["تأثير العقاقير"]];
LN['b2c6']=[["جهاز الدوران"], ["الجهاز التنفسي"], ["الجهاز الإخراجي"]];
LN['b2c7']=[["الجهاز الهضمي"], ["التغذية"], ["جهاز الغدد الصم"]];
LN['b2c8']=[["جهازا التكاثر في الإنسان"], ["مراحل نمو الجنين قبل الولادة"]];
LN['b2c9']=[["جهاز المناعة"]];
LN['c1c1']=[["قصة مادتين"], ["الكيمياء والمادة"], ["الطرائق العلمية"], ["البحث العلمي"]];
LN['c1c2']=[["خواص المادة"], ["تغيرات المادة"], ["المخاليط"], ["العناصر والمركبات"]];
LN['c1c3']=[["الأفكار القديمة للمادة"], ["تعريف الذرة"], ["كيف تختلف الذرات"], ["الأنوية غير المستقرة والتحلل الإشعاعي"]];
LN['c1c4']=[["التفاعلات والمعادلات"], ["تصنيف التفاعلات الكيميائية"], ["التفاعلات في المحاليل المائية"]];
LN['c1c5']=[["قياس المادة – المول"], ["الكتلة والمول"], ["مولات المركبات وحساب الكتلة المولية"]];
LN['c2c1']=[["الصيغة الأولية والصيغة الجزيئية"], ["صيغ الأملاح المائية"], ["المقصود بالحسابات الكيميائية"], ["حسابات المعادلات الكيميائية"], ["المادة المحددة للتفاعل"], ["نسبة المردود المئوية"]];
LN['c2c2']=[["الضوء وطاقة الكم"], ["نظرية الكم والذرة"], ["التوزيع الإلكتروني"]];
LN['c2c3']=[["تطور الجدول الدوري الحديث"], ["تصنيف العناصر"], ["تدرج خواص العناصر"]];
LN['c2c4']=[["تكون الأيون"], ["الروابط الأيونية والمركبات الأيونية"], ["صيغ المركبات الأيونية وأسماؤها"], ["الروابط الفلزية وخواص الفلزات"]];
LN['c2c5']=[["الرابطة التساهمية"], ["تسمية الجزيئات"], ["التراكيب الجزيئية"], ["أشكال الجزيئات"], ["الكهروسالبية والقطبية"]];
LN['c2c6']=[["الغازات"], ["قوى التجاذب"], ["المواد السائلة والمواد الصلبة"], ["تغيرات الحالة الفيزيائية"]];
LN['c2c7']=[["الطاقة"], ["الحرارة"], ["المعادلات الكيميائية الحرارية"], ["حساب التغير في المحتوى الحراري (قانون هس)"]];
LN['c3c1']=[["أنواع المخاليط"], ["تركيز المحلول"], ["العوامل المؤثرة في الذوبان"], ["الخواص الجامعة للمحاليل"]];
LN['c3c2']=[["مقدمة في الأحماض والقواعد"], ["قوة الأحماض والقواعد"], ["أيونات الهيدروجين والرقم الهيدروجيني"], ["التعادل"]];
LN['c3c3']=[["الأكسدة والاختزال"], ["وزن معادلات الأكسدة والاختزال"]];
LN['c3c4']=[["الخلايا الجلفانية"], ["البطاريات"], ["التحليل الكهربائي"]];
const key=r=>[r.g,r.t,r.s].join('|');
/* ===== عالم الخوارزمي: دمج موقع الرياضيات ===== */
const MX=()=>window.MathApp,enc=id=>String(id).replace(/-/g,'x'),dec=id=>String(id).replace(/x/g,'-');
const mg=r=>r.t=='t2'&&r.g!='g3'?+r.g[1]+3:+r.g[1];
const mxOn=r=>r.s=='math'&&(r.t=='t1'||r.g!='g3')&&MX()&&MX().has(mg(r));
function mxChapters(r){if(!mxOn(r))return null;return MX().chapters(mg(r)).map(c=>({n:'الفصل '+c.n+': '+c.title,ls:c.lessons.map(l=>({id:enc(l.id),mid:l.ready?l.id:null,n:l.title}))}))}
const chapters=r=>{if(CUR[key(r)])return CUR[key(r)];const mc=mxChapters(r);if(mc)return mc;const b=bk(r),n=b.ch.length;let a=0,z=n;if(b.ts.length>1){const h=b.h||Math.ceil(n/2);if(r.t==b.ts[0])z=h;else a=h}
return b.ch.slice(a,z).map((c,i)=>{const ci=(b.o||0)+a+i+1,id=b.id+'c'+ci;return{n:'الفصل '+(b.h?i+1:ci)+': '+c,ls:(LN[id]||[['الدرس الأول'],['الدرس الثاني'],['الدرس الثالث']]).map(([t,imp],j)=>({id:id+'l'+(j+1),n:t,imp}))}})};
const route=()=>{const [g,t,s,l]=location.hash.slice(1).split('-');if(!nm(G,g))return{};if(!nm(T,t))return{g};if(!subs(g,t).includes(s))return{g,t};return{g,t,s,l:l||''}};
const nt=t=>`<p class="nt">${t}</p>`;
const choice=(h,ic,t,d,s)=>`<button class="ch" data-h="${h}"${s?` data-s="${s}"`:''}><div class="lg">${svg(ic)}</div><h3>${t}</h3><p>${d}</p></button>`;
const sec=(n,t,b)=>`<section class="sc"><div class="sh"><span class="sn">${n}</span><h3>${t}</h3></div>${b}</section>`;

function head(r){const s=r.s;R.dataset.s=s||'';document.body.dataset.world=s||'home';$('#fx').innerHTML=decor(s);
$('#lab').hidden=s!='chem';$('#biolab').hidden=s!='bio';$('#lg').innerHTML=svg(s||'home');$('#bn').textContent=s?S[s].w:'مدار العلوم';$('#bt').textContent=s?S[s].t:'المنصة العلمية للمرحلة الثانوية';
document.title=s?S[s].w+' | مدار العلوم':'مدار العلوم — المنصة العلمية للمرحلة الثانوية';
const cr=[['مدار العلوم','']];if(r.g)cr.push([nm(G,r.g),r.g]);if(r.t)cr.push([nm(T,r.t),r.g+'-'+r.t]);if(r.s)cr.push([S[r.s].n,[r.g,r.t,r.s].join('-')]);
$('#cr').innerHTML=cr.length<2?'':cr.map(([a,h],i)=>i==cr.length-1&&!r.l?`<b>${a}</b>`:`<button data-h="${h}">${a}</button>`).join('<i>‹</i>')}

function bookPanel(r){const b=bl(BOOKS[key(r)]),ttl=`كتاب ${bk(r).n} — ${nm(G,r.g)}`;
return `<aside class="bk"><div class="bh"><b>${ttl}</b><span><button class="btn" data-share data-t="${ttl}" data-u="${b.vw||''}" data-d="${b.dl||''}">مشاركة</button>${b.vw?`<a class="btn" href="${b.vw}" target="_blank" rel="noopener">فتح</a>`:''}</span></div>`+
(b.pv?`<iframe src="${b.pv}" title="${ttl}" loading="lazy"></iframe>`:`<div class="ph">${svg('book')}<h4>الكتاب المدرسي</h4><p>سيظهر ملف الـ PDF هنا فور إضافته.</p></div>`)+'</aside>'}

function wsView(r){const W=WS[key(r)]||[];if(!W.length)return'';return `<section class="sc"><div class="sh"><span class="sn">✎</span><h3>أوراق العمل</h3></div>`+W.map(w=>{const f=bl(w);return `<div class="ws"><a href="${f.vw}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none">${w.t}</a><div><a class="btn" href="${f.vw}" target="_blank" rel="noopener">فتح</a><button class="btn" data-share data-t="${w.t}" data-u="${f.vw}" data-d="${f.dl}">مشاركة</button><button class="btn" data-view="${w.drive||''}" aria-expanded="false">عرض هنا</button><a class="btn p" href="${f.dl}" target="_blank" rel="noopener">تنزيل للطباعة</a></div></div>`}).join('')+'</section>'}
function listView(r){return mxOn(r)?mxList(r):listViewStd(r)}
function mxList(r){return `<div class="ttl"><h2>${S[r.s].w}</h2><p>${bk(r).n} — ${nm(G,r.g)} — ${nm(T,r.t)}</p></div><div class="sp">${bookPanel(r)}<div>`+wsView(r)+`<div class="mx"><div class="kx"><a class="btn" href="#/fix">معالجة الأخطاء</a></div>${MX().courseHtml(mg(r))}</div></div></div>`}
function listViewStd(r){return `<div class="ttl"><h2>${S[r.s].w}</h2><p>${bk(r).n} — ${nm(G,r.g)} — ${nm(T,r.t)}</p></div><div class="sp">${bookPanel(r)}<div>`+wsView(r)+nt('أسماء الدروس تُضاف تباعاً مع ملفات كل درس.')+
chapters(r).map(c=>`<details class="cp" open><summary>${c.n}<small>${c.ls.length} دروس</small></summary>`+c.ls.map(l=>`<button class="ls" data-h="${[r.g,r.t,r.s,l.id].join('-')}"><span>${l.n}</span>${done()[l.id]?'<em>مكتمل</em>':LES[l.id]?'<em>متاح</em>':''}${l.imp?`<em>تحصيلي ${l.imp}%</em>`:'<em>قيد الإضافة</em>'}</button>`).join('')+'</details>').join('')+'</div></div>'}

/* رابط المشاهدة الاحتياطي من رابط التضمين */
const ytWatch=src=>{const u=new URL(src),id=u.pathname.split('/').pop(),list=u.searchParams.get('list'),s=u.searchParams.get('start');
return id=='videoseries'?'https://www.youtube.com/playlist?list='+list:'https://www.youtube.com/watch?v='+id+(list?'&list='+list:'')+(s?'&t='+s+'s':'')};
const player=(src,n)=>{if(!src)return'';const w=ytWatch(src),id=(src.match(/embed\/([\w-]{11})(\?|$)/)||[])[1],web=/^https?:$/.test(location.protocol);
const view=web?`<div class="frame"><iframe src="${src}" title="شرح: ${n}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`
:`<p class="warn" role="alert">يوتيوب يمنع تشغيل الفيديو عند فتح الملف مباشرة، يرجى تشغيل الموقع عبر Live Server أو استضافة ويب ليعمل المشغّل.</p><a class="frame poster" href="${w}" target="_blank" rel="noopener" aria-label="مشاهدة ${n} على يوتيوب">${id&&id!='videoseries'?`<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="">`:''}<b></b></a>`;
return `<div class="player">${view}<div class="pbtns">${web?'<button class="btn" data-cine aria-pressed="false">وضع السينما</button>':''}<a class="btn p" href="${w}" target="_blank" rel="noopener">مشاهدة الدرس مباشرة على يوتيوب</a></div></div>`};
/* درس بأجزاء: أزرار تبدّل الفيديو داخل نفس المشغّل */
const PN=['الأول','الثاني','الثالث','الرابع'];
const lessonVideo=(list,n)=>{const all=list.map(ytEmbed),s=all.filter(Boolean);if(all.length<2)return player(s[0],n);if(!s.length)return'';
return `<div class="vbox"><div class="parts">${s.map((x,i,a,k=all.indexOf(x))=>`<button class="btn${i?'':' p'}" data-src="${x}" data-name="${n}" aria-pressed="${!i}">الجزء ${PN[k]}</button>`).join('')}</div>${player(s[0],n)}</div>`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-src]');if(!b)return;const v=b.closest('.vbox'),old=v.querySelector('.player'),on=old.classList.contains('cine');
old.outerHTML=player(b.dataset.src,b.dataset.name);if(on)document.body.classList.remove('noscroll');
v.querySelectorAll('[data-src]').forEach(x=>{x.classList.toggle('p',x==b);x.setAttribute('aria-pressed',x==b)})});
/* ليفل إتقان الدرس: أفضل نتيجة محفوظة في هذا الجهاز */
const LV=()=>{try{return JSON.parse(localStorage.getItem('mdr-lv'))||{}}catch(e){return{}}};
function lessonPct(){const r=route();if(!r.l)return 0;const k=r.g+'|'+r.l,all=LV(),m=chapters(r).flatMap(x=>x.ls).find(x=>x.id==r.l);
let p=all[k]||0;const q=document.querySelectorAll('#app .tq');
if(q.length)p=Math.max(p,Math.round([...q].filter(x=>x.querySelector('.opt.ok')&&!x.querySelector('.opt.no')).length/q.length*100));
if(mxOn(r)&&m&&m.mid)p=Math.max(p,MX().score(m.mid));
const res=(document.querySelector('#app .res b')||{}).textContent,n=res&&res.match(/\d+/g);if(n&&n.length>1)p=Math.max(p,Math.round(Math.min(n[0],n[1])/Math.max(n[0],n[1])*100));
if(p>(all[k]||0)){all[k]=p;try{localStorage.setItem('mdr-lv',JSON.stringify(all))}catch(e){}}return p}
function paintLv(){const b=document.getElementById('lvl');if(!b)return;const p=lessonPct(),n=1+Math.floor(p/25);
b.querySelector('b').textContent='LVL '+n;b.querySelector('span').textContent=['مبتدئ','متعلّم','متمكّن','متقدّم','متقن'][n-1]+' • إتقان '+p+'%';
b.querySelectorAll('i').forEach((x,j)=>x.classList.toggle('on',j<Math.round(p/10)))}
const lvBox='<div class="lvl" id="lvl" aria-live="polite"><b></b><div>'+'<i></i>'.repeat(10)+'</div><span></span></div>';
document.addEventListener('click',e=>{const c=e.target.closest('[data-cine]');if(c){const on=c.closest('.player').classList.toggle('cine');c.textContent=on?'إغلاق وضع السينما':'وضع السينما';c.setAttribute('aria-pressed',on);document.body.classList.toggle('noscroll',on)}setTimeout(paintLv,60)});
document.addEventListener('keydown',e=>{if(e.key=='Escape')document.querySelector('.cine [data-cine]')?.click()});
/* نسبة إنجاز المرحلة: متوسط إتقان دروسها كلها */
function gradePct(g){const all=LV();let n=0,s=0;for(const [t] of T)for(const sub of subs(g,t))for(const c of chapters({g,t,s:sub}))for(const l of c.ls){n++;s+=all[g+'|'+l.id]||0}return n?Math.round(s/n):0}
const gbar=g=>{const p=gradePct(g);return `<span class="gbar"><i style="width:${p}%"></i></span><span class="gtx">الإنجاز ${p}%</span>`};
const homeScene=()=>`<div class="sky" aria-hidden="true"><span class="fly">${art(ART.phys.rocket)}</span>${[['math','pi'],['chem','flask'],['phys','atom'],['bio','dna']].map(([s,k],i)=>`<span class="orb ${s}" style="animation-delay:-${i*.8}s">${svg(s)}</span>`).join('')}<span class="tw">${art(ART.phys.star).repeat(3)}</span></div>`;
function lessonView(r){const m=chapters(r).flatMap(c=>c.ls).find(l=>l.id==r.l);if(!m)return listView(r);
const D=LES[r.l]||{},imp=m.imp,lv=imp>=70?'عالية':imp>=45?'متوسطة':'منخفضة';
const c=r.s=='bio'&&/^b2c(5l[23]|[6-9]l)/.test(r.l)?{n:'أحمد سكول',u:''}:CH[r.s],url=D.ayn||c.u,at=chapters(r).flatMap(x=>x.ls).findIndex(x=>x.id==r.l),raw=D.video||((window.VIDEOS||{})[key(r)]||'').split(/\s+/)[at],ayn=sec(1,'قناة '+c.n,lessonVideo(D.video?[D.video]:(window.PARTS||{})[r.l]||[raw||url],m.n)+`<p class="nt">تحتاج شرحاً إضافياً؟ شاهد الدرس على قناة ${c.n}.</p>`+(url?`<a class="btn p" href="${url}" target="_blank" rel="noopener">افتح قناة ${c.n}</a>`:(window.PARTS||{})[r.l]||ytEmbed(raw||url)?'':`<a class="btn p" href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.n+' '+c.n)}" target="_blank" rel="noopener">ابحث عن شرح الدرس في يوتيوب</a>`));
const tah=sec(2,'أسئلة التحصيلي المتوقعة',(typeof imp=='number'?`<div>أهمية الدرس في التحصيلي: <b>${lv} (${imp}%)</b></div><div class="mt"><i style="width:${imp}%"></i></div>`:nt('نسبة الأهمية قيد التحديد.'))+(r.s=='phys'?srcBox():'')+
(D.tq&&D.tq.length?`<details class="dt"><summary class="btn p">عرض الأسئلة المتوقعة (${D.tq.length})</summary>`+D.tq.map((q,i)=>`<div class="tq qz${i?'':' cur'}" data-a="${q.a}"><div class="qh">سؤال ${i+1} من ${D.tq.length}</div><h4>${q.q}</h4>${q.o.map((o,k)=>`<button class="opt" data-pick="${k}"><i>${'أبجدهو'[k]}</i>${o}</button>`).join('')}<p class="fb" hidden>${q.e||''}</p></div>`).join('')+'<div class="qnav"><button class="btn" data-go="-1">السابق</button><b class="streak" aria-live="polite"></b><button class="btn p" data-go="1">التالي</button></div><div class="xpt" aria-live="polite">XP <span>0</span> / '+D.tq.length+'</div><div class="xp"><i></i></div><div class="cup" hidden>'+svg('cup')+'<p></p></div></details><button class="btn" data-print>طباعة أسئلة الدرس</button>':nt('الأسئلة قيد الإضافة.')));
const X=m.mid&&MX(),exp=X?sec(3,'شرح مبسط وشامل',X.lessonBody(m.mid)):sec(3,'شرح مبسط وشامل',D.ex&&D.ex.length?D.ex.map(([t,b])=>`<div class="st"><span class="sn">•</span><div><b>${t}</b><p>${b}</p></div></div>`).join(''):nt('الشرح قيد الإضافة.'));
const qz=X?sec(4,'اختبر نفسك',X.quizCard(m.mid)):r.s=='phys'&&!(D.qz||[]).length?'':sec(4,'اختبر نفسك','<div class="qz" id="qz"></div>');
const ws=!(D.ws&&D.ws.length)&&(WS[key(r)]||[]).length?wsView(r):sec(5,'أوراق العمل',D.ws&&D.ws.length?D.ws.map(w=>`<div class="ws"><span>${w.t}</span><div><a class="btn" href="${w.u}" target="_blank" rel="noopener">فتح</a><button class="btn" data-share data-t="${w.t}" data-u="${w.u}">مشاركة</button></div></div>`).join(''):nt('أوراق العمل قيد الإضافة.'));
return `<div class="sp">${bookPanel(r)}<div><div class="lh"><h2>${m.n}</h2><button class="btn" data-share data-t="${m.n}" data-u="">مشاركة الدرس</button></div>${ayn+tah+exp+qz+ws}</div></div>`}

function quiz(id){const Q=(LES[id]||{}).qz||[],box=$('#qz');if(!box)return;if(!Q.length){box.innerHTML=nt('الاختبار قيد الإضافة.');return}
let i=0,sc=0;const show=()=>{if(i>=Q.length){box.innerHTML=`<div class="res"><div class="cup">${svg('cup')}</div><b>${sc} / ${Q.length}</b><p>${sc==Q.length?'أحسنت، أتقنت الدرس.':'راجع الشرح ثم أعد المحاولة.'}</p><button class="btn p" id="rt">إعادة الاختبار</button></div>`;$('#rt').onclick=()=>{i=0;sc=0;show()};return}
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
$('#finals').hidden=r.g!='g2'&&r.g!='g3';$('#finals').dataset.h=r.g=='g3'?'finals3':'finals';
$('#finals').textContent='الاختبارات النهائية';
if(location.hash=='#finals')h=window.finalsView();else if(location.hash=='#finals3')h=window.finals3View();else if(r.s)h=r.l?lvBox+lessonView(r):listView(r);
else if(r.t)h=`<div class="ttl"><h2>اختر المادة</h2><p>${nm(G,r.g)} — ${nm(T,r.t)}</p></div><div class="grid">`+subs(r.g,r.t).map(k=>choice([r.g,r.t,k].join('-'),k,S[k].w,bk({g:r.g,t:r.t,s:k}).n,k)).join('')+'</div>';
else if(r.g)h=`<div class="ttl"><h2>اختر الفصل الدراسي</h2><p>${nm(G,r.g)}</p></div><div class="grid">`+T.map(([i,n])=>choice(r.g+'-'+i,'home',n,subs(r.g,i).map(k=>S[k].n).join('، '))).join('')+'</div>';
else h=homeScene()+'<section class="hero"><h1>مدار العلوم</h1><p>أربع مواد علمية في ثلاث مراحل، ومسار واحد واضح من الكتاب المدرسي إلى إتقان الدرس.</p></section><div class="grid">'+G.map(([i,n],k)=>choice(i,['phys','scope','planet'][k],['المرحلة الأولى','المرحلة الثانية','المرحلة الثالثة'][k],n+(i=='g3'?': الرياضيات والكيمياء والفيزياء':': الرياضيات والكيمياء والفيزياء والأحياء')+'<br><span class="badge">العالم '+(k+1)+'</span> <span class="badge">متاح</span>')).join('')+'</div>';
if(r.s)h=`<div class="world">${S[r.s].w}</div>`+(r.l?'':scene(r.s))+h;
exitPractice();$('#app').innerHTML=h;scrollTo(0,0);document.body.classList.remove('noscroll');if(r.l){quiz(r.l);paintLv()}if(MX())$('#app').querySelectorAll('.mx').forEach(e=>MX().typeset(e))}

function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
async function copy(u){
try{await navigator.clipboard.writeText(u);toast('تم نسخ الرابط')}catch(e){const a=document.createElement('textarea');a.value=u;document.body.appendChild(a);a.select();try{document.execCommand('copy');toast('تم نسخ الرابط')}catch(_){toast(u)}a.remove()}}
function share(t,u,d){u=u||location.href;const e=encodeURIComponent,o=$('#so');
o.innerHTML='<button class="btn" data-a="cp">نسخ الرابط</button>'+(navigator.share?'<button class="btn" data-a="ns">مشاركة عبر التطبيقات…</button>':'')+`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${e(t+' '+u)}">واتساب</a><a class="btn" target="_blank" rel="noopener" href="https://t.me/share/url?url=${e(u)}&text=${e(t)}">تيليجرام</a>`+(d?`<a class="btn p" target="_blank" rel="noopener" href="${d}">تحميل PDF</a>`:'');
$('#st').textContent='مشاركة: '+t;$('#sh').showModal();
o.onclick=async x=>{const a=x.target.closest('[data-a]');if(!a)return;if(a.dataset.a=='cp'){await copy(u);$('#sh').close()}else{try{await navigator.share({title:t,url:u})}catch(_){}}}}
document.addEventListener('click',e=>{const h=e.target.closest('[data-h]');if(h){location.hash=h.dataset.h;return}const s=e.target.closest('[data-share]');if(s)share(s.dataset.t,s.dataset.u,s.dataset.d)});
/* طباعة أسئلة الدرس مع خياراتها (دون الإجابات) */
document.addEventListener('click',e=>{if(!e.target.closest('[data-print]'))return;
const box=document.createElement('div');box.id='prn';box.innerHTML=`<h2>${$('.lh h2').textContent}</h2>`;
document.querySelectorAll('.tq').forEach((q,i)=>{const d=document.createElement('section');d.innerHTML=`<p><b>${i+1}) </b>${q.querySelector('h4').innerHTML}</p><ul>${[...q.querySelectorAll('.opt')].map(o=>`<li>${o.innerHTML}</li>`).join('')}</ul>`;box.appendChild(d)});
document.getElementById('prn')?.remove();document.body.appendChild(box);print()});
/* الأسئلة المتوقعة: الإجابة لا تظهر إلا بعد اختيار الطالب */
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;const q=b.closest('.tq');
q.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.dataset.pick==q.dataset.a)x.classList.add('ok')});
if(b.dataset.pick!=q.dataset.a)b.classList.add('no');const f=q.querySelector('.fb');f.hidden=!f.textContent;
const right=b.dataset.pick==q.dataset.a,d=q.closest('.dt');d.dataset.run=right?+(d.dataset.run||0)+1:0;
d.querySelector('.streak').textContent=right?(d.dataset.run>1?'🔥 '+d.dataset.run+' متتالية':'إجابة صحيحة!'):'حاول في التالي';
const all=d.querySelectorAll('.tq').length,ans=d.querySelectorAll('.tq .opt.ok').length,ok=ans-d.querySelectorAll('.tq .opt.no').length;
d.querySelector('.xpt span').textContent=ok;d.querySelector('.xp i').style.width=ok/all*100+'%';
if(ans==all){const c=d.querySelector('.cup');c.hidden=false;c.querySelector('p').textContent=`أنهيت الأسئلة: ${ok} من ${all}`;
try{const m=done();m[route().l]=1;localStorage.setItem('mdr-done',JSON.stringify(m))}catch(_){}}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const a=[...b.closest('.dt').querySelectorAll('.tq')],i=a.findIndex(x=>x.classList.contains('cur')),j=Math.min(a.length-1,Math.max(0,i+ +b.dataset.go));a[i].classList.remove('cur');a[j].classList.add('cur')});
document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b||!b.dataset.view)return;const row=b.closest('.ws'),old=row.nextElementSibling;
if(old&&old.classList.contains('pdf')){old.remove();b.textContent='عرض هنا';b.setAttribute('aria-expanded',false);return}
row.insertAdjacentHTML('afterend',`<iframe class="pdf" title="ورقة العمل" src="https://drive.google.com/file/d/${b.dataset.view}/preview"></iframe>`);b.textContent='إغلاق العرض';b.setAttribute('aria-expanded',true)});
$('#th').onclick=()=>{const d=R.dataset.theme?R.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;R.dataset.theme=d?'light':'dark';try{localStorage.setItem('mdr-th',R.dataset.theme)}catch(e){}};
try{const v=localStorage.getItem('mdr-th');if(v)R.dataset.theme=v}catch(e){}
$('#sx').onclick=()=>$('#sh').close();
addEventListener('hashchange',render);render();if(MX())MX().ready.then(render);

})();
