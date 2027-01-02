import type { FaqContent } from '../types/index.ts'

/** Textos en español de las preguntas frecuentes y de su invitación en la principal. */
export const faq: FaqContent = {
  open: 'Preguntas',
  teaser: {
    eyebrow: 'Preguntas frecuentes',
    title: '¿Tienes dudas?',
    description: 'Aquí respondo lo más común sobre cambios, pagos, soporte y costos aparte.',
    cta: 'Ver preguntas frecuentes',
  },
  title: 'Preguntas frecuentes',
  description: 'Abre una pregunta para ver su respuesta. Si falta la tuya, escríbeme.',
  items: (monthly) => [
    {
      question: '¿Qué pasa si se me ocurre otra función?',
      answer:
        'No hay problema. Si todavía no firmamos, la agregamos a la propuesta. Si ya empezamos, te digo cuánto cuesta y cuánto tiempo suma, y tú decides. No hago ni cobro nada extra sin que lo apruebes.',
    },
    {
      question: '¿Hasta cuándo puedo pedir cambios?',
      answer:
        'Antes del contrato, los que quieras. En la revisión de la mitad ajustamos lo que ya acordamos. Una función que no está en la propuesta se cotiza aparte.',
    },
    {
      question: '¿Qué incluye el mes después de la entrega?',
      answer:
        'Capacitación, dudas y corrección de errores míos: si algo que acordamos no funciona como quedó en la propuesta, lo arreglo sin costo. No incluye funciones nuevas ni cambios a lo que ya aprobaste.',
    },
    {
      question: '¿Y después de ese mes?',
      answer: `Puedes quedarte con la plataforma por tu cuenta o tomar la mensualidad, desde ${monthly} al mes: servidor y respaldos, actualizaciones y correcciones, soporte y cambios pequeños.`,
    },
    {
      question: '¿Cómo se paga?',
      answer:
        '50% para empezar y 50% a la entrega. El rango de la página es un estimado; el precio final queda en la propuesta.',
    },
    {
      question: '¿Hay costos aparte?',
      answer:
        'Puede haber costos de otras empresas, como el dominio, las tiendas de apps o la comisión por cobrar con tarjeta. Te los detallo en la propuesta.',
    },
    {
      question: '¿También me consigues el equipo?',
      answer:
        'Sí. Si tu sistema necesita impresora de tickets, lector de códigos, cajón de dinero o pantallas, yo lo consigo, lo instalo y lo dejo funcionando. Se cotiza aparte del sistema y tú decides si lo compras conmigo o por tu cuenta. La instalación es solo en la zona metropolitana de la Ciudad de México.',
    },
  ],
  more: '¿No está tu pregunta?',
}
