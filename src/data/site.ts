/**
 * Todo el texto del sitio vive acá. Las páginas sólo lo renderizan: para
 * cambiar algo se toca este archivo y nada más.
 *
 * Fuente: Portfolio_Ailen_Tobal.pdf (agosto 2026).
 */

export const site = {
  nombre: "Ailén Tobal",
  rol: "Marketing y E-commerce",
  descripcion:
    "Estrategia comercial y campañas para marcas que venden online y en tienda.",
  ubicacion: "Argentina",
  email: "ailentobal.marketing@gmail.com",
  telefono: "+54 2944 393813",
  whatsapp: "https://wa.me/5492944393813",
  linkedin: "https://www.linkedin.com/in/ailén-tobal",
  url: "https://ailentobal.com.ar",
  /** Para el JSON-LD: a qué se dedica, en vocabulario de schema.org. */
  ocupacion: "Especialista en marketing y e-commerce",
  sabeSobre: [
    "Marketing y e-commerce",
    "Estrategia comercial",
    "Campañas comerciales",
    "Trade marketing",
    "Meta Ads",
    "Diseño y contenido",
  ],
} as const;

/**
 * INTERRUPTOR ÚNICO DE INDEXACIÓN.
 *
 * ✅ Abierto desde el 2026-08-21: entraron los cinco proyectos reales de Ailu y
 * el sitio salió a producción. Antes estuvo cerrado a propósito, mientras los
 * trabajos eran marcas inventadas que se habrían leído como propios.
 *
 * De esta constante salen el robots.txt, el sitemap y el meta robots de TODAS
 * las páginas: si alguna vez hay que sacar el sitio del índice, se toca acá y
 * nada más.
 */
export const INDEXABLE = true;

export const nav = [
  { href: "/", label: "Bio" },
  { href: "/trabajos", label: "Trabajos" },
  { href: "/contacto", label: "Contacto" },
] as const;

/** Los párrafos de la bio, en su voz. Corta a propósito: el detalle de cada
    trabajo vive en /trabajos. */
export const bio = {
  titular: "Hola, soy Ailén.",
  parrafos: [
    "Desde chica me gustó crear, y de a poco eso me llevó al mundo del marketing. Me formé en Comercialización, pasé por ventas y atención al público, y el marketing se volvió mi lugar.",
    "Trabajo con un punto de vista muy estratégico y me gusta que el trabajo sea integral, con todas las áreas yendo para el mismo lado: marketing, ventas, e-commerce y atención al cliente. Además diseño, y eso es un plus a la hora de bajar las ideas a tierra.",
    "Soy curiosa, organizada y muy de hacer. Me divierte lo que hago, y siempre estoy aprendiendo algo nuevo.",
  ],
} as const;

export type Bloque = { titulo: string; items: string[] };

/** Lo que hace, en cuatro bloques de una línea cada uno. */
export const queHago: Bloque[] = [
  {
    titulo: "Estrategia comercial",
    items: ["Objetivos, oferta y plan de ventas para tienda física y online"],
  },
  {
    titulo: "Campañas",
    items: ["Hot Sale, Cyber, Black Friday y fechas clave, de la previa al cierre"],
  },
  {
    titulo: "E-commerce y pauta",
    items: ["Tienda online, Meta Ads y punto de venta alineados"],
  },
  {
    titulo: "Datos, IA y clientes",
    items: ["Análisis de resultados, informes y atención automatizada"],
  },
];

export const herramientas: Bloque[] = [
  {
    titulo: "Datos e IA",
    items: ["Excel", "Google Sheets", "ChatGPT", "Claude"],
  },
  {
    titulo: "Publicidad",
    items: ["Meta Ads Manager", "Meta Business Suite"],
  },
  { titulo: "Diseño", items: ["Photoshop", "Illustrator", "Canva", "Figma"] },
  { titulo: "Video y web", items: ["CapCut", "Framer"] },
];

/** El CV para bajar desde la web. Es la versión sin la referencia: sus datos
    de contacto no se publican. El completo lo manda Ailu por mail. */
export const cv = {
  titulo: "Descargar CV",
  texto: "Mi experiencia, formación y herramientas en una página.",
  archivo: "/cv/ailen-tobal-cv.pdf",
  boton: "Descargar CV (PDF)",
} as const;
