export function initDemo(messages) {
  const buttons = [...document.querySelectorAll('.msg')];
  const bodyEl = document.getElementById('msg-body');
  const resultEl = document.getElementById('result');
  if (!buttons.length || !bodyEl || !resultEl) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(i) {
    const m = messages[i];
    buttons.forEach((b, j) => {
      b.setAttribute('aria-checked', String(i === j));
      b.tabIndex = i === j ? 0 : -1;
    });
    bodyEl.textContent = m.body;
    resultEl.innerHTML = '';
    m.rows.forEach(([k, v, tone], n) => {
      const row = document.createElement('div');
      row.className = 'r' + (tone ? ' ' + tone : '');
      if (!reduce) row.style.animationDelay = n * 140 + 'ms';
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      row.append(dt, dd);
      resultEl.append(row);
    });
  }

  buttons.forEach((b, i) => {
    b.addEventListener('click', () => show(i));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = (i + d + buttons.length) % buttons.length;
      show(n);
      buttons[n].focus();
    });
  });
  show(0);
}
