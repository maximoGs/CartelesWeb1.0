/**
 * ============================================================================
 * AUREA VITRINA™ v2.0 — MANIFIESTO DE VIDRIERA DIGITAL HDMI (CERO RUIDO)
 * ============================================================================
 * Diseñado para impacto visual a distancia (3m a 10m) en vidrieras comerciales
 * conectadas por HDMI desde PC y desplegadas en Cloudflare Pages Edge.
 *
 * Para adaptar a otro comercio: editar únicamente este archivo.
 * ============================================================================
 */

window.AUREA_CAMPAIGN = {
  meta: {
    version: "2.0.0",
    goldenRatio: 1.61803398875,
    cycleDurationSec: 89
  },

  brand: {
    name: "PAISANA BEBIDAS",
    subtitle: "MENDOZA • TIENDA SELECTA",
    logo: "assets/logo-paisana.jpg",
    qrUrl: "https://paisanabebidastiendaweb.pages.dev/",
    qrDisplayDomain: "paisanabebidastiendaweb.pages.dev",
    qrSvgAsset: "assets/qr-paisana.svg",
    qrActionTop: "ESCANEÁ CON TU CÁMARA",
    qrActionMain: "TIENDA ONLINE",
    legalNotice: "Beber con moderación • Prohibida su venta a menores de 18 años • Ley 24.788"
  },

  audio: {
    fundamentalHz: 216,
    signatureMantra: "Aprovecha nuestra recomendación única",
    voiceFallbackLang: "es-AR",
    voiceFallbackRate: 0.87,
    voiceFallbackPitch: 0.96
  },

  /**
   * Ciclo Áureo Exacto de 89 Segundos (Fibonacci F_11):
   * 08s (Apertura) + 18s (Combos) + 18s (Vinos) + 18s (Café) + 19s (Bodega) + 08s (Cierre QR) = 89s
   */
  acts: [
    {
      id: "prologo",
      pillarIndex: -1,
      durationSec: 8,
      accent: "gold",
      sceneImage: "assets/scenes/apertura-paisana.jpg",
      harmonicRootHz: 144.0,
      harmonicScale: [1, 1.125, 1.25, 1.5, 1.618034, 1.875, 2.0],
      tempoFactor: 1.0,
      kicker: "APROVECHA NUESTRA RECOMENDACIÓN ÚNICA",
      headlineTop: "PAISANA",
      headlineAccent: "Bebidas Selectas",
      lead: "Tu nueva experiencia en Mendoza: escaneá el código en vidriera y pedí sin esperas.",
      qrBadge: "CATÁLOGO +570 PRODUCTOS",
      voiceAudio: "assets/audio/00-prologo.mp3",
      voiceTranscript: "Bienvenido a Paisana Bebidas... Aprovecha nuestra recomendación única. Escaneá el código en pantalla y descubrí todo nuestro universo.",
      highlights: [
        { label: "ENVÍOS EXPRESS & BEBIDAS HELADAS", value: "MENDOZA" }
      ]
    },

    {
      id: "combos",
      pillarIndex: 0,
      durationSec: 18,
      accent: "teal",
      sceneImage: "assets/scenes/combos-previa.jpg",
      harmonicRootHz: 162.0,
      harmonicScale: [1, 1.2, 1.3333, 1.5, 1.618034, 1.8, 2.0],
      tempoFactor: 1.16,
      kicker: "APROVECHA NUESTRA RECOMENDACIÓN ÚNICA",
      headlineTop: "COMBOS",
      headlineAccent: "Para Previas",
      lead: "60 combinaciones heladas con hielo listo para abrir y disfrutar al instante.",
      qrBadge: "VER LOS 60 COMBOS",
      voiceAudio: "assets/audio/01-combos.mp3",
      voiceTranscript: "Aprovecha nuestra recomendación única... Combos para previas, bien fríos y listos para compartir tus mejores momentos.",
      highlights: [
        { label: "FERNET BRANCA + COCA 2.25L + HIELO", value: "$25.500" },
        { label: "APEROL SPRITZ + ESPUMANTE CALLIA", value: "$17.900" },
        { label: "VODKA SKYY CLASSIC + SPRITE 2.5L", value: "$17.900" }
      ]
    },

    {
      id: "vinos",
      pillarIndex: 1,
      durationSec: 18,
      accent: "burgundy",
      sceneImage: "assets/scenes/vinos-unicos.jpg",
      harmonicRootHz: 128.43,
      harmonicScale: [1, 1.125, 1.2656, 1.5, 1.618034, 1.6875, 2.0],
      tempoFactor: 0.92,
      kicker: "APROVECHA NUESTRA RECOMENDACIÓN ÚNICA",
      headlineTop: "VINOS",
      headlineAccent: "Únicos de Autor",
      lead: "Más de 170 etiquetas curadas del terroir mendocino, partidas selectas y grandes reservas.",
      qrBadge: "EXPLORAR +170 VINOS",
      voiceAudio: "assets/audio/02-vinos.mp3",
      voiceTranscript: "Aprovecha nuestra recomendación única... Vinos únicos de autor y etiquetas selectas del terroir mendocino.",
      highlights: [
        { label: "CARMELA MALBEC • PARTIDA DE AUTOR", value: "$24.900" },
        { label: "AGUIJÓN DE ABEJA OBRERA • DURIGUTTI", value: "$15.900" },
        { label: "FLICHMAN GRAN RESERVA MALBEC", value: "$19.990" }
      ]
    },

    {
      id: "cafe",
      pillarIndex: 2,
      durationSec: 18,
      accent: "amber",
      sceneImage: "assets/scenes/cafe-especialidad.jpg",
      harmonicRootHz: 180.0,
      harmonicScale: [1, 1.125, 1.25, 1.498, 1.618034, 1.875, 2.0],
      tempoFactor: 1.04,
      kicker: "APROVECHA NUESTRA RECOMENDACIÓN ÚNICA",
      headlineTop: "CAFÉ DE",
      headlineAccent: "Especialidad",
      lead: "Grano entero y molienda justa de Perú, Colombia, Bourbon y Santos junto a maridajes dulces.",
      qrBadge: "VER CAFÉ EN GRANO & MOLIDO",
      voiceAudio: "assets/audio/03-cafe.mp3",
      voiceTranscript: "Aprovecha nuestra recomendación única... Café de especialidad en grano y molienda justa, para despertar cada sentido.",
      highlights: [
        { label: "ORÍGENES PERÚ & COLOMBIA (250G A 1KG)", value: "DESDE $14.100" },
        { label: "BOURBON & SANTOS • REP. DEL CAFÉ", value: "DESDE $12.900" },
        { label: "PROMO CAFÉ + ALFAJOR ENTRE DOS 70%", value: "$2.500" }
      ]
    },

    {
      id: "bodega",
      pillarIndex: 3,
      durationSec: 19,
      accent: "gold",
      sceneImage: "assets/scenes/bodega-amiga.jpg",
      harmonicRootHz: 144.0,
      harmonicScale: [1, 1.2, 1.25, 1.5, 1.618034, 1.875, 2.0],
      tempoFactor: 0.95,
      kicker: "APROVECHA NUESTRA RECOMENDACIÓN ÚNICA",
      headlineTop: "NUESTRA",
      headlineAccent: "Bodega Amiga",
      lead: "Canal oficial a Martino Wines en Luján de Cuyo: menú de 3, 5 y 8 pasos con copa de cortesía.",
      qrBadge: "BENEFICIO MARTINO WINES",
      voiceAudio: "assets/audio/04-bodega.mp3",
      voiceTranscript: "Aprovecha nuestra recomendación única... Nuestro canal de referencia a nuestra bodega amiga, Martino Wines. Viví su experiencia gastronómica exclusiva.",
      highlights: [
        { label: "EXPERIENCIA 3, 5 Y 8 PASOS EN FINCA", value: "COPA DE CORTESÍA" },
        { label: "MARTINO WINES CABERNET FRANC", value: "$22.500" },
        { label: "COLECCIÓN 8 ETIQUETAS EN TIENDA", value: "LUJÁN DE CUYO" }
      ]
    },

    {
      id: "epilogo",
      pillarIndex: -1,
      durationSec: 8,
      accent: "teal",
      sceneImage: "assets/scenes/apertura-paisana.jpg",
      harmonicRootHz: 216.0,
      harmonicScale: [1, 1.25, 1.5, 1.618034, 2.0],
      tempoFactor: 0.86,
      kicker: "ACCESO DIRECTO SIN ESPERAS",
      headlineTop: "APUNTÁ",
      headlineAccent: "Al Código QR",
      lead: "Combos para Previas • Vinos Únicos • Café de Especialidad • Canal Bodega Amiga.",
      qrBadge: "ESCANEÁ Y PEDÍ AHORA",
      voiceAudio: "assets/audio/05-epilogo.mp3",
      voiceTranscript: "Aprovecha nuestra recomendación única... Escaneá ahora el código de Paisana Bebidas y hacé tu pedido directo.",
      highlights: [
        { label: "PEDIDO DIRECTO POR WHATSAPP", value: "SIN REGISTROS" }
      ]
    }
  ],

  pillarsNav: [
    "01 COMBOS PREVIA",
    "02 VINOS ÚNICOS",
    "03 CAFÉ ESPECIALIDAD",
    "04 BODEGA AMIGA"
  ]
};
