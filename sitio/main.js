// Probiliar · interacciones compartidas (inicio y página de Gales)
(function () {
  const $ = (s, r = document) => r.querySelector(s);

  // Cabecera: transparente arriba, blanca con sombra al hacer scroll
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menú móvil
  const toggle = $('.nav-toggle');
  const menu = $('#menu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    header.classList.toggle('menu-open', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); header.classList.remove('menu-open');
  }));

  // Visor de imágenes (si la página tiene galería)
  const box = $('#lightbox');
  const items = [...document.querySelectorAll('.g-item[data-full]')];
  if (box && items.length) {
    const img = $('img', box);
    let i = 0;
    const show = n => {
      i = (n + items.length) % items.length;
      img.src = items[i].dataset.full;
      img.alt = items[i].querySelector('img').alt;
    };
    items.forEach((el, n) => el.addEventListener('click', () => { show(n); box.showModal(); }));
    $('.lightbox__close', box).addEventListener('click', () => box.close());
    $('.lightbox__prev', box).addEventListener('click', () => show(i - 1));
    $('.lightbox__next', box).addEventListener('click', () => show(i + 1));
    box.addEventListener('click', e => { if (e.target === box) box.close(); });
    document.addEventListener('keydown', e => {
      if (!box.open) return;
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
  }

  // WhatsApp: todos los botones "Agendar cita" (atributo data-wa) abren WhatsApp con un mensaje listo.
  // El mensaje sale de data-wa del botón; si está vacío, del data-wa del <body> (mensaje de la página).
  const WA_NUM = '593997388587';
  const waUrl = m => 'https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent(m);
  const waMsg = el => el.getAttribute('data-wa') || document.body.dataset.wa || 'Hola, necesito información.';
  window.pbWhatsApp = el => { el.href = waUrl(waMsg(el)); el.target = '_blank'; el.rel = 'noopener'; };
  document.querySelectorAll('[data-wa]').forEach(window.pbWhatsApp);
  const prev = $('#wa-preview');
  if (prev) prev.textContent = '“' + (document.body.dataset.wa || '') + '”';

  // Botón flotante "Agendar cita": se oculta cuando la sección de contacto está a la vista
  const fab = $('.fab');
  const contact = $('#contacto');
  if (fab && contact) {
    const visibles = new Set();
    const io2 = new IntersectionObserver(en => {
      en.forEach(e => e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target));
      fab.classList.toggle('fab--hide', visibles.size > 0);
    }, { threshold: 0.15 });
    io2.observe(contact);
    const foot = $('.site-footer'); if (foot) io2.observe(foot);
  }

  // Animación al hacer scroll
  const els = document.querySelectorAll('.gallery, .deps, .proj, .about__grid, .contact__grid');
  els.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach(el => io.observe(el));

})();
