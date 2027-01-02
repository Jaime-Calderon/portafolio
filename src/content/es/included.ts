import type { IncludedContent } from '../types/index.ts'

/** Textos en español de la página "Qué incluye" y de su resumen en la principal. */
export const included: IncludedContent = {
  open: 'Qué incluye',
  teaser: {
    eyebrow: 'Qué incluye',
    title: 'Tú sigues con tu negocio. Yo me encargo del cambio.',
    description:
      'Partimos de lo que ya usas, lo pruebas a la mitad, capacito a tu equipo y durante un mes después de la entrega resuelvo dudas y corrijo errores.',
    cta: 'Ver qué incluye',
  },
  eyebrow: 'Qué incluye',
  title: 'Tú sigues con tu negocio. Yo me encargo del cambio.',
  description: 'No tienes que empezar de cero: partimos de lo que ya usas.',
  cards: [
    {
      icon: 'transfer',
      title: 'Puedes traer lo que ya tienes',
      badge: 'Opcional',
      description:
        '¿Llevas todo en libreta, en Excel o en otro sistema? Lo puedo pasar al nuevo y lo revisamos juntos antes de arrancar. El costo depende de cómo lo tengas.',
    },
    {
      icon: 'preview',
      title: 'Lo ves antes de que esté terminado',
      description:
        'A la mitad te muestro una versión de prueba para que la uses y me digas qué ajustar.',
    },
    {
      icon: 'training',
      title: 'Tu equipo aprende a usarlo',
      description: 'Te capacito a ti y a quienes lo vayan a usar.',
    },
    {
      icon: 'support',
      title: 'No te dejo solo',
      description: 'Durante un mes después de la entrega resuelvo dudas y corrijo errores.',
    },
    {
      icon: 'privacy',
      title: 'Tu información es tuya',
      description:
        'Cada persona entra con su propio usuario y ve solo lo que le toca, para que tus datos estén protegidos. No comparto tu información ni la uso para otra cosa, y si un día te vas, te llevas una copia.',
    },
    {
      icon: 'hardware',
      title: 'Equipo para tu negocio',
      badge: 'Opcional',
      description:
        'Si lo necesitas, yo consigo, instalo y dejo funcionando el equipo: impresora de tickets, cajón de dinero, lector de códigos de barras, y tablets o pantallas para cocina y mostrador. Se cotiza aparte y tú decides si lo compras conmigo o por tu cuenta. Instalo solo en la zona metropolitana de la Ciudad de México.',
    },
  ],
  catalog: {
    title: 'Servicios por área',
    description: 'Esto es lo que puedes elegir al cotizar. Abre un área para ver qué trae y qué le puedes agregar.',
    areas: {
      internal: {
        description: 'Para que tu equipo sepa qué hacer y en qué va cada cosa.',
        included: ['Tareas con responsable y fecha, para que nada se quede en el aire.'],
      },
      admin: {
        description: 'Para tener claras las cuentas de tu negocio.',
        included: ['Lo que entra y lo que sale, en un solo lugar.'],
      },
      pos: {
        description: 'Para cobrar rápido y que cada venta quede registrada.',
        included: ['Eliges los productos, cobras y la venta queda guardada.'],
      },
      loyalty: {
        description: 'Para conocer a tus clientes y que tengan motivos para regresar.',
        included: [
          'Los datos básicos de cada cliente.',
          'Qué ha comprado cada quien y cuándo.',
          'Se juntan con cada compra y se cambian por recompensas.',
        ],
      },
      agenda: {
        description: 'Para organizar tus citas sin andar buscando mensajes.',
        included: ['Qué hay cada día y a qué hora, sin que se encimen.'],
      },
      store: {
        description: 'Para vender en línea, aunque tu local esté cerrado.',
        included: [
          'Tus productos con foto, precio y descripción.',
          'Tus clientes juntan todo lo que quieren en un solo pedido.',
          'Qué te pidieron y en qué va cada entrega.',
        ],
      },
      payments: {
        description: 'Para que tus clientes paguen en línea sin que tengas que estar al pendiente.',
        included: [
          'Pagan desde su celular o su computadora.',
          'En cuanto pasa el pago, el sistema les avisa a ti y a tu cliente.',
          'Le regresas su dinero a un cliente cuando haga falta.',
        ],
      },
    },
    extras: {
      meetings: 'Quién estuvo, qué se acordó y qué le toca a cada quien.',
      prototypes: 'En qué etapa va cada producto y qué le falta.',
      inventory: 'Qué tienes, cuánto queda y qué se movió.',
      gantt: 'Tus proyectos en una línea de tiempo, para ver qué sigue y qué se atrasa.',
      whiteboard: 'Un espacio para dibujar ideas y acomodarlas en equipo.',
      reports: 'Resúmenes por día, semana o mes, para ver cómo vas.',
      cashCut: 'Cuánto se cobró en el turno y cuánto debe haber en caja.',
      reconciliation: 'Compara lo que dice el sistema con lo que hay de verdad y te marca las diferencias.',
      kitchen: 'El pedido llega a la cocina al momento, sin papelitos.',
      tables: 'Cuáles están ocupadas y cuánto lleva cada una.',
      promotions: 'Ofertas para tus clientes, con fecha de inicio y de fin.',
      birthday: 'Una recompensa especial en su día.',
      staffAvailability: 'Los horarios y días libres de cada persona de tu equipo.',
      reminders: 'Un aviso antes de la cita, para que no se les olvide.',
      recurring: 'Cobros que se repiten solos, como una mensualidad.',
    },
    platforms: {
      web: 'Se abre en cualquier navegador, sin instalar nada.',
      ios: 'Para iPhone y iPad.',
      android: 'Para celulares y tablets Android.',
      ownDomain: 'Tu propia dirección en internet, como tunegocio.com.mx.',
    },
    missing: 'Cuéntamelo al cotizar y lo platicamos.',
  },
  workflow: {
    title: 'Cómo trabajamos',
    stepLabel: 'Paso',
    steps: [
      {
        icon: 'quote',
        title: 'Cotiza',
        description:
          'Arma tu proyecto en la página y ve un rango de precio, o escríbeme directo.',
      },
      {
        icon: 'call',
        title: 'Videollamada',
        description:
          'Afinamos los detalles. Hacemos las que hagan falta hasta que quede claro qué quieres.',
      },
      {
        icon: 'proposal',
        title: 'Propuesta y contrato',
        description:
          'Dejamos por escrito las funciones, el tiempo y el precio final. Empiezo con el 50% de anticipo.',
      },
      {
        icon: 'build',
        title: 'Desarrollo con revisión a la mitad',
        description: 'Construyo tu proyecto y a la mitad lo revisas para ajustar a tiempo.',
      },
      {
        icon: 'delivery',
        title: 'Entrega y capacitación',
        description:
          'Pagas el 50% restante, te entrego todo funcionando y te enseño a usarlo.',
      },
    ],
  },
  doubts: '¿Te quedó alguna duda?',
  faqLink: 'Ver preguntas frecuentes',
}
