import type { RewardsDemoContent } from '../types/index.ts'

/** Textos en inglés de la demo "Rewards app". */
export const rewards: RewardsDemoContent = {
  // ─── Nombre, presentación y pasos ───
  tab: 'Rewards app',
  windowTitle: 'Demo Café',
  features: {
    audience: 'For cafés, restaurants and shops with regular customers',
    headline: 'Bring your customers back, and make them want to come back',
    summary:
      'A loyalty app for iOS and Android: your customers earn points with every purchase, trade them for rewards and hear about your promotions. It’s a sample project, so you can picture it with your brand.',
    highlights: [
      'Points with every purchase',
      'Redeem with a code at the counter',
      'Promotions straight to their phone',
    ],
  },
  steps: [
    {
      title: 'Points card',
      description:
        'Customers earn points with every purchase and see how close they are to their reward.',
      hint: 'Simulate a purchase to earn points.',
      what:
        'Every purchase adds points to the customer’s card, and a bar shows how far they are from their next reward.',
      why: 'Seeing the reward so close makes people want to come back. And no more paper cards lost in a wallet.',
      gain: 'Customers come back more often, and you finally know who your regulars are.',
    },
    {
      title: 'Redeem rewards',
      description: 'They trade points for rewards with a code they show at the register.',
      hint: 'Redeem an available reward.',
      what:
        'The customer picks a reward and the app gives them a code to show at the counter. The points come off right away.',
      why: 'Redeeming is as easy as showing a phone: no stamps, no slips and no arguments.',
      gain: 'Rewarding your customers doesn’t slow down the line.',
    },
    {
      title: 'Promotions',
      description: 'Alerts and promotions that bring them back more often.',
      hint: 'Simulate a notification.',
      what:
        'You send news and promotions that reach your customers as a notification on their phone, like double points or a birthday treat.',
      why: 'You talk directly to people who already know you and like what you sell.',
      gain: 'You fill slow hours with a well-timed promo, like a 2-for-1 from 5 to 7.',
    },
  ],

  // ─── Celular, cuenta y puntos ───
  tabs: ['Card', 'Rewards', 'Promos'],
  customer: 'Ana',
  greeting: (name) => `Hi, ${name}`,
  level: 'Silver level',
  points: 'points',
  initialPoints: 120,
  purchasePoints: 50,
  simulatePurchase: (points) => `Simulate a purchase (+${points} points)`,
  pointsAdded: (points) => `You earned ${points} points.`,
  toNextReward: (points, reward) => `${points} points to go for: ${reward}`,
  rewardReady: 'You have rewards to redeem!',

  // ─── Premios y canje ───
  rewardsTitle: 'Rewards',
  rewardItems: [
    { name: 'Americano', cost: 150 },
    { name: 'Dessert of the day', cost: 250 },
    { name: 'Breakfast for two', cost: 600 },
  ],
  redeem: 'Redeem',
  missing: (points) => `${points} pts to go`,
  codeTitle: 'Show this code at the register',
  codeHint: 'Valid for 15 minutes',
  done: 'Done',
  redeemed: (reward) => `You redeemed: ${reward}.`,

  // ─── Promociones y notificaciones ───
  promosTitle: 'Promotions',
  promos: [
    { title: '2-for-1 desserts', detail: 'Today, 5 to 7 pm.' },
    { title: 'Double points', detail: 'This weekend, on purchases of $150 or more.' },
    { title: 'Birthday treat', detail: 'A free dessert during your birthday month.' },
  ],
  simulateNotification: 'Simulate a notification',
  notificationTitle: 'Double points today!',
  notificationBody: 'Your favorite coffee earns double points until 7 pm.',
  now: 'now',
}
