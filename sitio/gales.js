// Probiliar · página de Edificio Gales: departamentos, modal y visor 3D
(function () {
  const $ = (s, r = document) => r.querySelector(s);

  /* ------------------------------------------------------------------
     DATOS DE LOS DEPARTAMENTOS: editar aquí.
     Los valores en null se muestran como "Por confirmar".
     Metraje y habitaciones salen de los planos PDF (202, 204, 205, 302, 402, 502).
       area: "85 m²"   habitaciones: 3   banos: 2   parqueaderos: 1   costo: "$ 120.000"
       plano: "img/planos/dep-203.jpg"  (imagen del plano; si es null se muestra un aviso)
     ------------------------------------------------------------------ */
  const DEPS = [
    { id: '202', nombre: 'Departamento 202', card: 'img/planos/dep-202-thumb.jpg', soloPlano: true, fotos: [],
      area: '67,53 m²', habitaciones: 1, banos: null, parqueaderos: null, costo: null, plano: 'img/planos/dep-202.png' },
    { id: '203', nombre: 'Departamento 203', card: 'img/dep203.jpg',
      fotos: [['img/gales-dep203-sala.jpg', 'Sala'], ['img/gales-dep203-hab.jpg', 'Habitación']],
      area: null, habitaciones: null, banos: null, parqueaderos: null, costo: null, plano: null },
    { id: '204', nombre: 'Departamento 204', card: 'img/dep204.jpg',
      fotos: [['img/gales-dep204-social.jpg', 'Área social'], ['img/gales-dep204-cocina.jpg', 'Cocina y comedor'], ['img/gales-dep204-master.jpg', 'Habitación máster']],
      area: '114,58 m²', habitaciones: 2, banos: null, parqueaderos: null, costo: null, plano: 'img/planos/dep-204.png' },
    { id: '205', nombre: 'Departamento 205', card: 'img/dep205.jpg',
      fotos: [['img/gales-dep205-social.jpg', 'Área social']],
      area: '54,23 m²', habitaciones: 1, banos: null, parqueaderos: null, costo: null, plano: 'img/planos/dep-205.png' },
    { id: '302', nombre: 'Departamento 302', card: 'img/planos/dep-302-thumb.jpg', soloPlano: true, fotos: [],
      area: '67,53 m²', habitaciones: 1, banos: null, parqueaderos: null, costo: null, plano: 'img/planos/dep-302.png' },
    { id: '402', nombre: 'Departamento 402', card: 'img/planos/dep-402-thumb.jpg', soloPlano: true, fotos: [],
      area: '124,55 m²', habitaciones: 2, banos: null, parqueaderos: null, costo: null, plano: 'img/planos/dep-402.png' },
    { id: '502', nombre: 'Departamento 502', card: 'img/planos/dep-502-thumb.jpg', soloPlano: true, fotos: [],
      area: '120,78 m²', habitaciones: 2, banos: null, parqueaderos: null, costo: null, plano: 'img/planos/dep-502.png' }
  ];
  /* ------------------------------------------------------------------
     PLANTAS POR PISO (portada): un botón por piso abre su planta vista desde arriba.
     Las imágenes salen del modelo de Blender (modelos-3d/scripts/plan_piso.py).
     ------------------------------------------------------------------ */
  const PISOS = [
    { id: 'p10', nombre: 'Cubierta', corto: 'Cubierta', n: '10', img: 'img/plantas/planta-p10.jpg' },
    { id: 'p9', nombre: 'Piso 9', corto: 'Piso 9', n: '9', img: 'img/plantas/planta-p9.jpg' },
    { id: 'p8', nombre: 'Piso 8', corto: 'Piso 8', n: '8', img: 'img/plantas/planta-p8.jpg' },
    { id: 'p7', nombre: 'Piso 7', corto: 'Piso 7', n: '7', img: 'img/plantas/planta-p7.jpg' },
    { id: 'p6', nombre: 'Piso 6', corto: 'Piso 6', n: '6', img: 'img/plantas/planta-p6.jpg' },
    { id: 'p5', nombre: 'Piso 5', corto: 'Piso 5', n: '5', img: 'img/plantas/planta-p5.jpg' },
    { id: 'p4', nombre: 'Piso 4', corto: 'Piso 4', n: '4', img: 'img/plantas/planta-p4.jpg' },
    { id: 'p3', nombre: 'Piso 3', corto: 'Piso 3', n: '3', img: 'img/plantas/planta-p3.jpg' },
    { id: 'p2', nombre: 'Piso 2', corto: 'Piso 2', n: '2', img: 'img/plantas/planta-p2.jpg' },
    { id: 'pb', nombre: 'Planta baja', corto: 'Planta baja', n: 'PB', img: 'img/plantas/planta-pb.jpg' },
    { id: 'ss', nombre: 'Subsuelo', corto: 'Subsuelo', n: 'S', img: 'img/plantas/planta-ss.jpg' }
  ];
  const SPECS = [['Metraje', 'area'], ['Habitaciones', 'habitaciones'], ['Baños', 'banos'], ['Parqueaderos', 'parqueaderos'], ['Costo', 'costo']];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Botones de piso + modal con solo la planta
  const pmodal = $('#piso-modal'), pimg = $('#pm-img');
  $('#pisos-list').innerHTML = PISOS.map(p => `<button class="piso-btn" data-piso="${p.id}" aria-haspopup="dialog">${esc(p.corto)}</button>`).join('');
  const openPiso = id => {
    const p = PISOS.find(x => x.id === id);
    if (!p) return;
    $('#pm-title').textContent = p.nombre;
    pimg.src = p.img;
    pimg.alt = 'Planta ' + p.nombre.toLowerCase() + ' del Edificio Gales, vista desde arriba';
    if (!pmodal.open) pmodal.showModal();
  };
  document.querySelectorAll('.piso-btn').forEach(b => b.addEventListener('click', () => openPiso(b.dataset.piso)));

  // Pisos sobre la foto: al pasar se resalta el piso (en la foto y en la lista) y al tocar abre su planta
  const hero = $('.ghero'), tip = $('#ghero-tip'), stage = $('.ghero__stage');
  const mark = (id, on) => document.querySelectorAll(`[data-piso="${id}"]`).forEach(el => el.classList.toggle('is-on', on));
  const showTip = (g, x, y) => {
    const p = PISOS.find(q => q.id === g.dataset.piso);
    const r = stage.getBoundingClientRect();
    if (x == null) { const b = g.getBoundingClientRect(); x = b.left + b.width / 2; y = b.top + b.height / 2; }
    tip.innerHTML = esc(p.nombre) + '<b>Ver planta</b>';
    tip.style.left = (x - r.left) + 'px'; tip.style.top = (y - r.top - 34) + 'px';
    tip.hidden = false;
  };
  document.querySelectorAll('.fl').forEach(g => {
    const id = g.dataset.piso;
    g.addEventListener('click', () => openPiso(id));
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPiso(id); } });
    g.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') showTip(g, e.clientX, e.clientY); });
    g.addEventListener('pointerenter', () => mark(id, true));
    g.addEventListener('pointerleave', () => { mark(id, false); tip.hidden = true; });
    g.addEventListener('focus', () => { mark(id, true); showTip(g); });
    g.addEventListener('blur', () => { mark(id, false); tip.hidden = true; });
  });
  document.querySelectorAll('.piso-btn').forEach(b => {
    const id = b.dataset.piso;
    b.addEventListener('pointerenter', () => mark(id, true));
    b.addEventListener('pointerleave', () => mark(id, false));
    b.addEventListener('focus', () => mark(id, true));
    b.addEventListener('blur', () => mark(id, false));
  });
  // Al cargar, un barrido suave de abajo hacia arriba muestra que los pisos se pueden tocar
  setTimeout(() => { hero.classList.add('ghero--hint'); setTimeout(() => hero.classList.remove('ghero--hint'), 4200); }, 900);
  $('.pmodal__close', pmodal).addEventListener('click', () => pmodal.close());
  pmodal.addEventListener('click', e => { if (e.target === pmodal) pmodal.close(); });
  // Precarga las plantas cuando la página ya cargó, para que el modal abra al instante
  window.addEventListener('load', () => setTimeout(() => PISOS.forEach(p => { const i = new Image(); i.src = p.img; }), 1500));

  // Tarjetas
  $('#deps-list').innerHTML = DEPS.map(d => `
    <button class="dep" id="dep-${d.id}" data-id="${d.id}" aria-haspopup="dialog">
      <span class="dep__media${d.soloPlano ? ' dep__media--plan' : ''}"><img src="${d.card}" alt="${d.soloPlano ? 'Plano del ' + esc(d.nombre) : esc(d.nombre) + ': ' + esc(d.fotos[0][1].toLowerCase())}" loading="lazy"><span class="pb-badge pb-badge--preventa">Disponible</span></span>
      <span class="dep__name">${esc(d.nombre)}</span>
      <span class="dep__more">Ver más →</span>
    </button>`).join('');

  // Modal
  const modal = $('#dep-modal');
  const track = $('#dm-track'), count = $('#dm-count'), dots = $('#dm-dots');
  let n = 0, current = null;

  const go = i => {
    const slides = track.children.length;
    i = Math.max(0, Math.min(slides - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  };
  const sync = () => {
    const w = track.clientWidth || 1;
    n = Math.round(track.scrollLeft / w);
    count.textContent = (n + 1) + ' / ' + track.children.length;
    [...dots.children].forEach((b, k) => b.setAttribute('aria-current', k === n ? 'true' : 'false'));
  };
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  $('.carousel__prev', modal).addEventListener('click', () => go(n - 1));
  $('.carousel__next', modal).addEventListener('click', () => go(n + 1));
  modal.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') go(n - 1);
    if (e.key === 'ArrowRight') go(n + 1);
  });

  function open(id) {
    const d = DEPS.find(x => x.id === id);
    if (!d) return;
    current = d;
    $('#dm-title').textContent = d.nombre;
    track.innerHTML = !d.fotos.length ? '<div class="carousel__empty">Fotos de este departamento próximamente</div>' : d.fotos.map(([src, alt], k) =>
      `<figure class="carousel__slide"><img src="${src}" alt="${esc(d.nombre)}: ${esc(alt)}" ${k ? 'loading="lazy"' : ''}><figcaption>${esc(alt)}</figcaption></figure>`).join('');
    dots.innerHTML = d.fotos.map((f, k) => `<button aria-label="Ver foto ${k + 1}"></button>`).join('');
    [...dots.children].forEach((b, k) => b.addEventListener('click', () => go(k)));
    $('.carousel', modal).classList.toggle('carousel--single', d.fotos.length < 2);
    $('.carousel', modal).classList.toggle('carousel--empty', !d.fotos.length);
    dots.hidden = d.fotos.length < 2;
    $('#dm-specs').innerHTML = SPECS.map(([label, key]) => {
      const v = d[key];
      return `<div><dt>${label}</dt><dd class="${v == null ? 'tbc' : ''}">${v == null ? 'Por confirmar' : esc(v)}</dd></div>`;
    }).join('');
    $('#dm-plano').innerHTML = d.plano
      ? `<img src="${esc(d.plano)}" alt="Plano del ${esc(d.nombre)}">`
      : '<p>El plano de este departamento estará disponible pronto. Pídelo a un asesor al agendar tu cita.</p>';
    setCita(d);
    if (!modal.open) modal.showModal();
    track.scrollLeft = 0; sync();
    modal.querySelector('.modal__panel').scrollTop = 0;
  }
  document.querySelectorAll('#deps-list .dep').forEach(b => b.addEventListener('click', () => open(b.dataset.id)));
  $('.modal__close', modal).addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  // "Agendar cita para este departamento": abre WhatsApp con el departamento en el mensaje
  const cita = $('#dm-cita');
  const setCita = d => { cita.setAttribute('data-wa', 'Hola, necesito información del ' + d.nombre + ' del Edificio Gales.'); window.pbWhatsApp(cita); };

  // Enlace directo: gales.html#dep-204 abre el modal de ese departamento
  const fromHash = () => {
    const m = location.hash.match(/^#dep-(\d+)$/);
    if (m) open(m[1]);
    const q = location.hash.match(/^#piso-(\w+)$/);  // gales.html#piso-p5 abre la planta del piso 5
    if (q) openPiso(q[1]);
  };
  fromHash();
  window.addEventListener('hashchange', fromHash);

  // Visor 3D: si no hay modelo (aún), se queda la imagen y un aviso
  const mv = $('#mv'), view = $('#visita');
  const noModel = () => { view.classList.add('viewer--nomodel'); $('#viewer-chip').hidden = false; $('#viewer-hint').hidden = true; };
  mv.addEventListener('load', () => view.classList.add('viewer--ready'));
  mv.addEventListener('error', noModel);
  if (!customElements.get('model-viewer')) {
    customElements.whenDefined('model-viewer').catch(() => {});
    setTimeout(() => { if (!customElements.get('model-viewer')) noModel(); }, 4000);
  }
  mv.addEventListener('camera-change', e => { if (e.detail && e.detail.source === 'user-interaction') $('#viewer-hint').classList.add('viewer__hint--off'); }, { once: true });
})();
