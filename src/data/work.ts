/**
 * Los proyectos reales de Ailu. Texto suyo (agosto 2026), acomodado al modelo
 * sin reescribirle la voz.
 *
 * El modelo es a propósito CHICO: nombre, rubro, qué hizo y piezas. Sin año (no
 * aporta a este trabajo y envejece el portfolio solo) y sin
 * métricas: los números inventados eran lo más riesgoso de la versión anterior,
 * y si aparece uno real va adentro del texto, no en un campo aparte.
 *
 * Las piezas salen del Drive «PORTFOLIO 2026», una carpeta por proyecto. Las
 * fotos van en WebP y los videos en H.264 a 720px de ancho, sin audio y con un
 * poster: los originales pesaban 136 MB entre los cuatro.
 *
 * Los logos de los clientes NO se usan como piezas: son marcas de ellos, no
 * diseño de Ailu, y en su tira de trabajos sugerirían autoría.
 *
 * `demo` quedó en el tipo aunque hoy no lo use nadie: es el interruptor que
 * omite `creator` del JSON-LD, para no firmar como propio un trabajo que no lo
 * es. Si algún día vuelve a entrar material de relleno, se marca con esto.
 */

export type Pieza = {
  src: string;
  w: number;
  h: number;
  alt?: string;
  /** Sólo en video: el primer cuadro, para que no quede un hueco al cargar. */
  poster?: string;
  /** Sólo en video: muestra el botón para activar el audio. Para los videos
      donde la voz importa (UGC, alguien hablando a cámara). El mp4 tiene que
      tener audio: el estándar general es sin audio. */
  sonido?: boolean;
  /** Colección a la que pertenece («Primavera-verano», «Cápsulas»…). Las
      piezas seguidas con el mismo grupo se muestran juntas y con su título en
      el detalle. Sin grupo, el mosaico va de corrido como siempre. */
  grupo?: string;
  /** Sólo si es la portada: qué parte queda a la vista en el recorte 4:5 de
      la grilla (CSS `object-position`, por ejemplo "50% 80%"). Por defecto,
      el centro. */
  encuadre?: string;
};

/** La extensión ES el tipo: no hace falta un campo aparte que se desincronice. */
export const esVideo = (p: Pieza) => p.src.endsWith(".mp4");

export type Proyecto = {
  slug: string;
  nombre: string;
  rubro: string;
  /** Una línea. Es lo primero que se lee en el detalle y va a la meta description. */
  resumen: string;
  /** Uno o dos párrafos, no más. */
  texto: string[];
  servicios: string[];
  /** Fotos y videos mezclados, en el orden en que se muestran. La portada de
      la grilla es la primera que NO sea video. */
  piezas: Pieza[];
  /** Para un caso sin piezas: a dónde mandar para verlo (por ejemplo, su
      Instagram). Se muestra en la ficha y en la tarjeta de la grilla. */
  enlace?: { url: string; texto: string };
  /** Portada de la tarjeta en la grilla: el logo de la marca, en negro sobre
      el mismo gris claro para todas (pedido de Ailu, 21/11/2026). Va SÓLO en
      la tarjeta, no entre las piezas: es la marca del cliente, no diseño suyo.
      Sin logo, la tarjeta muestra el nombre con la misma estética. */
  logo?: string;
  /** Su rol y desde cuándo, para la ficha. */
  rol?: string;
  /** La campaña contada por etapas: qué se buscó en cada una y con qué piezas.
      Va antes que el resto de las piezas, porque lo que Ailu quiere mostrar es
      el armado de la campaña y no el diseño suelto (21/11/2026). */
  campana?: { titulo: string; fases: Fase[] };
  demo?: boolean;
};

export type Fase = { titulo: string; texto: string; piezas: Pieza[] };

export const proyectos: Proyecto[] = [
  {
    slug: "batistella",
    nombre: "Batistella",
    rubro: "Retail de calzado · 31 sucursales y tienda online",
    rol: "Equipo de Marketing y E-commerce · desde mayo 2026",
    resumen:
      "Estrategia comercial y campañas para una marca con 31 sucursales y tienda online.",
    texto: [
      "Marca argentina de calzado de cuero con más de 80 años de trayectoria, 31 sucursales y tienda online. Desde mayo de 2026 formo parte del equipo de Marketing y E-commerce, donde trabajo la estrategia comercial y la planificación de las campañas del año: Hot Sale, Día del Padre, Día de la Madre, Cyber Monday, Black Friday y Fiestas.",
      "Cada campaña se piensa entera: objetivo, etapas, oferta, comunicación para las sucursales y el canal online, y seguimiento de resultados para ajustar sobre la marcha.",
    ],
    servicios: [
      "Estrategia comercial y de ventas",
      "Planificación de campañas",
      "Punto de venta y canal online",
      "Seguimiento de objetivos",
      "Informes de resultados para Gerencia",
    ],
    logo: "/work/logo-batistella.jpg",
    campana: {
      titulo: "Cyber Monday 2026, de punta a punta",
      fases: [
        {
          titulo: "Previa",
          texto:
            "Generar expectativa antes del lanzamiento: un juego para adivinar qué se venía, el recordatorio de las fechas (2, 3 y 4 de noviembre) y un beneficio extra para la comunidad.",
          piezas: [
            { src: "/work/batistella-cyber-previa-1.jpg", w: 759, h: 1350, alt: "Historia de la previa: «¡Hora de jugar! Se viene el C Y _ _ R»" },
            { src: "/work/batistella-cyber-previa-2.jpg", w: 759, h: 1350, alt: "Historia de la previa con las fechas: 2, 3 y 4 de noviembre" },
            { src: "/work/batistella-cyber-comunidad.jpg", w: 759, h: 1350, alt: "Historia para la comunidad: «¡Beneficio extra! ¡Sumate!»" },
          ],
        },
        {
          titulo: "Lanzamiento",
          texto:
            "Una oferta principal simple de comunicar en todos los canales: hasta 50% off, 10% extra con el código CYBER10 y hasta 12 cuotas sin interés.",
          piezas: [
            { src: "/work/batistella-cyber-arranque.mp4", w: 720, h: 1280, poster: "/work/batistella-cyber-arranque-poster.jpg", sonido: true, alt: "Arranque del Cyber: Ailén en el depósito con el carro y el sello Cyber Monday" },
            { src: "/work/batistella-cyber-lanzamiento.jpg", w: 759, h: 1350, alt: "Historia de lanzamiento: hasta 50% off + 10% extra con el código CYBER10" },
          ],
        },
        {
          titulo: "Venta por categoría",
          texto:
            "Para sostener la venta los tres días: comunicación por categoría con precio de entrada, para que cada público encuentre su producto rápido.",
          piezas: [
            { src: "/work/batistella-cyber-categoria-sandalias.jpg", w: 759, h: 1350, alt: "Historia por categoría: sandalias y zuecos desde $49.000" },
            { src: "/work/batistella-cyber-categoria-zapatos.jpg", w: 759, h: 1350, alt: "Historia por categoría: zapatos de vestir y urbanos desde $65.000" },
            { src: "/work/batistella-cyber-sandalias.mp4", w: 720, h: 1280, poster: "/work/batistella-cyber-sandalias-poster.jpg", sonido: true, alt: "Video del Cyber: sandalias en el depósito con hasta 50% off" },
          ],
        },
        {
          titulo: "Extensión y cierre",
          texto:
            "Extender la campaña y sumar beneficios por horario para cerrar con urgencia.",
          piezas: [
            { src: "/work/batistella-cyber-extension.jpg", w: 759, h: 1350, alt: "Historia de la extensión: «¡Nos extendimos!», toda la página con 10% extra" },
            { src: "/work/batistella-cyber-flash.jpg", w: 759, h: 1350, alt: "Historia del cierre: hoy de 19 a 00 h, toda la página con 10% extra" },
          ],
        },
      ],
    },
    // Debajo de la campaña, otras acciones del año.
    piezas: [
      {
        src: "/work/batistella-v7.mp4",
        grupo: "Lanzamiento primavera-verano",
        w: 720,
        h: 1280,
        poster: "/work/batistella-v7-poster.jpg",
        encuadre: "50% 85%",
        sonido: true,
        alt: "Video de Ailén en la puerta del local presentando las sandalias de la temporada",
      },
      {
        src: "/work/batistella-2.jpg",
        grupo: "Lanzamiento primavera-verano",
        w: 1063,
        h: 1890,
        alt: "Primavera-verano: unos zuecos de cuero sobre una reposera a rayas amarillas",
      },
      {
        src: "/work/batistella-3.jpg",
        grupo: "Lanzamiento primavera-verano",
        w: 1063,
        h: 1890,
        alt: "Primavera-verano: sandalias con tachas y una cámara de fotos, con el título «Sandalias»",
      },
      {
        src: "/work/batistella-5.jpg",
        grupo: "Cápsula Texanas",
        w: 1080,
        h: 1350,
        alt: "Lanzamiento de la cápsula Texanas: una bota con flecos sobre tierra colorada",
      },
      {
        src: "/work/batistella-6.jpg",
        grupo: "Cápsula Texanas",
        w: 1080,
        h: 1350,
        alt: "Cápsula Texanas: botas negras con tachas y el texto «Más carácter»",
      },
      {
        src: "/work/batistella-9.jpg",
        grupo: "Cápsula Texanas",
        w: 1080,
        h: 1350,
        alt: "Cápsula Texanas: botas altas de gamuza marrón con hebillas y el texto «Más actitud»",
      },
      {
        src: "/work/batistella-7.jpg",
        grupo: "Liquidación de invierno",
        w: 1080,
        h: 1350,
        alt: "Placa de la liquidación de temporada: botas de gamuza marrón",
      },
      {
        src: "/work/batistella-v8.mp4",
        grupo: "Liquidación de invierno",
        w: 720,
        h: 1280,
        poster: "/work/batistella-v8-poster.jpg",
        sonido: true,
        alt: "Video de Ailén anunciando la preliquidación de otoño-invierno en el local",
      },
      {
        src: "/work/batistella-8.jpg",
        grupo: "Liquidación de invierno",
        w: 1080,
        h: 1350,
        alt: "Placa de la liquidación: hasta 50% off y 6 cuotas sin interés, sobre fondo negro",
      },
    ],
  },
  {
    slug: "macboot",
    nombre: "Macboot",
    rubro: "Calzado outdoor",
    rol: "Diseño y Marketing · desde mayo 2026",
    logo: "/work/logo-macboot.jpg",
    resumen:
      "Campañas de pauta para una marca técnica nueva en Argentina, pensadas para generar tráfico a la web.",
    texto: [
      "Marca brasileña de calzado de trekking que Batistella distribuye en Argentina. El desafío era llevar un producto técnico a piezas que funcionen en performance sin que la marca se desdibuje en el camino.",
      "Las campañas equilibran el argumento funcional (durabilidad, agarre, terreno) con el aspiracional: la experiencia de salir a la montaña. Cada pieza responde a un formato y a un objetivo de campaña, con variantes para probar distintos mensajes.",
    ],
    servicios: [
      "Campañas de pauta",
      "Tráfico a la web",
      "Prueba de mensajes",
    ],
    piezas: [
      {
        src: "/work/macboot-1.webp",
        w: 960,
        h: 1200,
        alt: "Collage urbano de la campaña: la zapatilla en detalle, la suela y una persona sentada en unas escaleras",
      },
      {
        src: "/work/macboot-2.webp",
        w: 1200,
        h: 1200,
        alt: "Pieza de la tecnología Flutua+: una mujer entre rocas y el detalle de la zapatilla de trekking",
      },
      {
        src: "/work/macboot-v1.mp4",
        w: 720,
        h: 1280,
        poster: "/work/macboot-v1-poster.webp",
        alt: "Video de campaña de Macboot",
      },
      {
        src: "/work/macboot-3.webp",
        w: 1200,
        h: 1200,
        alt: "Pieza técnica: un hombre saltando entre rocas, con las características de la zapatilla señaladas",
      },
      {
        src: "/work/macboot-4.webp",
        w: 1080,
        h: 1080,
        alt: "Pieza de la tecnología Amphibious: la zapatilla impermeable en el agua y el barro",
      },
      {
        src: "/work/macboot-v2.mp4",
        w: 720,
        h: 1280,
        poster: "/work/macboot-v2-poster.jpg",
        alt: "Video de campaña de Macboot: la zapatilla de trekking en la montaña, con doble absorción de impacto",
      },
    ],
  },
  {
    slug: "dj-presskit",
    nombre: "DJ Presskit",
    rubro: "Presskits y sitios web para DJs",
    resumen: "Comercialización y estrategias de venta de un servicio para DJs.",
    texto: [
      "Servicio de presskits y sitios web para DJs. Participo en la comercialización y en las estrategias de venta.",
    ],
    servicios: ["Comercialización", "Estrategias de venta"],
    // Ailu no quiere piezas acá: el caso manda directo a su Instagram.
    logo: "/work/logo-dj-presskit.jpg",
    piezas: [],
    enlace: {
      url: "https://www.instagram.com/dj.presskit/",
      texto: "Ver en Instagram",
    },
  },
  {
    slug: "hum",
    nombre: "Hüm",
    rubro: "Terapias holísticas, Bariloche",
    resumen:
      "Estrategia de marca y de contenido para construir comunidad, no solo vender sesiones.",
    texto: [
      "Espacio de terapias holísticas en Bariloche. Trabajé la identidad completa: desarrollo de marca y manual de uso, más la estrategia de contenido orgánico.",
      "El objetivo no era vender sesiones sino construir comunidad. El contenido acompaña la trayectoria del espacio y sostiene un vínculo real con la audiencia: mostrar el lugar, las prácticas y las personas detrás, con una identidad visual coherente que le da unidad a todo lo que la marca publica.",
    ],
    servicios: ["Estrategia de marca", "Estrategia de contenido", "Identidad y manual de uso"],
    logo: "/work/logo-hum.jpg",
    piezas: [
      {
        src: "/work/hum-1.webp",
        w: 1755,
        h: 2194,
        alt: "Pieza sobre un fondo verde de bosque y agua: «Date el respiro que necesitas», con las terapias y la agenda abierta",
      },
      {
        src: "/work/hum-2.webp",
        w: 1755,
        h: 2194,
        alt: "Pieza en blanco y negro: una espalda con las manos cruzadas y el titular «Tu cuerpo también habla»",
      },
      {
        src: "/work/hum-3.webp",
        w: 1755,
        h: 2194,
        alt: "Pieza de contenido: cinco tips de feng shui para el hogar, sobre una pila de piedras en equilibrio",
      },
      {
        src: "/work/hum-4.webp",
        w: 2000,
        h: 1334,
        alt: "La tarjeta personal de Hüm, verde y con el isotipo, apoyada sobre piedras blancas",
      },
    ],
  },
  {
    slug: "zuco-pure",
    nombre: "Zuco Pure",
    rubro: "Jugos naturales",
    resumen:
      "Un sistema de marca simple, para comunicar de forma consistente sin depender de un diseño nuevo cada vez.",
    texto: [
      "Marca de jugos naturales. Desarrollo de identidad visual y manual de marca, con foco en un sistema simple y replicable: paleta, tipografías, uso de logo y criterios de aplicación.",
      "A partir de ese sistema produje las placas y piezas gráficas para redes, pensadas para que la marca pueda sostener una comunicación consistente en el tiempo sin depender de un diseño nuevo cada vez.",
    ],
    servicios: [
      "Estrategia de marca",
      "Sistema de identidad y manual",
      "Piezas para redes",
    ],
    logo: "/work/logo-zuco-pure.jpg",
    piezas: [
      {
        src: "/work/zuco-pure-1.webp",
        w: 2000,
        h: 2500,
        alt: "Flyer de nuevos sabores: tres botellas de jugo sobre bandas de color, con el nombre de cada shot",
      },
      {
        src: "/work/zuco-pure-5.jpg",
        w: 1080,
        h: 1350,
        alt: "Pieza «Dosis de energía & detox»: dos manos con botellas de jugo",
      },
      {
        src: "/work/zuco-pure-2.webp",
        w: 1080,
        h: 1350,
        alt: "La línea completa de jugos sobre fondo blanco, con dos vasos servidos",
      },
      {
        src: "/work/zuco-pure-6.jpg",
        w: 1080,
        h: 1350,
        alt: "Pieza de lanzamiento «Algo nuevo está llegando», con frutas y la lista del mix de vitalidad",
      },
      {
        src: "/work/zuco-pure-10.jpg",
        w: 1080,
        h: 1350,
        alt: "El logo de Zuco Pure en blanco sobre verde lima",
      },
      {
        src: "/work/zuco-pure-3.webp",
        w: 1080,
        h: 1350,
        alt: "La tarjeta personal de Zuco Pure sobre un fondo amarillo y naranja",
      },
    ],
  },
  {
    slug: "sommy",
    nombre: "Sommy",
    rubro: "Colchones y sommiers, UGC",
    resumen:
      "Contenido UGC para pauta: mostrar el producto como lo mostraría alguien de confianza.",
    texto: [
      "Marca de colchones, almohadas y sommiers. Hice una serie de videos UGC: frente a cámara, muestro los productos y cuento lo que los hace distintos, en un formato corto y natural pensado para pauta.",
    ],
    servicios: ["UGC para pauta", "Guion", "Grabación y edición"],
    logo: "/work/logo-sommy.jpg",
    enlace: { url: "https://sommy.com.ar/", texto: "Ver la web de Sommy" },
    piezas: [
      {
        src: "/work/sommy-v1.mp4",
        w: 720,
        h: 1280,
        poster: "/work/sommy-v1-poster.jpg",
        sonido: true,
        alt: "Video UGC de Sommy: Ailén presenta los colchones de la marca",
      },
      {
        src: "/work/sommy-v2.mp4",
        w: 720,
        h: 1280,
        poster: "/work/sommy-v2-poster.jpg",
        sonido: true,
        alt: "Video UGC de Sommy: Ailén muestra de cerca la tela y la base de un sommier",
      },
      {
        src: "/work/sommy-v3.mp4",
        w: 720,
        h: 1280,
        poster: "/work/sommy-v3-poster.jpg",
        sonido: true,
        alt: "Video UGC de Sommy: Ailén explica las capas de un colchón",
      },
      {
        src: "/work/sommy-v4.mp4",
        w: 720,
        h: 1280,
        poster: "/work/sommy-v4-poster.jpg",
        sonido: true,
        alt: "Video UGC de Sommy: Ailén sentada en un colchón habla de la venta a mayoristas",
      },
    ],
  },
];

export const hayDemo = proyectos.some((p) => p.demo);

/** Mientras falten las fotos del Drive, la grilla y la cinta lo tienen en cuenta. */
export const hayFotos = proyectos.some((p) => p.piezas.length > 0);

export const getProyecto = (slug: string) =>
  proyectos.find((p) => p.slug === slug);
