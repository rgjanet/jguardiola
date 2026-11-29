# Sitio de autora (Janet Guardiola, Falsaria)

Sitio estático en español. Las entradas del blog y los enlaces de compra se editan desde el panel Sveltia CMS en /admin/.

## Estructura
- index.html: las tres vistas (inicio, blog, entrada) con rutas por hash: #blog y #entrada/nombre-de-la-entrada.
- content/blog/*.json: una entrada por archivo. content/site.json: tiendas.
- content/generated/posts.json: lo genera scripts/build-index.js en cada publicación (también está guardado para que el sitio funcione sin generarlo).
- admin/: panel Sveltia. admin/config.yml: ya apunta a rgjanet/jguardiola.
- fonts/ y assets/vendor/: fuentes y la librería de Markdown, servidas desde el repositorio.

## Publicar
1. Crea el repositorio y sube todo (incluida la carpeta .github):
   git init -b main
   git add .
   git commit -m "Sitio de autora"
   git remote add origin https://github.com/rgjanet/jguardiola.git
   git push -u origin main
2. En GitHub: Settings > Pages > Build and deployment > Source = GitHub Actions.
3. Edita en https://rgjanet.github.io/jguardiola/admin/ (inicia sesión con GitHub).

## Probar en tu computadora
El sitio lee archivos JSON, así que no funciona abriendo index.html con doble clic. Desde esta carpeta:
   python3 -m http.server 8000
y abre http://localhost:8000

## Entradas
- Con "Link to an outside page" vacío, la entrada se escribe y se muestra en el sitio (Markdown).
- Con un enlace, la tarjeta lleva a esa página externa (así están hoy dos de las tres).
- Si no subes foto, se usa la ilustración que elijas (vinilo, libreta o libros).
