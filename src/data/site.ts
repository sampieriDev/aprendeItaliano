/**
 * ============================================================
 *  CONTENIDO DEL SITIO — edita aquí textos, precios y enlaces.
 *  Los componentes leen todo desde este archivo.
 * ============================================================
 */

export const site = {
  /** Nombre que aparece en la pestaña del navegador y en el encabezado */
  name: 'Aprende Italiano desde Cero',
  shortName: 'Italiano desde Cero',
  description:
    'Curso online de italiano para principiantes: pronunciación, saludos, presentaciones y verbos básicos. Clases grabadas, acceso de por vida y garantía de 7 días.',
  /** Dominio final del sitio (para etiquetas de redes sociales). Cámbialo cuando lo publiques. */
  url: 'https://aprendeitaliano.example',
  lang: 'es',

  /** Enlace de afiliado: TODOS los botones "Quiero aprender" llevan aquí */
  checkoutUrl: 'https://go.hotmart.com/Y98116200B?ap=408c',
  ctaLabel: 'Quiero aprender',

  /** ID del píxel de Meta (se carga desde el componente MetaPixel) */
  metaPixelId: '3270727419782763',

  /** Datos del responsable del sitio (usados en las páginas legales) */
  owner: {
    name: '[Tu nombre o marca]', // ← CAMBIA ESTO por tu nombre o el de tu marca
    email: 'contacto@aprendeitaliano.example', // ← pon tu correo de contacto
    country: 'México', // ← tu país de residencia
  },
  legalUpdated: '14 de diciembre de 2026',
};

/* ------------------------------------------------------------
 *  OFERTA: temporizador y "personas viendo"
 * ------------------------------------------------------------ */
export const offer = {
  priceBefore: '64 USD',
  priceNow: '19 USD',
  saving: '70%',
  priceNote: 'Pago único. En la página de pago verás el precio en tu moneda local.',

  countdown: {
    /**
     * 'midnight'  → termina hoy a las 23:59:59 (hora del visitante). Coincide con "solo hasta hoy".
     * 'evergreen' → cada visitante tiene X minutos desde su primera visita (se guarda en su navegador).
     * 'fixed'     → termina en una fecha concreta (fixedDate).
     */
    mode: 'midnight' as 'midnight' | 'evergreen' | 'fixed',
    evergreenMinutes: 45,
    fixedDate: '2026-12-31T23:59:59',
    label: 'El precio especial termina en',
    expiredLabel: 'Últimas plazas al precio especial',
  },

  viewers: {
    /**
     * Muestra "N personas están viendo este curso". El número es SIMULADO dentro del rango.
     * Ojo: en algunos países la publicidad con datos simulados puede considerarse engañosa.
     * Pon enabled: false para ocultarlo.
     */
    enabled: true,
    min: 14,
    max: 38,
    text: 'personas están viendo este curso ahora',
  },
};

/* ------------------------------------------------------------
 *  HERO (primera pantalla)
 * ------------------------------------------------------------ */
export const hero = {
  title: 'Aprende italiano desde cero',
  titleAccent: 'en menos de 30 días',
  lead:
    'Un curso grabado para quien planea viajar a Italia o quiere acercarse a su cultura: pronunciación, gramática, vocabulario y conversaciones sencillas del día a día, a tu ritmo.',
  facts: ['Acceso de por vida', 'Garantía de 7 días', 'Certificado al terminar'],
  image: {
    src: '/img/fotos/photo-f130832178-960.jpg',
    srcset: '/img/fotos/photo-f130832178-500.jpg 500w, /img/fotos/photo-f130832178-960.jpg 960w',
    alt: 'El río Arno en Florencia con el Ponte Vecchio y casas de colores al atardecer',
    width: 960,
    height: 539,
  },
  /** Frases que van rotando en la tarjeta del hero */
  phrases: [
    { it: 'Ciao, come stai?', es: 'Hola, ¿cómo estás?' },
    { it: 'Piacere, mi chiamo Ana.', es: 'Mucho gusto, me llamo Ana.' },
    { it: 'Sono messicana.', es: 'Soy mexicana.' },
    { it: 'Buonasera, signora.', es: 'Buenas tardes, señora.' },
    { it: 'Arrivederci!', es: '¡Hasta luego!' },
  ],
};

/* ------------------------------------------------------------
 *  LO QUE VAS A LOGRAR
 * ------------------------------------------------------------ */
export const outcomes = {
  title: 'Lo que vas a lograr en el curso',
  lead: 'Seis objetivos concretos que te llevan de no saber nada a sostener tus primeras conversaciones.',
  items: [
    { title: 'Pronunciar el alfabeto', text: 'Dirás cada letra del alfabeto italiano de la forma correcta.' },
    { title: 'Sonidos duros y suaves', text: 'Sabrás cuándo una combinación de vocal y consonante suena dura o suave.' },
    { title: 'Saludar y despedirte', text: 'Dirás hola y adiós en contextos formales e informales.' },
    { title: 'Presentarte', text: 'Te presentarás, dirás tu nacionalidad y harás preguntas básicas.' },
    { title: 'Expresarte', text: 'Elegirás el registro adecuado en cualquier situación, formal o informal.' },
    { title: 'Verbos -ARE, -ERE, -IRE', text: 'Entenderás las reglas de los verbos regulares y cómo se conjugan.' },
  ],
  image: {
    src: '/img/fotos/photo-f186338743-960.jpg',
    srcset: '/img/fotos/photo-f186338743-500.jpg 500w, /img/fotos/photo-f186338743-960.jpg 960w',
    alt: 'Mujer tomando apuntes en un cuaderno mientras estudia',
    width: 960,
    height: 1433,
  },
};

/* ------------------------------------------------------------
 *  BENEFICIOS
 * ------------------------------------------------------------ */
export const benefits = {
  title: 'Por qué estudiar en línea y no en un salón',
  items: [
    { icon: 'play', title: 'Clases grabadas', text: 'Repite cada lección las veces que quieras y avanza a tu propio ritmo.' },
    { icon: 'wallet', title: 'Más barato que un curso presencial', text: 'Sin horarios fijos ni depender de la agenda de un maestro.' },
    { icon: 'globe', title: 'Desde cualquier país', text: 'Estudia en casa desde el celular, la tableta o la computadora.' },
    { icon: 'steps', title: 'Paso a paso, desde cero', text: 'Las lecciones van en orden, de lo más básico a lo más completo.' },
    { icon: 'infinity', title: 'Sin límite de tiempo', text: 'Tu acceso no caduca: el curso es tuyo para siempre.' },
    { icon: 'certificate', title: 'Certificado descargable', text: 'Al terminar recibes un certificado que puedes descargar e imprimir.' },
  ],
  image: {
    src: '/img/fotos/photo-f196345385.jpg',
    srcset:
      '/img/fotos/photo-f196345385-500.jpg 500w, /img/fotos/photo-f196345385-960.jpg 960w, /img/fotos/photo-f196345385.jpg 1280w',
    alt: 'Manos sosteniendo un café sobre unos cuadernos al atardecer',
    width: 1280,
    height: 853,
  },
};

/* ------------------------------------------------------------
 *  INSTRUCTORA
 * ------------------------------------------------------------ */
export const instructor = {
  title: 'Tu instructora',
  name: 'Nabila Sanchez',
  role: 'Instructora del curso',
  photo: '/img/instructora.webp',
  text:
    'Nabila te acompaña en cada clase con explicaciones sencillas y ejemplos del día a día. Sus alumnos destacan lo clara y didáctica que es al dosificar cada tema.',
  author: 'Curso creado por Rodrigo Emmanuel Peralta',
};

/* ------------------------------------------------------------
 *  BONOS
 * ------------------------------------------------------------ */
export const bonuses = {
  title: 'Cuatro bonos incluidos si te inscribes hoy',
  lead: 'Gratis con tu inscripción mientras dure el precio especial.',
  items: [
    {
      icon: 'devices',
      title: 'Acceso desde cualquier dispositivo',
      text: 'Ve el curso desde el navegador o en la app Sparkle, donde puedes descargar las clases y verlas sin internet.',
      value: '39 USD',
    },
    {
      icon: 'infinity',
      title: 'Membresía vitalicia',
      text: 'Este curso normalmente se ofrece con membresía mensual. Hoy lo tienes para siempre con una sola inscripción.',
      value: '149 USD',
    },
    {
      icon: 'book',
      title: 'Guías, plantillas y manuales',
      text: 'Material de apoyo disponible desde el primer día, en cuanto entras al curso.',
      value: '39 USD',
    },
    {
      icon: 'users',
      title: 'Grupo de apoyo en Facebook',
      text: 'Resuelve dudas e intercambia ideas con otros alumnos que aprenden contigo.',
      value: 'Incluido',
    },
  ],
  totalValue: '227 USD',
};

/* ------------------------------------------------------------
 *  TESTIMONIOS (textos reales de la página original)
 * ------------------------------------------------------------ */
export const testimonials = {
  title: 'Lo que dicen quienes ya lo tomaron',
  items: [
    {
      name: 'Ruben Merizalde',
      photo: '/img/t-ruben.webp',
      text: 'La forma de llevar el curso de acuerdo a tu ritmo es una bonita experiencia de aprendizaje. Las actividades, las lecturas, los videos y los cuestionarios están muy bien organizados.',
    },
    {
      name: 'Juan Garcia',
      photo: '/img/t-juan.webp',
      text: 'El curso ha sido una buena elección, las explicaciones sencillas y claras y la profesora muy didáctica, ha dosificado muy bien los conocimientos.',
    },
    {
      name: 'Ginger Gonzalez',
      photo: '/img/t-ginger.webp',
      text: 'Es un curso muy completo, aprendí bastantes cosas nuevas y la manera en la que explican y enseñan todo es muy clara. Este curso está excelente.',
    },
    {
      name: 'Leonel Silva',
      photo: '/img/t-leonel.webp',
      text: 'Me parece un excelente curso para iniciar a aprender italiano. Fue de hecho mi primera clase en el idioma y me ha sido útil en cursos posteriores que he tomado.',
    },
    {
      name: 'Elizabeth Barragán',
      photo: '/img/t-elizabeth.webp',
      text: 'Muy buena elección. Me ha ayudado a conocer los principios del italiano y algunas frases para poder expresarme. Un buen curso para comenzar.',
    },
    {
      name: 'Luis Barragán',
      photo: '/img/t-luis.webp',
      text: 'Este curso fue interesante, los temas fueron claros. Les agradezco la oportunidad que me dieron. Ahora a seguir afianzando estos conocimientos y ponerlos en práctica.',
    },
  ],
};

/* ------------------------------------------------------------
 *  PRECIO
 * ------------------------------------------------------------ */
export const pricing = {
  title: 'Inscríbete hoy con el 70% de descuento',
  lead: 'El precio normal del curso es de 64 USD. Solo por hoy entras con un único pago y acceso para toda la vida.',
  includes: [
    'Curso completo de italiano desde cero',
    'Acceso de por vida y actualizaciones sin costo',
    'Certificado descargable al terminar',
    'Los 4 bonos (valor de 227 USD)',
  ],
  trust: [
    { icon: 'lock', text: 'Pago seguro en Hotmart' },
    { icon: 'mail', text: 'Acceso inmediato por email' },
    { icon: 'shield', text: 'Garantía de 7 días' },
  ],
};

/* ------------------------------------------------------------
 *  GARANTÍA
 * ------------------------------------------------------------ */
export const guarantee = {
  days: 7,
  title: 'Garantía de 7 días',
  text: 'Si el curso no es lo que esperabas, tienes 7 días para pedir el reembolso completo de tu dinero desde Hotmart. Sin preguntas incómodas.',
};

/* ------------------------------------------------------------
 *  PREGUNTAS FRECUENTES
 * ------------------------------------------------------------ */
export const faq = {
  title: 'Preguntas frecuentes',
  items: [
    { q: '¿Debo pagar más después?', a: 'No. Con un único pago tienes acceso de por vida al programa.' },
    { q: '¿Puedo empezar el curso en cualquier momento?', a: 'Sí, puedes inscribirte en cualquier momento del año y empezar el mismo día.' },
    {
      q: '¿Necesito seguir los módulos en orden?',
      a: 'Puedes seguirlo en el orden que prefieras, pero te recomendamos el orden establecido: algunos módulos hacen referencia a contenidos anteriores y así avanzarás con más facilidad.',
    },
    { q: '¿Recibiré un certificado?', a: 'Sí. Al terminar el curso con éxito recibes un certificado que puedes descargar e imprimir.' },
    {
      q: '¿Cuáles son los métodos de pago?',
      a: 'Tarjeta de débito o crédito, PayPal, efectivo y otros métodos según tu país. Los verás todos en la página de pago de Hotmart.',
    },
    { q: '¿Cómo recibo el acceso?', a: 'Hotmart te envía el acceso por email en cuanto se confirma tu pago.' },
  ],
};

/* ------------------------------------------------------------
 *  CIERRE
 * ------------------------------------------------------------ */
export const finalCta = {
  title: 'Tu primer “ciao” puede ser hoy',
  text: 'Inscríbete al precio especial y empieza la primera clase en unos minutos.',
  image: {
    src: '/img/fotos/photo-f75789172-960.jpg',
    srcset: '/img/fotos/photo-f75789172-500.jpg 500w, /img/fotos/photo-f75789172-960.jpg 960w',
    alt: 'Camino de tierra entre cipreses en la campiña de la Toscana',
    width: 960,
    height: 722,
  },
};

/* ------------------------------------------------------------
 *  NAVEGACIÓN Y PIE
 * ------------------------------------------------------------ */
export const nav = [
  { href: '/#logros', label: 'El curso' },
  { href: '/#bonos', label: 'Bonos' },
  { href: '/#opiniones', label: 'Opiniones' },
  { href: '/#preguntas', label: 'Preguntas' },
];

export const footer = {
  disclosure:
    'Este sitio pertenece a un afiliado independiente. El curso "Aprende Italiano desde Cero" es creado por Rodrigo Emmanuel Peralta y se vende y entrega a través de Hotmart, que procesa los pagos.',
  facebook:
    'Este sitio no forma parte de Facebook ni de Meta Platforms, Inc., ni está respaldado por ellos. FACEBOOK es una marca registrada de Meta Platforms, Inc.',
  links: [
    { href: '/politica-de-privacidad', label: 'Política de privacidad' },
    { href: '/seguridad-de-datos', label: 'Seguridad de datos' },
  ],
  /** Créditos de las fotos de Wikimedia Commons (obligatorio por su licencia) */
  credits: [
    {
      by: 'MenkinAlRire',
      licence: 'CC BY-SA 4.0',
      url: 'https://commons.wikimedia.org/wiki/File:Florence,_the_Arno_River_and_Ponte_Vecchio_seen_from_west.jpg',
    },
    {
      by: 'Fabrizio Lunardi',
      licence: 'CC0',
      url: 'https://commons.wikimedia.org/wiki/File:Val_D_Orcia_In_Autumn_(179351679).jpeg',
    },
    {
      by: 'Shixart1985',
      licence: 'CC BY 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:Enjoying_coffee_while_studying_outdoors_on_a_sunny_afternoon_with_notebooks_and_a_warm_beverage_in_hand.jpg',
    },
    {
      by: 'Shixart1985',
      licence: 'CC BY 2.0',
      url: 'https://commons.wikimedia.org/wiki/File:Young_woman_taking_notes_and_studying_at_desk_with_snacks_nearby_in_a_bright_workspace_setting.jpg',
    },
  ],
};
