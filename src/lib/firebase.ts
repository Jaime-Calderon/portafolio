import type {
  ContactStage,
  DataSource,
  Language,
  QuoteDomain,
  QuoteExtra,
  QuoteFocus,
  QuotePlatform,
  QuoteStyle,
  QuoteUser,
  QuoteWish,
} from '../content/index.ts'

/**
 * Conexión con Firebase para guardar los mensajes de la página "Cotizar".
 * La configuración viene de .env.local (ver .env.example). Sin ella no se puede guardar:
 * el formulario avisa y ofrece mandar el mensaje por correo.
 */

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

/** Clave pública de reCAPTCHA para App Check, que frena mensajes automáticos. Sin ella se guarda sin esa revisión. */
const recaptchaKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY

export const isFirebaseConfigured = Boolean(config.apiKey && config.projectId && config.appId)

/** Lo que se guarda en la colección `mensajes`. Debe coincidir con firestore.rules. */
export interface ContactMessage {
  /** Qué quiere hacer. Con 'existing' no hay selección ni rango: solo lo que necesita y sus datos. */
  stage: ContactStage
  /** Lo que necesita su plataforma actual, y su enlace o nombre. Vacíos si es algo nuevo. */
  reviewNeed: string
  reviewLink: string
  /** true si avanzó con "Todavía no estoy seguro": llega lo que haya elegido, sin rango. */
  unsure: boolean
  /** Además del dueño, que siempre está. */
  users: QuoteUser[]
  platforms: QuotePlatform[]
  /** 'none' si no eligió página web. */
  domain: QuoteDomain | 'none'
  focuses: QuoteFocus[]
  extras: QuoteExtra[]
  /** Lo que escribió en el enfoque "Otro". */
  other: string
  /** Funciones que pidió con sus palabras. */
  wishes: QuoteWish[]
  /** Si pidió pasar su información actual ('none' si no contestó) y dónde la tiene; solo con 'yes' hay lista. */
  moveData: 'yes' | 'no' | 'none'
  dataSources: DataSource[]
  /** Lo que escribió en la opción "Otro" de sus datos. */
  dataOther: string
  /** Lo que vio al final: un rango, "Por cotizar", o nada si no estaba seguro o ya tiene plataforma. */
  estimate: 'range' | 'quote' | 'none'
  /** Suma exacta de lo elegido, en pesos. La persona nunca la ve; en pantalla solo sale el rango. */
  total: number
  /** El rango real; 0 si no hubo. La persona lo vio con los topes de `pricing.shownLimit`. */
  min: number
  max: number
  /** Mensualidad recomendada, aparte del rango; 0 si no aplica. */
  monthly: number
  /** Las semanas reales; 0 si no hubo rango. La persona las vio con los topes de `pricing.shownWeeks`. */
  weeksMin: number
  weeksMax: number
  /** Estética ('none' si no contestó) y notas de diseño. */
  style: QuoteStyle | 'none'
  designNotes: string
  business: string
  /** Fecha en que lo necesita (2027-01-15); vacía si le sirve el tiempo normal. */
  neededBy: string
  name: string
  email: string
  /** Teléfono o WhatsApp; vacío si no lo dejó. */
  phone: string
  message: string
  language: Language
}

/** Guarda un mensaje. Firebase se descarga solo al enviar, para no pesar en la carga inicial. */
export async function saveContactMessage(data: ContactMessage): Promise<void> {
  if (!isFirebaseConfigured) throw new Error('Falta la configuración de Firebase (.env.local)')
  const [{ getApps, initializeApp }, { addDoc, collection, getFirestore, serverTimestamp }] =
    await Promise.all([import('firebase/app'), import('firebase/firestore/lite')])
  const app = getApps()[0] ?? initializeApp(config)
  if (recaptchaKey) {
    // Si ya estaba iniciado (segundo intento), Firebase regresa el mismo.
    const { initializeAppCheck, ReCaptchaEnterpriseProvider } = await import('firebase/app-check')
    initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(recaptchaKey),
      isTokenAutoRefreshEnabled: false,
    })
  }
  await addDoc(collection(getFirestore(app), 'mensajes'), {
    ...data,
    createdAt: serverTimestamp(),
  })
}
