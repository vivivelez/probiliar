// Probiliar · cambio de idioma ES / EN (inicio y página de Gales).
// El español es el idioma base. Al elegir inglés se traducen los textos de la página y los que
// se generan después con JavaScript (carrusel, modales, plantas). La elección se guarda en localStorage.
// Para agregar un texto nuevo: añade su versión en español como clave en EN (coincidencia exacta, sin espacios sobrantes).
(function () {
  'use strict';
  const KEY = 'pb-lang';

  const EN = {
    // Cabecera, menú y pie
    'Probiliar, inicio': 'Probiliar, home', 'Probiliar inmobiliaria': 'Probiliar real estate', 'Abrir menú': 'Open menu',
    'Proyectos': 'Projects', 'Nosotros': 'About us', 'Contacto': 'Contact',
    // Inicio · hero
    'Edificio Gales, proyecto actual': 'Edificio Gales, current project',
    'Render exterior de Edificio Gales, fachada de ladrillo con terrazas escalonadas y vegetación': 'Exterior render of Edificio Gales: brick facade with stepped terraces and greenery',
    'Proyecto actual': 'Current project', 'Gales edificio': 'Gales building',
    'Vive en armonía a la orilla del río Tomebamba.': 'Live in harmony on the banks of the Tomebamba River.',
    'Conocer': 'Discover',
    // Carrusel y tarjetas
    'Últimos departamentos disponibles': 'Latest available apartments', 'Departamentos disponibles': 'Available apartments',
    'Anterior': 'Previous', 'Siguiente': 'Next', 'Disponible': 'Available', 'Vendido': 'Sold', 'Ver más →': 'View more →',
    // Proyectos
    'Proyectos de Probiliar': 'Probiliar Projects',
    'Además de Gales, Probiliar ha desarrollado otros proyectos de vivienda en Cuenca y Azogues.': 'Besides Gales, Probiliar has developed other housing projects in Cuenca and Azogues.',
    'Condominio Santa Clara: ingreso con garita y letrero, Vive en el mejor sector de Azogues': 'Santa Clara Condominium: entrance with guardhouse and sign, "Live in the best area of Azogues"',
    'Santa Clara 1: casa comunal y juegos infantiles': 'Santa Clara 1: clubhouse and playground',
    'Santa Clara 1: dormitorio con closet, crédito VIS al 4,88%': 'Santa Clara 1: bedroom with closet, VIS credit at 4.88%',
    'Condominio privado Santa Clara: distribución de plantas arquitectónicas, planta baja y planta alta tipo': 'Santa Clara private condominium: architectural floor plan layout, ground floor and typical upper floor',
    'Clic para ampliar': 'Click to enlarge', 'Distribución de plantas': 'Floor plan layout',
    'Foto anterior': 'Previous photo', 'Foto siguiente': 'Next photo',
    'próximamente': 'coming soon', 'Nuevos proyectos': 'New projects',
    'Déjanos tus datos y te avisamos cuando lancemos nuestro próximo proyecto.': "Leave us your details and we'll let you know when we launch our next project.",
    'Deseo más información': 'I want more information',
    'Hola, quiero que me avisen de los próximos proyectos de Probiliar.': "Hello, I'd like to be notified about Probiliar's upcoming projects.",
    '100% vendido': '100% sold',
    // Nosotros
    'Probiliar es una empresa dedicada al desarrollo y construcción, enfocados en ofrecer proyectos exclusivos, con ubicaciones estratégicas, excelentes acabados y alto potencial de plusvalía.': 'Probiliar is a development and construction company focused on offering exclusive projects with strategic locations, excellent finishes and high appreciation potential.',
    'Diseñamos': 'We design', 'Construimos': 'We build', 'Acompañamos': 'We support',
    'Proyectos que combinan elegancia, funcionalidad y exclusividad en cada espacio.': 'Projects that combine elegance, functionality and exclusivity in every space.',
    'Desarrollamos proyectos residenciales con altos estándares de calidad, cuidando cada detalle de principio a fin.': 'We develop residential projects with high quality standards, caring for every detail from start to finish.',
    'Brindamos confianza y asesoría personalizada durante todo el proceso, desde la elección de tu propiedad hasta su entrega.': 'We offer trust and personalized advice throughout the whole process, from choosing your property to its delivery.',
    // Contacto
    'Agendar cita': 'Book a visit', 'Agendar cita por WhatsApp': 'Book a visit on WhatsApp',
    'Escríbenos por WhatsApp y un asesor te responde con áreas y disponibilidad.': 'Message us on WhatsApp and an advisor will reply with areas and availability.',
    'Ubicación': 'Location', 'Un toque y se abre WhatsApp con tu mensaje listo:': 'One tap opens WhatsApp with your message ready:',
    'Escribir por WhatsApp': 'Message us on WhatsApp',
    'Hola, necesito información sobre los proyectos de Probiliar.': 'Hello, I need information about Probiliar projects.',
    'Hola, necesito información sobre el Edificio Gales.': 'Hello, I need information about Edificio Gales.',
    'Hola, necesito información sobre el Condominio Santa Clara.': 'Hello, I need information about Condominio Santa Clara.',
    // Meta
    'Probiliar · Inmobiliaria en Cuenca, Ecuador': 'Probiliar · Real estate in Cuenca, Ecuador',
    'Probiliar · Inmobiliaria en Cuenca': 'Probiliar · Real estate in Cuenca',
    'Probiliar, inmobiliaria y constructora en Cuenca, Ecuador. Conoce Edificio Gales, nuestro proyecto actual, y nuestros otros proyectos como Condominio Santa Clara.': 'Probiliar, real estate developer and builder in Cuenca, Ecuador. Discover Edificio Gales, our current project, and our other projects such as Condominio Santa Clara.',
    'Edificio Gales y otros proyectos inmobiliarios de Probiliar en Cuenca, Ecuador.': 'Edificio Gales and other real estate projects by Probiliar in Cuenca, Ecuador.',
    'Edificio Gales: plantas de cada piso, departamentos disponibles, fotos exteriores y agenda de citas. Un proyecto de Probiliar en Cuenca, Ecuador.': 'Edificio Gales: floor plans for every floor, available apartments, exterior photos and visit booking. A Probiliar project in Cuenca, Ecuador.',
    // Gales · portada
    'Pisos del edificio: toca uno para ver su planta': 'Building floors: tap one to see its plan',
    'Edificio Gales: fachada de ladrillo con terrazas escalonadas y jardines, vista desde la calle': 'Edificio Gales: brick facade with stepped terraces and gardens, seen from the street',
    'Plantas por piso': 'Floor plans', 'Ver planta': 'View plan',
    // Gales · secciones
    'Toca un departamento para ver sus fotos, el plano y los datos.': 'Tap an apartment to see its photos, floor plan and details.',
    'Exteriores': 'Exteriors', 'El edificio desde distintos ángulos.': 'The building from different angles.',
    'Gales: vista exterior en esquina': 'Gales: corner exterior view', 'Gales: fachada frontal con ingreso': 'Gales: front facade with entrance',
    'Gales: vista aérea del edificio y su entorno': 'Gales: aerial view of the building and its surroundings',
    'Avance de obra': 'Construction progress',
    'Mira cómo avanza Gales. Subimos los videos de la obra en nuestro Instagram.': 'See how Gales is coming along. We post the construction videos on our Instagram.',
    'Ver video: Fundición de losa, Edificio Gales, 18 de noviembre de 2026': 'Watch video: Slab pour, Edificio Gales, November 18, 2026',
    'Fundición de losa del Edificio Gales, 18 de noviembre de 2026': 'Slab pour at Edificio Gales, November 18, 2026',
    'Fundición de losa': 'Slab pour', 'Síguenos en Instagram': 'Follow us on Instagram',
    'Ver video en Instagram': 'Watch video on Instagram', 'Ver publicación en Instagram': 'View post on Instagram',
    'Edificio Gales, en la esquina de la': 'Edificio Gales, on the corner of', 'y la': 'and',
    ', a orillas del río Tomebamba. Cuenca, Ecuador.': ', on the banks of the Tomebamba River. Cuenca, Ecuador.',
    'Abrir en Google Maps': 'Open in Google Maps', 'Abrir la ubicación en Google Maps': 'Open the location in Google Maps',
    'Esquema de ubicación: Edificio Gales en la Av. Paseo 3 de Noviembre y Calle Los Pinos, junto al río Tomebamba': 'Location diagram: Edificio Gales at Av. Paseo 3 de Noviembre and Calle Los Pinos, next to the Tomebamba River',
    'Mapa de Google: Edificio Gales, Av. Paseo 3 de Noviembre y Calle Los Pinos': 'Google Map: Edificio Gales, Av. Paseo 3 de Noviembre and Calle Los Pinos',
    'Río Tomebamba': 'Tomebamba River',
    // Gales · modales
    'Cerrar': 'Close', 'Plano': 'Floor plan', 'Fotos del departamento': 'Apartment photos', 'carrusel': 'carousel',
    'Agendar cita para este departamento': 'Book a visit for this apartment',
    'Hola, necesito información del Edificio Gales.': 'Hello, I need information about Edificio Gales.',
    'Fotos de este departamento próximamente': 'Photos of this apartment coming soon',
    'El plano de este departamento estará disponible pronto. Pídelo a un asesor al agendar tu cita.': 'The floor plan for this apartment will be available soon. Ask an advisor when you book your visit.',
    'Imagen ampliada': 'Enlarged image',
    'Área social': 'Living area', 'Cocina y comedor': 'Kitchen and dining room', 'Sala y cocina': 'Living room and kitchen', 'Habitación máster': 'Master bedroom', 'Habitación': 'Bedroom',
    'Metraje': 'Area', 'Habitaciones': 'Bedrooms', 'Baños': 'Bathrooms', 'Bodega': 'Storage room', 'Parqueaderos': 'Parking spaces',
    'Balcón': 'Balcony', 'Por confirmar': 'To be confirmed'
  };
  const MESES = { enero: 'January', febrero: 'February', marzo: 'March', abril: 'April', mayo: 'May', junio: 'June', julio: 'July', agosto: 'August', septiembre: 'September', octubre: 'October', noviembre: 'November', diciembre: 'December' };
  const nombre = (t, n) => (t === 'Departamento' ? 'Apartment ' : 'Suite ') + n;
  const lower = s => s.charAt(0).toLowerCase() + s.slice(1);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const exact = s => (Object.prototype.hasOwnProperty.call(EN, s) ? EN[s] : null);

  // Traduce un texto (sin espacios en los extremos). Devuelve null si no hay traducción.
  function trad(s) {
    let r = exact(s); if (r != null) return r;
    let m;
    if ((m = s.match(/^(Departamento|Suite) (\d+)$/))) return nombre(m[1], m[2]);
    if ((m = s.match(/^Piso (\d+)$/))) return 'Floor ' + m[1];
    if ((m = s.match(/^Piso (\d+): ver planta$/))) return 'Floor ' + m[1] + ': view plan';
    if ((m = s.match(/^(Departamento|Suite) (\d+): ver más$/))) return nombre(m[1], m[2]) + ': view more';
    if ((m = s.match(/^(Departamento|Suite) (\d+), disponible\. Ver detalle$/))) return nombre(m[1], m[2]) + ', available. View details';
    if ((m = s.match(/^(?:Departamento )?(\d+), vendido$/))) return 'Apartment ' + m[1] + ', sold';
    if ((m = s.match(/^(\d+) viviendas$/))) return m[1] + ' homes';
    if ((m = s.match(/^(\d+) unidades habitacionales$/))) return m[1] + ' residential units';
    if ((m = s.match(/^Ver foto (\d+)$/))) return 'View photo ' + m[1];
    if ((m = s.match(/^Plano del (.+)$/))) return 'Floor plan of ' + (trad(m[1]) || m[1]);
    if ((m = s.match(/^Planta piso (\d+) del Edificio Gales, vista desde arriba$/))) return 'Floor ' + m[1] + ' plan of Edificio Gales, seen from above';
    if ((m = s.match(/^(Departamento|Suite) (\d+): (.+)$/))) { const c = trad(cap(m[3])); return nombre(m[1], m[2]) + ': ' + (c ? lower(c) : m[3]); }
    if ((m = s.match(/^Hola, necesito información del (.+) del Edificio Gales\.$/))) return 'Hello, I need information about ' + (trad(m[1]) || m[1]) + ' of Edificio Gales.';
    if ((m = s.match(/^(\d{1,2}) de ([a-záéíóú]+) de (\d{4})$/)) && MESES[m[2]]) return MESES[m[2]] + ' ' + m[1] + ', ' + m[3];
    if ((m = s.match(/^(\d{1,3}),(\d{1,2}) m²$/))) return m[1] + '.' + m[2] + ' m²';
    if ((m = s.match(/^(\d),(\d)$/))) return m[1] + '.' + m[2];
    if ((m = s.match(/^“(.+)”$/))) { const c = trad(m[1]); return c ? '“' + c + '”' : null; }
    return null;
  }

  let lang = 'es';
  const orig = new WeakMap(); // nodo → { o: original, t: traducido }  (texto)
  const origAttr = new WeakMap(); // elemento → { atributo: { o, t } }
  const ATTRS = ['alt', 'aria-label', 'title', 'data-wa', 'aria-roledescription'];

  const lead = s => s.match(/^\s*/)[0], tail = s => s.match(/\s*$/)[0];
  function doText(n) {
    const rec = orig.get(n);
    if (lang === 'en') {
      if (rec && n.data === rec.t) return;
      const core = n.data.trim(); if (!core) return;
      const t = trad(core); if (t == null || t === core) { if (rec) orig.delete(n); return; }
      const out = lead(n.data) + t + tail(n.data);
      orig.set(n, { o: n.data, t: out }); n.data = out;
    } else if (rec) { if (n.data === rec.t) n.data = rec.o; orig.delete(n); }
  }
  function doAttr(el, a) {
    const v = el.getAttribute(a); if (v == null) return;
    const recs = origAttr.get(el) || {}, rec = recs[a];
    if (lang === 'en') {
      if (rec && v === rec.t) return;
      const t = trad(v.trim()); if (t == null || t === v) { if (rec) { delete recs[a]; } return; }
      recs[a] = { o: v, t }; origAttr.set(el, recs); el.setAttribute(a, t);
      if (a === 'data-wa' && window.pbWhatsApp) window.pbWhatsApp(el);
    } else if (rec) {
      if (v === rec.t) { el.setAttribute(a, rec.o); if (a === 'data-wa' && window.pbWhatsApp) window.pbWhatsApp(el); }
      delete recs[a];
    }
  }
  function doElement(el) {
    if (el.nodeType !== 1) return;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE') return;
    for (const a of ATTRS) if (el.hasAttribute(a)) doAttr(el, a);
    if (tag === 'META' && /^(description|og:title|og:description)$/.test(el.getAttribute('name') || el.getAttribute('property') || '')) doAttr(el, 'content');
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
    doElement(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) { if (n.parentNode && !/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName)) doText(n); } else doElement(n); }
  }
  // Atributos que tienen el cuerpo/otras partes: la <title> del documento
  let titleOrig = null;
  function doTitle() {
    if (titleOrig == null) titleOrig = document.title;
    if (lang === 'en') { const t = trad(titleOrig.trim()); document.title = t != null ? t : titleOrig; } else document.title = titleOrig;
  }

  let busy = false;
  const mo = new MutationObserver(list => {
    if (busy) return; busy = true;
    try {
      for (const m of list) {
        if (m.type === 'childList') m.addedNodes.forEach(walk);
        else if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doAttr(m.target, m.attributeName);
      }
    } finally { busy = false; }
    // las mutaciones propias se ignoran con 'busy'; las que quedan en cola ya están resueltas
    mo.takeRecords();
  });

  function refreshPreview() {
    const p = document.getElementById('wa-preview'), b = document.body.getAttribute('data-wa');
    if (p && b) p.textContent = '“' + b + '”', doText(p.firstChild);
  }

  function apply(next) {
    lang = next;
    document.documentElement.lang = lang;
    busy = true; mo.disconnect();
    try {
      walk(document.documentElement);
      // el mensaje de vista previa de WhatsApp se arma en main.js con el data-wa original
      const p = document.getElementById('wa-preview'), b = document.body.getAttribute('data-wa');
      if (p && b) { orig.delete(p.firstChild); p.textContent = '“' + b + '”'; doText(p.firstChild); }
      doTitle();
    } finally {
      busy = false;
      mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    }
    const btn = document.querySelector('.lang-switch');
    if (btn) {
      btn.textContent = lang === 'en' ? 'ES' : 'EN';
      btn.setAttribute('aria-label', lang === 'en' ? 'Cambiar a español' : 'Switch to English');
      btn.setAttribute('title', lang === 'en' ? 'Español' : 'English');
      btn.setAttribute('lang', lang === 'en' ? 'es' : 'en');
    }
    try { localStorage.setItem(KEY, lang); } catch (e) { /* modo privado: no se guarda */ }
  }

  function init() {
    const wrap = document.querySelector('.nav-wrap');
    if (wrap && !wrap.querySelector('.lang-switch')) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'lang-switch';
      b.addEventListener('click', () => apply(lang === 'en' ? 'es' : 'en'));
      wrap.appendChild(b);
    }
    let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) { /* sin acceso */ }
    apply(saved === 'en' ? 'en' : 'es');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.pbLang = { set: l => apply(l === 'en' ? 'en' : 'es'), get: () => lang };
})();
