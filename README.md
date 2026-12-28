# Jaime Calderón — sitio web personal

Mi sitio de presentación profesional. Cuento quién soy, qué servicios ofrezco y cómo trabajo, y
enseño mis proyectos con **demos interactivas** que se pueden probar ahí mismo.

Hecho con **React, TypeScript, Vite y Tailwind CSS**. Funciona en español e inglés y tiene modo
claro, oscuro y automático.

## Lo que tiene

- **Secciones:** portada, sobre mí, servicios, proyectos, proceso de trabajo en 4 pasos, perfil
  (formación, experiencia, habilidades y certificaciones) y contacto.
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
- **Accesible:** se puede usar completo con teclado y lector de pantalla, y respeta la preferencia
  de menos movimiento.
- **Ligero:** las demos solo se descargan cuando alguien abre una.

## Cómo correrlo

Requisito: Node.js 20.19 o más reciente.

```bash
npm install
npm run dev
```

Se abre en <http://localhost:5173/>. Las demos tienen enlace directo, por ejemplo
<http://localhost:5173/#demo-citas>.

| Comando           | Qué hace                                                               |
| ----------------- | ---------------------------------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga instantánea.                        |
| `npm run build`   | Revisa los tipos y genera la versión de producción en `dist/`.         |
| `npm run preview` | Sirve la versión de producción en <http://localhost:4173/>.            |
| `npm run lint`    | Revisa el código con Oxlint, incluidas reglas de accesibilidad.        |

## Cómo está organizado

```text
src/
├─ content/        Todos los textos y datos: ningún componente trae texto escrito a mano
│  ├─ es/  en/     Textos de cada idioma: un archivo por sección del sitio y uno por demo
│  ├─ types/       La forma de los textos (si falta uno en algún idioma, no compila)
│  ├─ demo-data/   Números ficticios de las demos, cuadrados entre sí
│  └─ site.ts      Lo que no se traduce: nombre, correo, enlaces
├─ components/
│  ├─ layout/      Menú, pie de página y contenedor de sección
│  ├─ sections/    Una sección del sitio por archivo
│  ├─ demos/       Pantalla de demos y una carpeta por demo
│  ├─ controls/    Selectores de idioma y de tema
│  └─ ui/          Botones, tarjetas, etiquetas e íconos
├─ i18n/  theme/   Idioma y tema activos
├─ hooks/  lib/    Utilidades pequeñas
└─ index.css       Paleta de colores y estilos base
```

La explicación completa, con cómo viajan los datos y cómo agregar una sección o una demo, está en
la [guía del código](docs/GUIA-DEL-CODIGO.md).

## Licencia

Todos los derechos reservados (ver [LICENSE](LICENSE)). El código está publicado para que se pueda
ver, no para reutilizarlo. Las demos son simulaciones con datos ficticios: no contienen el código
ni la información de los sistemas reales que representan.
