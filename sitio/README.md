# Sitio web Probiliar

Sitio estático (HTML + CSS + JS). Páginas: `index.html` (inicio) y `gales.html` (Edificio Gales).

**Para verlo en tu PC con el visor 3D**: el navegador no deja cargar el modelo desde un archivo abierto con doble clic.
Abre una terminal en esta carpeta y ejecuta `python -m http.server 8000`, luego entra a http://localhost:8000.
(Sin modelo, o abriendo el archivo directo, el sitio se ve igual pero el visor muestra una imagen.)

## Modelo 3D de Gales (visor de gales.html)
Los navegadores no leen `.blend`. Hay que exportar desde Blender a glTF binario:
1. En Blender: **File > Export > glTF 2.0 (.glb/.gltf)**, formato **glTF Binary (.glb)**.
2. Marca "Apply Modifiers"; en Compression activa **Draco** si el archivo pasa de ~30 MB.
3. Guarda el archivo como `sitio/modelo/gales.glb` (crear la carpeta `modelo`). El visor lo carga solo.

## Portada de Gales y plantas por piso
La portada de `gales.html` es la foto `V. EXTERIOR 02` (`img/gales-portada-*.jpg`). Encima hay un SVG con una zona por piso
(trazada a mano sobre esa foto): al pasar el mouse se resalta el piso y al tocarlo abre un modal solo con su planta.
También hay una lista de botones (incluye Subsuelo, que no se ve en la foto). Si se cambia la foto, hay que volver a trazar las zonas.
Las plantas (`img/plantas/planta-*.jpg`) son vistas desde arriba del modelo de Blender v3, cortado a 1,25 m sobre cada piso
(script `modelos-3d/scripts/plan_piso.py`, render Cycles). La lista de pisos está en `gales.js` (`PISOS`).

## Datos de los departamentos
Se editan al inicio de `gales.js` (lista `DEPS`): metraje, habitaciones, baños, parqueaderos, costo y
la imagen del plano (`plano: "img/planos/dep-203.jpg"`). Lo que está en `null` se muestra como "Por confirmar".

## WhatsApp (Agendar cita)
No hay formulario: todos los botones con `data-wa` abren WhatsApp al +593 99 738 8587 con un mensaje listo.
El número está en `main.js` (`WA_NUM`). El mensaje sale del `data-wa` del botón o, si está vacío, del `data-wa` del `<body>`
de cada página. En el modal de departamento, `gales.js` arma "Hola, necesito información del Departamento 204 del Edificio Gales."

## Pendiente
- Fotos y datos de Condominio Santa Clara (`img/santa-clara.jpg`).

## Archivos
`tokens.css` (sistema de diseño), `styles.css` (estilos comunes), `gales.css`/`gales.js` (página de Gales),
`main.js` (menú, header, formulario, visor de fotos), `img/` (imágenes optimizadas desde `../assets`).
