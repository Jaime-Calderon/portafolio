import { site } from '../site.ts'
import type { PrivacyContent } from '../types/index.ts'

/**
 * Aviso de privacidad en español. Sigue los artículos 15 y 16 de la Ley Federal de Protección de Datos
 * Personales en Posesión de los Particulares. Si cambia algo, cambia también la fecha de `updated`.
 */
export const privacy: PrivacyContent = {
  open: 'Aviso de privacidad',
  title: 'Aviso de privacidad',
  description: 'Qué datos te pido al cotizar, para qué los uso y cómo pedirme que los corrija o los borre.',
  updated: 'Última actualización: 2 de enero de 2027.',
  sections: [
    {
      title: '¿Quién es responsable de tus datos?',
      body: [
        `${site.name}, con domicilio en ${site.legalAddress}. Atiendo personalmente todo lo relacionado con tus datos en ${site.email}.`,
      ],
    },
    {
      title: '¿Qué datos te pido?',
      body: [
        [
          'De contacto: tu nombre, tu correo y, solo si quieres dejármelo, tu teléfono o WhatsApp.',
          'De tu proyecto: el nombre de tu negocio, lo que elegiste al cotizar, la fecha en que lo necesitas y lo que me escribas. Si ya tienes una plataforma, también su enlace o nombre.',
        ],
        'No te pido datos sensibles, datos financieros ni contraseñas. Por favor no los escribas en el formulario.',
      ],
    },
    {
      title: '¿Para qué los uso?',
      body: [
        [
          'Para responderte por correo, teléfono o WhatsApp y agendar la videollamada.',
          'Para preparar tu cotización, la propuesta y, si decides seguir, el contrato.',
        ],
        'Todo esto es necesario para atender lo que me pides. No uso tus datos para publicidad ni para nada que necesite un permiso aparte. Si algún día quisiera usarlos para otra cosa, te lo preguntaría antes.',
      ],
    },
    {
      title: '¿Con quién los comparto?',
      body: [
        'No vendo tus datos ni los transfiero a nadie, salvo que una autoridad me los pida conforme a la ley.',
        'Para trabajar uso dos proveedores que los manejan por mi cuenta: Google, que guarda los mensajes (Firebase, con servidores en Estados Unidos) y mi correo (Gmail), y Cloudflare, que publica esta página.',
        'Al enviar tu cotización, reCAPTCHA de Google revisa que no sea un mensaje automático. Para eso analiza datos de tu navegador y de tu conexión, según la política de privacidad (policies.google.com/privacy) y los términos (policies.google.com/terms) de Google.',
        'Si me dejas tu WhatsApp y te escribo por ahí, nuestra conversación también pasa por esa app.',
      ],
    },
    {
      title: '¿Cuánto tiempo los guardo?',
      body: [
        'Si no llegamos a trabajar juntos, borro tu mensaje a más tardar 12 meses después de nuestra última comunicación. Si trabajamos juntos, conservo tus datos mientras dure el proyecto y el tiempo que pidan las leyes.',
      ],
    },
    {
      title: '¿Cómo limito su uso o retiro mi permiso?',
      body: [
        `Escríbeme a ${site.email} cuando quieras y dime si prefieres que deje de usar tus datos, que los use solo para algo en particular o que los borre. Te confirmo por el mismo correo.`,
      ],
    },
    {
      title: '¿Cuáles son tus derechos?',
      body: [
        'Puedes pedirme ver tus datos, corregirlos, borrarlos u oponerte a que los use. La ley los llama derechos ARCO (acceso, rectificación, cancelación y oposición) y son gratis.',
        `Para ejercerlos, mándame un correo a ${site.email} con:`,
        [
          'Tu nombre y un correo u otro medio para contestarte.',
          'Una identificación. Si lo pide alguien más por ti, también la suya y el documento que le permite representarte.',
          'Qué datos son y qué quieres que haga con ellos.',
          'Si es una corrección, el dato correcto y algo que lo respalde.',
        ],
        'Te contesto en máximo 20 días hábiles y, si procede, lo hago en los 15 días hábiles siguientes. Si el caso lo justifica, cada plazo se puede ampliar una sola vez por el mismo tiempo, y te avisaría.',
        'Si no estás de acuerdo con mi respuesta, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno.',
      ],
    },
    {
      title: '¿Qué se guarda en tu navegador?',
      body: [
        'Solo el idioma y el tema que elegiste, para recordarlos la próxima vez. Al enviar una cotización, reCAPTCHA puede guardar una cookie de seguridad. No uso cookies de publicidad ni de análisis.',
      ],
    },
    {
      title: '¿Qué pasa si este aviso cambia?',
      body: [
        'Publico la versión nueva en esta misma página, con su fecha. Si cambia para qué uso los datos que ya me diste, te escribo al correo que dejaste y te pido permiso otra vez.',
      ],
    },
  ],
  emailCta: 'Escribirme sobre mis datos',
  emailSubject: 'Mis datos personales',
  short: `${site.name}, con domicilio en ${site.legalAddress}, usa tu nombre, tu correo, tu teléfono (si lo dejas) y lo que cuentes de tu proyecto para responderte y preparar tu cotización, no para publicidad. Para limitar su uso, escribe a ${site.email}. El envío está protegido con reCAPTCHA de Google.`,
  shortLink: 'Ver el aviso de privacidad completo',
}
