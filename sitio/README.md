# Sitio web Probiliar

Sitio estático (HTML + CSS + JS). Páginas: `index.html` (inicio) y `gales.html` (Edificio Gales).

**Para verlo en tu PC**: abre una terminal en esta carpeta y ejecuta `python -m http.server 8000`, luego entra a http://localhost:8000.
(El recorrido 3D se retiró del sitio; los modelos 3D siguen en `modelos-3d/` solo para generar plantas e imágenes.)

## Portada de Gales y plantas por piso
La portada de `gales.html` es la foto `V. EXTERIOR 02` (`img/gales-portada-*.jpg`). Encima hay un SVG con una zona por piso
(trazada a mano sobre esa foto): al pasar el mouse se resalta el piso y al tocarlo abre un modal solo con su planta.
También hay una lista de botones (incluye Subsuelo, que no se ve en la foto). Si se cambia la foto, hay que volver a trazar las zonas.
Las plantas (`img/plantas/planta-*.jpg`) son vistas desde arriba del modelo de Blender v3, cortado a 1,25 m sobre cada piso
(script `modelos-3d/scripts/plan_piso.py`, render Cycles). La lista de pisos está en `gales.js` (`PISOS`).

## Datos de los departamentos
Se editan al inicio de `gales.js` (lista `DEPS`): metraje, habitaciones, baños, parqueaderos, costo y
la imagen del plano (`plano: "img/planos/dep-204.png"`). Lo que está en `null` se muestra como "Por confirmar".

## WhatsApp (Agendar cita)
No hay formulario: todos los botones con `data-wa` abren WhatsApp al +593 99 738 8587 con un mensaje listo.
El número está en `main.js` (`WA_NUM`). El mensaje sale del `data-wa` del botón o, si está vacío, del `data-wa` del `<body>`
de cada página. En el modal de departamento, `gales.js` arma "Hola, necesito información del Departamento 204 del Edificio Gales."

## Pendiente
- Fotos y datos de Condominio Santa Clara (`img/santa-clara.jpg`).

## Archivos
`tokens.css` (sistema de diseño), `styles.css` (estilos comunes), `gales.css`/`gales.js` (página de Gales),
`main.js` (menú, header, formulario, visor de fotos), `img/` (imágenes optimizadas desde `../assets`).
