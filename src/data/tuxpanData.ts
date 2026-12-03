import {
  InvestmentOpportunity,
  RealEstateSegment,
  RealEstateZone,
  TourismDestination,
} from '../types/editorial';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCbpHEGmEldgrhc30udUBRlpnfIau1SQYJpyrppHaNYouXvhxxliUobkYS3XeZd6TAAwoQ9ECwsEGW3IetOpIcVhV3R_82CvCQV6tXwpY_loI2MZxtXsdoShP3GpdA5e_TqKFabyVhEo1cEha50Chh-43cY8OiKCexCVfBtWaL1RzkZngWq8sbo5wvK4tO-nhEAjW3okRPBkbNxTMmQhvPMBc8Aj8n9B6zruEC2i308';

export const HOME_PILLAR_IMAGES = {
  turismo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAacaeKgf2fJuBWSipcY78gc7HPVrLrYZ4MWcm9DLJ1v0a2PJ13V1mcNZPaAxkjESC9NoG_1NGI5TrkZGRETACUkjT0TLEoswENTGDgNdqHeMAdnRS9HZYu9wgazqwcfgGKHh5fX7Qxd-l2H8mweN93usRJ8kpfWNw-sGEn4ssCHmMRL4MmRo8iomz-OdalBvAR__2FpwvWScYzmPWNkFDkGNV7i8XKgKHVFFZ8hJKx',
  negocios:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD8DwOabdjdrwj33FTwlq8OiqidvXBWXQOPBNUdmP1XT2hDD1iLbkgfk2thuJMIrryHyPMskcL1-akSz3j-lptORV-2bCoEDq8jv_mlCJ7lTxUcR2WSf1PXKeHV6D0BhKzC2tharJNap56QClWEmS6qTWSK0UnAfOdSsQHnx5hzLv75D1uokhuzDRjJNk-SWiLfcGaqN83Kd0pu_DWKsHjtcxJQqr7QZANls8ejJ7kp',
  bienesRaices:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB8ywvfqDy--mexps8nquEiRXhuRoroYv6-rtUGmSc1Sz-7TiBhWHxOJDmGgGo_BGXsg8nQbC74TC9ZZKfriAbCRLWRVGiS4Yj7geaPKElNeNJDV-o2MrroYoxf_FckNoPCv3yJa9-gFbcdwxsEb6Aof857Z_JuZyQb7Tn7l0zk1QKj_t5shUxplWwMdh2i3Uac7hsQEHByKxP90pNLBTFJ8bMwCbFPbnkGe-W9QIYF',
};

export const NEGOCIOS_TERMINAL_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCIfXpPTmU4P_5VsVkjw2dbkqrvV1Lv3BLQMbkiySULDz0bk38Zh7yvHU05l1MRIYz28zcr173UoQ3cnUZ1VAQM4W4NQicbotB_GGum1oOP0uZFlhURc-1pd-JEMsF_du9VJa-nbM-jgEhhpJIcdoYo3dmNQdiZ6P1GlqMoRvcjK8L_x_tkPVYwZ80iZLlyvP_MambkJw996QkYAeXbLbsLiPypmLCSYhPerUul3uKH';

export const BIENES_MAP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA979JNZBkxMBgjEr7a9PrDgCzXJgVNfU0UEx11A1cPOSAxdB3kUl0CrhMdETypskgUQfb7HmbeeUB0aPvIYRAqc22s_fqDmLtvLJFtQb3O6JEw1SkYKlpdWxdwWh-82xoLmXcGvD1uLuBaeDGHdQj4MdoP_pK8UY5dYg6jO1qs9n99KNCMrP59bCE1crhJ5Ii2zxPhjSf4pvKT0Eq-aTAZSYS7un400ktUlySWQ2rZ';

export const TOURISM_DESTINATIONS: TourismDestination[] = [
  {
    id: 'isla-de-lobos',
    title: 'Isla de Lobos',
    category: 'playas',
    categoryLabel: 'Playas y Arrecifes',
    badgeText: 'Santuario Marino',
    badgeIcon: 'stars',
    locationBadge: 'Golfo de México',
    rating: '4.9',
    description:
      'Arrecife protegido con aguas color turquesa. Ideal para buceo autónomo y esnórquel entre cardúmenes del Golfo.',
    costEstimate: '$1,200 – $1,800 MXN',
    accessibilityLabel: 'Lancha segura autorizada',
    accessibilityIcon: 'directions_boat',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxLGvJjDlkjSuYu7NJY5KuDg54lrTTKNn33lgUue5SU-21gEx5kaENwQzTuyhZ136dhcKULM9KkdGccmvRLQXGfiorup62EedBCeEmM1rE5rFXlp7u9gc-sgLkjtYX3d-5ZUPD2Amjw8t7sDsYv1ANmezabi0M8rxlyGnvn2BjC2vqqR-LxOiUTbTggCjN8VltjVWHSrPiutSwyYCftcnxHzDuyij36hl3ss6MrIjs',
    imageAlt:
      'Isla de Lobos en Tuxpan Veracruz con arrecifes de coral cristalinos bajo el sol tropical, arena blanca y aguas turquesas del Golfo de México en fotografía editorial de alta gama estilo National Geographic.',
    guideSummary: {
      schedule: 'Salidas autorizadas de 08:00 a 15:00 hrs (sujeto a capitanía de puerto)',
      duration: 'Jornada completa (6 a 7 horas)',
      highlights: [
        'Área Natural Protegida Sistema Arrecifal Lobos-Tuxpan con visibilidad submarina superior a 15 metros.',
        'Rutas de buceo recreativo sobre pecios históricos y formaciones de coral cerebro.',
        'Operadores turísticos certificados con chalecos de flotación asistida y embarque vigilado.',
      ],
      editorialTip:
        'Reserve con 72 horas de antelación en temporada de primavera-verano y utilice bloqueador solar biodegradable certificado.',
      coordinates: '21°27′15″N 97°13′35″O',
    },
  },
  {
    id: 'playa-barra-norte',
    title: 'Playa Barra Norte',
    category: 'playas',
    categoryLabel: 'Playas y Arrecifes',
    badgeText: 'Oleaje Calmo',
    badgeIcon: 'beach_access',
    locationBadge: 'Franja Costera',
    rating: '4.7',
    description:
      'Extensa franja costera de declive suave sin corrientes peligrosas. Excelentes palapas de mariscos recién pescados.',
    costEstimate: 'Acceso Libre · Palapa $150 MXN',
    accessibilityLabel: 'Rampas y piso firme hasta palapa',
    accessibilityIcon: 'ramp_right',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxGhLUM3tW8F_7TpY5eTe2cFwtxpTtPVuLEpV5dJTOE82CBX7g27vwquG1e5Kd2HNT6vOTVeKvHICUhprwmEqtfN7X9wSz2YLqYAZHcaZ2JHhXndMn4Pmh5Jabl96rnc87Y6kzu850mkt7QvYpSvP3OKpACGVv1q3edqHYT88VGBeCcRtLcmO1msYnkil2Om9awnf4lsXlzY4K7vyTq-LDUa71lnZOklIQeC9x26Gc',
    imageAlt:
      'Playa Barra Norte en Tuxpan Veracruz con olas suaves rompiendo en arenas doradas, palapas de palma rústicas y brisa cálida al atardecer en tonos cobrizos y marfil.',
    guideSummary: {
      schedule: 'Abierta las 24 horas · Servicio gastronómico en palapas de 09:00 a 19:00 hrs',
      duration: 'Medio día o tarde completa',
      highlights: [
        'Más de 10 km de arena dorada con pendiente gradual apta para familias y adultos mayores.',
        'Corredor gastronómico frente al mar especializado en jaiba rellena, huachinango a la talla y camarones al coco.',
        'Accesos con rampas firmes en el bulevar costero hacia zonas de descanso.',
      ],
      editorialTip:
        'El tramo cercano al faro ofrece las mejores vistas del atardecer hacia la bocana del Río Tuxpan.',
      coordinates: '20°59′44″N 97°19′12″O',
    },
  },
  {
    id: 'manglares-tumilco',
    title: 'Manglares de Tumilco',
    category: 'ecoturismo',
    categoryLabel: 'Ecoturismo y Manglares',
    badgeText: 'Sitio Ramsar',
    badgeIcon: 'kayaking',
    locationBadge: 'Laguna de Tampamachoco',
    rating: '4.8',
    description:
      'Santuario de cuatro especies de mangle y aves migratorias. Rutas silenciosas guiadas en kayak o lancha ecológica.',
    costEstimate: '$350 – $600 MXN / tour',
    accessibilityLabel: 'Embarcadero nivelado asistido',
    accessibilityIcon: 'dock',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzxrxwJdYK4oWvMhHonvyuxNc0eT___F1XJLHaLCRzkvhb0cfum4aeBFGt9EjP8LQs-M7u8KCtEZJqj_scpKfB_tkTTvd24TwacOLD6-9xtOSYDnv2zcRf2EtKrxApygn30SsIk8uv_nfxRdCyraImhQa-Zs8F56Aq9i9cg0HTiyl3iAXNaTQCyfZqFMie1eqOfuBH3jVnaSTuMqsfk_viVEQWdzy10H2K42UqwAez',
    imageAlt:
      'Túneles de manglares de Tumilco en Tuxpan Veracruz con kayaks surcando canales serenos rodeados de densas raíces de mangle rojo y aves zancudas en luz de mañana.',
    guideSummary: {
      schedule: 'Recorridos recomendados al alba (06:30 hrs) o atardecer (16:30 hrs)',
      duration: '2 a 3 horas de navegación silenciosa',
      highlights: [
        'Humedal de importancia internacional con mangle rojo, negro, blanco y botoncillo.',
        'Avistamiento de garza tigre, espátula rosada, cormoranes y águila pescadora.',
        'Lanchas comunitarias de baja estela y kayaks dobles con embarcadero nivelado.',
      ],
      editorialTip:
        'Lleve binoculares ligeros y camisa de manga larga transpirable; los guías locales de Tumilco explican el ciclo de crianza estuarina.',
      coordinates: '20°58′10″N 97°20′04″O',
    },
  },
  {
    id: 'museo-mexico-cuba',
    title: 'Museo México-Cuba',
    category: 'cultura',
    categoryLabel: 'Cultura y Tradición',
    badgeText: 'Hito Histórico',
    badgeIcon: 'museum',
    locationBadge: 'Santiago de la Peña',
    rating: '4.6',
    description:
      'Casa histórica ribereña donde se organizó la travesía del yate Granma en 1956. Fotografía y pertrechos de época.',
    costEstimate: 'Entrada Gratuita',
    accessibilityLabel: 'Acceso en planta baja adaptado',
    accessibilityIcon: 'wheelchair_pickup',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHttXoVc5ikmlUbhqLE0wTJvDYBAf1JM584ev-GcwtE1KV8X1EsCGwnxHkVAPnU_s9eBixsZ0tw4WmpHbUhcdyAh9S0lmKQli_tYzeEDN45R043g7f-ErEpkEKOWfAdGZsUEE7zalm48eII2sVzU4baSxkdhzo-AqU87FBoDhBZ7kUANTccrn64hQMfAblE-OtwVDIxE-HfEjARjn96IreNkkRxRJIvMSwQGpH9ty0',
    imageAlt:
      'Fachada histórica y jardines ribereños del Museo de la Amistad México Cuba en Santiago de la Peña Tuxpan donde zarpó el yate Granma con palmeras y arquitectura civil sobria.',
    guideSummary: {
      schedule: 'Martes a Domingo de 09:00 a 17:00 hrs',
      duration: '1 hora a 90 minutos',
      highlights: [
        'Inmueble original del siglo XX en la margen derecha del Río Tuxpan, Santiago de la Peña.',
        'Acervo documental, cartas náuticas y archivo fotográfico de la expedición marítima de noviembre de 1956.',
        'Jardín ribereño con vista directa al muelle histórico y al malecón de la ciudad.',
      ],
      editorialTip:
        'Combine la visita cruzando el río en lancha colectiva tradicional desde el centro de Tuxpan para apreciar el perfil fluvial.',
      coordinates: '20°57′14″N 97°24′18″O',
    },
  },
  {
    id: 'ruta-zacahuil',
    title: 'Ruta del Zacahuil',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía Huasteca',
    badgeText: 'Sabor Huasteco',
    badgeIcon: 'local_fire_department',
    locationBadge: 'Centro Ribereño',
    rating: '4.9',
    description:
      'Degustación matutina de zacahuil en horno de leña, timbal de mariscos y enchiladas con cecina en fondas históricas.',
    costEstimate: '$120 – $320 MXN / pax',
    accessibilityLabel: 'Nivel de banqueta sin escalones',
    accessibilityIcon: 'check_circle',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCWlPoYZ4GYcMYR2AktAtijcNglONnTTN3E1ArUiqh06V8tJyQ8Pi8vxbhv75U6_FmA4epvALnzWJDb7rb5O5JMgcaieu7ljNH_NeTW9PMI_dUIWg7ArvFB_oiMH7gy8S3v-J2N526weGrRC-8DA0em1Wp0ShZ82kzXvtPWFcVLk5q-End-iWiUK3T70fbpqlsEKxzMxmKm_T9gWUzQSf_wG26QdASeMqjHrnHrVYC5',
    imageAlt:
      'Plato tradicional de zacahuil huasteco envuelto en hojas de plátano servido con enchiladas de pipián en un restaurante típico de Tuxpan con candiles nocturnos tradicionales.',
    guideSummary: {
      schedule: 'Fondas y mercado municipal desde las 07:30 hrs (fines de semana desde 06:30 hrs)',
      duration: '1.5 a 2 horas de recorrido culinario',
      highlights: [
        'Zacahuil ceremonial preparado en masa martajada, chile guajillo, manteca criolla y carne envuelta en hoja de plátano.',
        'Bocoles rellenos de frijol negro con queso fresco, estrujadas huastecas y pemoles dulces.',
        'Paseo peatonal accesible a nivel de banqueta entre la Ribera y el Mercado Enrique Rodríguez Cano.',
      ],
      editorialTip:
        'Acompañe el zacahuil con café de olla de la sierra de Papantla o agua fresca de jobo de temporada.',
      coordinates: '20°57′30″N 97°24′31″O',
    },
  },
  {
    id: 'parque-reforma',
    title: 'Parque Reforma y Callejones',
    category: 'cultura',
    categoryLabel: 'Cultura y Tradición',
    badgeText: 'Patrimonio Cívico',
    badgeIcon: 'festival',
    locationBadge: 'Plaza Central',
    rating: '4.8',
    description:
      'Epicentro de la tradición decembrina de velitas del Niño Perdido, música de huapango los domingos y nieves artesanales.',
    costEstimate: 'Paseo Público Gratuito',
    accessibilityLabel: 'Rampas en cuatro esquinas y andadores',
    accessibilityIcon: 'accessible',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATCcyU9_0al5dZNHFm3Ffq2onYPKpFgsp39yKuWanyZCCGyZF_w6k_tIoMtinZilzcwsFVSwXj4bKrpX3-U6-gwsIZeC91KjW_LKOwfCvDQPRTCd_C7DJ6ZYM3cG8pugA3ho1Ot6GBTBak4Z7adtYk1J7_sS6RYlOd4wSovMwq17OEzs-MMeiuofHL81MFmmSXhwcvTxMv66R1cL6hS7baondflt-0vRimeCzpsGWM',
    imageAlt:
      'Parque Reforma de Tuxpan con su quiosco central iluminado por miles de velas de cera colocadas sobre banquetas para la noche del Niño Perdido en ambiente nocturno cálido y festivo.',
    guideSummary: {
      schedule: 'Espacio cívico abierto 24/7 · Danzón y huapango vespertino viernes a domingo (18:30 hrs)',
      duration: '1 a 2 horas de caminata urbana',
      highlights: [
        'Quiosco porfiriano rodeado de portales históricos y la Catedral de Nuestra Señora de la Asunción.',
        'Cada 7 de diciembre Tuxpan celebra la Fiesta del Niño Perdido iluminando banquetas y callejones con miles de velitas.',
        'Rampas urbanas en cuatro esquinas y andadores continuos hacia el bulevar ribereño.',
      ],
      editorialTip:
        'Visite al caer la tarde para escuchar tríos de son huasteco frente al quiosco y degustar nieves tradicionales.',
      coordinates: '20°57′25″N 97°24′36″O',
    },
  },
];

export const INVESTMENT_OPPORTUNITIES: InvestmentOpportunity[] = [
  {
    id: 'corredor-logistico',
    sectorFilter: 'logistico',
    badge: 'Parque Industrial',
    status: 'Fase II Disponible',
    title: 'Corredor Logístico Intermodal Carretero-Portuario',
    description:
      'Lotes industriales urbanizados clase A con acceso directo a espuela de ferrocarril proyectada, subestación eléctrica dedicada y conexión inmediata con la autopista a Tuxpan-México.',
    tir: '17.8% Anual',
    incentive: 'Exención predial 3 años + 0% ISAI',
    capacityLabel: 'Área disponible:',
    capacityValue: '42 Hectáreas fraccionables',
    ticketLabel: 'Ticket mínimo:',
    ticketValue: '$1.5M USD',
    ctaLabel: 'Contactar Cámara Empresarial',
    contactEmail: 'desarrolloeconomico@tuxpanveracruz.gob.mx',
    sectorValue: 'inmobiliario',
  },
  {
    id: 'cadena-frio',
    sectorFilter: 'agro',
    badge: 'Agro-Logística',
    status: 'Joint Venture / Capital',
    title: 'Complejo de Cadena de Frío & Frigoríficos Portuarios',
    description:
      'Instalación de cámaras de congelación para pulpa citrícola, mariscos de alta gama y carne bovina certificada para consolidación previa al embarque a mercados de ultramar.',
    tir: '21.4% Anual',
    incentive: 'Subsidio a licencias ambientales + 50% agua',
    capacityLabel: 'Capacidad cámara:',
    capacityValue: '15,000 Ton métricas estáticas',
    ticketLabel: 'Ticket estimado:',
    ticketValue: '$4.2M USD',
    ctaLabel: 'Contactar CANACO / Puerto',
    contactEmail: 'inversiones@canacotuxpan.com.mx',
    sectorValue: 'agro',
  },
  {
    id: 'astillero-mro',
    sectorFilter: 'logistico',
    badge: 'Sector Marítimo',
    status: 'Concesión Disponible',
    title: 'Patio de Reparación Naval & Embarcaciones Menores',
    description:
      'Reconversión de ribera fluvial con 320 metros lineales de agua abrigada para servicio de mantenimiento a remolcadores, barcazas petroleras y flotas de turismo náutico de altura.',
    tir: '19.0% Anual',
    incentive: 'Ventanilla única exprés (15 días hábiles)',
    capacityLabel: 'Frente de agua:',
    capacityValue: '320 m con 22 pies calado',
    ticketLabel: 'Ticket requerido:',
    ticketValue: '$2.8M USD',
    ctaLabel: 'Contactar Desarrollo Económico',
    ctaHighlight: true,
    contactEmail: 'sedecop@veracruz.gob.mx',
    sectorValue: 'puerto',
  },
];

export const REAL_ESTATE_SEGMENTS: RealEstateSegment[] = [
  {
    id: 'ribereno',
    calcRate: '14.2',
    badge: 'Exclusivo Ribereño',
    kicker: 'Muelle Privado & Estilo Náutico',
    title: 'Residencial Ribereño',
    description:
      'Viviendas de alto perfil y quintas náuticas con frente de agua continuo hacia el Río Tuxpan. Integración directa a navegación deportiva y pesca.',
    priceRange: '$4,800 – $9,200 MXN',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEOlKTFdjjm1PqQvkECY-5z_Ea723__o2CBWDcvCLMlZ3jYASWvrtxVFPHIypGKTTjQrMSdI8cwi5erCTz147b8Bli_JiuGDswcoWvIKoeAWTRWFxXfQN8rl09dduwJ-7XlUFqpqMJywSwnUrtpHqpqZOtHyFklTMp4PNrewp16LMpBS0S8moCixQIaMLnvxuBbsXGqyvAxeOoj4-QJWsJI6XyTGMRfnSS3B_mpKXY',
    imageAlt:
      'Modern architectural luxury riverfront villa in Tuxpan Veracruz with a private teak boat dock along tranquil calm river water during warm golden sunset, lush palm trees and refined coastal materials',
  },
  {
    id: 'campestre',
    calcRate: '8.5',
    badge: 'Sustentable',
    kicker: 'Quintas, Huertos & Retiro',
    title: 'Terrenos Campestres',
    description:
      'Fracciones desde 1,000 m² diseñadas para residencias de campo autosustentables, floricultura o huertos familiares a minutos de la mancha urbana.',
    priceRange: '$650 – $1,800 MXN',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAS8aICebPZTD74Q75MnvZWwG-27jXWItsdm288DjA6hcVpLzvQW-Lpu1uVZR-DiejuWKNCPAHR2TNgWd6Wo5uH-E7hSYLV-dBYvYlQT3zUQaefNKPrsXCY0EELVawdhkbkyho9xxgmYTQ07ffu_LcGgXU6SsfSMsdmVcrMwrZpsOU6vosL1OIwfKkjB89z4QUSH0d-PHevaJAC4gbtapeWiKgdXsUVx7L55GAtrWG7',
    imageAlt:
      'Expansive lush green country estates in Tuxpan Veracruz countryside with citrus orchards, gentle topography, native cedar trees, soft morning mist and high end ranch boundaries',
  },
  {
    id: 'comercial',
    calcRate: '12.5',
    badge: 'Logística & Retail',
    kicker: 'Conectividad México-Tuxpan',
    title: 'Lotes Comerciales',
    description:
      'Predios sobre corredores de alto flujo vehicular orientados a parques de almacenamiento ligero, servicentros, hotelería ejecutiva y proveeduría portuaria.',
    priceRange: '$2,200 – $5,500 MXN',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAsRzrco1BncQI4U831LDGyfs62TL54Zn3hnf2d5d54iUQPjhfJ9aiignzVDvO_DCUbN7wBxvviFmqb4ckQXm-U2yzrK8GIS_LPfRE6FkkIlrXNwa0MIi_zzS3Xk7dCJqU7N6EZud8OJYa05XXm-H1GN4PuJmLcWBlMV0XBIsi5GFN7J8jRcho2iAiw4hj1mZu1viOajwtMSmRWZVUT42d11ebFSjdKMHQdidgQ1iCv',
    imageAlt:
      'Logistics park and prime commercial front parcels along Tuxpan highway corridor with modern asphalt roads, infrastructure, trucks and port proximity under blue daytime sky',
  },
  {
    id: 'playas',
    calcRate: '16.8',
    badge: 'Frente al Mar',
    kicker: 'Costa Esmeralda Tuxpeña',
    title: 'Playas & Resorts',
    description:
      'Macrolotes hoteleros y condominios boutique frente al Golfo con régimen en condominio listo para esquemas de renta vacacional premium.',
    priceRange: '$5,500 – $14,000 MXN',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCCIsFUS4Z2GWElm8tUVShXExUjLu8WIwBcCFuyb0ioAWkr9pIZDBcyxKe-j0uj9ub9gx5M-FPtfR028hxmWl3XPQoj6SWKXaZgGbHUDAXjXtC6n-eEvaZifudY8pJTItpIbkBcwSpNYwJt3rxtVWdZ27qaKjn_5aL_Zml9e5OGdbSvMmW_c2ROBjL5dzSRNSuJOA7mPOmi0GFtu_Vro61PHYFg5K8t5iYd-7NyUmt8',
    imageAlt:
      'Boutique beach condo development in Barra Norte Tuxpan Veracruz along pristine Gulf beach with white sand, turquoise waters, modern organic architecture and plunge pools',
  },
];

export const REAL_ESTATE_ZONES: RealEstateZone[] = [
  {
    id: 'barra-norte',
    kicker: 'Corredor Costero Norte',
    title: 'Barra Norte / Costa Esmeralda Tuxpeña',
    annualGrowth: '+16.8% Anual',
    growthBarWidth: '84%',
    chartLabel: 'Barra Norte (Playa)',
    chartRate: '16.8%',
    description:
      'Impulsada por la pavimentación del bulevar costero y la reconversión de antiguas palapas en resorts sustentables y residencias de retiro para capitales metropolitanos.',
    metrics: [
      { label: 'Perfil', value: 'Vacacional / Turístico' },
      { label: 'Servicios', value: 'En Expansión', highlight: true },
      { label: 'Liquidez', value: 'Alta' },
    ],
    coordinatesLabel: 'Barra Norte · Costa Esmeralda (20.99° N, 97.32° O)',
  },
  {
    id: 'ribera-rio',
    kicker: 'Eje Náutico Fluvial',
    title: 'Ribera del Río Tuxpan (Muelles Privados)',
    annualGrowth: '+14.2% Anual',
    growthBarWidth: '71%',
    chartLabel: 'Ribera del Río (Muelles)',
    chartRate: '14.2%',
    description:
      'Terrenos con frente de agua directo sobre el cauce navegable. Concesiones marítimo-terrestres ante SEMARNAT y Capitanía de Puerto consolidadas para amarre de yates y catamaranes.',
    metrics: [
      { label: 'Perfil', value: 'Náutico Premium' },
      { label: 'Calado', value: 'Apto Embarcaciones', highlight: true },
      { label: 'Tasa Ocupación', value: '91%' },
    ],
    coordinatesLabel: 'Ribera Río Tuxpan · Muelles Privados (20.95° N, 97.38° O)',
  },
  {
    id: 'libramiento',
    kicker: 'Logística & Nearshoring',
    title: 'Circuito Libramiento Portuario',
    annualGrowth: '+12.5% Anual',
    growthBarWidth: '62.5%',
    chartLabel: 'Libramiento Portuario',
    chartRate: '12.5%',
    darkBar: true,
    description:
      'El corredor que articula la autopista México-Tuxpan con la Terminal de Contenedores y zona de tanques. Alta plusvalía para bodegas de consolidación y patios aduaneros secos.',
    metrics: [
      { label: 'Perfil', value: 'Industrial / Bodegas' },
      { label: 'Tráfico Pesado', value: 'Autorizado SCT', highlight: true },
      { label: 'Retorno Bruto', value: '11.4%' },
    ],
    coordinatesLabel: 'Libramiento Portuario · Zona Industrial (20.93° N, 97.36° O)',
  },
  {
    id: 'alto-lucero',
    kicker: 'Tradición & Consolidación Urbana',
    title: 'Alto Lucero y Zona Centro Patrimonial',
    annualGrowth: '+9.7% Anual',
    growthBarWidth: '48.5%',
    chartLabel: 'Alto Lucero & Centro',
    chartRate: '9.7%',
    darkBar: true,
    description:
      'Casonas y terrenos en cotas elevadas con vistas panorámicas al río y Golfo. Certeza de escrituración centenaria, servicios públicos completos y oferta de comercio a pie.',
    metrics: [
      { label: 'Perfil', value: 'Mixto / Residencial' },
      { label: 'Inundabilidad', value: 'Nula (Cota Alta)', highlight: true },
      { label: 'Plusvalía', value: 'Estable' },
    ],
    coordinatesLabel: 'Alto Lucero · Centro Patrimonial (20.96° N, 97.41° O)',
  },
];
