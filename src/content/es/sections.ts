import { site } from '../site.ts'
import type { SiteSections } from '../types/index.ts'

/**
 * Textos en español de las secciones del sitio, en el orden en que aparecen en la página:
 * menú, portada, sobre mí, servicios, proyectos, perfil, contacto y pie.
 * `site` trae lo que no se traduce (el nombre y los lenguajes de programación).
 */
export const sections: SiteSections = {
  meta: {
    title: 'Jaime Calderón · Desarrollo web y apps para iOS y Android',
    description:
      'Desarrollo páginas web y apps para iOS y Android desde Ciudad de México. Conoce mis servicios, proyectos y forma de trabajo.',
  },

  a11y: {
    skipToContent: 'Saltar al contenido',
    mainNav: 'Navegación principal',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    homeLink: `${site.name}, ir al inicio`,
    opensInNewTab: '(se abre en una pestaña nueva)',
  },

  nav: { home: 'Inicio' },

  controls: {
    languageLabel: 'Idioma',
    themeLabel: 'Tema',
    themeOptions: {
      light: 'Claro',
      dark: 'Oscuro',
      system: 'Automático',
    },
  },

  hero: {
    greeting: 'Hola, soy',
    tagline: 'Desarrollo páginas web y apps para iOS y Android.',
    ctaProjects: 'Explorar proyectos',
    ctaServices: 'Explorar servicios',
    ctaCv: 'Descargar CV',
    cvUnavailable:
      'Mi CV estará disponible muy pronto. Mientras tanto, escríbeme y te lo comparto.',
  },

  about: {
    eyebrow: 'Sobre mí',
    title: 'Información básica',
    description:
      'Soy egresado de Ingeniería Mecánica de la Universidad Panamericana y trabajé como backend developer en DivLabs, una startup de diseño web y apps. Combino el rigor de la ingeniería con el desarrollo de software para crear sitios, apps y sistemas a la medida claros, rápidos y fáciles de usar.',
    locationLabel: 'Ubicación',
    location: 'Ciudad de México, México',
    languagesLabel: 'Lenguajes de programación',
    servicesLabel: 'Servicios',
  },

  services: {
    eyebrow: 'Servicios',
    title: 'Lo que puedo hacer por tu negocio',
    description:
      'No hay límite: cuéntame qué te cuesta trabajo en tu negocio y lo resolvemos con tecnología, ya sea con una página web, una app o un sistema hecho a tu medida.',
    custom: {
      title: 'El servicio que más se acomode a tu negocio',
      description:
        'Pon la tecnología de tu lado. Estas son algunas de las cosas que puedo hacer por ti, y si lo que necesitas no está aquí, también se puede:',
      items: [
        'Llevar tu inventario y tu almacén, hasta con códigos de barras',
        'Cobrar, hacer el corte de caja y ver tus ventas',
        'Agendar citas y recibir anticipos en línea',
        'Acercarte a tus clientes con puntos, promociones y recompensas',
        'Mejorar tu funcionamiento interno: pedidos, pendientes y juntas',
        'Ver los números de tu negocio en reportes claros',
        'Que cada persona entre con su propio acceso y vea solo lo que le toca',
        'Automatizar lo que hoy haces a mano o en Excel',
      ],
      records: {
        title: 'Llevar registro te deja ver patrones',
        description:
          'Cuando empiezas a registrar lo que pasa en tu negocio, aparecen patrones que normalmente son invisibles: qué se vende más y en qué días, qué se te acaba primero o qué clientes dejaron de venir. Esa es gran parte de la ventaja de pasarte a un sistema así.',
      },
      cta: 'Explorar demos',
    },
    items: [
      {
        icon: 'web',
        title: 'Desarrollo web',
        description:
          'Sitios y aplicaciones web rápidos, responsivos y fáciles de actualizar, para que tus clientes te encuentren y te contacten.',
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        icon: 'ios',
        title: 'Apps para iOS',
        description:
          'Apps nativas para iPhone y iPad hechas con SwiftUI: fluidas y con el estilo que esperan los usuarios de Apple.',
        tags: ['Swift', 'SwiftUI'],
      },
      {
        icon: 'android',
        title: 'Apps para Android',
        description:
          'Apps para Android que se ven y funcionan bien en cualquier tamaño de pantalla.',
        tags: ['Kotlin', 'Jetpack Compose'],
      },
    ],
    more: 'Ver más',
  },

  projects: {
    eyebrow: 'Proyectos',
    title: 'Trabajo reciente',
    description: 'Algunos proyectos que he desarrollado.',
    techLabel: 'Tecnologías',
    viewProject: 'Ver proyecto',
    viewDemo: 'Ver demo',
    privateProject: 'Proyecto privado · sin enlace público',
    githubCta: 'Ver más en GitHub',
    // Los proyectos reales van sin nombre de producto ni de empresa.
    // `demo` abre su demo interactiva (sus textos están en demos.ts y en un archivo por demo).
    items: [
      {
        title: 'Punto de venta para restaurantes',
        badge: 'En uso',
        description:
          'Punto de venta (POS) que ya se usa a diario en un restaurante real: pedidos por mesa, cocina, cobro, corte de caja por turno y estadísticas.',
        tech: ['React', 'TypeScript', 'Firebase'],
        demo: 'pos',
      },
      {
        title: 'Sistema de seguimiento de producción',
        badge: 'Uso interno',
        description:
          'Plataforma interna para una empresa de manufactura: sigue cada pedido de la cotización a la entrega, con estados de producción, almacén por lotes, bases de datos y un módulo de juntas con minutas y pendientes.',
        tech: ['React', 'JavaScript', 'Base de datos compartida'],
        demo: 'production',
      },
      {
        title: 'Sistema de citas en línea',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: tus clientes reservan y pagan su anticipo desde el celular, el horario se aparta solo y tú ves tu agenda, tu dinero y tus paquetes en un mismo lugar.',
        tech: ['React', 'TypeScript', 'Firebase', 'Pagos en línea'],
        demo: 'booking',
      },
      {
        title: 'App de recompensas',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: app para iOS y Android donde los clientes acumulan puntos y los canjean por recompensas.',
        tech: ['SwiftUI', 'Kotlin', 'Firebase'],
        demo: 'rewards',
      },
    ],
  },

  profile: {
    open: 'Perfil',
    eyebrow: 'Perfil',
    title: 'Experiencia y formación',
    description: 'Mi experiencia, formación, certificaciones y herramientas.',
    education: {
      title: 'Formación',
      items: [
        {
          degree: 'Ingeniería Mecánica',
          institution: 'Universidad Panamericana',
          // Si ya te titulaste, puedes cambiarlo a 'Titulado'.
          status: 'Egresado',
          description:
            'Diseño mecánico, mecánica de materiales, termodinámica y dinámica, con práctica en análisis estructural, manufactura y desarrollo de prototipos.',
        },
      ],
    },
    experience: {
      title: 'Experiencia',
      // Aquí sí van los nombres de empresa, como en un CV; en proyectos y demos no.
      // Primero lo de programación, aunque no quede en orden de fecha.
      items: [
        {
          role: 'Asistente de laboratorio · Granta',
          period: '2026 – actual',
          description:
            'Desarrollo de sistema interno de pedidos, almacén y juntas, con React y JavaScript.',
        },
        {
          role: 'Backend developer · DivLabs',
          period: 'Jul 2023 – Jul 2024',
          description:
            'Startup de diseño web y apps. Trabajé la base de datos en PostgreSQL con SQL: diseñé tablas, escribí consultas y reportes, y preparé migraciones. También administré los usuarios, contraseñas y grupos de permisos de la base de datos, y di mantenimiento, pruebas y optimización al sistema junto con los equipos de diseño y frontend.',
        },
        {
          role: 'Red Bull SoapBox México',
          period: '2024',
          description: 'Diseño, fabricación y pruebas del vehículo para la competencia.',
        },
        {
          role: 'Tutor de matemáticas y física',
          period: '2020 – 2024',
          description: 'Asesorías personalizadas de álgebra, cálculo y física.',
        },
        {
          role: 'Voluntariado · MJC',
          period: '2011 – 2025',
          description: 'Coordinación de grupos de jóvenes y organización de eventos.',
        },
      ],
    },
    skills: {
      title: 'Habilidades técnicas',
      groups: [
        { category: 'Lenguajes', items: site.programmingLanguages },
        {
          category: 'Web, móvil y datos',
          items: ['SwiftUI', 'React', 'Jetpack Compose', 'Firebase', 'Node.js', 'PostgreSQL', 'SQL', 'Stripe', 'Git'],
        },
        {
          category: 'Ingeniería y análisis',
          items: ['SolidWorks (CSWA)', 'Análisis FEA', 'MATLAB'],
        },
        {
          category: 'Generales',
          items: [
            'Resolución de problemas',
            'Gestión básica de proyectos',
            'Trabajo multidisciplinario',
            'Comunicación técnica y enseñanza',
          ],
        },
      ],
    },
    certifications: {
      title: 'Certificaciones',
      items: [
        {
          title: 'SOLIDWORKS Design Associate (CSWA)',
          detail: 'ID de certificación: C-UVBXZPE29R',
        },
        { title: 'Inglés avanzado', detail: 'Cambridge First Certificate (FCE) y TOEFL' },
        {
          title: 'Santander Open Academy',
          detail:
            'ChatGPT Fundamentals, Escritura efectiva y persuasiva, Excel y Responsible prompting',
        },
      ],
    },
  },

  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un proyecto en mente?',
    description: 'Cuéntame qué necesitas y te respondo en máximo 2 días hábiles.',
    emailLabel: 'Correo electrónico',
    emailCta: 'Escribir correo',
    copyCta: 'Copiar correo',
    copied: '¡Correo copiado!',
    quote: {
      title: 'Arma tu proyecto y ve tu estimado',
      description:
        'Elige quién lo va a usar, en dónde y para qué. Al final ves un resumen con el rango de precio y los siguientes pasos.',
      cta: 'Cotizar mi proyecto',
    },
  },

  footer: {
    copyright: (year) => `© ${year} ${site.name}. Todos los derechos reservados.`,
    backToTop: 'Volver arriba',
    githubLabel: 'Perfil de GitHub',
    emailLabel: 'Enviar un correo',
  },
}
