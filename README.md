# Jaime Calderón — sitio web personal

Mi sitio de presentación profesional. Cuento quién soy, qué servicios ofrezco y cómo trabajo, y
enseño mis proyectos con **demos interactivas** que se pueden probar ahí mismo.

Hecho con **React, TypeScript, Vite y Tailwind CSS**. Funciona en español e inglés y tiene modo
claro, oscuro y automático.

## Lo que tiene

- **Página principal:** portada, sobre mí, servicios, proyectos, perfil (formación, experiencia, habilidades
  y certificaciones) y contacto.
- **Qué incluye** y **preguntas frecuentes:** lo que recibe el cliente, cómo trabajo y las dudas de siempre,
  cada una en su página.
- **Bilingüe:** se cambia de idioma sin recargar. La primera vez toma el idioma del navegador y
  después recuerda el que elegiste.
- **Tema claro, oscuro y automático:** morado oscuro con tonos azules de noche y azul-blanco de día.
- **Demos interactivas** de cuatro proyectos, con datos inventados:
  - **Punto de venta para restaurantes:** mesas, cocina, cobro, corte de caja y estadísticas.
  - **Seguimiento de producción:** tablero de pedidos, etapas por área, almacén con lotes, bases de
    datos, juntas con minuta y pendientes.
  - **Agenda de citas:** el cliente reserva y paga desde el celular, y el negocio ve su agenda, su
    dinero, sus paquetes y sus clientes.
  - **App de recompensas:** puntos, canje con código y promociones.
- Cada demo trae una pestaña **Características** que explica, pantalla por pantalla, qué pasa,
  por qué está bueno y qué gana el negocio.
- **Cotizador** en `#cotizar`: la persona arma su proyecto y ve subir un rango de precio o, si ya tiene
  plataforma, cuenta qué necesita. Termina con un resumen, las condiciones y los siguientes pasos.
- **Accesible:** se puede usar completo con teclado y lector de pantalla, y respeta la preferencia
  de menos movimiento.
- **Ligero:** las demos y el cotizador solo se descargan cuando alguien los abre.

## Cómo correrlo

Requisito: Node.js 20.19 o más reciente.

```bash
npm install
npm run dev
```

Se abre en <http://localhost:5173/>. Las demos tienen enlace directo, por ejemplo
<http://localhost:5173/#demo-citas>, y las otras páginas están en
`#que-incluye`, `#preguntas` y `#cotizar`.

| Comando           | Qué hace                                                               |
| ----------------- | ---------------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga instantánea.                        |
| `npm run build`   | Revisa los tipos y genera la versión de producción en `dist/`.         |
| `npm run preview` | Sirve la versión de producción en <http://localhost:4173/>.            |
| `npm run lint`    | Revisa el código con Oxlint, incluidas reglas de accesibilidad.        |
| `npm test`        | Prueba el cálculo del cotizador (necesita Node.js 22.18 o más reciente). |

### Cotizador y Firebase

Los precios están en `src/content/pricing.ts`. El cotizador guarda cada proyecto en Firestore
(colección `mensajes`). Para conectarlo, copia `.env.example` como `.env.local` y pega la configuración de la app web de tu
proyecto de Firebase. `.env.local` no se sube a GitHub. Sin ese archivo no se guarda nada:
`npm run dev` finge el envío para poder probar, y el sitio publicado avisa y ofrece mandarlo por correo.

Las reglas de `firestore.rules` solo dejan crear mensajes con los campos esperados; nadie puede
leerlos desde el sitio, así que se revisan en la consola de Firebase. `firebase.json` publica `dist/`
en Firebase Hosting: `npm run build` y luego `firebase deploy`.

## Cómo está organizado

```text
src/
├─ content/        Todos los textos y datos: ningún componente trae texto escrito a mano
│  ├─ es/  en/     Textos de cada idioma: un archivo por página y uno por demo
│  ├─ types/       La forma de los textos (si falta uno en algún idioma, no compila)
│  ├─ demo-data/   Números ficticios de las demos, cuadrados entre sí
│  └─ site.ts      Lo que no se traduce: nombre, correo, enlaces
├─ pages/          Una carpeta por página: home, included, demos, faq y quote
├─ components/     Solo lo que comparten varias páginas
│  ├─ layout/      Menú, pie de página y los marcos de páginas y secciones
│  ├─ controls/    Selectores de idioma y de tema
│  └─ ui/          Botones, tarjetas, etiquetas e íconos
├─ i18n/  theme/   Idioma y tema activos
├─ hooks/  lib/    Utilidades pequeñas
└─ index.css       Paleta de colores y estilos base
```

La explicación completa, con cómo viajan los datos, dónde va cada archivo y cómo agregar una página o una demo, está en
la [guía del código](docs/GUIA-DEL-CODIGO.md).

## Licencia

Todos los derechos reservados (ver [LICENSE](LICENSE)). El código está publicado para que se pueda
ver, no para reutilizarlo. Las demos son simulaciones con datos ficticios: no contienen el código
ni la información de los sistemas reales que representan.
