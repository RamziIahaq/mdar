/* شرح رياضيات ثالث: المشكلة ← الفكرة بالرسم ← خطوات ← فخ الاختبار */
(()=>{
const R=String.raw;
const svg=(b,h=200)=>`<svg viewBox="0 0 300 ${h}" style="display:block;width:100%;max-width:380px;margin:10px auto;direction:ltr" fill="none" stroke="currentColor" stroke-width="2" font-size="12">${b}</svg>`;
const tx=(x,y,t,c='currentColor')=>`<text x="${x}" y="${y}" fill="${c}" stroke="none" text-anchor="middle">${t}</text>`;
/* مستوى إحداثي: الأصل (150,100) والوحدة 20 */
const axes='<path d="M10 100H290M150 5V195" opacity=".35"/>';
const plot=(f,c)=>{let d='',pen=false;for(let x=-7;x<=7;x+=.1){const y=f(x);if(!isFinite(y)||Math.abs(y)>4.8){pen=false;continue}d+=(pen?'L':'M')+(150+20*x).toFixed(1)+' '+(100-20*y).toFixed(1);pen=true}return`<path d="${d}" stroke="${c}" stroke-width="3"/>`};
const box=(h,b)=>`<div class="box rule"><h3>${h}</h3>${b}</div>`;
const story=t=>box('🕰️ ليش اخترعوها؟',t);
const steps=a=>box('🪜 حبة حبة',a.map((s,i)=>`<p><b>${i+1}.</b> ${s}</p>`).join(''));
const trap=t=>box('⚠️ فخ الاختبار',t);

window.st3=el=>{const b=el.closest('.box'),[h,k]=[...b.querySelectorAll('input')].map(i=>+i.value);
 b.querySelector('.gr').innerHTML=svg(axes+plot(x=>x*x,'#8b93ad')+plot(x=>(x-h)**2+k,'#f3c64f'));
 b.querySelector('.eqn').textContent=`y = (x ${h<0?'+':'−'} ${Math.abs(h)})² ${k<0?'−':'+'} ${Math.abs(k)}`};

window.STORY=[
/* ١. الفترات والمجال والمدى */
story('<p><b>المشكلة:</b> لو قلت لك «اكتب كل الأعداد من 2 إلى 5» ما تقدر، لأنها لا تنتهي: 2.1 و 2.01 و 2.001… احتاج الرياضيون طريقة قصيرة تصف مجموعة لا نهائية: <b>الفترة</b>.</p><p>ولما درسوا كيف تعتمد كمية على كمية (المسافة على الزمن مثلاً) سمّى <b>لايبنتز</b> العلاقة «دالة»، ثم اشتهر رمز $f(x)$ على يد <b>أويلر</b>. وصار السؤال: وش المسموح يدخل؟ ووش اللي يطلع؟</p>')+
box('👀 شوفها',svg(`<path d="M15 40H285" opacity=".4"/><path d="M90 40H210" stroke="#f3c64f" stroke-width="7"/><circle cx="90" cy="40" r="7" fill="#f3c64f"/><circle cx="210" cy="40" r="7" fill="#0e1322" stroke="#f3c64f"/>${tx(90,65,'2')}${tx(210,65,'5')}${tx(150,22,'[2 , 5)')}`,75)+'<p>الدائرة <b>المليانة</b> = العدد داخل، قوس <b>[</b>. و<b>الفاضية</b> = العدد برا، قوس <b>(</b>. والمالانهاية دائماً بقوس ( لأنها ليست عدداً.</p>'+
svg(`<rect x="100" y="25" width="100" height="55" rx="12" stroke="#4f8cff"/>${tx(150,58,'f')}<path d="M30 52H95M205 52H270"/><path d="M85 45l10 7-10 7M260 45l10 7-10 7"/>${tx(40,35,'x')}${tx(40,80,'المجال')}${tx(260,35,'f(x)')}${tx(260,80,'المدى')}`,95)+'<p>الدالة <b>ماكينة</b>: المجال كل ما تقبله، والمدى كل ما تنتجه.</p>')+
steps([R`ابدأ بأن المجال كل الأعداد $\mathbb{R}$، ثم احذف الممنوع.`,R`<b>مقام؟</b> لا يساوي صفر: في $\frac{1}{x-3}$ نحذف $x=3$.`,R`<b>جذر زوجي؟</b> ما تحته $\ge 0$: في $\sqrt{x-2}$ المجال $[2,\infty)$.`,R`<b>المدى</b> اقرأه من الرسم من أسفل إلى أعلى، والمجال من اليسار لليمين.`])+
trap(R`جذر <b>في المقام</b> مثل $\frac{1}{\sqrt{x-2}}$: الشرط $x>2$ بدون مساواة.`),

/* ٢. سلوك الدالة والتحويلات */
story('<p><b>المشكلة:</b> قذيفة تطير، أين أعلى نقطة؟ ومتى تصعد ومتى تنزل؟ اكتشف <b>قاليليو</b> أن مسارها قطع مكافئ، وربط <b>ديكارت</b> (1637) المعادلة بالرسم. بعدها صار يكفي تعرف الشكل الأساسي وتحرّكه، بدل ما ترسم كل دالة من الصفر.</p>')+
box('🎮 حرّكها بيدك',`<p dir="ltr" class="eqn" style="text-align:center;font-weight:700">y = (x − 0)² + 0</p><div class="gr">${svg(axes+plot(x=>x*x,'#f3c64f'))}</div><label>h: يمين ويسار<input type="range" min="-3" max="3" value="0" oninput="st3(this)" dir="ltr" style="width:100%"></label><label>k: فوق وتحت<input type="range" min="-3" max="3" value="0" oninput="st3(this)" dir="ltr" style="width:100%"></label>`)+
steps([R`$f(x)+k$: لفوق $k$. و $f(x)-k$: لتحت.`,R`$f(x-h)$: <b>لليمين</b> $h$. و $f(x+h)$: لليسار (عكس الإشارة!).`,R`$-f(x)$ انعكاس حول محور $x$، و $f(-x)$ حول محور $y$.`,R`اقرأ الرسم من اليسار لليمين: طالع = <b>تزايد</b>، نازل = <b>تناقص</b>، وعند تغيّر الاتجاه <b>قيمة عظمى أو صغرى</b>.`,R`<b>زوجية</b>: $f(-x)=f(x)$ متماثلة حول $y$. <b>فردية</b>: $f(-x)=-f(x)$ متماثلة حول الأصل.`])+
trap(R`$(x+3)^2$ تتحرك 3 <b>لليسار</b>. اسأل: أي $x$ يجعل القوس صفراً؟ الجواب $-3$.`),

/* ٣. العكسية والأسس واللوغاريتمات */
story('<p><b>المشكلة:</b> قبل الحاسبة كان الفلكيون يضربون أعداداً ضخمة باليد لأيام. نشر <b>جون نابيير</b> سنة 1614 اللوغاريتمات ليحوّل <b>الضرب إلى جمع</b>، ثم عمل <b>بريغز</b> جداول للأساس 10.</p><p>واللوغاريتم يجاوب سؤالاً واحداً: <b>2 أس كم يعطيني 8؟</b> الجواب 3.</p>')+
box('👀 المرآة',svg(axes+'<path d="M55 195L245 5" stroke-dasharray="5" opacity=".6"/>'+plot(x=>2**x,'#f3c64f')+plot(x=>x>0?Math.log2(x):NaN,'#1fb89a')+tx(165,18,'2ˣ','#f3c64f')+tx(262,62,'log₂x','#1fb89a'))+R`<p>الدالة العكسية <b>ترجعك من حيث جئت</b>، ورسمها انعكاس حول $y=x$. لذلك مجال إحداهما مدى الأخرى.</p><p style="text-align:center">$2^3=8 \iff \log_2 8=3$</p>`)+
steps([R`<b>العكسية:</b> اكتب $y=f(x)$، بدّل $x$ و $y$، ثم حل لـ $y$. مثال: $y=2x+4$ تصير $y=\frac{x-4}{2}$.`,R`الضرب يصير جمع: $\log_b(mn)=\log_b m+\log_b n$`,R`القسمة تصير طرح: $\log_b\frac{m}{n}=\log_b m-\log_b n$`,R`الأس ينزل: $\log_b m^p=p\log_b m$`,R`معادلة أسية؟ وحّد الأساس: $2^{x+1}=8=2^3$ إذن $x=2$.`])+
trap(R`$\log(m+n)\ne\log m+\log n$. وبعد الحل تأكد أن ما داخل اللوغاريتم <b>موجب</b>.`)
];
})();
