/* صفحات الاختبارات: مهلة الزائر + حفظ التقدم في حساب الطالب */
(async () => {
  const PAGE = location.pathname.split('/').pop().replace('.html', ''), S = DB.store;
  const KEYS = ['mdr-lock-' + PAGE, 'mdr-pq-' + PAGE], OWNER = 'mdr-owner-' + PAGE, GUEST = 'madar.guestMs';
  await DB.init();
  const limit = APP_CONFIG.GUEST_LIMIT_MINUTES * 60000;
  if (!DB.user()) {
    if (S.get(OWNER)) { KEYS.forEach(k => S.del(k)); S.del(OWNER); return location.reload(); }   // خرج من حسابه
    const tick = () => {
      if (limit && (S.get(GUEST) || 0) >= limit) return location.replace('../index.html?back=' + PAGE + (PAGE.endsWith('3')?'#finals3':'#finals'));
      if (!document.hidden) S.set(GUEST, (S.get(GUEST) || 0) + 1000);
    };
    if (limit && (S.get(GUEST) || 0) >= limit) return tick();
    setInterval(tick, 1000);
    return restorePassage();
  }
  const uid = DB.uid(), owner = S.get(OWNER);
  if (owner && owner !== uid) { KEYS.forEach(k => S.del(k)); S.set(OWNER, uid); return location.reload(); }   // حساب ثاني على نفس الجهاز
  S.set(OWNER, uid);
  const saved = new Set((await DB.loadAttempts()).filter(a => a.ref === 'exam:' + PAGE).flatMap(a => a.items.map(i => i.i + '#' + i.k)));
  let changed = false;
  KEYS.forEach((key, i) => {
    const local = new Set(S.get(key) || []);
    saved.forEach(x => { if (x[0] == i && !local.has(x.slice(2))) { local.add(x.slice(2)); changed = true; } });
    S.set(key, [...local]);
  });
  if (changed) return location.reload();
  restorePassage();
  let busy = false;
  async function sync() {
    if (busy) return; busy = true;
    const items = KEYS.flatMap((key, i) => (S.get(key) || []).filter(k => !saved.has(i + '#' + k)).map(k => ({ i, k })));
    if (items.length) { items.forEach(x => saved.add(x.i + '#' + x.k)); await DB.saveAttempt({ kind: 'lesson', ref: 'exam:' + PAGE, score: items.length, total: items.length, durationSec: 0, items }); }
    busy = false;
  }
  setInterval(sync, 3000); sync();

  /* أسئلة القطعة (الإنجليزي) */
  function restorePassage() {
    const box = document.getElementById('pq'); if (!box) return;
    const key = KEYS[1], done = new Set(S.get(key) || []), qs = [...box.querySelectorAll('.q')];
    qs.forEach(q => { if (done.has(q.firstElementChild.textContent)) [...q.querySelectorAll('.opts button')].find(b => b.textContent == q.dataset.a).click(); });
    box.addEventListener('click', () => { qs.forEach(q => { if (q.dataset.d && !q.querySelector('.wrong')) done.add(q.firstElementChild.textContent); }); S.set(key, [...done]); });
  }
})();
