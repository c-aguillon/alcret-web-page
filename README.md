# ALCRET — versión estática para GitHub Pages

Esta carpeta contiene la versión HTML, CSS y JavaScript del sitio, independiente del proyecto Django. El `index.html` está en la raíz para que GitHub Pages lo publique directamente.

## Publicar en un repositorio nuevo

1. En GitHub, crea un repositorio nuevo llamado, por ejemplo, `alcret-web-pages`. Déjalo vacío; no agregues README, licencia ni `.gitignore` desde GitHub.
2. Abre una terminal en esta carpeta (`alcret-github-pages`) y ejecuta:

   ```bash
   git init
   git add .
   git commit -m "Publica sitio estático ALCRET"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/alcret-web-pages.git
   git push -u origin main
   ```

3. En GitHub, abre **Settings → Pages**. En **Build and deployment**, selecciona **Deploy from a branch**, elige `main` y `/ (root)`, y guarda.
4. Cuando termine el despliegue, GitHub mostrará el enlace público en esa misma pantalla. En un repositorio de proyecto suele ser `https://TU-USUARIO.github.io/alcret-web-pages/`.

Los enlaces entre páginas y recursos son relativos para que funcionen bajo el subdirectorio del repositorio. El formulario de contacto abre WhatsApp con el mensaje preparado; GitHub Pages no ejecuta Django, por lo que esta versión no almacena mensajes en la base de datos ni incluye el panel de administración.

## Actualizaciones

Edita los HTML, CSS o JS dentro de esta carpeta y vuelve a publicar los cambios:

```bash
git add .
git commit -m "Actualiza el sitio"
git push
```
