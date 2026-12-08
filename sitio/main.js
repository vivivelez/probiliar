// Probiliar · interacciones del sitio
(function () {
  // Cabecera: transparente arriba, blanca al hacer scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menú móvil
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    header.classList.toggle('menu-open', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); header.classList.remove('menu-open');
  }));

  // Visor de imágenes
  const box = document.getElementById('lightbox');
  const img = box.querySelector('img');
  const items = [...document.querySelectorAll('.g-item[data-full]')];
  let i = 0;
  const show = n => {
    i = (n + items.length) % items.length;
    img.src = items[i].dataset.full;
    img.alt = items[i].querySelector('img').alt;
  };
  items.forEach((el, n) => el.addEventListener('click', () => { show(n); box.showModal(); }));
  box.querySelector('.lightbox__close').addEventListener('click', () => box.close());
  box.querySelector('.lightbox__prev').addEventListener('click', () => show(i - 1));
  box.querySelector('.lightbox__next').addEventListener('click', () => show(i + 1));
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  document.addEventListener('keydown', e => {
    if (!box.open) return;
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });

  // Formulario: sin servidor todavía. Valida y muestra confirmación.
  // Para recibir los mensajes, conectar a un servicio (ej. Formspree) o a WhatsApp.
  const form = document.getElementById('form-contacto');
  const msg = form.querySelector('.form-msg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.nombre.value.trim() || !form.telefono.value.trim()) {
      msg.textContent = 'Por favor escribe tu nombre y teléfono.';
      msg.classList.add('err');
      return;
    }
    msg.classList.remove('err');
    msg.textContent = 'Gracias, ' + form.nombre.value.trim() + '. Te contactaremos pronto.';
    form.reset();
  });

  // Animación al hacer scroll
  const els = document.querySelectorAll('.gales__intro, .gallery, .deps, .proj, .about__grid, .contact__grid');
  els.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach(el => io.observe(el));

  document.getElementById('year').textContent = new Date().getFullYear();
})();
