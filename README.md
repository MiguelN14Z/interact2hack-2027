# Interact2Hack 2027

Sitio oficial de Interact2Hack 2027, el hackathon de la Universidad San Francisco de Quito (19, 20 y 21 de febrero de 2027, Campus Cumbayá).

Proyecto final de Desarrollo Web 1, construido sobre el brandboard «Señal Neón».

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: qué es, retos, minijuego, premios, ediciones anteriores, aliados y preguntas frecuentes |
| `retos.html` | Los 5 retos, premios y cómo se evalúa |
| `cronograma.html` | Fechas clave y los 3 días del evento |
| `inscripcion.html` | Pasos, precios, quién puede participar y preguntas |
| `aliados.html` | Empresas aliadas, organizadores y contacto para empresas |

## Tecnologías

- HTML semántico, sin `div`.
- Tailwind CSS 3.4, compilado a un archivo local, sin CDN.
- JavaScript sin librerías.
- Fuentes alojadas en `fonts/`: Big Shoulders Display 900 y Sora 400 y 600.
- Fotos en WebP en tres tamaños (600, 900 y original) con `srcset` y carga diferida.

## Estructura

```
sitio/
├── index.html, retos.html, cronograma.html, inscripcion.html, aliados.html
├── src/estilos.css      estilos fuente (aquí se edita)
├── css/estilos.css      estilos compilados (no editar a mano)
├── tailwind.config.js   colores, tipografías y componentes de la marca
├── js/main.js           menú, cuenta regresiva, pestañas, videos, animaciones y Nooby
├── js/juego.js          minijuego de Inicio
├── js/mision.js         fondo de estrellas
├── fonts/               fuentes .woff2
└── img/                 fotos (600/ y 900/ son las versiones para pantallas pequeñas), logos, mascota y miniaturas de video
```

## Cómo ejecutarlo

Requisito: [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install
npm run build
npm start
```

`npm start` levanta el sitio en `http://localhost:3000`.

Mientras editas estilos, usa `npm run dev`: recompila `css/estilos.css` cada vez que guardas.

Como `css/estilos.css` ya viene compilado en el repositorio, el sitio también se puede abrir sin instalar nada, con cualquier servidor local (por ejemplo, Live Server de VS Code).

## Cómo publicarlo

### GitHub Pages

1. Sube el contenido de esta carpeta a un repositorio de GitHub, con `index.html` en la raíz.
2. En el repositorio, entra a **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**. Luego elige la rama `main` y la carpeta `/ (root)` y guarda.
4. En uno o dos minutos el sitio queda en `https://<usuario>.github.io/<repositorio>/`.

Si cambias estilos, ejecuta `npm run build` antes de subir los cambios, para que `css/estilos.css` esté al día.

### Netlify (alternativa)

Arrastra esta carpeta a [app.netlify.com/drop](https://app.netlify.com/drop).

## Contenido provisional

Los datos de 2027 aún no están confirmados. Todo lo provisional lleva una nota visible en la página (por ejemplo, «Montos de la edición 2026.») y está marcado en el código con el atributo `data-provisional`:

- `data-provisional="referencia-2026"`: dato de la edición 2026 usado como referencia.
- `data-provisional="por-confirmar"`: dato pendiente.

Para reemplazar un dato, cambia el texto o la imagen, borra el atributo y quita la nota de esa sección.

| Contenido | Dónde |
|---|---|
| Enlace del botón «Ir al formulario de inscripción» (hoy `href="#inscribete"`) y la nota «El enlace al formulario se confirmará más adelante» | `inscripcion.html`, sección Inscríbete en 3 pasos |
| Precios early bird y normales | `inscripcion.html`, sección Precios |
| Los 5 retos y las empresas que los plantean | `index.html` (Los 5 retos) y `retos.html` (Los 5 retos) |
| Montos de premios de universidad y colegio | `index.html` y `retos.html`, sección Premios |
| Muro de aliados por niveles (logos en `img/aliados/`) | `index.html` (Aliados) y `aliados.html` (Muro de aliados) |
| Cifra «9 empresas aliadas» | `aliados.html`, encabezado |
| Hora de inicio del hackathon para la cuenta regresiva (hoy marca las 00:00 del 19 feb) | `js/main.js`, Cuenta regresiva por fases |

## Créditos

Organizan Interact2Hack, la carrera de Diseño de Medios Interactivos de la USFQ y NESTLab.
