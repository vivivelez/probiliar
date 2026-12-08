# Probiliar · Sistema de diseño v1.0

Derivado de los logos en `assets/Logos/` y del código de colores oficial (`Probiliar_código de colores.pdf`).

## Archivos
- `tokens.css`: variables CSS (color, tipografía, espaciado, radios, sombras, movimiento) y componentes base (`.pb-btn`, `.pb-badge`, `.pb-card`, `.pb-input`, `.pb-luxury-title`).
- `tokens.json`: los mismos tokens en JSON, para Figma (Tokens Studio), Tailwind u otras herramientas.
- `index.html`: guía visual. Ábrela en el navegador (usa las imágenes de `../assets`).

## Colores oficiales
| Token | Hex | Uso |
|---|---|---|
| `--pb-green` | #3e8233 | Principal: botones, títulos de marca, precios |
| `--pb-lime` | #9ac220 | Acento: CTA, etiquetas, foco. Siempre con texto negro |
| `--pb-black` | #010101 | Texto, footer, sub-marcas de lujo |

## Tipografía
- **Comfortaa** (títulos): geométrica y redondeada como el logotipo.
- **Nunito Sans** (texto).
- **Cormorant Garamond** (proyectos de lujo, ej. Edificio Gales).

Todas son gratuitas en Google Fonts y se importan desde `tokens.css`.

## Uso
```html
<link rel="stylesheet" href="design-system/tokens.css">
<a class="pb-btn pb-btn--primary">Cotizar ahora</a>
```
