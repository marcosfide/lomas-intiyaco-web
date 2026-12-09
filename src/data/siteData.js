import panoramicView from '../assets/images/image.webp'
import cabana1Dec1 from '../assets/images/cabana1/cabana1-dec1.webp'
import cabana1Dec2 from '../assets/images/cabana1/cabana1-dec2.webp'
import cabana1Dec3 from '../assets/images/cabana1/cabana1-dec3.webp'
import cabana1Dec4 from '../assets/images/cabana1/cabana1-dec4.webp'
import cabana1ExteriorNoche from '../assets/images/cabana1/cabana1-exterior-noche.webp'
import cabana1Exterior1 from '../assets/images/cabana1/cabana1-exterior1.webp'
import cabana1Exterior2 from '../assets/images/cabana1/cabana1-exterior2.webp'
import cabana1Interior1 from '../assets/images/cabana1/cabana1-interior1.webp'
import cabana1Interior2 from '../assets/images/cabana1/cabana1-interior2.webp'
import cabana1Interior3 from '../assets/images/cabana1/cabana1-interior3.webp'
import cabana1Interior4 from '../assets/images/cabana1/cabana1-interior4.webp'
import cabana1Interior5 from '../assets/images/cabana1/cabana1-interior5.webp'
import cabana1Interior6 from '../assets/images/cabana1/cabana1-interior6.webp'
import cabana1Interior7 from '../assets/images/cabana1/cabana1-interior7.webp'
import cabana1Render from '../assets/images/cabana1/cabana1-render.webp'
import cabana2Dec1 from '../assets/images/cabana2/cabana2-dec1.webp'
import cabana2Dec2 from '../assets/images/cabana2/cabana2-dec2.webp'
import cabana2Dec3Noche from '../assets/images/cabana2/cabana2-dec3-noche.webp'
import cabana2ExteriorDec from '../assets/images/cabana2/cabana2-exterior-dec.webp'
import cabana2Exterior1 from '../assets/images/cabana2/cabana2-exterior1.webp'
import cabana2Exterior2 from '../assets/images/cabana2/cabana2-exterior2.webp'
import cabana2Exterior3 from '../assets/images/cabana2/cabana2-exterior3.webp'
import cabana2Exterior4 from '../assets/images/cabana2/cabana2-exterior4.webp'
import cabana2Exterior5Noche from '../assets/images/cabana2/cabana2-exterior5-noche.webp'
import cabana2Interior1 from '../assets/images/cabana2/cabana2-interior1.webp'
import cabana2Interior2 from '../assets/images/cabana2/cabana2-interior2.webp'
import cabana2Interior3 from '../assets/images/cabana2/cabana2-interior3.webp'
import cabana2Interior4 from '../assets/images/cabana2/cabana2-interior4.webp'
import cabana2Interior5 from '../assets/images/cabana2/cabana2-interior5.webp'
import cabana2Interior6 from '../assets/images/cabana2/cabana2-interior6.webp'
import cabana2Interior7 from '../assets/images/cabana2/cabana2-interior7.webp'
import cabana2Vista from '../assets/images/cabana2/cabana2-vista.webp'

const whatsappMessage = 'Hola, quería consultar disponibilidad en Lomas de Intiyaco.'

const canonicalUrl = 'https://www.lomasdeintiyaco.com/'
const heroImage = cabana1Exterior1

export const siteData = {
  name: 'Lomas de Intiyaco',
  title: 'Cabañas en Intiyaco, Córdoba',
  seoTitle: 'Lomas de Intiyaco | Cabañas en Intiyaco, Córdoba',
  subtitle:
    'Cabañas equipadas en Intiyaco, Córdoba, para descansar entre pinares y estar cerca de La Cumbrecita y Villa General Belgrano.',
  description:
    'Lomas de Intiyaco ofrece cabañas en Intiyaco, Córdoba, rodeadas de naturaleza. Alojamiento serrano para parejas, familias y grupos, cerca de La Cumbrecita y Villa General Belgrano.',
  keywords: [
    'cabañas en Intiyaco',
    'cabañas cerca de La Cumbrecita',
    'cabañas cerca de Villa General Belgrano',
    'alojamiento en Intiyaco, Córdoba',
  ],
  canonicalUrl,
  domain: 'www.lomasdeintiyaco.com',
  whatsapp: {
    number: '+5491153867487',
    displayNumber: '+54 9 11 5386-7487',
    message: whatsappMessage,
    url: `https://wa.me/5491153867487?text=${encodeURIComponent(whatsappMessage)}`,
  },
  // La cuenta anterior fue suspendida. Cuando exista la nueva, completar url y handle
  // (ej. url: 'https://www.instagram.com/usuario/', handle: '@usuario') y vuelve a aparecer en el pie.
  instagram: null,
  location: {
    text: 'Intiyaco, Córdoba, Argentina',
    locality: 'Intiyaco',
    region: 'Córdoba',
    country: 'AR',
    address: 'Los Zorzales 65, RP 109, Intiyaco, Calamuchita, Córdoba, Argentina',
    street: 'Los Zorzales 65, RP 109',
    latitude: -31.9576957,
    longitude: -64.7171616,
    googleMapsUrl:
      'https://www.google.com/maps/place/Lomas+de+Intiyaco+-+Caba%C3%B1as/@-31.9544427,-64.7220803,17z/data=!4m6!3m5!1s0x95d2c9f334762587:0x499588d26debcf01!8m2!3d-31.9576957!4d-64.7171616!16s%2Fg%2F11fp82832w?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3385.2378805193207!2d-64.72208025577392!3d-31.95444265114967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95d2c9f334762587%3A0x499588d26debcf01!2sLomas%20de%20Intiyaco%20-%20Caba%C3%B1as!5e0!3m2!1ses-419!2sar!4v1782772523997!5m2!1ses-419!2sar',
    distances: [
      { name: 'La Cumbrecita · 12,6 km', detail: '19 min en auto por la RP 109. El pueblo peatonal de las sierras.' },
      { name: 'Villa General Belgrano · 26,6 km', detail: '27 min en auto. Cervecerías, gastronomía y las fiestas del valle.' },
      { name: 'Córdoba capital · 107 km', detail: '1 h 45 min en auto por la RP 5.' },
    ],
    image: cabana2Exterior4,
    imageAlt: 'Cabañas entre pinos en las sierras de Intiyaco, Córdoba',
  },
  links: {
    googleMaps:
      'https://www.google.com/maps/place/Lomas+de+Intiyaco+-+Caba%C3%B1as/@-31.9544427,-64.7220803,17z/data=!4m6!3m5!1s0x95d2c9f334762587:0x499588d26debcf01!8m2!3d-31.9576957!4d-64.7171616!16s%2Fg%2F11fp82832w?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D',
  },
  ui: {
    navAria: 'Navegación principal',
    homeAriaSuffix: 'inicio',
    headerWhatsapp: 'Consultar por WhatsApp',
    heroPrimary: 'Consultar disponibilidad',
    heroSecondary: 'Ver cabañas',
    cabinsEyebrow: 'Nuestras cabañas',
    cabinsTitle: 'Cabañas equipadas para parejas, familias y grupos',
    cabinButton: 'Ver galería',
    cabinAvailability: 'Consultar disponibilidad',
    servicesEyebrow: 'Servicios',
    servicesTitle: 'Comodidades para una estadía simple y tranquila',
    galleryEyebrow: 'Galería',
    galleryTitle: 'Imágenes del entorno y las cabañas',
    galleryShowAll: 'Ver todas las fotos',
    galleryShowLess: 'Ver menos fotos',
    locationEyebrow: 'Ubicación',
    locationButton: 'Cómo llegar',
    mapPlaceholder: 'Espacio preparado para Google Maps',
    faqEyebrow: 'Preguntas frecuentes',
    faqTitle: 'Información útil antes de consultar',
    finalButton: 'Consultar por WhatsApp',
    finalDirect: '¿Preferís escribirnos directo? Abrí WhatsApp',
    reviewsEyebrow: 'Reseñas en Google',
    reviewsTitle: 'Lo que cuentan quienes ya vinieron',
    reviewsWrite: 'Dejanos tu reseña',
    reviewsText:
      '¿Ya nos visitaste? Nos ayuda mucho que cuentes cómo la pasaste.',
    reviewsRead: 'Ver reseñas en Google',
    reviewsMore: 'Ver más reseñas',
    reviewsLess: 'Ver menos',
    footerReview: 'Dejanos tu reseña en Google',
    whatsappAria: 'Consultar disponibilidad por WhatsApp',
    copyright: 'Todos los derechos reservados.',
    footerNavTitle: 'Navegación',
    footerContactTitle: 'Contacto',
    checkinLabel: 'Check-in',
    checkoutLabel: 'Check-out',
  },
  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Reseñas', href: '#resenas' },
    { label: 'Cabañas', href: '#cabanas' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Galería', href: '#galeria' },
    { label: 'Ubicación', href: '#ubicacion' },
    { label: 'Contacto', href: '#contacto' },
  ],
  hero: {
    image: heroImage,
    alt: 'Cabañas en Intiyaco rodeadas de bosque serrano en Lomas de Intiyaco',
    badges: ['Naturaleza', 'Cabañas equipadas', 'Ideal para descansar', 'Cerca de La Cumbrecita'],
  },
  intro: {
    eyebrow: 'Escapada serrana',
    title: 'Un lugar pensado para bajar el ritmo',
    text:
      'En Lomas de Intiyaco te esperan cabañas en Intiyaco rodeadas de bosque, aire puro y privacidad para disfrutar unos días de descanso en las sierras cordobesas.',
    image: cabana1Interior2,
    imageAlt: 'Vista de las sierras desde el ventanal de una cabaña en Intiyaco, con mate y termo',
    benefits: [
      {
        title: 'Tranquilidad real',
        text: 'Un entorno natural para dormir mejor, caminar sin apuro y reconectar con el paisaje.',
      },
      {
        title: 'Cerca de todo',
        text: 'Una ubicación práctica para quienes buscan cabañas cerca de La Cumbrecita, Villa General Belgrano y los rincones del valle.',
      },
      {
        title: 'Comodidad simple',
        text: 'Alojamiento en Intiyaco, Córdoba, con cabañas equipadas para llegar, instalarse y disfrutar sin complicaciones.',
      },
    ],
  },
  cabins: [
    {
      id: 'cabana-1',
      title: 'Cabaña para 4/5 personas',
      image: cabana1Exterior1,
      alt: 'Exterior de la cabaña familiar en Intiyaco, Córdoba',
      capacity: 'Hasta 5 personas',
      maxGuests: 5,
      galleryAnchor: '#galeria-cabana-1',
      galleryTitle: 'Cabaña 1 - 4/5 personas',
      gallerySubtitle:
        'Imágenes de la cabaña familiar para hasta cinco personas, sus interiores, exterior y detalles.',
      description:
        'Ideal para familias o grupos chicos que buscan comodidad, privacidad y contacto con la naturaleza.',
      amenities: ['Dormitorios confortables', 'Cocina equipada', 'Parrilla individual', 'Espacio exterior'],
      gallery: [
        {
          src: cabana1Exterior1,
          alt: 'Cabaña familiar sobre pilotes entre pinos y pastizales serranos',
        },
        {
          src: cabana1Interior3,
          alt: 'Living comedor de la cabaña familiar con mesa y sillón',
        },
        {
          src: cabana1Interior5,
          alt: 'Dormitorio con cama matrimonial en la cabaña familiar',
        },
        {
          src: cabana1Dec4,
          alt: 'Asado en la parrilla de la galería de la cabaña familiar',
        },
        {
          src: cabana1Interior2,
          alt: 'Mate y vista a las sierras desde el ventanal de la cabaña familiar',
        },
        {
          src: cabana1ExteriorNoche,
          alt: 'Cabaña familiar iluminada de noche entre los pinos',
        },
        {
          src: cabana1Exterior2,
          alt: 'Galería elevada de la cabaña familiar rodeada de pinos',
        },
        {
          src: cabana1Dec1,
          alt: 'Galería de madera iluminada al atardecer en la cabaña familiar',
        },
        {
          src: cabana1Dec2,
          alt: 'Descanso en los sillones de la galería bajo los pinos',
        },
        {
          src: cabana1Dec3,
          alt: 'Sendero de ingreso y galería de la cabaña familiar al anochecer',
        },
        {
          src: cabana1Interior1,
          alt: 'Dormitorio con lámpara de mimbre en la cabaña familiar',
        },
        {
          src: cabana1Interior4,
          alt: 'Dormitorio con camas individuales en la cabaña familiar',
        },
        {
          src: cabana1Interior6,
          alt: 'Comedor con vista al bosque en la cabaña familiar',
        },
        {
          src: cabana1Interior7,
          alt: 'Mesa del comedor con flores y ventanales en la cabaña familiar',
        },
        {
          src: cabana1Render,
          alt: 'Plano de distribución de la cabaña familiar y su entorno',
        },
      ],
    },
    {
      id: 'cabana-2',
      title: 'Cabaña para 2/3 personas',
      image: cabana2Exterior2,
      alt: 'Exterior de la cabaña para dos o tres personas en Intiyaco',
      capacity: 'Hasta 3 personas',
      maxGuests: 3,
      galleryAnchor: '#galeria-cabana-2',
      galleryTitle: 'Cabaña 2 - 2/3 personas',
      gallerySubtitle:
        'Imágenes de la cabaña para dos o tres personas, sus interiores, exterior, vista y detalles.',
      description:
        'Una opción cálida para parejas o escapadas tranquilas, con todo lo necesario para descansar.',
      amenities: ['Ambiente acogedor', 'Cocina equipada', 'Calefacción', 'Vista al entorno natural'],
      gallery: [
        {
          src: cabana2Exterior2,
          alt: 'Cabaña de troncos para parejas elevada entre pinos',
        },
        {
          src: cabana2Interior2,
          alt: 'Living de la cabaña para parejas con ventanales al bosque',
        },
        {
          src: cabana2Interior6,
          alt: 'Dormitorio de la cabaña para dos o tres personas',
        },
        {
          src: cabana2Vista,
          alt: 'Atardecer sobre las sierras visto desde la cabaña',
        },
        {
          src: cabana2Dec1,
          alt: 'Deck con sillones y vista a las sierras',
        },
        {
          src: cabana2Exterior5Noche,
          alt: 'Deck de la cabaña iluminado de noche',
        },
        {
          src: cabana2ExteriorDec,
          alt: 'Galería con mesa y sillas en la cabaña para parejas',
        },
        {
          src: cabana2Exterior1,
          alt: 'Ingreso a la cabaña para parejas entre los pinos',
        },
        {
          src: cabana2Exterior4,
          alt: 'Cabaña para parejas rodeada de pinos y monte serrano',
        },
        {
          src: cabana2Exterior3,
          alt: 'Detalle exterior de troncos de la cabaña para parejas',
        },
        {
          src: cabana2Interior1,
          alt: 'Living con sillón y puertas vidriadas al bosque',
        },
        {
          src: cabana2Interior3,
          alt: 'Cocina comedor de la cabaña para parejas',
        },
        {
          src: cabana2Interior4,
          alt: 'Cocina con mesa en la cabaña para dos o tres personas',
        },
        {
          src: cabana2Interior5,
          alt: 'Baño con vanitory de madera en la cabaña para parejas',
        },
        {
          src: cabana2Interior7,
          alt: 'Dormitorio con ventanal en la cabaña para parejas',
        },
        {
          src: cabana2Dec2,
          alt: 'Perro descansando en el deck de la cabaña',
        },
        {
          src: cabana2Dec3Noche,
          alt: 'Mesa con mate y facturas en el deck de noche',
        },
      ],
    },
  ],
  servicesBackground: {
    image: cabana2Vista,
    imageAlt: 'Atardecer sobre las sierras visto desde las cabañas en Intiyaco, Córdoba',
  },
  galleryPreviewCount: 6,
  availability: {
    title: 'Armá tu consulta',
    button: 'Consultar por WhatsApp',
    note: 'No es una reserva: te confirmamos disponibilidad por WhatsApp.',
    options: [
      {
        id: 'cabana-1',
        label: 'Cabaña 4/5 personas',
        note: 'Familias o grupos',
        messageLabel: 'Cabaña para 4/5 personas',
        maxGuests: 5,
      },
      {
        id: 'cabana-2',
        label: 'Cabaña 2/3 personas',
        note: 'Parejas',
        messageLabel: 'Cabaña para 2/3 personas',
        maxGuests: 3,
      },
    ],
  },
  reviews: {
    rating: '5,0',
    // Actualizar a mano cuando cambie la cantidad en Google.
    count: 11,
    writeUrl: 'https://search.google.com/local/writereview?placeid=ChIJhyV2NPPJ0pURAc_rbdKIlUk',
    readUrl: 'https://search.google.com/local/reviews?placeid=ChIJhyV2NPPJ0pURAc_rbdKIlUk',
    // Cuántas se ven de entrada; el resto aparece con "Ver más reseñas".
    visibleCount: 3,
    // Reseñas reales de Google, copiadas tal cual. Nombre + inicial del apellido.
    items: [
      {
        author: 'Jime L.',
        text: 'La estadía fue excelente, la cabaña cómoda, limpia y con todo lo necesario, Jorge el anfitrión por demás de atento y Eteri que era quien nos recibió estuvo siempre predispuesta en todo, incluso preguntamos donde podíamos comprar unas copas de vino y enseguida nos consiguieron, muy buen detalle a destacar. Un lugar para descansar y volver siempre, gracias! Hasta la próxima!',
      },
      {
        author: 'Marisa B.',
        text: 'Hermoso lugar, una vista increíble, a 3 cuadras del río. La cabaña muy limpia, las camas y almohadas super confortables. La vajilla en la cocina completa. Un lugar soñado, tranquilo, para disfrutar y descansar!',
      },
      {
        author: 'Lucas B.',
        text: 'Que decir de este lugar...paaa Un Lugar alucinante, muy cómodo, todo lo que está bien. 3 cuadras del río que es lo mejor que hay. Muy contento y volveremos pronto ✅ 👌',
      },
      {
        author: 'Brian S.',
        text: 'Hermoso lugar ….excelente ubicación y con todas las comodidades que se necesitan para vacacionar…. 100% recomendable!!!!',
      },
      {
        author: 'Gustavo L.',
        text: 'Hermosas cabañas!!! Muy confortables y muy bien equipadas!!! Excelente lugar…para descansar…..',
      },
      {
        author: 'Claudia V.',
        text: 'El lugar es maravilloso y las cabañas muy hermosas y bien equipadas. Muy recomendable',
      },
      {
        author: 'Moisés Á.',
        text: 'Muy linda experiencia son 2 veces que estamos yendo linda vista... recomendable',
      },
      {
        author: 'Fernando D.',
        text: 'Uno de los lugares que más disfruto en Nuestro Vale de Calamuchita, junto a varios otros !',
      },
    ],
  },
  services: [
    { icon: 'kitchen', title: 'Cocina equipada', note: 'Para resolver comidas con comodidad durante la estadía.' },
    { icon: 'grill', title: 'Parrilla', note: 'Espacio para cocinar y compartir al aire libre.' },
    { icon: 'heating', title: 'Calefacción', note: 'Confort para disfrutar Intiyaco también en días frescos.' },
    { icon: 'linen', title: 'Ropa blanca', note: 'Sábanas y toallas incluidas en las dos cabañas.' },
    { icon: 'parking', title: 'Estacionamiento', note: 'Ingreso práctico para quienes llegan en auto.' },
    { icon: 'nature', title: 'Naturaleza y tranquilidad', note: 'Un entorno serrano para descansar sin apuro.' },
    { icon: 'wifi', title: 'WiFi', note: 'Conexión WiFi en las dos cabañas.' },
    { icon: 'pets', title: 'Mascotas', note: 'Consultanos por WhatsApp antes de reservar.' },
  ],
  faq: [
    {
      question: '¿Cómo consulto disponibilidad?',
      answer:
        'Podés tocar cualquier botón de WhatsApp y enviar el mensaje prearmado. Te responderán con disponibilidad y opciones.',
    },
    {
      question: '¿Dónde están ubicadas?',
      answer:
        'Las cabañas están en Intiyaco, Córdoba, Argentina, en un entorno serrano y natural.',
    },
    {
      question: '¿Están cerca de La Cumbrecita y Villa General Belgrano?',
      answer:
        'Sí. La Cumbrecita está a 12,6 km (unos 19 minutos en auto) y Villa General Belgrano a 26,6 km (unos 27 minutos), ideales para paseos por el valle de Calamuchita.',
    },
    {
      question: '¿Cuántas personas pueden alojarse?',
      answer:
        'Hay una cabaña para 4/5 personas y otra para 2/3 personas. La capacidad final se confirma al consultar.',
    },
    {
      question: '¿Qué incluye la estadía?',
      answer:
        'Las dos cabañas tienen WiFi, ropa blanca (sábanas y toallas) y cocina equipada. En la sección Servicios encontrás el resto de las comodidades.',
    },
    {
      question: '¿Cuáles son los horarios de ingreso y salida?',
      answer: 'El check-in es a partir de las 15:00 y el check-out hasta las 11:00.',
    },
    {
      question: '¿Aceptan mascotas?',
      answer:
        'La política de mascotas debe confirmarse por WhatsApp antes de reservar.',
    },
    {
      question: '¿Cómo se reserva?',
      answer:
        'Primero se consulta disponibilidad por WhatsApp. Luego se coordinan fechas, condiciones y pasos de reserva.',
    },
  ],
  finalCta: {
    eyebrow: 'Consultá disponibilidad',
    title: '¿Querés descansar en las sierras?',
    text:
      'Elegí la cabaña y las fechas de tu viaje, y te llega la consulta armada por WhatsApp. Te respondemos con la disponibilidad y los pasos para reservar.',
    image: cabana1ExteriorNoche,
    imageAlt: 'Cabaña iluminada de noche entre los pinos en Intiyaco, Córdoba',
  },
  scenic: {
    eyebrow: 'En las sierras de Intiyaco',
    title: 'Bosque, silencio y horizonte de montañas',
    text:
      'Un rincón natural en Intiyaco, Córdoba, pensado para desconectar y disfrutar el paisaje serrano en cada estación del año.',
    image: panoramicView,
    imageAlt: 'Vista panorámica de las cabañas entre pinos con las sierras de fondo en Intiyaco, Córdoba',
  },
  images: {
    hero: heroImage,
    openGraph: '/og-image.jpg',
  },
  schema: {
    priceRange: '$$',
    checkinTime: '15:00',
    checkoutTime: '11:00',
  },
}
