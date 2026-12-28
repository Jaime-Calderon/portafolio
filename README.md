# Jaime Calderón — sitio web personal

Sitio de presentación profesional (marca personal) hecho con **React + Vite + TypeScript + Tailwind CSS**.
Bilingüe (español / inglés) y con tema claro, oscuro y automático.

## Verlo en local

Requisito: Node.js 20.19+ o 22.12+ (probado con Node 24).

```bash
npm install
npm run dev
```

**URL local: <http://localhost:5173/>**

Si el puerto 5173 está ocupado, Vite usa el siguiente libre (5174, 5175…) y la terminal muestra la URL exacta.

## Scripts

| Comando           | Qué hace                                                                            |
| ----------------- | ----------------------------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga instantánea.                                     |
| `npm run build`   | Revisa los tipos (TypeScript) y genera la versión de producción en `dist/`.         |
| `npm run preview` | Sirve `dist/` para probar la versión de producción en <http://localhost:4173/>.     |
| `npm run lint`    | Revisa el código con Oxlint, incluidas reglas de accesibilidad.                     |

## Editar el contenido

Todo el texto del sitio vive en `src/content`. Los componentes no tienen texto escrito a mano.

| Archivo                | Contiene                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------ |
| `src/content/es.ts`    | Todos los textos en español.                                                               |
| `src/content/en.ts`    | Todos los textos en inglés, con la misma estructura.                                       |
| `src/content/site.ts`  | Lo que no se traduce: nombre, correo, GitHub, ruta del CV, lenguajes de programación, anclas. |
| `src/content/types.ts` | La forma de los textos. Si agregas un campo, TypeScript te pide llenarlo en ambos idiomas.  |
| `src/content/demo-data.ts` | Números ficticios de las demos (ventas, piezas, meseros). No se traducen y están cuadrados entre sí. |

- **Agregar un proyecto:** copia un bloque de `projects.items` en `es.ts` y en `en.ts`.
- **Demos interactivas:** sus textos y datos ficticios están en `demos`, al final de `es.ts` y `en.ts`;
  los números del punto de venta, en `demo-data.ts`. El campo `demo` de cada proyecto decide qué demo
  abre su botón "Ver demo".
- **Pestaña "Características" de cada demo:** la presentación va en `features` de cada app, y cada paso
  trae `what` (lo que pasa), `why` (por qué está bueno) y `gain` (lo que gana el negocio). Las
  miniaturas son la misma demo en pequeño: se actualizan solas. Enlace directo:
  `/#demo-punto-de-venta/caracteristicas`.
- **Demo de la agenda de citas** (proyecto de ejemplo): servicios, paquetes, clientes y citas ficticias en
  `bookingDemoData` de `demo-data.ts`; nombres y textos en `demos.apps.booking`. Las fechas son las
  reales (hoy y los 6 días que siguen); la hora de la demo es fija (12:30). Los pasos 1 y 2 se ven en
  celular y los otros tres en ventana (`frameFor` en `demo-screens.ts`). Enlace: `/#demo-citas`.
- **Comprobar que no falte nada:** `npm run build` marca error si a un idioma le falta un texto.
- **Cambiar colores:** variables al inicio de `src/index.css` (`:root` es el modo claro y `.dark` el oscuro).
- **Título de la pestaña y descripción para buscadores:** campo `meta` de `es.ts` y `en.ts`.
  El `index.html` toma los de `es.ts` al compilar.

## Estructura

```text
src/
├─ content/       Textos y datos (lo que vas a editar)
├─ components/
│  ├─ layout/     Menú fijo, pie de página y contenedor de sección
│  ├─ sections/   Una sección por archivo: Hero, About, Services, Projects, Process, Profile, Contact
│  ├─ controls/   Selectores de idioma y de tema
│  ├─ demos/      Pantalla de demos interactivas y una demo por proyecto (se descargan al abrirlas)
│  └─ ui/         Botones, tarjetas, etiquetas e íconos
├─ i18n/          Idioma activo (localStorage + idioma del navegador)
├─ theme/         Tema activo (claro / oscuro / automático)
├─ hooks/         Sección visible, scroll, media queries y disponibilidad del CV
├─ lib/           Utilidades (localStorage, unión de clases, rutas #demo-… de las demos)
└─ index.css      Tailwind, paleta de colores y estilos base
public/           Archivos estáticos: favicon y el PDF del CV (cv-jaime-calderon.pdf)
privado/          Plan para proteger tu POS y borradores de contratos (no se sube a git)
LICENSE           Todos los derechos reservados: nadie puede reusar el código ni los textos del sitio
```
