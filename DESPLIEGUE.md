# Publicar probiliar.com.ec

El sitio (carpeta `sitio/`) se publica en **GitHub Pages** con el flujo `.github/workflows/deploy.yml`.
Cada `push` a `main` que cambie algo en `sitio/` lo vuelve a publicar (tarda 1–2 minutos).
También se puede publicar a mano: GitHub → pestaña **Actions** → "Publicar sitio" → **Run workflow**.

## Configuración (una sola vez)

0. **Mover el flujo a su lugar**: el archivo `deploy.yml` que está en la raíz del repo debe ir en `.github/workflows/deploy.yml`.
   En PowerShell, dentro de la carpeta del repo:
   ```
   mkdir .github\workflows -Force; move deploy.yml .github\workflows\deploy.yml
   git add .github DESPLIEGUE.md; git commit -m "Publicar sitio en GitHub Pages"; git push
   ```
1. **Activar Pages**: en GitHub, repo `probiliar` → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   (Pages en repos privados requiere plan pago; si el repo es privado en una cuenta gratuita, hazlo público.)
2. **Dominio**: en **Settings → Pages → Custom domain** escribe `probiliar.com.ec` y guarda.
3. **DNS** (en el proveedor donde está registrado probiliar.com.ec):

   | Tipo  | Nombre | Valor                |
   |-------|--------|----------------------|
   | A     | @      | 185.199.108.153      |
   | A     | @      | 185.199.109.153      |
   | A     | @      | 185.199.110.153      |
   | A     | @      | 185.199.111.153      |
   | CNAME | www    | vivivelez.github.io  |

   Borra cualquier otro registro A/AAAA de `@` que apunte a un hosting anterior.
4. Cuando GitHub verifique el DNS (de minutos a 24 h), marca **Enforce HTTPS** en Settings → Pages.

## Qué se publica
Todo `sitio/` excepto `README.md` y las capturas `captura-*.png`. El archivo `CNAME` se genera en el despliegue.
