/**
 * Forma de los textos de la página "Cotizar" y las opciones que se pueden elegir en ella.
 * Las opciones se guardan tal cual en Firestore (ver firestore.rules); sus precios están en pricing.ts.
 */

// ─── Opciones del proyecto ───

/** Quién usa la plataforma además del dueño, que siempre va incluido. */
export type QuoteUser = 'employees' | 'clients'

export type QuotePlatform = 'web' | 'ios' | 'android'

/** Dirección de la página web: la básica o un dominio propio. */
export type QuoteDomain = 'basic' | 'own'

/** Enfoques con precio. "Otro" va aparte porque siempre queda por cotizar. */
export type PricedFocus = 'internal' | 'admin' | 'pos' | 'loyalty' | 'agenda' | 'store' | 'payments'
export type QuoteFocus = PricedFocus | 'other'

/** Funciones que se pueden agregar a un enfoque. */
export type QuoteExtra =
  | 'meetings'
  | 'prototypes'
  | 'inventory'
  | 'gantt'
  | 'whiteboard'
  | 'reports'
  | 'cashCut'
  | 'reconciliation'
  | 'kitchen'
  | 'tables'
  | 'promotions'
  | 'birthday'
  | 'staffAvailability'
  | 'reminders'
  | 'recurring'

/** Tamaño de una función extra: de él sale su precio. */
export type ExtraSize = 'small' | 'medium' | 'large'

/** Función que la persona pide con sus palabras. */
export interface QuoteWish {
  text: string
  /** 'none' si no sabe para qué enfoque es. */
  focus: PricedFocus | 'none'
}

/** Dónde tiene hoy la información que quiere pasar a la plataforma nueva. */
export type DataSource = 'sheets' | 'system' | 'paper' | 'other'

/** Lo que falta elegir para poder mostrar el rango. */
export type QuoteMissing = 'platform' | 'focus'

/** Qué quiere hacer: empezar de cero, construir un diseño que ya tiene o mejorar algo que ya existe. */
export type ContactStage = 'idea' | 'design' | 'existing'
/** Cómo queda la fecha que pidió contra el tiempo normal; 'unknown' si todavía no hay tiempo estimado. */
export type DateFit = 'usual' | 'rush' | 'unknown'

/** Estética que le gusta; 'open' deja la propuesta en mis manos. */
export type QuoteStyle = 'minimal' | 'colorful' | 'elegant' | 'warm' | 'serious' | 'open'

// ─── Textos ───

interface FormStepText {
  title: string
  hint: string
}

/** Opción con una aclaración corta. */
interface OptionText {
  label: string
  hint: string
}

interface FieldText {
  label: string
  placeholder: string
}

/** Encabezado de una columna del proyecto. */
interface ColumnText {
  title: string
  hint: string
}

/** Lo que conviene tener listo para la videollamada. */
export type QuotePrepare = 'platform' | 'problems' | 'design' | 'today' | 'toQuote'

export interface QuoteContent {
  /** Botón del menú que abre la página. */
  open: string
  title: string
  description: string
  loading: string

  // ─── Avance y botones ───
  /** "Paso 2 de 6". */
  stepOf: (step: number, total: number) => string
  optional: string
  previous: string
  next: string
  unsure: string
  submit: string
  sending: string

  // ─── Paso 1: qué quiere hacer ───
  start: FormStepText & { options: Record<ContactStage, OptionText> }

  // ─── Si ya tiene plataforma ───
  review: FormStepText & {
    need: FieldText
    link: FieldText
    /** Recordatorio para que nadie mande sus accesos. */
    warning: string
  }

  // ─── Si es algo nuevo: el proyecto ───
  project: FormStepText & {
    users: {
      title: string
      owner: OptionText
      options: Record<QuoteUser, OptionText>
    }
    platforms: ColumnText & { options: Record<QuotePlatform, string> }
    domain: { title: string; options: Record<QuoteDomain, OptionText> }
    focuses: ColumnText & {
      /** Qué falta elegir para poder usar la columna. */
      locked: string
      options: Record<QuoteFocus, string>
      /** Por qué no se puede elegir un enfoque que solo sirve con clientes. */
      needsClients: string
      other: { label: string; placeholder: string }
    }
    functions: ColumnText & {
      locked: string
      includedLabel: string
      extrasLabel: string
      /** Renglón de cada enfoque: cuántos extras hay, cuántos eligió, o que ya no lleva extras. */
      available: (count: number) => string
      chosen: (count: number) => string
      complete: string
      included: Record<PricedFocus, readonly string[]>
      extras: Record<QuoteExtra, string>
      /** Cómo se registran los clientes del programa, según quién usa la plataforma. */
      loyaltyNote: Record<'business' | 'clients', string>
      otherNote: string
    }
    wishes: {
      title: string
      hint: string
      label: string
      placeholder: string
      focusLabel: string
      focusNone: string
      add: string
      listLabel: string
      remove: (text: string) => string
      full: string
    }
    /** Avisos cuando un cambio quita algo que ya estaba elegido. */
    removed: {
      focuses: (names: string, count: number) => string
      extras: (names: string, count: number) => string
      domain: string
    }
  }

  // ─── Información que ya tiene ───
  data: {
    question: string
    no: string
    yes: string
    /** Pregunta que sale al contestar que sí. */
    which: string
    options: Record<DataSource, string>
    /** Las mismas opciones, para la barra y la lista de "por cotizar". */
    items: Record<DataSource, string>
    /** Campo que sale al elegir "Otro". */
    other: FieldText
  }

  // ─── Diseño ───
  look: {
    /** Título del paso, según si ya tiene un diseño o no. */
    heading: Record<'idea' | 'design', FormStepText>
    /** Subtítulo de la parte de diseño, si empieza de cero. */
    picture: string
    style: { title: string; options: Record<QuoteStyle, OptionText> }
    /** Aviso de llevar su material; sale en este paso y en la pantalla de gracias. */
    material: string
    notes: Record<'idea' | 'design', FieldText>
  }

  // ─── Barra con el rango ───
  total: {
    listLabel: string
    empty: string
    missing: (names: string) => string
    missingNames: Record<QuoteMissing, string>
    oneTime: string
    /** Palabra entre los dos números: "$8,500 a $11,000". */
    to: string
    announce: (min: string, max: string) => string
    /** Cuando el máximo llega al tope: "Desde $9,500". */
    from: string
    announceFrom: (min: string) => string
    toQuote: string
    unsure: string
    /** Aviso junto al rango: es un estimado y lo real se confirma en la videollamada. */
    disclaimer: { title: string; text: string }
    note: string
    change: string
  }
  monthly: { title: string; text: string; price: (amount: string) => string }

  // ─── Tiempo ───
  time: {
    usual: (min: number, max: number) => string
    /** Solo el dato, para la pantalla de gracias y el correo. */
    short: (min: number, max: number) => string
    from: string
    /** En lugar del tiempo normal, si todavía no hay rango. */
    unknown: string
    /** Nombre del campo de fecha, con y sin tiempo normal. */
    sooner: string
    anyDate: string
    extra: string
    clear: string
    fit: Record<DateFit, string>
    /** En la lista de "por cotizar", si la fecha es antes de lo normal. */
    toQuote: (date: string) => string
  }

  // ─── Negocio y datos ───
  business: FormStepText & FieldText
  details: FormStepText & {
    name: string
    email: string
    phone: string
    message: string
    messagePlaceholder: string
  }

  // ─── Resumen ───
  summary: FormStepText & {
    want: string
    stage: string
    users: string
    platforms: string
    data: string
    look: string
    need: string
    link: string
    date: string
    cost: string
    /** Frase antes del rango. */
    rangeIntro: string
    /** Frase debajo del rango: lo que el precio siempre incluye. */
    included: string
    /** Lo que no tiene precio todavía; `also` se usa cuando además hay rango. */
    toQuote: { title: string; also: string; text: string }
    /** En lugar del rango, si avanzó con "Todavía no estoy seguro". */
    unsure: { title: string; text: string }
    /** En lugar del rango, si ya tiene plataforma. */
    review: { title: string; text: string }
    conditions: string
    estimateCondition: string
    noRangeCondition: string
    thirdPartyCondition: string
    scopeCondition: string
    materialCondition: string
    /** Hasta dónde llega el precio fijo de Excel; solo sale si lo eligió y hay rango. */
    sheetsCondition: (rows: string) => string
    /** Qué pasa al terminar el mes incluido, sin y con mensualidad recomendada. */
    supportCondition: string
    supportMonthlyCondition: (amount: string) => string
    nextSteps: string
    /** Paso que va antes de la videollamada si ya tiene plataforma. */
    reviewStep: { title: string; description: string }
  }

  // ─── Errores, gracias y correo de respaldo ───
  errors: {
    platform: string
    focus: string
    other: string
    data: string
    dataOther: string
    pickOne: string
    required: string
    email: string
    phone: string
    date: string
    send: string
  }
  /** Enlace que sale con el error de envío, con el mensaje ya escrito. */
  sendByMail: string
  success: {
    title: (name: string) => string
    /** Va seguida del correo de la persona. */
    description: string
    /** Solo sale en `npm run dev` sin Firebase configurado. */
    testNote: string
    recap: string
    labels: Record<'business' | 'project' | 'data' | 'cost' | 'time' | 'date' | 'toQuote', string>
    /** En lugar del rango, si no lo hay. */
    later: string
    /** Título de la tarjeta de la videollamada; adentro va también `look.material`. */
    prepare: string
    prepareItems: Record<QuotePrepare, string>
    demos: string
    again: string
  }
  /** Correo de respaldo, por si el mensaje no se pudo guardar. */
  mail: {
    subject: string
    unsure: string
    labels: Record<
      | 'stage'
      | 'need'
      | 'link'
      | 'users'
      | 'platforms'
      | 'focuses'
      | 'wishes'
      | 'data'
      | 'estimate'
      | 'monthly'
      | 'look'
      | 'business'
      | 'time'
      | 'date'
      | 'name'
      | 'email'
      | 'phone'
      | 'message',
      string
    >
  }
}
