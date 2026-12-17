# Academia Impetu - sitio web

Web estática (HTML, CSS y JavaScript) con panel de administración en `/admin`
para que la academia cambie precios, ciclos, horarios, textos, teléfonos y fotos **sin tocar código**.

## Estructura
| Archivo | Qué es |
|---|---|
| index.html, ciclos.html, matricula.html, recursos.html, conocenos.html, contacto.html | Páginas |
| content/sitio.json | **Todo el contenido** (lo edita el panel) |
| admin/ | Panel de administración (Decap CMS) |
| css/styles.css | Estilos |
| js/main.js | Arma las páginas con el contenido, carrusel y formulario de matrícula |
| js/respaldo.js | Copia del contenido para ver la web en tu PC con doble clic |
| img/ e img/uploads/ | Fotos (las que suban desde el panel van a uploads) |
| netlify.toml | Cabeceras de seguridad para Netlify |

## Ponerla en internet con panel (gratis, una sola vez)
1. Crea una cuenta en https://github.com y un repositorio **privado** nuevo, por ejemplo `academia-impetu`.
   Sube todos los archivos de esta carpeta (botón "Add file" > "Upload files"). La rama debe llamarse `main`.
2. Crea una cuenta en https://app.netlify.com con "Sign up with GitHub".
   "Add new project" > "Import an existing project" > GitHub > elige el repositorio. No cambies nada y dale "Deploy".
3. En Netlify, dentro del sitio: **Project configuration > Identity > Enable Identity**.
4. **Muy importante para la seguridad:** en Identity > Registration, elige **Invite only**
   (así nadie más puede crearse una cuenta y entrar al panel).
5. En Identity > Services, activa **Git Gateway**.
6. En Identity, pulsa **Invite users** y escribe el correo de cada persona que va a editar la web.
   Les llega un correo, crean su contraseña y entran al panel.

## Cómo editan la web
- Entran a `https://SU-WEB.netlify.app/admin/` con su correo y contraseña.
- Abren "Contenido de la web" > "Toda la web", cambian lo que quieran y pulsan **Publish**.
- En 1 o 2 minutos el cambio aparece en la web.

## Para ver la web en tu PC
Abre `index.html` con doble clic. En tu PC se ve el contenido de `js/respaldo.js`;
en internet se ve siempre lo último del panel.

## Dominio propio (opcional)
En Netlify: Domain management > Add a domain (por ejemplo academiaimpetu.com, se compra aparte).
