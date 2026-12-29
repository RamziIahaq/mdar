/* الاختبارات النهائية — ثاني ثانوي (جدول الفصل الدراسي الأول 1448هـ) */
(()=>{
const EX=[
 ['الرياضيات','math','2027-01-03','الأحد 25/7/1448هـ','3 يناير 2027','الفترة الأولى'],
 ['الكفايات اللغوية','','2027-01-03','الأحد 25/7/1448هـ','3 يناير 2027','الفترة الثانية'],
 ['الإنجليزي','english','2027-01-04','الاثنين 26/7/1448هـ','4 يناير 2027','الفترة الأولى'],
 ['الكيمياء','chemistry','2027-01-04','الاثنين 26/7/1448هـ','4 يناير 2027','الفترة الثانية'],
 ['الأحياء','biology','2027-01-05','الثلاثاء 27/7/1448هـ','5 يناير 2027','الفترة الأولى'],
 ['الفيزياء','physics','2027-01-06','الأربعاء 28/7/1448هـ','6 يناير 2027','الفترة الأولى']];
/* عدد الأيام بتوقيت السعودية */
const left=d=>Math.round((Date.parse(d)-Date.parse(new Date(Date.now()+3*36e5).toISOString().slice(0,10)))/864e5);
const txt=n=>n<0?'انتهى الاختبار':n==0?'الاختبار اليوم':n==1?'باقي يوم واحد':n==2?'باقي يومان':n<=10?`باقي ${n} أيام`:`باقي ${n} يوماً`;
window.finalsView=()=>'<div class="ttl"><h2>الاختبارات النهائية</h2><p>ثاني ثانوي — الفصل الدراسي الأول 1448هـ</p><p><button class="btn" data-h="g2">→ رجوع</button></p></div><div class="grid">'+EX.map(([n,f,d,hj,g,p])=>{
 const inner=`<h3>${n}</h3><p style="font-size:26px;font-weight:700;color:var(--gold2)">${txt(left(d))}</p><p>${hj}<br>${g} · ${p}</p><p><span class="badge">${f?'ابدأ الاختبار':'قيد الإنشاء'}</span></p>`;
 return f?`<a class="ch" style="text-decoration:none;color:inherit" href="exams/${f}.html">${inner}</a>`:`<div class="ch" style="opacity:.6;cursor:default">${inner}</div>`}).join('')+'</div>';
const EX3=[
 ['الرياضيات','math3',3,'الأحد 25/7/1448هـ','الفترة الأولى'],
 ['علم الأرض','',3,'الأحد 25/7/1448هـ','الفترة الثانية'],
 ['الإنجليزي','english3',4,'الاثنين 26/7/1448هـ','الفترة الأولى'],
 ['الكيمياء','',5,'الثلاثاء 27/7/1448هـ','الفترة الأولى'],
 ['الفيزياء','physics3',6,'الأربعاء 28/7/1448هـ','الفترة الأولى']];
window.finals3View=()=>'<div class="ttl"><h2>الاختبارات النهائية</h2><p>ثالث ثانوي — الفصل الدراسي الأول 1448هـ</p><p><button class="btn" data-h="g3">→ رجوع</button></p></div><div class="grid">'+EX3.map(([n,f,d,hj,p])=>{
 const c=`<h3>${n}</h3><p style="font-size:26px;font-weight:700;color:var(--gold2)">${txt(left('2027-01-0'+d))}</p><p>${hj}<br>${d} يناير 2027 · ${p}</p><p><span class="badge">${f?'ابدأ الاختبار':'قيد الإنشاء'}</span></p>`;
 return f?`<a class="ch" style="text-decoration:none;color:inherit" href="exams/${f}.html">${c}</a>`:`<div class="ch" style="opacity:.6;cursor:default">${c}</div>`}).join('')+'</div>';
})();
