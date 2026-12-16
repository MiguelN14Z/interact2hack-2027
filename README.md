# Interact2Hack 2027 · Sitio oficial

**Proyecto final de Desarrollo Web 1** · Universidad San Francisco de Quito  
**Autor:** Miguel Angel Nieto Herrera  
**Fecha:** diciembre de 2026  
**Sitio publicado:** https://migueln14z.github.io/interact2hack-2027/

## Sobre el proyecto

Este es el sitio oficial de la tercera edición de Interact2Hack, el hackathon de la USFQ. Se realiza el 19, 20 y 21 de febrero de 2027 en el Campus Cumbayá y lo organizan la carrera de Diseño de Medios Interactivos y NESTLab.

El sitio explica el evento y lleva a estudiantes de colegio, universitarios y profesionales jóvenes a inscribirse. Usa la identidad visual de Interact2Hack (brandboard «Señal Neón») con un concepto de espacio y videojuegos retro. Nooby, la mascota, acompaña el recorrido. En la portada hay una cuenta regresiva y en Inicio, un minijuego.

## Páginas

| Página | Qué tiene |
|---|---|
| Inicio (`index.html`) | Fechas y cuenta regresiva, qué es el evento, los 5 retos, minijuego, premios, ediciones anteriores, aliados y preguntas frecuentes |
| Retos (`retos.html`) | Los 5 retos con su categoría, empresa, descripción y premio, y cómo es el pitch final |
| Cronograma (`cronograma.html`) | Fechas clave (early bird, inscripciones, hackathon, pitch y premiación) y qué pasa cada día |
| Aliados (`aliados.html`) | Empresas aliadas por niveles, qué hacen y contacto para nuevas empresas |
| Inscripción (`inscripcion.html`) | Pasos para inscribirse, precios, quién puede participar, qué llevar, colegios y preguntas frecuentes |

## Tecnologías

- HTML, Tailwind CSS 3.4 (ya compilado en `css/estilos.css`) y JavaScript sin librerías.
- Diseñado primero para celular. Funciona de 360 px a 1440 px o más.
- Accesible (WCAG AA). Las animaciones se desactivan si el dispositivo tiene activado «reducir movimiento».

## Cómo ejecutarlo

Es un sitio estático. No necesita instalación, base de datos ni un servidor especial: cualquier hosting web que sirva archivos lo ejecuta tal cual.

Solo para cambiar los estilos hace falta [Node.js](https://nodejs.org). Edita `src/estilos.css` y vuelve a generar `css/estilos.css` con:

```bash
npm install
npm run build
```

## Cómo publicarlo en un hosting propio

1. Sube todo el contenido de esta carpeta a la carpeta pública del hosting, por ejemplo `public_html`. Puedes usar el administrador de archivos del hosting o FTP. `index.html` tiene que quedar en la raíz, o en la subcarpeta donde vaya a vivir el sitio: todas las rutas son relativas.
2. No hace falta configurar nada más.

Los archivos `package.json`, `package-lock.json`, `tailwind.config.js`, `src/` y este README solo sirven para editar el proyecto. No son necesarios en el servidor.

## Contenido provisional

Lo que aún no está confirmado para 2027 está marcado en el código con el atributo `data-provisional` y en la página con una nota corta, por ejemplo «Precios de la edición 2026». Para reemplazarlo, cambia el dato, borra el atributo y quita la nota.

| Contenido | Dónde |
|---|---|
| Enlace al formulario de inscripción | `inscripcion.html`, sección «Inscríbete en 3 pasos» |
| Precios | `inscripcion.html`, sección «Precios» |
| Los 5 retos y sus empresas | `index.html` y `retos.html` |
| Montos de los premios | `index.html` y `retos.html`, sección de premios |
| Aliados y cantidad de empresas aliadas | `index.html` y `aliados.html` |
| Hora de inicio del hackathon en la cuenta regresiva (hoy, 00:00 del 19 de febrero) | `js/main.js` |
