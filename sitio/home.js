// Probiliar · carrusel de departamentos disponibles del inicio.
// Los que no tienen foto muestran una tarjeta con el número (los planos oficiales traen m² antiguos impresos).
  // Los datos deben coincidir con DEPS de gales.js (misma fuente: lista de Roberto, 18-dic). Al vender uno, quítalo de ambos.
(function () {
  const DEPS = [
    { id: '204', n: 'Departamento 204', img: 'img/dep204.jpg', area: '148,69 m²', hab: 2, banos: '2,5', costo: '$238.384' },
    { id: '205', n: 'Suite 205', img: 'img/dep205.jpg', area: '74,13 m²', hab: 1, banos: '1,5', costo: '$115.358' },
    { id: '302', n: 'Departamento 302', plan: true, area: '83,43 m²', hab: 1, banos: '1,5', costo: '$129.161' },
    { id: '402', n: 'Departamento 402', plan: true, area: '184,84 m²', hab: 2, banos: '2,5', costo: '$257.350' },
    { id: '502', n: 'Departamento 502', plan: true, area: '158,77 m²', hab: 2, banos: '2,5', costo: '$251.396' },
    { id: '202', n: 'Suite 202', plan: true, area: '83,10 m²', hab: 1, banos: '1,5', costo: '$129.366' }
  ];
  const track = document.getElementById('dcar-track');
  if (!track) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  track.innerHTML = DEPS.map(d => `
    <a class="dcard" href="gales.html#dep-${d.id}" aria-label="${esc(d.n)}: ver más">
      <span class="dcard__media${d.plan ? ' dcard__media--tile' : ''}">${d.plan ? `<span class="dcard__num" aria-hidden="true">${d.id}</span><span class="dcard__tag" aria-hidden="true">Edificio Gales</span>` : `<img src="${d.img}" alt="${esc(d.n)}" loading="lazy">`}<span class="pb-badge pb-badge--preventa">Disponible</span></span>
      <span class="dcard__name">${esc(d.n)}</span>
      <span class="dcard__more">Ver más →</span>
    </a>`).join('');
  const step = () => { const c = track.querySelector('.dcard'); return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16) : track.clientWidth; };
  const prev = document.querySelector('.dcar__prev'), next = document.querySelector('.dcar__next');
  const sync = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });
  window.addEventListener('resize', sync);
  sync();
})();

// Galería de Santa Clara 1 (sección Proyectos)
(function () {
  const t = document.getElementById('sgal-track'); if (!t) return;
  const p = document.querySelector('.sgal__prev'), n = document.querySelector('.sgal__next');
  const sync = () => { p.disabled = t.scrollLeft < 4; n.disabled = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4; };
  p.addEventListener('click', () => t.scrollBy({ left: -t.clientWidth, behavior: 'smooth' }));
  n.addEventListener('click', () => t.scrollBy({ left: t.clientWidth, behavior: 'smooth' }));
  t.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  sync();
  // Lámina de distribución: clic para verla grande y poder leer el texto
  const plan = t.querySelector('.sgal__plan');
  if (plan) {
    plan.title = 'Clic para ampliar';
    plan.addEventListener('click', () => {
      const o = document.createElement('div');
      o.className = 'zoomov';
      o.innerHTML = '<button type="button" class="zoomov__x" aria-label="Cerrar">×</button><img src="' + plan.getAttribute('src') + '" alt="Distribución de plantas">';
      const close = () => { o.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', esc); };
      const esc = e => { if (e.key === 'Escape') close(); };
      o.addEventListener('click', e => { if (e.target.tagName !== 'IMG') close(); });
      document.addEventListener('keydown', esc);
      document.body.style.overflow = 'hidden';
      document.body.appendChild(o);
    });
  }
})();
