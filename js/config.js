/* =========================================================
   CONFIGURACIÓN CENTRAL · Nuestro 2026
   Puedes editar textos, fecha de inicio, enlace de YouTube,
   cifras o rutas de fotos desde este único archivo.
   ========================================================= */

const WRAPPED_CONFIG = {
  // Fecha y hora de inicio de la relación (hora de Colombia UTC-5)
  startDateISO: "2026-07-20T00:00:00-05:00",
  startDateLabel: "Desde el 20 de julio de 2026",

  // Datos principales
  partnerName: "mi amor chiquito",
  yourName: "Andrey",
  yourNickname: "tu niño",
  year: 2026,
  hudTitle: "Nuestro 2026",

  // Estadísticas (días se calcula automáticamente en vivo; las demás se mantienen fijas)
  stats: {
    photosCount: 72,
    photosLabel: "fotos juntos",
    kissesCount: 2400,
    kissesLabel: "besos (aprox.)"
  },

  // Canción desde YouTube
  song: {
    title: "Te amo y más",
    artists: "Diego Luna y Gustavo Santaolalla",
    quote: "Porque en esta canción se expresa la forma en la que te amo de una forma muy hermosa",
    audioFile: "assets/audio/cancion.mp3",
    youtubeEnabled: false,
    youtubeId: "BYBYorRK_h8",         // Video oficial en el canal SANTA RM (alternativa visualizer: "AMD88On8Ajg")
    youtubeUrl: "https://www.youtube.com/watch?v=BYBYorRK_h8",
    startSeconds: 0,                  // Cambia a 11 si quieres que arranque directo en el coro
    coverImage: "assets/fotos/cancion.jpg",
    volume: 70                        // 0 a 100
  },

  // Enlace opcional a tu otra página (déjalo en "" si prefieres ocultarlo en el resumen)
  extraLink: {
    label: "Ver nuestra historia completa ↗",
    url: "https://yandreyc.github.io/nuestra-historia-de-amor/"
  },

  // Fotos (coloca tus archivos originales dentro de assets/fotos/ con estos nombres)
  photos: {
    portada: "assets/fotos/portada.jpg",
    carta: "assets/fotos/carta.jpg"
  },

  // Línea de tiempo exacta de 5 meses (julio, agosto, septiembre, noviembre, diciembre)
  memories: [
    {
      id: "julio",
      month: "JULIO",
      shortMonth: "JUL",
      title: "Nuestro primer día juntos",
      caption: "Este día tenía nervios, pero un solo beso tuyo fue suficiente para que desaparecieran.",
      image: "assets/fotos/julio.jpg",
      theme: ["#1a0938", "#4c1d95", "#a855f7", "#ec4899", "#6366f1"]
    },
    {
      id: "agosto",
      month: "AGOSTO",
      shortMonth: "AGO",
      title: "Mi momento favorito",
      caption: "Tomarnos de la mano ese día fue muy especial para mí porque sentí una conexión única e inigualable.",
      image: "assets/fotos/agosto.jpg",
      theme: ["#140a33", "#3b0764", "#8b5cf6", "#d946ef", "#38bdf8"]
    },
    {
      id: "septiembre",
      month: "SEPTIEMBRE",
      shortMonth: "SEP",
      title: "El día del concierto",
      caption: "Ese día me di cuenta de lo afortunado que soy de tenerte a mi lado.",
      image: "assets/fotos/septiembre.jpg",
      theme: ["#1d0833", "#581c87", "#c026d3", "#f472b6", "#7c3aed"]
    },
    {
      id: "noviembre",
      month: "NOVIEMBRE",
      shortMonth: "NOV",
      title: "Mi plan favorito",
      caption: "Cualquier plan contigo siempre será mi favorito; cuando estás tú, todo es mejor.",
      image: "assets/fotos/noviembre.jpg",
      theme: ["#16082e", "#4338ca", "#a855f7", "#e879f9", "#5b21b6"]
    },
    {
      id: "diciembre",
      month: "DICIEMBRE",
      shortMonth: "DIC",
      title: "Nuestro deseo",
      caption: "El mío fue tenerte a mi lado para siempre.",
      image: "assets/fotos/diciembre.jpg",
      theme: ["#1c062e", "#6b21a8", "#d946ef", "#fb7185", "#7c3aed"]
    }
  ],

  awards: {
    title: "Premios del año",
    items: [
      { category: "A quien se duerme en las pelis", winner: "Paula" },
      { category: "A quien siempre tiene frío", winner: "Andrey" },
      { category: "A quien da los mejores abrazos", winner: "Los dos" }
    ]
  },

  // Tarjetas giratorias
  flipCards: [
    {
      front: "La frase que más me dices",
      back: "«Te amo de aquí a la luna en pasos de tortuga»"
    },
    {
      front: "Lo que más me hace reír de ti",
      back: "«Cuando te quedas dormida en medio de la película y juras que te la viste entera»"
    }
  ],

  // Lista 1 (Slide 11)
  reasonsILoveYou: {
    eyebrow: "LO QUE AMO DE TI",
    title: "Cosas que me enamoran de ti",
    items: [
      "Tu sonrisa",
      "Tu forma de mirarme",
      "Cómo me haces sentir",
      "Que contigo puedo ser yo mismo sin temor a ser juzgado",
      "Que contigo todo es natural y nada se siente forzado"
    ]
  },

  // Lista 2 (Slide 12)
  nextYearPlans: {
    eyebrow: "LO QUE VIENE",
    title: "Lo que haremos el próximo año",
    items: [
      "Pasar un día entero sin planes ni relojes.",
      "Hacer una escapada de fin de semana sin celulares.",
      "Armar un álbum impreso con nuestras fotos del próximo año."
    ]
  },

  // Carta final (Slide 13)
  letter: {
    salutation: "Mi amor chiquito,",
    paragraphs: [
      "Si tuviera que resumir mi 2026 en una sola cosa, serías tú. Entre todo lo que pasó este año, coincidir contigo y empezar lo nuestro fue lo más bonito y real que viví.",
      "Estos cinco meses se sienten como una colección de recuerdos que no quiero olvidar: nuestros paseos por Bogotá, ese día entero en el concierto, nuestras idas a museos y cada risa que hizo especial hasta el día más normal. No todo fue perfecto, pero contigo aprendí que el amor de verdad se cuida, se escucha y se elige incluso cuando cuesta.",
      "Gracias por llegar a mi vida este año y por dejarme ser parte de la tuya. Cerrar el 2026 contigo me da paz y muchísima ilusión. Para el 2027 no pido nada más que seguir sumando recuerdos, museos y años juntos.",
      "Te amo muchísimo.",
      "Con cariño, tu niño."
    ],
    signature: "Andrey",
    highlightQuote: "«Si tuviera que resumir mi 2026 en una sola cosa, serías tú.»"
  },

  // Duración de avance automático en ms (null = se pausa para interactuar/leer con calma)
  slideDurations: {
    portada: null,
    contador: 9000,
    numeros: 8000,
    cancion: 10000,
    julio: 7200,
    agosto: 7200,
    septiembre: 7200,
    noviembre: 7200,
    diciembre: 7200,
    premios: 9000,
    tarjetas: null,
    enamoran: 9000,
    planes: 8500,
    carta: null,
    resumen: null
  }
};
