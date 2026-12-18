// Probiliar · página de Edificio Gales: plantas por piso, departamentos y modal
(function () {
  const $ = (s, r = document) => r.querySelector(s);

  /* ------------------------------------------------------------------
     DATOS DE LOS DEPARTAMENTOS: editar aquí.
     Los valores en null se muestran como "Por confirmar".
     Metraje y habitaciones salen de los planos PDF (202, 204, 205, 302, 402, 502).
       area: "85 m²"   habitaciones: 3   banos: 2   parqueaderos: 1   costo: "$ 120.000"
       plano: "img/planos/dep-204.png"  (imagen del plano; si es null se muestra un aviso)
     ------------------------------------------------------------------ */
  const DEPS = [
    { id: '202', nombre: 'Suite 202', card: 'img/planos/dep-202-thumb.jpg', soloPlano: true, fotos: [],
      area: '83,10 m²', habitaciones: 1, banos: '1,5', bodegas: 1, parqueaderos: 1, balcon: null, costo: '$129.366', plano: 'img/planos/dep-202.png' },
    { id: '204', nombre: 'Departamento 204', card: 'img/dep204.jpg',
      fotos: [['img/gales-dep204-social.jpg', 'Área social'], ['img/gales-dep204-cocina.jpg', 'Cocina y comedor'], ['img/gales-dep204-master.jpg', 'Habitación máster']],
      area: '148,69 m²', habitaciones: 2, banos: '2,5', bodegas: 1, parqueaderos: 1, balcon: '17,85 m²', costo: '$238.384', plano: 'img/planos/dep-204.png' },
    { id: '205', nombre: 'Suite 205', card: 'img/dep205.jpg',
      fotos: [['img/gales-dep205-social.jpg', 'Área social']],
      area: '74,13 m²', habitaciones: 1, banos: '1,5', bodegas: 1, parqueaderos: 1, balcon: '3,86 m²', costo: '$115.358', plano: 'img/planos/dep-205.png' },
    { id: '302', nombre: 'Departamento 302', card: 'img/planos/dep-302-thumb.jpg', soloPlano: true, fotos: [],
      area: '83,43 m²', habitaciones: 1, banos: '1,5', bodegas: 1, parqueaderos: 1, balcon: null, costo: '$129.161', plano: 'img/planos/dep-302.png' },
    { id: '402', nombre: 'Departamento 402', card: 'img/planos/dep-402-thumb.jpg', soloPlano: true, fotos: [],
      area: '184,84 m²', habitaciones: 2, banos: '2,5', bodegas: 1, parqueaderos: 2, balcon: '3,28 m²', costo: '$257.350', plano: 'img/planos/dep-402.png' },
    { id: '502', nombre: 'Departamento 502', card: 'img/planos/dep-502-thumb.jpg', soloPlano: true, fotos: [],
      area: '158,77 m²', habitaciones: 2, banos: '2,5', bodegas: 1, parqueaderos: 2, balcon: '3,28 m²', costo: '$251.396', plano: 'img/planos/dep-502.png' }
  ];
  /* ------------------------------------------------------------------
     PLANTAS POR PISO (portada): un botón por piso abre su planta vista desde arriba.
     Las imágenes salen del modelo de Blender (modelos-3d/scripts/plan_piso.py).
     ------------------------------------------------------------------ */
  const PISOS = [
    { id: 'p9', nombre: 'Piso 9', corto: 'Piso 9', n: '9', img: 'img/plantas/planta-p9.jpg' },
    { id: 'p8', nombre: 'Piso 8', corto: 'Piso 8', n: '8', img: 'img/plantas/planta-p8.jpg' },
    { id: 'p7', nombre: 'Piso 7', corto: 'Piso 7', n: '7', img: 'img/plantas/planta-p7.jpg' },
    { id: 'p6', nombre: 'Piso 6', corto: 'Piso 6', n: '6', img: 'img/plantas/planta-p6.jpg' },
    { id: 'p5', nombre: 'Piso 5', corto: 'Piso 5', n: '5', img: 'img/plantas/planta-p5.jpg' },
    { id: 'p4', nombre: 'Piso 4', corto: 'Piso 4', n: '4', img: 'img/plantas/planta-p4.jpg' },
    { id: 'p3', nombre: 'Piso 3', corto: 'Piso 3', n: '3', img: 'img/plantas/planta-p3.jpg' },
    { id: 'p2', nombre: 'Piso 2', corto: 'Piso 2', n: '2', img: 'img/plantas/planta-p2.jpg' }
  ];
  // Departamentos por piso para la leyenda de cada planta. Los que están en DEPS están disponibles (verde);
  // los que no están en DEPS se muestran como vendidos (rojo). Al vender uno, bórralo de DEPS y déjalo aquí.
  // Zonas de los departamentos disponibles sobre cada planta (px de la imagen de la planta). Ajustables.
  const ZONAS = {
    p2: { '202': [[700,260],[1447,260],[1447,400],[773,400],[773,533],[700,533]],
          '204': [[420,713],[980,740],[980,1247],[736,1247],[420,920]],
          '205': [[1033,793],[1447,793],[1447,1087],[1033,1087]] },
    p3: { '302': [[563,49],[1408,49],[1408,318],[1150,318],[1150,245],[563,245]] },
    p4: { '402': [[889,1014],[1405,1014],[1405,1470],[889,1470]] },
    p5: { '502': [[889,1014],[1405,1014],[1405,1470],[889,1470]] }
  };
  // Departamentos NO disponibles (vendidos): se marcan en rojo en la planta. Posición aproximada, ajustable.
  const VENDIDOS = { p2: { '203': [[247,253],[627,253],[627,720],[247,720]] } };
  // Diagonal de la fachada (inicio y fin, como fracción de la imagen) para dibujar la Av. Paseo 3 de Noviembre
  const DIAG = { p2: [[.155, .473], [.625, .982]] }, DIAG0 = [[.024, .394], [.61, .975]];
  const SPECS = [['Metraje', 'area'], ['Habitaciones', 'habitaciones'], ['Baños', 'banos'], ['Bodega', 'bodegas'], ['Parqueaderos', 'parqueaderos'], ['Balcón', 'balcon'], ['Precio', 'costo']];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Botones de piso + modal con solo la planta
  const pmodal = $('#piso-modal'), pbody = $('#pm-body');
  $('#pisos-list').innerHTML = PISOS.slice().reverse().map(p => `<button class="piso-btn" data-piso="${p.id}" aria-haspopup="dialog">${esc(p.corto)}</button>`).join('');
  const SN = 'http://www.w3.org/2000/svg';
  const openPiso = id => {
    const p = PISOS.find(x => x.id === id);
    if (!p) return;
    $('#pm-title').textContent = p.nombre;
    pbody.innerHTML = '';
    const im = new Image();
    im.onload = () => {
      const W = im.naturalWidth, H = im.naturalHeight;
      const [S0, E0] = DIAG[id] || DIAG0, S = [S0[0] * W, S0[1] * H], E = [E0[0] * W, E0[1] * H];
      const L = Math.hypot(E[0] - S[0], E[1] - S[1]), t = [(E[0] - S[0]) / L, (E[1] - S[1]) / L], n = [-t[1], t[0]], off = 62;
      const S2 = [S[0] + n[0] * off, S[1] + n[1] * off], E2 = [E[0] + n[0] * off, E[1] + n[1] * off];
      const sE = Math.max(0, (H + 48 - E2[1]) / t[1]), E3 = [E2[0] + t[0] * sE, H + 48];
      const street = `M${S2[0].toFixed(0)} ${S2[1].toFixed(0)} L${E3[0].toFixed(0)} ${E3[1].toFixed(0)} L${W + 88} ${E3[1].toFixed(0)}`;
      const mid = [(S2[0] + E3[0]) / 2, (S2[1] + E3[1]) / 2], ang = Math.atan2(t[1], t[0]) * 180 / Math.PI;
      const bx = (E3[0] + W + 12) / 2;
      let z = '';
      const zonas = ZONAS[id] || {};
      Object.keys(zonas).forEach(u => {
        const d = DEPS.find(x => x.id === u); if (!d) return;
        const pts = zonas[u], cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
        z += `<g class="pz" data-dep="${u}" tabindex="0" role="button" aria-label="Departamento ${u}, disponible. Ver detalle">
          <polygon points="${pts.map(q => q.join(',')).join(' ')}"/>
          <g class="pz__tag" transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)})"><rect x="-104" y="-46" width="208" height="92" rx="6"/><text y="-6" class="pz__n">${u}</text><text y="30" class="pz__s">Disponible</text></g></g>`;
      });
      const vend = VENDIDOS[id] || {};
      Object.keys(vend).forEach(u => {
        const pts = vend[u], cx = pts.reduce((s, q) => s + q[0], 0) / pts.length, cy = pts.reduce((s, q) => s + q[1], 0) / pts.length;
        z += `<g class="pz pz--no" aria-label="Departamento ${u}, no disponible"><polygon points="${pts.map(q => q.join(',')).join(' ')}"/>
          <g class="pz__tag" transform="translate(${cx.toFixed(0)} ${cy.toFixed(0)})"><rect x="-128" y="-46" width="256" height="92" rx="6"/><text y="-6" class="pz__n">${u}</text><text y="30" class="pz__s">No disponible</text></g></g>`;
      });
      pbody.innerHTML = `<svg class="pplan" style="aspect-ratio:${W + 200} / ${H + 100}" viewBox="-100 0 ${W + 200} ${H + 100}" role="img" aria-label="Planta ${esc(p.nombre.toLowerCase())} del Edificio Gales, vista desde arriba">
        <path class="pst" d="${street}"/>
        <text class="pst__t" transform="translate(${mid[0].toFixed(0)} ${mid[1].toFixed(0)}) rotate(${ang.toFixed(1)})" text-anchor="middle">Av. Paseo 3 de Noviembre</text>
        <text class="pst__t" x="${bx.toFixed(0)}" y="${E3[1] + 10}" text-anchor="middle">Av. Paseo 3 de Noviembre</text>
        <rect class="pst2" x="${W + 12}" y="40" width="76" height="${H + 46}"/>
        <text class="pst__t" transform="translate(${W + 50} ${H / 2}) rotate(90)" text-anchor="middle">Calle Los Pinos</text>
        <image href="${p.img}" x="0" y="0" width="${W}" height="${H}"/>${z}</svg>`;
      pbody.querySelectorAll('.pz').forEach(g => {
        const go = () => { pmodal.close(); open(g.dataset.dep); };
        g.addEventListener('click', go);
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
    };
    im.src = p.img;
    if (!pmodal.open) pmodal.showModal();
  };
  const floorsSvg = $('.ghero__floors');
  const NS = 'http://www.w3.org/2000/svg';
  const yRight = (yc, x) => yc + (900 - yc) * (x - 965) / (13000 - 965);
  // Líneas finas en el límite de cada piso, recortadas a la silueta del edificio
  const clip = document.createElementNS(NS, 'clipPath'); clip.id = 'sil-clip';
  floorsSvg.querySelectorAll('.fl polygon').forEach(poly => clip.appendChild(poly.cloneNode()));
  const defs = document.createElementNS(NS, 'defs'); defs.appendChild(clip); floorsSvg.prepend(defs);
  const slabs = document.createElementNS(NS, 'g'); slabs.setAttribute('clip-path', 'url(#sil-clip)'); slabs.style.pointerEvents = 'none';
  [98, 124, 162, 204, 254, 308, 374, 508, 648, 812].forEach(yc => {
    const l = document.createElementNS(NS, 'path'); l.setAttribute('class', 'fl-slab');
    l.setAttribute('d', `M300 ${(yc + (1000 - yc) * (300 - 965) / (-2100 - 965)).toFixed(1)} L965 ${yc} L1345 ${yRight(yc, 1345).toFixed(1)}`);
    slabs.appendChild(l);
  });
  floorsSvg.appendChild(slabs);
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
  // Puntero animado que "hace clic" en un piso cada 4 s para indicar que se puede tocar.
  // Se detiene para siempre cuando la persona interactúa con un piso.
  const ptr = $('#ghero-pointer'), ring = ptr.querySelector('i');
  const RUTA = ['p4', 'p7', 'p3', 'p5', 'p9', 'p2'];
  let stopped = false, paso = 0, runningAnims = [], markedId = null;
  const stopPointer = () => {
    if (stopped) return;
    stopped = true; clearInterval(timer);
    runningAnims.forEach(a => a.cancel());
    ptr.style.opacity = 0;
    if (markedId) mark(markedId, false);
  };
  const runPointer = () => {
    if (stopped || document.hidden || pmodal.open) return;
    const id = RUTA[paso++ % RUTA.length];
    const g = document.querySelector(`.fl[data-piso="${id}"]`);
    if (!g) return;
    const hb = hero.getBoundingClientRect(), r = g.getBoundingClientRect();
    // punto de clic dentro del piso (algo a la derecha del centro, sobre la fachada)
    const tx = r.left - hb.left + r.width * 0.58, ty = r.top - hb.top + r.height * 0.5;
    const sx = tx + 70, sy = ty + 60;
    const at = (x, y, sc = 1) => `translate(${x}px, ${y}px) scale(${sc})`;
    const opts = { fill: 'forwards', easing: 'ease-in-out' };
    const move = ptr.animate([
      { transform: at(sx, sy), opacity: 0, offset: 0 },
      { transform: at(sx, sy), opacity: 1, offset: .14 },
      { transform: at(tx, ty), opacity: 1, offset: .5 },
      { transform: at(tx, ty), opacity: 1, offset: .56 },
      { transform: at(tx, ty, .88), opacity: 1, offset: .62 },
      { transform: at(tx, ty), opacity: 1, offset: .7 },
      { transform: at(tx, ty), opacity: 1, offset: .9 },
      { transform: at(tx, ty), opacity: 0, offset: 1 }
    ], { duration: 2400, ...opts });
    const click = ring.animate([{ opacity: .9, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(1.8)' }], { duration: 500, delay: 1400, fill: 'both', easing: 'ease-out' });
    runningAnims = [move, click];
    markedId = id;
    const t1 = setTimeout(() => { if (!stopped) mark(id, true); }, 1450);
    const t2 = setTimeout(() => { if (!stopped) { mark(id, false); markedId = null; } }, 2300);
    move.onfinish = () => { clearTimeout(t1); clearTimeout(t2); if (!stopped) { mark(id, false); markedId = null; } };
  };
  let timer = null;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.fl').forEach(g => {
      g.addEventListener('pointerenter', stopPointer);
      g.addEventListener('pointerdown', stopPointer);
      g.addEventListener('focus', stopPointer);
    });
    document.querySelectorAll('.piso-btn').forEach(b => b.addEventListener('click', stopPointer));
    setTimeout(() => { if (!stopped) { runPointer(); timer = setInterval(runPointer, 4000); } }, 1500);
  }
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
    $('#dm-specs').innerHTML = SPECS.filter(([, key]) => !(key === 'balcon' && d.balcon == null)).map(([label, key]) => {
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
})();
