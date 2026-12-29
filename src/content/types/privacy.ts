/** Forma de los textos del aviso de privacidad. */

export interface PrivacySection {
  title: string
  /** En orden: un texto es un párrafo y una lista de textos son puntos. */
  body: readonly (string | readonly string[])[]
}

export interface PrivacyContent {
  /** Nombre de los enlaces que llevan al aviso. */
  open: string
  title: string
  description: string
  updated: string
  sections: readonly PrivacySection[]
  emailCta: string
  /** Asunto del correo que se abre con el botón. */
  emailSubject: string
  /** Versión corta que sale en "Cotizar", junto a los campos de contacto. */
  short: string
  shortLink: string
}
