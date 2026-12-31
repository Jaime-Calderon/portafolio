# Jaime Calderón — sitio web personal

Mi sitio de presentación profesional. Cuento quién soy, qué servicios ofrezco y cómo trabajo, y
enseño mis proyectos con **demos interactivas** que se pueden probar ahí mismo.

Funciona en español e inglés y tiene modo claro, oscuro y automático.

**Página publicada:** <https://jcalderon.jcalderondo02.workers.dev>

## Capturas

<!--
  Guarda las imágenes en docs/capturas/ y cambia cada "Captura pendiente" por su línea:
  ![Portada del sitio](docs/capturas/portada.png)
  ![Demo del punto de venta](docs/capturas/demo-punto-de-venta.png)
  ![Página para cotizar](docs/capturas/cotizar.png)
-->

| Portada             | Demo del punto de venta | Cotizar             |
| ------------------- | ----------------------- | ------------------- |
| _Captura pendiente_ | _Captura pendiente_     | _Captura pendiente_ |

## Lo que tiene

- **Página principal:** portada, sobre mí, servicios, proyectos y contacto.
- **Perfil:** formación, experiencia, habilidades y certificaciones, en su propia página.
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
- **Aviso de privacidad** en `#privacidad`, con una versión corta junto a los datos de contacto al cotizar.
- **Accesible:** se puede usar completo con teclado y lector de pantalla, y respeta la preferencia
  de menos movimiento.
- **Ligero:** las demos y el cotizador solo se descargan cuando alguien los abre.

## Con qué está hecho

| Parte          | Tecnología                                                          |
| -------------- | ------------------------------------------------------------------- |
| Interfaz       | React 19 y TypeScript                                               |
| Estilos        | Tailwind CSS 4, Plus Jakarta Sans e íconos de Lucide                |
| Compilación    | Vite                                                                |
| Base de datos  | Firebase (Cloud Firestore), solo para guardar lo que llega al cotizar |
| Hosting        | Cloudflare Workers                                                  |
| Calidad        | Oxlint y las pruebas que ya trae Node.js                            |

## Cómo correrlo

Requisito: Node.js 22.18 o más reciente. El sitio corre desde la 20.19, pero las pruebas no.

```bash
git clone https://github.com/Jaime-Calderon/portafolio.git
cd portafolio
npm install
npm run dev
```

Se abre en <http://localhost:5173/>. Las demos tienen enlace directo, por ejemplo
<http://localhost:5173/#demo-citas>, y las otras páginas están en
`#que-incluye`, `#preguntas`, `#cotizar` y `#privacidad`.

No hace falta configurar nada más: sin Firebase, el cotizador finge el envío y lo dice en pantalla.

| Comando           | Qué hace                                                                          |
| ----------------- | --------------------------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga instantánea.                                   |
| `npm run build`   | Revisa los tipos y genera la versión de producción en `dist/`.                    |
| `npm run preview` | Sirve en <http://localhost:4173/> lo que generó `npm run build`.                  |

## Cómo correr las pruebas

```bash
npm test
npm run lint
```

- `npm test` revisa el cotizador: precios, rangos, tiempos, reglas de cada paso y el mensaje que se guarda. Las
  pruebas están en `tests/` y no necesitan Firebase ni internet.
- `npm run lint` revisa el código con Oxlint, incluidas reglas de accesibilidad.

## Conectar el cotizador con Firebase

Los precios están en `src/content/pricing.ts`. El cotizador guarda cada proyecto en Firestore
(colección `mensajes`). Para conectarlo, copia `.env.example` como `.env.local` y pega la configuración de la app web de tu
proyecto de Firebase. `.env.local` no se sube a GitHub. Sin ese archivo no se guarda nada:
`npm run dev` finge el envío para poder probar, y el sitio publicado avisa y ofrece mandarlo por correo.

Las reglas de `firestore.rules` solo dejan crear mensajes con los campos esperados; nadie puede
leerlos desde el sitio, así que se revisan en la consola de Firebase. Si cambias las reglas, súbelas con
`firebase deploy --only firestore:rules --project TU-PROYECTO`.

## Cómo se publica

Cloudflare está conectado a este repositorio: cada cambio en `main` se compila con `npm run build` y publica `dist/`.

- Los valores de `.env.example` también van en Cloudflare, en **Settings → Build → Build variables and secrets**. Se
  usan al compilar: si cambias uno, hay que volver a lanzar el build.
- `public/_headers` agrega las protecciones del navegador; por ejemplo, que otra página no pueda mostrar esta incrustada.

## Cómo está organizado

```text
src/
├─ content/        Todos los textos y datos: ningún componente trae texto escrito a mano
│  ├─ es/  en/     Textos de cada idioma: un archivo por página y uno por demo
│  ├─ types/       La forma de los textos (si falta uno en algún idioma, no compila)
│  ├─ demo-data/   Números ficticios de las demos, cuadrados entre sí
│  └─ site.ts      Lo que no se traduce: nombre, correo, enlaces
├─ pages/          Una carpeta por página: home, included, demos, faq, profile, quote y privacy
├─ components/     Solo lo que comparten varias páginas
│  ├─ layout/      Menú, pie de página y los marcos de páginas y secciones
│  ├─ controls/    Selectores de idioma y de tema
│  └─ ui/          Botones, tarjetas, etiquetas e íconos
├─ i18n/  theme/   Idioma y tema activos
├─ hooks/  lib/    Utilidades pequeñas
└─ index.css       Paleta de colores y estilos base
tests/             Pruebas del cotizador
docs/              Guía del código
```

La explicación completa, con cómo viajan los datos, dónde va cada archivo y cómo agregar una página o una demo, está en
la [guía del código](docs/GUIA-DEL-CODIGO.md).

## Licencia

Todos los derechos reservados (ver [LICENSE](LICENSE)). El código está publicado para que se pueda
ver, no para reutilizarlo. Las demos son simulaciones con datos ficticios: no contienen el código
ni la información de los sistemas reales que representan.
