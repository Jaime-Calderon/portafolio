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
        'No la comparto ni la uso para otra cosa. Si un día te vas, te llevas una copia.',
    },
  ],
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
