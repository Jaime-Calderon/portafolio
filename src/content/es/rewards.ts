import type { RewardsDemoContent } from '../types/index.ts'

/** Textos en español de la demo "App de recompensas". */
export const rewards: RewardsDemoContent = {
  // ─── Nombre, presentación y pasos ───
  tab: 'App de recompensas',
  windowTitle: 'Café Demo',
  features: {
    audience: 'Para cafeterías, restaurantes y tiendas con clientes frecuentes',
    headline: 'Que tus clientes regresen, y que regresen por gusto',
    summary:
      'Una app de lealtad para iOS y Android: tus clientes juntan puntos con cada compra, los cambian por premios y se enteran de tus promociones. Es un proyecto de ejemplo para que veas cómo se vería con tu marca.',
    highlights: [
      'Puntos con cada compra',
      'Canje con código en caja',
      'Promociones directo al celular',
    ],
  },
  steps: [
    {
      title: 'Tarjeta de puntos',
      description:
        'Tus clientes suman puntos con cada compra y ven cuánto les falta para su premio.',
      hint: 'Simula una compra para sumar puntos.',
      what:
        'Cada compra suma puntos a la tarjeta del cliente, y una barra le muestra cuánto le falta para su siguiente premio.',
      why:
        'Ver el premio tan cerquita da ganas de volver. Y ya no hay tarjetas de cartón que se pierden en la cartera.',
      gain: 'Clientes que regresan más seguido, y por fin sabes quiénes son tus clientes frecuentes.',
    },
    {
      title: 'Canjear premios',
      description: 'Cambian sus puntos por premios con un código que muestran en caja.',
      hint: 'Canjea un premio disponible.',
      what:
        'El cliente elige su premio y la app le da un código para mostrar en caja. Los puntos se descuentan al momento.',
      why: 'Canjear es tan fácil como enseñar el celular: sin sellos, sin papelitos y sin discusiones.',
      gain: 'Premiar a tus clientes no te quita tiempo en caja.',
    },
    {
      title: 'Promociones',
      description: 'Avisos y promociones para que regresen más seguido.',
      hint: 'Simula una notificación.',
      what:
        'Mandas avisos y promociones que les llegan a tus clientes como notificación en el celular, como puntos dobles o un regalo de cumpleaños.',
      why: 'Le hablas directo a quien ya te conoce y le gusta lo que vendes.',
      gain: 'Llenas las horas flojas con una promo bien puesta, como un 2×1 de 5 a 7.',
    },
  ],

  // ─── Celular, cuenta y puntos ───
  tabs: ['Tarjeta', 'Premios', 'Promos'],
  customer: 'Ana',
  greeting: (name) => `Hola, ${name}`,
  level: 'Nivel Plata',
  points: 'puntos',
  initialPoints: 120,
  purchasePoints: 50,
  simulatePurchase: (points) => `Simular compra (+${points} puntos)`,
  pointsAdded: (points) => `Sumaste ${points} puntos.`,
  toNextReward: (points, reward) => `Te faltan ${points} puntos para: ${reward}`,
  rewardReady: '¡Ya tienes premios para canjear!',

  // ─── Premios y canje ───
  rewardsTitle: 'Premios',
  rewardItems: [
    { name: 'Café americano', cost: 150 },
    { name: 'Postre del día', cost: 250 },
    { name: 'Desayuno para dos', cost: 600 },
  ],
  redeem: 'Canjear',
  missing: (points) => `Faltan ${points} pts`,
  codeTitle: 'Muestra este código en caja',
  codeHint: 'Válido por 15 minutos',
  done: 'Listo',
  redeemed: (reward) => `Canjeaste: ${reward}.`,

  // ─── Promociones y notificaciones ───
  promosTitle: 'Promociones',
  promos: [
    { title: '2×1 en postres', detail: 'Hoy, de 5 a 7 pm.' },
    { title: 'Puntos dobles', detail: 'Este fin de semana, en compras desde $150.' },
    { title: 'Regalo de cumpleaños', detail: 'Un postre gratis en tu mes de cumpleaños.' },
  ],
  simulateNotification: 'Simular notificación',
  notificationTitle: '¡Puntos dobles hoy!',
  notificationBody: 'Tu café favorito suma el doble de puntos hasta las 7 pm.',
  now: 'ahora',
}
