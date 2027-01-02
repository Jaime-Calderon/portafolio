# Guía del código

Cómo está armado el sitio, por dónde viajan los datos y dónde tocar para cambiar algo. Para
correrlo, ve el [README](../README.md).

## La idea general

El sitio tiene tres capas, y cada una solo habla con la de abajo:

1. **Contenido** (`src/content/`): todos los textos en los dos idiomas y los números ficticios.
   No tiene nada de pantalla.
2. **Estado global** (`src/i18n/` y `src/theme/`): qué idioma y qué tema están activos.
3. **Pantallas** (`src/pages/` y `src/components/`): dibujan el sitio. Leen sus textos con `useContent()` y
   nunca traen texto escrito a mano.

Así, cambiar una frase nunca obliga a tocar un componente, y agregar un idioma solo pide una
carpeta nueva de textos.

## Cómo arranca

```text
index.html      Antes de pintar, un script corto pone el tema guardado (no hay destello blanco).
  └─ main.tsx   Carga la tipografía y los estilos y monta todo dentro de:
     ├─ LanguageProvider   idioma activo (guardado en el navegador o el del sistema)
     └─ ThemeProvider      tema activo (claro, oscuro o el del sistema)
        └─ App.tsx         el menú y las siete páginas
```

## Contenido: `src/content/`

| Ruta | Qué tiene |
| ---- | --------- |
| `index.ts` | La única puerta de entrada: los componentes importan de aquí y de ningún otro archivo. |
| `site.ts` | Lo que no se traduce: nombre, correo, domicilio del aviso de privacidad, GitHub, CV, lenguajes de programación y las direcciones de páginas y secciones. |
| `es/`, `en/` | Los textos de cada idioma, un archivo por página: `sections.ts` (el menú y la principal), `included.ts`, `faq.ts`, `quote.ts`, `privacy.ts` y `demos.ts`, más uno por demo. `index.ts` los junta. |
| `types/` | La forma que deben tener los textos. Si un idioma no tiene un texto, el proyecto no compila. |
| `pricing.ts` | Los precios de "Cotizar": mínimos, tamaños de los extras, pasar los datos que ya tienen, factor, ancho y topes del rango, tiempo y mensualidad. Solo números. |
| `demo-data/` | Números ficticios (ventas, citas, clientes). No se traducen; los nombres van en `es/` y `en/`, en el mismo orden. |

Dentro de cada archivo de textos, los grupos de campos llevan un título (`// ─── Cocina ───`)
igual al de su tipo, para encontrar rápido cada pantalla.

**Para cambiar un texto:** búscalo en `es/` y en `en/` y cámbialo en los dos.
**Para agregar un campo:** agrégalo en `types/` y TypeScript te marca los dos idiomas donde falta.

## Dónde va cada archivo

```text
src/pages/         Una carpeta por página, con todo lo que solo usa esa página
├─ home/           La principal: una sección por archivo y PageTeaser, el resumen que lleva a otra página
├─ included/       "Qué incluye"
├─ demos/          Las demos, con una carpeta por demo
├─ faq/            Preguntas frecuentes
├─ profile/        Perfil: formación, experiencia, habilidades y certificaciones
├─ privacy/        Aviso de privacidad
└─ quote/          "Cotizar"; sus pasos están en steps/
src/components/    Solo lo que usan varias páginas
├─ layout/         El menú y los marcos: PageView y PageHeader (páginas), Section (secciones) y Footer
├─ controls/       Botones de idioma y de tema
└─ ui/             Piezas pequeñas: botones, tarjetas, etiquetas, íconos
src/hooks/         Lógica de React que usan varias páginas
src/lib/           Utilidades sin pantalla: direcciones, Firebase, guardar en el navegador
```

Para que siga ordenado:

1. **¿Lo usa una sola página?** Va en la carpeta de esa página. **¿Lo usan dos o más?** Va en `components/`,
   `hooks/` o `lib/`. Una página nunca importa de la carpeta de otra.
2. **Un archivo hace una sola cosa** y se llama como lo que exporta (`FaqPage.tsx` exporta `FaqPage`). Si pasa
   de unas 300 líneas, o si necesitas una "y" para decir qué hace, pártelo.
3. **Los cálculos van aparte de la pantalla,** en un `*-model.ts` que se puede probar sin abrir el navegador.
4. **Si copias y pegas el mismo diseño por segunda vez,** conviértelo en una pieza de `ui/` o `layout/`.
5. **Los imports van siempre en el mismo orden:** paquetes, lo compartido y al final los vecinos.

## Las páginas y el menú

| Página | Dirección | Archivo |
| ------ | --------- | ------- |
| Principal | `#inicio` y las de sus secciones | `home/HomePage.tsx` |
| Qué incluye | `#que-incluye` | `included/IncludedPage.tsx` |
| Demos | `#demo-…` | `demos/DemosPage.tsx` |
| Preguntas frecuentes | `#preguntas` | `faq/FaqPage.tsx` |
| Perfil | `#perfil` | `profile/ProfilePage.tsx` |
| Cotizar | `#cotizar` | `quote/QuotePage.tsx` |
| Aviso de privacidad | `#privacidad` | `privacy/PrivacyPage.tsx` |

`src/lib/page-route.ts` dice qué página toca (`usePage`) y a dónde lleva cada enlace (`pageHref`). La principal
se queda atrás, sin recibir foco ni clics, y por eso conserva su lugar al regresar. Con un enlace las otras
páginas empiezan arriba; con el botón "atrás" siguen donde estaban (`src/lib/hash.ts` sabe cuál de los dos fue).

El menú es el mismo en todas. `useNavLinks` junta los enlaces; `DesktopNav` y `MobileMenu` los dibujan.

- **Para cambiar una pregunta:** `items` en `faq.ts`, en los dos idiomas. La mensualidad llega de
  `pricing.ts`; no la escribas a mano.
- **Para cambiar un servicio por área:** su descripción está en `catalog`, en `included.ts`; su nombre, en `quote.ts`, porque es el
  mismo de "Cotizar". El enlace directo es `#servicios-por-area` (`catalogHref`).
- **Para cambiar los pasos de trabajo:** `workflow.steps` en `included.ts`. Los mismos salen al final del resumen
  de "Cotizar", menos el primero ("Cotiza"), porque ahí la persona ya lo hizo.
- **Para cambiar el aviso de privacidad:** `privacy.ts`, en los dos idiomas, junto con su fecha (`updated`). No está en
  el menú: se llega desde el pie de la principal y desde el paso de contacto de "Cotizar". Si el formulario pide un
  dato nuevo, agrégalo ahí.
- **Para cambiar el resumen que sale en la principal:** `teaser`, en esos mismos dos archivos.
- **Para agregar una página:** su dirección en `pageIds` y `pageTitleIds` (`site.ts`), en `page-route.ts` y, si va
  en el menú, en `useNavLinks`; sus textos en `types/`, `es/` y `en/`; y su carpeta en `pages/` con `PageView` y `PageHeader`.
  Después súmala a `App.tsx`.

## Cómo funciona "Cotizar"

Está en `src/pages/quote/`. Se descarga sola al abrirse y sigue montada al
cerrarla, para que nadie pierda su lista por salir a ver una demo.

Lo primero que pregunta es qué quiere hacer la persona, y de ahí salen dos caminos (`stepsFor` en
`quote-model.ts`):

- **Algo nuevo:** arma el proyecto, dice si hay que pasar sus datos y cómo se lo imagina, y ve un rango.
- **Ya tiene plataforma:** no ve funciones ni precios; cuenta qué necesita, dice si hay que pasar sus datos y
  se revisa antes de la videollamada.

| Archivo | Qué hace |
| ------- | -------- |
| `QuoteForm.tsx` | Guarda todo el estado, pasa de un paso a otro y envía. |
| `quote-model.ts` | Las reglas y el cálculo, sin nada de pantalla. Cada cambio devuelve la selección nueva y lo que tuvo que quitar. Sus pruebas están en `tests/` (`npm test`). |
| `quote-message.ts` | Revisa que no falte nada en cada paso y arma el mensaje que se guarda. |
| `quote-text.ts` | Convierte la selección en textos para la barra, el resumen y el correo de respaldo. |
| `QuoteTotal.tsx`, `RollingNumber.tsx` | La barra de abajo y el rango con números de contador. |
| `QuoteThanks.tsx` | La pantalla de gracias: a qué correo escribes, el resumen y qué llevar a la videollamada. |
| `steps/ProjectStep.tsx` | El proyecto: quién la usa y las tres columnas (`ProjectColumn`). Las funciones de cada enfoque (`FunctionGroup`) se despliegan de una en una, y en pantallas angostas también las columnas. `WishBox` es "¿No encuentras lo que buscas?". |
| `steps/LookStep.tsx`, `steps/ReviewStep.tsx` | El diseño que se imagina, y lo que necesita quien ya tiene plataforma. |
| `steps/DataQuestion.tsx` | Si necesita que pases su información actual y cómo la tiene; "Otro" pide que lo escriba. Es la misma pregunta en los dos caminos. |
| `steps/BusinessStep.tsx` | Para qué negocio es, cuánto tarda normalmente y la fecha, si lo necesita antes. |
| `steps/DetailsStep.tsx` | Nombre, correo y mensaje. |
| `steps/SummaryStep.tsx` | Lo que quiere, cuánto costaría, lo que falta cotizar, las condiciones y lo que sigue. |

- **Para cambiar un precio:** `pricing.ts`. Para mover todos a la vez, cambia `factor`.
- **Para cambiar el tope del rango:** `shownLimit` en `pricing.ts`. Solo limita lo que se ve (`min` y `max` de
  `Quote`); el mensaje guarda el rango sin topes (`realMin` y `realMax`).
  Cuando el máximo llega al tope (`isFrom`), en pantalla dice "Desde" y el mínimo, sin máximo.
- **Para cambiar cuánto tarda:** `pricePerWeek` en `pricing.ts`. El tiempo sale del rango de precio sin topes. En pantalla
  se detiene en `shownWeeks` (3 meses); el mensaje guarda las semanas reales (`realWeeks`).
- **Para cambiar lo que cuesta pasar sus datos:** `dataTransfer` en `pricing.ts`; `null` es "por cotizar". El
  límite de filas del Excel es `sheetRows` y sale en las condiciones del resumen. Solo se suma si hay rango.
- **Para agregar un extra:** súmalo a `QuoteExtra` (`types/quote.ts`), a su enfoque en `pricing.ts`, a los
  textos de los dos idiomas y a la lista de `firestore.rules`.
- **Lo que se guarda** es `ContactMessage` (`src/lib/firebase.ts`). Si cambia, cambia también
  `firestore.rules`, incluido su número de campos: rechaza lo que no conozca. Firebase también rechaza un mensaje
  si revisarlo pasa de 1,000 operaciones, y uno con todo elegido anda cerca: prueba siempre ese caso.
- **Sin Firebase configurado,** `npm run dev` finge el envío y lo dice en pantalla. Ya publicado, o si falla
  el guardado, sale un aviso con un enlace para mandar lo mismo por correo.

## Cómo funcionan las demos

### La pantalla

Las demos se abren con la dirección: `#demo-punto-de-venta`, `#demo-citas`, etc., y
`/caracteristicas` al final para la otra pestaña. `src/lib/demo-route.ts` lee y cambia esa
dirección, así funcionan el botón de atrás del navegador y los enlaces directos.

```text
DemosPage       La página de demos. Se abre cuando la dirección es #demo-…
  └─ DemoTour   Se descarga solo al abrir una demo. Pestañas "Demo" y "Características":
     ├─ Demo             pasos a un lado y la app dentro de su marco (ventana o celular)
     └─ DemoFeatures     una tarjeta por pantalla, con una miniatura en vivo de la misma demo
```

- `demo-screens.ts` es el registro: qué componente es cada demo y qué marco usa en cada paso.
- `DemoFrame.tsx` dibuja la ventana o el celular. Tiene la misma estructura en los dos casos,
  para que la demo no se reinicie al cambiar de marco (la agenda pasa del celular a la ventana).
- `demo-shared.ts` tiene los estilos de botones y campos de todas las demos. Los formatos de dinero y
  porcentajes son de todo el sitio: `src/hooks/useFormatters.ts`.
- `charts.tsx` y `ColumnChart.tsx` tienen las gráficas: tarjetas de cifras, barras ordenadas, barra dividida y
  columnas. Todas usan los mismos tres colores, revisados para daltonismo.

### Cada demo

Las cuatro carpetas (`pos/`, `production/`, `booking/`, `rewards/`) siguen la misma forma:

| Archivo | Qué hace |
| ------- | -------- |
| `PosDemo.tsx` (`ProductionDemo`, `BookingDemo`, `RewardsDemo`) | Guarda el estado que comparten todos los pasos, define las acciones y elige qué pantalla mostrar. |
| Un archivo por pantalla (`PosOrder`, `PosKitchen`…) y por pieza grande (`PosMovements`, `BookingAppointment`…) | Solo dibuja. Recibe datos y funciones; no guarda nada importante. |
| `*-model.ts` | Las reglas y los cálculos, sin nada de pantalla (horarios que caben, totales, cambio en efectivo…). |
| `*-ui.tsx` | Piezas pequeñas que se repiten en varias pantallas de esa demo (solo producción y citas lo necesitan). |

El estado vive arriba para que todo se conecte. Por ejemplo, lo que cobras en el punto de venta
aparece en el corte de caja y en las estadísticas, y una cita apartada en el celular aparece en
la agenda y en el dinero del día.

### Agregar una demo nueva

1. Agrega su id en `DemoId` (`types/demos.ts`), su dirección en `demoIds` y su lugar en
   `demoOrder` (`site.ts`).
2. Crea su tipo en `types/` y sus textos en `es/` y `en/`, y súmalos en `demos.ts`.
3. Crea su carpeta en `pages/demos/` con la forma de arriba y regístrala en `demo-screens.ts`.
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
