/* الاختبارات النهائية — ثاني ثانوي (جدول الفصل الدراسي الأول 1448هـ) */
(()=>{
const EX=[
 ['الرياضيات','','2027-01-03','الأحد 25/7/1448هـ','3 يناير 2027','الفترة الأولى'],
 ['الإنجليزي','english','2027-01-04','الاثنين 26/7/1448هـ','4 يناير 2027','الفترة الأولى'],
 ['الكيمياء','chemistry','2027-01-04','الاثنين 26/7/1448هـ','4 يناير 2027','الفترة الثانية'],
 ['الأحياء','biology','2027-01-05','الثلاثاء 27/7/1448هـ','5 يناير 2027','الفترة الأولى'],
 ['الفيزياء','physics','2027-01-06','الأربعاء 28/7/1448هـ','6 يناير 2027','الفترة الأولى']];
/* عدد الأيام بتوقيت السعودية */
const left=d=>Math.round((Date.parse(d)-Date.parse(new Date(Date.now()+3*36e5).toISOString().slice(0,10)))/864e5);
const txt=n=>n<0?'انتهى الاختبار':n==0?'الاختبار اليوم':n==1?'باقي يوم واحد':n==2?'باقي يومان':n<=10?`باقي ${n} أيام`:`باقي ${n} يوماً`;
/* خانة المصادر */
const SRC=`<details class="ch" style="margin-top:16px;cursor:default">
<summary style="cursor:pointer;font-size:20px;font-weight:700;color:var(--gold2)">📚 المصادر</summary>
<p>محتوى الاختبارات النهائية <b>منقول (نسخ ولصق)</b> من الملخصات والأسئلة اللي أرسلها الأساتذة.</p>
<p>الملخصات <b>ليست من تأليف صاحب الموقع</b>، ودوره إنه جمعها ورتبها لكم في مكان واحد.</p>
<p>أسئلة قطعة الإنجليزي مجهزة من نص القطعة نفسها للتدريب.</p>
</details>`;
window.finalsView=()=>'<div class="ttl"><h2>الاختبارات النهائية</h2><p>ثاني ثانوي — الفصل الدراسي الأول 1448هـ</p><p><button class="btn" data-h="g2">→ رجوع</button></p></div><div class="grid">'+EX.map(([n,f,d,hj,g,p])=>{
 const inner=`<h3>${n}</h3><p style="font-size:26px;font-weight:700;color:var(--gold2)">${txt(left(d))}</p><p>${hj}<br>${g} · ${p}</p><p><span class="badge">${f?'ابدأ الاختبار':'قيد الإنشاء'}</span></p>`;
 return f?`<a class="ch" style="text-decoration:none;color:inherit" href="exams/${f}.html">${inner}</a>`:`<div class="ch" style="opacity:.6;cursor:default">${inner}</div>`}).join('')+'</div>'+SRC;
})();