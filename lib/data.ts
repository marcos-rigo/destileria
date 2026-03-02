// ============================================================
// DATOS MOCK – Destilería del Jardín
// Editá este archivo para cambiar textos, productos, imágenes, etc.
// ============================================================

export const WHATSAPP_NUMBER = "5493814163584";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Destiler%C3%ADa%20del%20Jard%C3%ADn%2C%20quiero%20hacer%20una%20consulta.`;
export const EMAIL = "info@destileriadeljardin.com.ar";
export const ADDRESS = "Ruta del Jardín S/N, San Miguel de Tucumán, Argentina";
export const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.102!2d-65.2!3d-26.83!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDQ5JzQ4LjAiUyA2NcKwMTInMDAuMCJX!5e0!3m2!1ses-419!2sar!4v1";

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quiénes somos", href: "#quienes-somos" },
  { label: "Qué ofrecemos", href: "#productos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Galería", href: "#galeria" },
  { label: "Prensa", href: "#prensa" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const VALUES = [
  {
    title: "Artesanal",
    description:
      "Cada lote es producido a mano, cuidando cada detalle del proceso de destilación con dedicación y pasión.",
    icon: "flask" as const,
  },
  {
    title: "Botánicos de Origen",
    description:
      "Seleccionamos botánicos locales de los valles tucumanos, hierbas aromáticas y cítricos de nuestra propia tierra.",
    icon: "leaf" as const,
  },
  {
    title: "Calidad & Proceso",
    description:
      "Control de calidad riguroso en cada etapa, desde la maceración hasta el embotellado final. Sin atajos.",
    icon: "award" as const,
  },
];

export const PRODUCTS = [
  {
    name: "Gin Jardín Clásico",
    description:
      "London Dry Gin con perfil botánico fresco y equilibrado. Destilado con enebro, coriandro y cítricos tucumanos.",
    notes: "Enebro · Limón sutil · Coriandro · Pimienta rosa",
    serving: "Ideal para un G&T clásico con tónica premium y rodaja de pomelo.",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    name: "Gin Jardín Cítrico",
    description:
      "Edición especial con doble infusión de pomelo rosado y naranja amarga de los valles calchaquíes.",
    notes: "Pomelo rosado · Naranja amarga · Jengibre · Cardamomo",
    serving: "Perfecto para cócteles frutales o con tónica de elderflower.",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    name: "Gin Jardín Herbal",
    description:
      "Blend botánico con hierbas serranas: muña muña, peperina y menta. Espíritu del norte argentino.",
    notes: "Muña muña · Peperina · Menta · Lavanda",
    serving: "Ideal con tónica neutra, hielo y ramita de romero.",
    image: "/placeholder.svg?height=400&width=300",
  },
  {
    name: "Licor de Limón",
    description:
      "Limoncello artesanal elaborado con limones tucumanos. Dulce, fresco y con final cítrico vibrante.",
    notes: "Limón tucumano · Vainilla · Azahar",
    serving: "Servir bien frío como digestivo o en base para cocktails.",
    image: "/placeholder.svg?height=400&width=300",
  },
];

export const EXPERIENCES = [
  {
    title: "Degustaciones Guiadas",
    description:
      "Recorré la destilería, conocé el proceso de elaboración y degustá nuestra línea completa acompañada de maridajes locales.",
    icon: "wine" as const,
  },
  {
    title: "Eventos Privados",
    description:
      "Organizamos experiencias exclusivas para grupos, cumpleaños, despedidas y reuniones empresariales en nuestro espacio.",
    icon: "users" as const,
  },
  {
    title: "Regalos Corporativos",
    description:
      "Kits personalizados con nuestras botellas premium, ideales para obsequios empresariales con identidad tucumana.",
    icon: "gift" as const,
  },
];

export const GALLERY_IMAGES = [
  { src: "/placeholder.svg?height=600&width=400", alt: "Botellas de gin artesanal", tall: true },
  { src: "/placeholder.svg?height=400&width=400", alt: "Alambique de cobre", tall: false },
  { src: "/placeholder.svg?height=400&width=400", alt: "Botánicos frescos", tall: false },
  { src: "/placeholder.svg?height=400&width=600", alt: "Proceso de destilación", tall: false },
  { src: "/placeholder.svg?height=600&width=400", alt: "Espacio de degustación", tall: true },
  { src: "/placeholder.svg?height=400&width=400", alt: "Detalle de embotellado", tall: false },
  { src: "/placeholder.svg?height=400&width=600", alt: "Cócteles preparados", tall: false },
  { src: "/placeholder.svg?height=400&width=400", alt: "Vista de la destilería", tall: false },
];

export const PRESS_MENTIONS = [
  { name: "La Gaceta", logo: "/placeholder.svg?height=40&width=120" },
  { name: "Tucumán Gourmet", logo: "/placeholder.svg?height=40&width=120" },
  { name: "Spirits Journal", logo: "/placeholder.svg?height=40&width=120" },
  { name: "Norte Gastro", logo: "/placeholder.svg?height=40&width=120" },
  { name: "Revista Alambique", logo: "/placeholder.svg?height=40&width=120" },
];

export const PRESS_QUOTE = {
  text: "Destilería del Jardín es una de las propuestas más auténticas y refinadas del norte argentino. Orgullo tucumano.",
  author: "— Revista Alambique, 2025",
};

export const FAQS = [
  {
    question: "¿Cómo puedo comprar sus productos?",
    answer:
      "Podés contactarnos directamente por WhatsApp para consultar disponibilidad, precios y métodos de pago. También trabajamos con vinotecas y puntos de venta seleccionados en Tucumán.",
  },
  {
    question: "¿Realizan envíos a todo el país?",
    answer:
      "Sí, realizamos envíos a todo el territorio argentino a través de transporte refrigerado. Consultanos por WhatsApp para conocer costos y tiempos de entrega según tu ubicación.",
  },
  {
    question: "¿Se puede visitar la destilería?",
    answer:
      "¡Por supuesto! Ofrecemos visitas guiadas con degustación los viernes y sábados con reserva previa. Escribinos por WhatsApp para coordinar tu visita.",
  },
  {
    question: "¿Trabajan con mayoristas o gastronómicos?",
    answer:
      "Sí, tenemos una línea especial para bares, restaurantes y distribuidores. Contactanos para recibir nuestra lista de precios mayorista y condiciones comerciales.",
  },
  {
    question: "¿Hacen eventos privados o corporativos?",
    answer:
      "Ofrecemos experiencias de destilería para grupos privados, team buildings y regalos corporativos personalizados. Armamos propuestas a medida según tus necesidades.",
  },
  {
    question: "¿Cuál es la política de consumo responsable?",
    answer:
      "Promovemos el consumo moderado y responsable de bebidas alcohólicas. Nuestros productos están dirigidos exclusivamente a mayores de 18 años. Beber con moderación.",
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/destileriadeljardin", icon: "instagram" as const },
  { label: "Facebook", href: "https://facebook.com/destileriadeljardin", icon: "facebook" as const },
];
