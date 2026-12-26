import { site } from './site.ts'
import type { Content } from './types.ts'

/**
 * Textos en español. Edítalos libremente: los componentes leen todo de aquí.
 * Los comentarios TODO marcan placeholders por completar.
 */
export const es: Content = {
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

  nav: {
    about: 'Sobre mí',
    services: 'Servicios',
    projects: 'Proyectos',
    process: 'Proceso',
    profile: 'Perfil',
    contact: 'Contacto',
  },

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
    // TODO: personaliza este resumen.
    description:
      'Combino mi formación en ingeniería con el desarrollo de software para crear sitios y apps claros, rápidos y fáciles de usar.',
    locationLabel: 'Ubicación',
    location: 'Ciudad de México, México',
    languagesLabel: 'Lenguajes de programación',
    servicesLabel: 'Servicios',
    servicesLink: 'Ver servicios',
  },

  services: {
    eyebrow: 'Servicios',
    title: 'Lo que puedo hacer por tu negocio',
    description:
      'Desde tu sitio web hasta una app en las tiendas de Apple y Google, a la medida de lo que necesitas.',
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
        // TODO: confirmar las tecnologías que usas para Android.
        tags: ['Kotlin', 'Jetpack Compose'],
      },
      {
        icon: 'loyalty',
        title: 'Programas de lealtad para restaurantes',
        description:
          'Sistemas de puntos y recompensas que motivan a tus clientes a regresar y te ayudan a conocerlos mejor.',
        tags: ['Web', 'iOS', 'Android'],
      },
    ],
  },

  projects: {
    eyebrow: 'Proyectos',
    title: 'Trabajo reciente',
    description: 'Una selección de proyectos. Pronto agregaré más casos.',
    techLabel: 'Tecnologías',
    viewProject: 'Ver proyecto',
    githubCta: 'Ver más en GitHub',
    items: [
      // TODO: confirmar descripción, tecnologías y enlace reales de el punto de venta.
      {
        title: 'Punto de venta',
        badge: 'Destacado',
        description:
          'Sistema de punto de venta para restaurantes: pedidos, cobros y control del negocio en un solo lugar.',
        tech: ['React', 'TypeScript', 'Firebase'],
        url: `${site.githubUrl}/punto-de-venta`,
      },
      // TODO: reemplazar este proyecto de ejemplo.
      {
        title: 'Menú digital para restaurante',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: sitio con menú interactivo, horarios, ubicación y botón para reservar.',
        tech: ['React', 'Tailwind CSS'],
        url: site.githubUrl,
      },
      // TODO: reemplazar este proyecto de ejemplo.
      {
        title: 'App de recompensas',
        badge: 'Ejemplo',
        description:
          'Proyecto de ejemplo: app para iOS y Android donde los clientes acumulan puntos y los canjean por recompensas.',
        tech: ['SwiftUI', 'Kotlin', 'Firebase'],
        url: site.githubUrl,
      },
    ],
  },

  process: {
    eyebrow: 'Proceso',
    title: 'Así trabajamos, paso a paso',
    description:
      'Un proceso claro para que siempre sepas en qué etapa va tu proyecto y qué sigue.',
    stepLabel: 'Paso',
    steps: [
      {
        icon: 'call',
        title: 'Videollamada',
        description:
          'Platicamos para conocer tus necesidades, tu negocio y lo que quieres lograr.',
      },
      {
        icon: 'proposal',
        title: 'Propuesta con paquetes',
        description:
          'Te envío una propuesta con paquetes claros (alcance, tiempos y costo) para que elijas el que mejor te funcione.',
      },
      {
        icon: 'build',
        title: 'Desarrollo con revisión a la mitad',
        description:
          'Construyo tu proyecto y a la mitad lo revisamos juntos para hacer ajustes a tiempo.',
      },
      {
        icon: 'delivery',
        title: 'Entrega y capacitación',
        description:
          'Te entrego todo funcionando y te enseño a usarlo y administrarlo con confianza.',
      },
    ],
  },

  profile: {
    eyebrow: 'Perfil',
    title: 'Formación y experiencia',
    description:
      'Mi trayectoria, las herramientas con las que trabajo y mis reconocimientos.',
    education: {
      title: 'Formación',
      items: [
        {
          degree: 'Ingeniería Mecánica',
          // TODO: agrega tu universidad (si lo dejas vacío, no se muestra).
          institution: '',
          status: 'Estudios en curso',
        },
      ],
    },
    experience: {
      title: 'Experiencia',
      // TODO: reemplazar con tu experiencia real (cargo y periodo, sin nombres de empresa por ahora).
      items: [
        {
          role: 'Cargo por confirmar',
          period: 'Periodo por confirmar',
          description: 'Describe aquí tus responsabilidades y logros principales.',
        },
        {
          role: 'Cargo por confirmar',
          period: 'Periodo por confirmar',
          description: 'Describe aquí tus responsabilidades y logros principales.',
        },
      ],
    },
    skills: {
      title: 'Habilidades técnicas',
      // TODO: confirmar tus habilidades por categoría.
      groups: [
        { category: 'Lenguajes', items: site.programmingLanguages },
        { category: 'Web', items: ['React', 'Vite', 'Tailwind CSS', 'Node.js'] },
        { category: 'Móvil', items: ['SwiftUI', 'Jetpack Compose', 'Xcode', 'Android Studio'] },
        { category: 'Datos y herramientas', items: ['Firebase', 'Git', 'GitHub', 'Figma'] },
      ],
    },
    awards: {
      title: 'Reconocimientos',
      // TODO: reemplazar con tus reconocimientos reales.
      items: [
        { title: 'Reconocimiento por confirmar', detail: 'Institución u organización · Año' },
        { title: 'Reconocimiento por confirmar', detail: 'Institución u organización · Año' },
      ],
    },
  },

  contact: {
    eyebrow: 'Contacto',
    title: '¿Tienes un proyecto en mente?',
    description: 'Cuéntame qué necesitas y te respondo lo antes posible.',
    emailLabel: 'Correo electrónico',
    emailCta: 'Escribir correo',
    copyCta: 'Copiar correo',
    copied: '¡Correo copiado!',
    form: {
      badge: 'Próximamente',
      title: 'Formulario guiado',
      description:
        'Muy pronto podrás describir tu proyecto paso a paso aquí mismo y recibir una propuesta a tu medida.',
    },
  },

  footer: {
    copyright: (year) => `© ${year} ${site.name}. Todos los derechos reservados.`,
    backToTop: 'Volver arriba',
    githubLabel: 'Perfil de GitHub',
    emailLabel: 'Enviar un correo',
  },
}
