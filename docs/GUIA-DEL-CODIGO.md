# Guía del código

Cómo está armado el sitio, por dónde viajan los datos y dónde tocar para cambiar algo. Para
correrlo, ve el [README](../README.md).

## La idea general

El sitio tiene tres capas, y cada una solo habla con la de abajo:

1. **Contenido** (`src/content/`): todos los textos en los dos idiomas y los números ficticios.
   No tiene nada de pantalla.
2. **Estado global** (`src/i18n/` y `src/theme/`): qué idioma y qué tema están activos.
3. **Componentes** (`src/components/`): dibujan la página. Leen sus textos con `useContent()` y
   nunca traen texto escrito a mano.

Así, cambiar una frase nunca obliga a tocar un componente, y agregar un idioma solo pide una
carpeta nueva de textos.

## Cómo arranca

```text
index.html      Antes de pintar, un script corto pone el tema guardado (no hay destello blanco).
  └─ main.tsx   Carga la tipografía y los estilos y monta todo dentro de:
     ├─ LanguageProvider   idioma activo (guardado en el navegador o el del sistema)
     └─ ThemeProvider      tema activo (claro, oscuro o el del sistema)
        └─ App.tsx         menú, las ocho secciones, pie de página, las demos y la página "Cotizar"
```

## Contenido: `src/content/`

| Ruta | Qué tiene |
| ---- | --------- |
| `index.ts` | La única puerta de entrada: los componentes importan de aquí y de ningún otro archivo. |
| `site.ts` | Lo que no se traduce: nombre, correo, GitHub, CV, lenguajes de programación y anclas de las secciones. |
| `es/`, `en/` | Los textos de cada idioma. `sections.ts` tiene las secciones del sitio; `quote.ts`, la página "Cotizar"; `demos.ts`, la pantalla de demos; y hay un archivo por demo. `index.ts` los junta. |
| `types/` | La forma que deben tener los textos. Si un idioma no tiene un texto, el proyecto no compila. |
| `pricing.ts` | Los precios de "Cotizar": mínimos, tamaños de los extras, pasar los datos que ya tienen, factor, ancho del rango, tiempo y mensualidad. Solo números. |
| `demo-data/` | Números ficticios (ventas, citas, clientes). No se traducen; los nombres van en `es/` y `en/`, en el mismo orden. |

Dentro de cada archivo de textos, los grupos de campos llevan un título (`// ─── Cocina ───`)
igual al de su tipo, para encontrar rápido cada pantalla.

**Para cambiar un texto:** búscalo en `es/` y en `en/` y cámbialo en los dos.
**Para agregar un campo:** agrégalo en `types/` y TypeScript te marca los dos idiomas donde falta.

## Componentes: `src/components/`

| Carpeta | Qué tiene |
| ------- | --------- |
| `layout/` | Menú fijo (`Header`), pie de página, `Section`, el contenedor con título que usan todas las secciones, y `PageView`, el marco de las otras páginas (demos y "Cotizar"). |
| `sections/` | Una sección por archivo, en el orden de la página: `Hero`, `About`, `Services`, `Projects`, `Included` ("Qué incluye"), `Profile`, `Faq`, `Contact`. |
| `quote/` | La página "Cotizar". |
| `controls/` | Botones de idioma y de tema. |
| `ui/` | Piezas pequeñas: botones, tarjetas, etiquetas, íconos. |
| `demos/` | La pantalla de demos y una carpeta por demo. |

## Las páginas y el menú

El sitio tiene tres páginas: la principal con sus secciones, las demos (`#demo-…`) y "Cotizar"
(`#cotizar`). El menú es el mismo en todas y marca dónde estás. `src/lib/hash.ts` avisa cuando cambia la
dirección y `usePage` (`src/hooks/`) dice qué página toca. La principal se queda atrás, sin recibir foco
ni clics, y por eso conserva su posición al regresar.

Las secciones del menú están en `navOrder` (`site.ts`). Las preguntas frecuentes (`#preguntas`) no van ahí
porque el menú ya está lleno: se llega desde el pie de página y desde el final de "Qué incluye".

- **Para cambiar una pregunta:** `faq.items` en `sections.ts`, en los dos idiomas. La mensualidad llega de
  `pricing.ts`; no la escribas a mano.
- **Para cambiar los pasos de trabajo:** `included.workflow.steps`. Los mismos salen al final del resumen de
  "Cotizar", menos el primero ("Cotiza"), porque ahí la persona ya lo hizo.

## Cómo funciona "Cotizar"

Se abre con `#cotizar` (`src/lib/quote-route.ts`), se descarga sola al abrirse y sigue montada al
cerrarla, para que nadie pierda su lista por salir a ver una demo.

Lo primero que pregunta es qué quiere hacer la persona, y de ahí salen dos caminos (`stepsFor` en
`quote-model.ts`):

- **Algo nuevo:** arma el proyecto, dice si hay que pasar sus datos y cómo se lo imagina, y ve un rango.
- **Ya tiene plataforma:** no ve funciones ni precios; cuenta qué necesita, dice si hay que pasar sus datos y
  se revisa antes de la videollamada.

| Archivo | Qué hace |
| ------- | -------- |
| `QuoteForm.tsx` | Guarda todo el estado, pasa de un paso a otro, valida y envía. |
| `quote-model.ts` | Las reglas y el cálculo, sin nada de pantalla. Cada cambio devuelve la selección nueva y lo que tuvo que quitar. Sus pruebas están en `tests/` (`npm test`). |
| `QuoteBuilder.tsx` | El proyecto: quién la usa, las tres columnas y "¿No encuentras lo que buscas?". Las funciones de cada enfoque se despliegan de una en una, y en pantallas angostas también las columnas. |
| `LookStep.tsx`, `ReviewStep.tsx` | El diseño que se imagina, y lo que necesita quien ya tiene plataforma. |
| `DataQuestion.tsx` | Si necesita que pases su información actual y dónde la tiene. Es la misma pregunta en los dos caminos. |
| `BusinessStep.tsx` | Para qué negocio es, cuánto tarda normalmente y la fecha, si lo necesita antes. |
| `QuoteTotal.tsx`, `RollingNumber.tsx` | La barra de abajo y el rango con números de contador. |
| `QuoteSummary.tsx` | Lo que quiere, cuánto costaría, lo que falta cotizar, las condiciones y lo que sigue. |
| `QuoteThanks.tsx` | La pantalla de gracias: a qué correo escribes, el resumen y qué llevar a la videollamada. |
| `quote-text.ts` | Convierte la selección en textos para la barra, el resumen y el correo de respaldo. |

- **Para cambiar un precio:** `pricing.ts`. Para mover todos a la vez, cambia `factor`.
- **Para cambiar cuánto tarda:** `pricePerWeek` en `pricing.ts`. El tiempo sale del rango de precio.
- **Para cambiar lo que cuesta pasar sus datos:** `dataTransfer` en `pricing.ts`; `null` es "por cotizar". El
  límite de filas del Excel es `sheetRows` y sale en las condiciones del resumen. Solo se suma si hay rango.
- **Para agregar un extra:** súmalo a `QuoteExtra` (`types/quote.ts`), a su enfoque en `pricing.ts`, a los
  textos de los dos idiomas y a la lista de `firestore.rules`.
- **Lo que se guarda** es `ContactMessage` (`src/lib/firebase.ts`). Si cambia, cambia también
  `firestore.rules`: rechaza cualquier campo que no conozca.
- **Sin Firebase configurado,** `npm run dev` finge el envío y lo dice en pantalla. Ya publicado, o si falla
  el guardado, sale un aviso con un enlace para mandar lo mismo por correo.

## Cómo funcionan las demos

### La pantalla

Las demos se abren con la dirección: `#demo-punto-de-venta`, `#demo-citas`, etc., y
`/caracteristicas` al final para la otra pestaña. `src/lib/demo-route.ts` lee y cambia esa
dirección, así funcionan el botón de atrás del navegador y los enlaces directos.

```text
DemoScreen      La página de demos. Se abre cuando la dirección es #demo-…
  └─ DemoTour   Se descarga solo al abrir una demo. Pestañas "Demo" y "Características":
     ├─ Demo             pasos a un lado y la app dentro de su marco (ventana o celular)
     └─ DemoFeatures     una tarjeta por pantalla, con una miniatura en vivo de la misma demo
```

- `demo-screens.ts` es el registro: qué componente es cada demo y qué marco usa en cada paso.
- `DemoFrame.tsx` dibuja la ventana o el celular. Tiene la misma estructura en los dos casos,
  para que la demo no se reinicie al cambiar de marco (la agenda pasa del celular a la ventana).
- `demo-shared.ts` tiene lo que usan todas las demos: los formatos de dinero y porcentajes y los
  estilos de botones.
- `charts.tsx` tiene las gráficas: tarjetas de cifras, columnas, barras ordenadas y barra
  dividida. Todas usan los mismos tres colores, revisados para daltonismo.

### Cada demo

Las cuatro carpetas (`pos/`, `production/`, `booking/`, `rewards/`) siguen la misma forma:

| Archivo | Qué hace |
| ------- | -------- |
| `PosDemo.tsx` (`ProductionDemo`, `BookingDemo`, `RewardsDemo`) | Guarda el estado que comparten todos los pasos, define las acciones y elige qué pantalla mostrar. |
| Un archivo por pantalla (`PosOrder`, `PosKitchen`…) | Solo dibuja. Recibe datos y funciones; no guarda nada importante. |
| `*-model.ts` | Las reglas y los cálculos, sin nada de pantalla (horarios que caben, totales, cambio en efectivo…). |
| `*-ui.tsx` | Piezas pequeñas que se repiten en varias pantallas de esa demo (solo producción y citas lo necesitan). |

El estado vive arriba para que todo se conecte. Por ejemplo, lo que cobras en el punto de venta
aparece en el corte de caja y en las estadísticas, y una cita apartada en el celular aparece en
la agenda y en el dinero del día.

### Agregar una demo nueva

1. Agrega su id en `DemoId` (`types/demos.ts`), su dirección en `demoIds` y su lugar en
   `demoOrder` (`site.ts`).
2. Crea su tipo en `types/` y sus textos en `es/` y `en/`, y súmalos en `demos.ts`.
3. Crea su carpeta en `components/demos/` con la forma de arriba y regístrala en `demo-screens.ts`.
4. En `projects.items`, ponle `demo: 'su-id'` al proyecto que la abre.

## Estilos

- `src/index.css` tiene la paleta: `:root` es el modo claro y `.dark` el oscuro. Los componentes
  usan nombres de color (`bg-canvas`, `text-ink`, `border-line`), nunca colores sueltos, así que
  cambiar la paleta cambia todo el sitio.
- Tailwind CSS v4: las clases van directo en los componentes. `cn()` (`src/lib/cn.ts`) une clases
  condicionales.
- Las demos usan *container queries* (`@container`, `@2xl:`): se acomodan según el ancho de su
  ventana, no el de la pantalla, por eso también se ven bien en miniatura.

## Convenciones

- Comentarios en español. Cada archivo abre con qué hace, y los bloques largos llevan un título
  `// ─── Título ───` (o `{/* ─── Título ─── */}` dentro de JSX).
- Sin punto y coma, comillas sencillas, líneas de hasta unos 120 caracteres.
- Accesibilidad: todo botón tiene nombre, los cambios importantes se anuncian a lectores de
  pantalla y las animaciones respetan la preferencia de menos movimiento.
- Antes de subir un cambio: `npm run build` (tipos y compilación), `npm run lint` y `npm test`.
