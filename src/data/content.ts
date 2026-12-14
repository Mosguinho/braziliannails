export type Language = 'en' | 'pt'

export interface ServiceItem {
  id: string
  image: string
  iconName: 'sparkles' | 'gem' | 'wand' | 'heart' | 'shield' | 'palette'
  title: Record<Language, string>
  subtitle: Record<Language, string>
  description: Record<Language, string>
  duration: Record<Language, string>
  tag?: Record<Language, string>
}

export interface GalleryItem {
  id: string
  image: string
  category: 'cateye' | 'manicure' | 'bold' | 'pedicure'
  title: Record<Language, string>
  finish: Record<Language, string>
  description: Record<Language, string>
  aspect?: string
}

export interface ReviewItem {
  id: string
  author: string
  handle?: Record<Language, string>
  location: string
  initials: string
  quote: Record<Language, string>
  service: Record<Language, string>
  verifiedInstagram?: boolean
}

export const INSTAGRAM_URL = 'https://www.instagram.com/braziliannails.co/'
export const INSTAGRAM_HANDLE = '@braziliannails.co'

export const SERVICES: ServiceItem[] = [
  {
    id: 'brazilian-manicure',
    image: '/images/milky-pink-manicure.jpg',
    iconName: 'sparkles',
    title: {
      en: 'Brazilian Manicure',
      pt: 'Manicure Brasileira',
    },
    subtitle: {
      en: 'Signature Cuticle Refinement',
      pt: 'Cutilagem Precisa & Natural',
    },
    description: {
      en: 'Our iconic Brazilian technique delivers meticulous cuticle care, seamless close-to-skin polish application, and naturally healthy nails.',
      pt: 'Nossa técnica brasileira icônica entrega cutilagem detalhada, esmaltação impecável rente à cutícula e unhas naturalmente saudáveis.',
    },
    duration: {
      en: '60 min',
      pt: '60 min',
    },
    tag: {
      en: 'Signature',
      pt: 'Assinatura',
    },
  },
  {
    id: 'gel-polish',
    image: '/images/cherry-red-manicure.jpg',
    iconName: 'gem',
    title: {
      en: 'Gel Polish & Overlay',
      pt: 'Esmaltação em Gel',
    },
    subtitle: {
      en: 'Mirror Gloss • Chip-Free',
      pt: 'Brilho Espelhado • Alta Duração',
    },
    description: {
      en: 'Long-lasting, ultra-glossy gel manicure crafted to strengthen natural nails without heaviness, keeping flawless shine for 3+ weeks.',
      pt: 'Esmaltação em gel de brilho intenso que fortalece as unhas naturais sem pesar, garantindo acabamento perfeito por 3+ semanas.',
    },
    duration: {
      en: '75 min',
      pt: '75 min',
    },
  },
  {
    id: 'velvet-cateye',
    image: '/images/amber-copper-cateye.jpg',
    iconName: 'wand',
    title: {
      en: 'Velvet Cat-Eye Gel',
      pt: 'Gel Magnético Cat-Eye',
    },
    subtitle: {
      en: 'The Diamond of the Season',
      pt: 'O Diamante da Temporada',
    },
    description: {
      en: 'Luminous magnetic silk and velvet shimmer sculpted with precision magnets—available in champagne, ruby, amber gold, and espresso.',
      pt: 'Efeito aveludado e brilho magnético esculpido com precisão — disponível em tons champagne, rubi, âmbar dourado e espresso.',
    },
    duration: {
      en: '80 min',
      pt: '80 min',
    },
    tag: {
      en: 'Client Favorite',
      pt: 'Mais Pedido',
    },
  },
  {
    id: 'brazilian-pedicure',
    image: '/images/pearl-pedicure.jpg',
    iconName: 'heart',
    title: {
      en: 'Brazilian Pedicure & Spa',
      pt: 'Pedicure & Spa dos Pés',
    },
    subtitle: {
      en: 'Candlelit Relaxation Ritual',
      pt: 'Ritual Relaxante à Luz de Velas',
    },
    description: {
      en: 'Complete Brazilian pedicure paired with gentle exfoliation, nourishing hydration, and a deeply relaxing foot massage.',
      pt: 'Pedicure brasileira completa combinada com esfoliação suave, hidratação nutritiva e massagem relaxante para os pés.',
    },
    duration: {
      en: '70 min',
      pt: '70 min',
    },
  },
  {
    id: 'foot-rescue',
    image: '/images/foot-rescue-spa.jpg',
    iconName: 'shield',
    title: {
      en: 'Foot Rescue Protocol',
      pt: 'Protocolo Foot Rescue',
    },
    subtitle: {
      en: 'Colorado Dry-Climate Therapy',
      pt: 'Tratamento para o Clima Seco',
    },
    description: {
      en: 'Intensive regenerative foot therapy designed for Colorado’s dry air—targets cracked heels, dryness, and restores lasting softness.',
      pt: 'Tratamento intensivo regenerador criado para o clima seco do Colorado — recupera ressecamento, rachaduras e devolve maciez real.',
    },
    duration: {
      en: '60 min',
      pt: '60 min',
    },
    tag: {
      en: 'New Protocol',
      pt: 'Novo Protocolo',
    },
  },
  {
    id: 'custom-nail-art',
    image: '/images/pearl-glazed-cateye.jpg',
    iconName: 'palette',
    title: {
      en: 'Custom Art & Glazed Pearl',
      pt: 'Nail Art & Efeito Pérola',
    },
    subtitle: {
      en: 'Delicate Editorial Finishes',
      pt: 'Detalhes Delicados & Sofisticados',
    },
    description: {
      en: 'From pearl-glazed chrome and crisp micro-French tips to hand-painted botanicals and gold leaf accents tailored to your style.',
      pt: 'Do efeito pérola glazed e francesinha delicada a detalhes botânicos pintados à mão e folha de ouro sob medida.',
    },
    duration: {
      en: '+15–30 min',
      pt: '+15–30 min',
    },
  },
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'rose-velvet-cateye',
    image: '/images/oxblood-burgundy-gel.jpg',
    category: 'cateye',
    title: {
      en: 'Sheer Rose Velvet Cat-Eye',
      pt: 'Cat-Eye Veludo Rosé Translúcido',
    },
    finish: {
      en: 'Magnetic Velvet Gel',
      pt: 'Gel Magnético Veludo',
    },
    description: {
      en: 'Delicate translucent blush base with luminous silver-pink velvet magnetic reflection.',
      pt: 'Base rosé translúcida com reflexo magnético aveludado ultra delicado.',
    },
  },
  {
    id: 'micro-french-pearl',
    image: '/images/milky-pink-manicure.jpg',
    category: 'manicure',
    title: {
      en: 'Glazed Pearl Micro-French',
      pt: 'Francesinha Delicada Pérola',
    },
    finish: {
      en: 'Brazilian Manicure + Gel',
      pt: 'Manicure Brasileira + Gel',
    },
    description: {
      en: 'Timeless sheer pink with glazed pearl sheen and whisper-thin classic white French tips.',
      pt: 'Clássico rosa leitoso com brilho perolado e pontas francesinhas finíssimas.',
    },
  },
  {
    id: 'amber-gold-cateye',
    image: '/images/amber-copper-cateye.jpg',
    category: 'cateye',
    title: {
      en: 'Warm Amber Gold Cat-Eye',
      pt: 'Cat-Eye Âmbar Dourado',
    },
    finish: {
      en: 'Magnetic Silk Shimmer',
      pt: 'Brilho Magnético Seda',
    },
    description: {
      en: 'Rich caramel-amber magnetic gel that shifts like liquid gold in natural Colorado sunlight.',
      pt: 'Gel magnético âmbar caramelo que reflete como ouro líquido sob a luz natural.',
    },
  },
  {
    id: 'bronze-burgundy-cateye',
    image: '/images/bronze-glitter-cateye.jpg',
    category: 'cateye',
    title: {
      en: 'Champagne Gold & Burgundy Velvet',
      pt: 'Veludo Borgonha & Ouro Champagne',
    },
    finish: {
      en: 'Almond Velvet Cat-Eye',
      pt: 'Cat-Eye Amendoado',
    },
    description: {
      en: 'Deep wine base illuminated with champagne-gold magnetic shimmer on elegant almond nails.',
      pt: 'Base vinho profunda iluminada por partículas magnéticas douradas em formato amendoado.',
    },
  },
  {
    id: 'champagne-silver-cateye',
    image: '/images/champagne-cateye.jpg',
    category: 'cateye',
    title: {
      en: 'Champagne Silk Cat-Eye',
      pt: 'Cat-Eye Seda Champagne',
    },
    finish: {
      en: 'Luminous Gel Overlay',
      pt: 'Gel Luminoso',
    },
    description: {
      en: 'Soft icy-champagne magnetic velvet finish paired with ultra-clean Brazilian cuticle care.',
      pt: 'Acabamento magnético champagne luminoso com cutilagem brasileira impecável.',
    },
  },
  {
    id: 'ruby-velvet-red',
    image: '/images/deep-velvet-red.jpg',
    category: 'bold',
    title: {
      en: 'Ruby Velvet Magnetic Red',
      pt: 'Vermelho Rubi Aveludado',
    },
    finish: {
      en: 'Deep Glass Cat-Eye',
      pt: 'Cat-Eye Efeito Vidro',
    },
    description: {
      en: 'Dimensional crimson velvet glow with an intense glass-like top coat.',
      pt: 'Brilho dimensional vermelho rubi com efeito espelhado profundo.',
    },
  },
  {
    id: 'classic-cherry-red',
    image: '/images/cherry-red-manicure.jpg',
    category: 'bold',
    title: {
      en: 'Classic Glossy Cherry Red',
      pt: 'Vermelho Cereja Clássico',
    },
    finish: {
      en: 'Brazilian Gel Manicure',
      pt: 'Manicure Brasileira em Gel',
    },
    description: {
      en: 'Iconic high-shine cherry red applied seamlessly right up to healthy, clean cuticles.',
      pt: 'Vermelho cereja icônico com brilho intenso e contorno perfeito na cutícula.',
    },
  },
  {
    id: 'espresso-gold-shimmer',
    image: '/images/burgundy-gold-leaf.jpg',
    category: 'bold',
    title: {
      en: 'Espresso Starlight Shimmer',
      pt: 'Espresso com Brilho Dourado',
    },
    finish: {
      en: 'Dark Gold Micro-Glitter',
      pt: 'Gel Espresso Dourado',
    },
    description: {
      en: 'Cozy deep espresso infused with fine golden sparkle—made for Colorado winter evenings.',
      pt: 'Espresso profundo com microbrilhos dourados — elegância pura para o inverno no Colorado.',
    },
  },
  {
    id: 'pearl-glazed-pedicure',
    image: '/images/pearl-pedicure.jpg',
    category: 'pedicure',
    title: {
      en: 'Glazed Pearl Luxury Pedicure',
      pt: 'Pedicure Pérola Glazed',
    },
    finish: {
      en: 'Brazilian Pedicure & Spa',
      pt: 'Pedicure & Spa dos Pés',
    },
    description: {
      en: 'Soft luminescent pearl toes following a deeply hydrating Colorado Foot Spa ritual.',
      pt: 'Acabamento perolado luminoso após ritual completo de hidratação e Spa dos Pés.',
    },
  },
  {
    id: 'botanical-red-art',
    image: '/images/pearl-glazed-cateye.jpg',
    category: 'pedicure',
    title: {
      en: 'Red & Gold Botanical Accent',
      pt: 'Arte Botânica Vermelho & Ouro',
    },
    finish: {
      en: 'Hand-Painted Nail Art',
      pt: 'Nail Art Pintada à Mão',
    },
    description: {
      en: 'Glossy crimson gel elevated with delicate hand-painted gold ribbon and white botanical leaves.',
      pt: 'Gel vermelho intenso com traços delicados em ouro e folhagens brancas pintadas à mão.',
    },
  },
  {
    id: 'rose-gold-nude',
    image: '/images/soft-nude-gel.jpg',
    category: 'manicure',
    title: {
      en: 'Soft Rose-Gold Shimmer',
      pt: 'Nude Rosé Dourado Suave',
    },
    finish: {
      en: 'Natural Short Gel',
      pt: 'Gel Natural Curto',
    },
    description: {
      en: 'Effortless everyday elegance on healthy short natural nails with a delicate metallic glow.',
      pt: 'Elegância natural para o dia a dia em unhas curtas saudáveis com brilho suave.',
    },
  },
  {
    id: 'jet-black-square',
    image: '/images/glossy-black-gel.jpg',
    category: 'bold',
    title: {
      en: 'Noir High-Gloss Short Square',
      pt: 'Preto Noir Brilho Espelhado',
    },
    finish: {
      en: 'Precision Gel Manicure',
      pt: 'Manicure em Gel de Precisão',
    },
    description: {
      en: 'Ultra-chic mirror-black short square gel with razor-clean Brazilian cuticle work.',
      pt: 'Preto espelhado super sofisticado em unhas quadradas curtas com acabamento impecável.',
    },
  },
]

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rafaela',
    author: 'Rafaela A.',
    handle: { en: '@rafaelaabom', pt: '@rafaelaabom' },
    location: 'Denver, CO',
    initials: 'RA',
    verifiedInstagram: true,
    quote: {
      en: 'The absolute best way to start Saturday. The Spa dos Pés massage and attention to detail make you feel completely renewed from the moment you sit down.',
      pt: '“Melhor maneira de começar o sábado 🤍🥹✨” — O cuidado no Spa dos Pés, a massagem e o carinho em cada detalhe fazem a gente sair completamente renovada.',
    },
    service: {
      en: 'Brazilian Pedicure & Spa dos Pés',
      pt: 'Pedicure Brasileira & Spa dos Pés',
    },
  },
  {
    id: 'mariane',
    author: 'Mariane K.',
    handle: { en: '@marianekessler', pt: '@marianekessler' },
    location: 'Littleton, CO',
    initials: 'MK',
    verifiedInstagram: true,
    quote: {
      en: 'I love these hands every single time! The Brazilian cuticle work is unmatched in Colorado—my gel manicure still looks fresh and glossy weeks later.',
      pt: '“Amo essa mãozinha ❤️😍” — A cutilagem brasileira é incomparável aqui no Colorado; minha esmaltação em gel continua intacta e brilhante semanas depois.',
    },
    service: {
      en: 'Brazilian Manicure & Micro-French',
      pt: 'Manicure Brasileira & Francesinha',
    },
  },
  {
    id: 'camila',
    author: 'Camila S.',
    handle: { en: 'Verified Client', pt: 'Cliente Verificada' },
    location: 'Greenwood Village, CO',
    initials: 'CS',
    verifiedInstagram: false,
    quote: {
      en: 'Colorado’s dry air used to wreck my heels and cuticles. After one Foot Rescue session and a Velvet Cat-Eye manicure, my hands and feet have never felt healthier.',
      pt: 'O clima seco do Colorado sempre castigava meus pés e cutículas. Depois do protocolo Foot Rescue e do gel Cat-Eye, minhas mãos e pés nunca estiveram tão saudáveis.',
    },
    service: {
      en: 'Foot Rescue & Velvet Cat-Eye',
      pt: 'Foot Rescue & Gel Cat-Eye',
    },
  },
]

export const COPY = {
  en: {
    announcement: 'Serving Denver Metro • Littleton • Greenwood Village, CO',
    announcementRight: 'Authentic Brazilian Nail Technique 🇧🇷',
    nav: {
      home: 'Home',
      services: 'Services',
      footRescue: 'Foot Rescue',
      gallery: 'Gallery',
      about: 'About',
      reviews: 'Reviews',
      contact: 'Contact',
      book: 'Book Appointment',
    },
    hero: {
      eyebrow: 'DENVER, COLORADO • BY APPOINTMENT',
      titleLine1: 'Healthy Nails.',
      titleLine2: 'Flawless Results.',
      subtitle:
        'Experience authentic Brazilian nail care in a calm, boutique studio in Colorado. Meticulous cuticle precision, luminous gel finishes, and restorative rituals designed around your wellbeing.',
      ctaPrimary: 'Book Your Appointment',
      ctaSecondary: 'Explore Our Work',
      scriptNote: 'Healthy Nails, Happier You ♡',
      studioBadgeTitle: 'Brazilian Nail Studio',
      studioBadgeSub: 'Denver Metro, Colorado • 1-on-1 Care',
      trust: [
        { title: 'Brazilian Technique', desc: 'Meticulous cuticle precision' },
        { title: 'Hygienic & Safe', desc: 'Strict sterilization protocol' },
        { title: 'Healthy Natural Nails', desc: 'Gentle, lasting gloss' },
        { title: 'Colorado Climate Care', desc: 'Deep hydration rituals' },
      ],
    },
    services: {
      eyebrow: 'OUR SERVICES',
      title: 'Nail Care, Perfected',
      subtitle:
        'Every appointment is unhurried, detail-driven, and tailored to keep your natural nails healthy, resilient, and effortlessly polished.',
      viewAll: 'Book Any Service',
      bookAction: 'Book Service',
    },
    about: {
      eyebrow: 'WHY BRAZILIAN NAILS CO.',
      title: 'More Than Just a Nail Studio',
      scriptNote: 'Self-Care Looks Good on You ♡',
      lead: 'Founded by Thais in the South Denver Metro area, Brazilian Nails Co. blends Brazil’s renowned precision nail artistry with warm, human-centered hospitality.',
      quote:
        '“Beauty may be the reason for the visit, but humanity must be the essence of the encounter. Polish comes off—how we make you feel stays.”',
      quoteAuthor: '— Thais, Founder of Brazilian Nails Co.',
      pillars: [
        {
          title: 'Authentic Brazilian Technique',
          desc: 'Ultra-clean cuticle care and seamless polish lines that grow out gracefully.',
        },
        {
          title: 'Premium & Gentle Formulas',
          desc: 'Curated, nail-safe gels and deeply nourishing botanical oils & creams.',
        },
        {
          title: 'Intimate 1-on-1 Ambiance',
          desc: 'A quiet, candlelit retreat in Denver—never rushed, never crowded.',
        },
        {
          title: 'Tailored to Your Style',
          desc: 'From barely-there milky pinks to luminous magnetic velvet cat-eye sets.',
        },
      ],
      cta: 'Book Your Self-Care Time',
    },
    footRescue: {
      badge: 'SIGNATURE COLORADO PROTOCOL',
      title: 'Foot Rescue',
      titleAccent: 'Deep Regenerative Foot Care',
      description:
        'Colorado’s dry high-altitude climate takes a toll on your skin. Our exclusive Foot Rescue protocol goes beyond a traditional pedicure—combining targeted exfoliation, high-frequency therapy, and intensive lipid restoration.',
      benefits: [
        'Regenerates dry & cracked skin',
        'Deeply hydrates for Colorado’s dry air',
        'Restores velvet softness & comfort',
      ],
      scriptQuote: '“Well-cared-for feet take you further.”',
      cta: 'Schedule Your Foot Rescue',
      note: 'Available standalone or paired with Brazilian Pedicure',
    },
    gallery: {
      eyebrow: 'FEATURED WORK',
      title: 'Nail Art That Speaks',
      subtitle:
        '100% real client sets from our Colorado studio. Tap any look to inspect details or request the exact same style for your next visit.',
      instagramLink: 'Follow @braziliannails.co',
      filters: {
        all: 'All Sets',
        cateye: 'Velvet Cat-Eye',
        manicure: 'Natural & French',
        bold: 'Classic & Bold',
        pedicure: 'Pedicure & Art',
      },
      tapHint: 'Inspect & Request Look',
    },
    giftVoucher: {
      eyebrow: 'LUXURY GIFT VOUCHERS',
      title: 'Pamper. Gift. Shine.',
      description:
        'Not sure what to gift someone special? Offer an unforgettable self-care ritual with our cream & gold-ribbon Brazilian Nails Gift Voucher—an experience to feel, live, and remember.',
      scriptNote: 'Small Details, Big Happiness ♡',
      cta: 'Reserve a Gift Voucher',
      badge: 'Physical & Digital Vouchers Available',
    },
    reviews: {
      eyebrow: 'WHAT OUR CLIENTS SAY',
      title: 'Real Clients. Beautiful Nails.',
      subtitle:
        'Trusted across Denver, Littleton, and Greenwood Village for healthy natural nails and warm, unhurried hospitality.',
      highlightCta: 'See more in our FEEDBACKS highlight on Instagram',
    },
    ctaBanner: {
      eyebrow: 'READY FOR YOUR NEXT SET?',
      title: 'Treat Yourself to Flawless Brazilian Nail Care',
      subtitle:
        'Appointments fill up quickly across Denver Metro. Send your preferred service and time to reserve your 1-on-1 studio session.',
      primary: 'Request an Appointment',
      secondary: 'Message on Instagram',
    },
    footer: {
      tagline: 'Healthy nails. Flawless results.',
      quickLinks: 'Quick Links',
      ourServices: 'Our Services',
      contactTitle: 'Studio Info',
      location: 'Denver Metro • Littleton & Greenwood Village, CO',
      hours: 'By Appointment Only (Tue – Sat)',
      bookingNote: 'Direct Booking via Instagram DM',
      scriptNote: 'Good Nails, Brighter Days ♡',
      rights: 'All rights reserved.',
      originBadge: 'Brazilian Nail Technique 🇧🇷 • Based in Colorado 🇺🇸',
    },
    modal: {
      eyebrow: 'APPOINTMENT REQUEST',
      title: 'Reserve Your Studio Time',
      subtitle:
        'Choose your desired treatment and preferred timing. We will format your message so you can send it straight to @braziliannails.co in one tap.',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Sarah Miller',
      serviceLabel: 'Select Service',
      styleLabel: 'Requested Inspiration (Optional)',
      stylePlaceholder: 'e.g., Sheer Rose Velvet Cat-Eye',
      whenLabel: 'Preferred Day / Time Window',
      whenPlaceholder: 'e.g., Saturday morning or weekday afternoon',
      notesLabel: 'Nail Notes (Optional)',
      notesPlaceholder: 'Gel removal needed, short square shape, Foot Rescue add-on...',
      copyAndOpen: 'Copy Details & Open Instagram DM',
      copiedSuccess: 'Message copied! Opening @braziliannails.co...',
      justCopy: 'Copy Booking Message Only',
      copiedOnly: 'Copied to clipboard!',
      previewLabel: 'Message Preview',
    },
    mobileBar: {
      book: 'Book Now',
      instagram: 'Instagram',
    },
  },
  pt: {
    announcement: 'Atendendo Denver Metro • Littleton • Greenwood Village, CO',
    announcementRight: 'Técnica Brasileira no Colorado 🇧🇷',
    nav: {
      home: 'Início',
      services: 'Serviços',
      footRescue: 'Foot Rescue',
      gallery: 'Galeria',
      about: 'Sobre',
      reviews: 'Feedbacks',
      contact: 'Contato',
      book: 'Agendar Horário',
    },
    hero: {
      eyebrow: 'DENVER, COLORADO • COM HORA MARCADA',
      titleLine1: 'Unhas Saudáveis.',
      titleLine2: 'Resultados Impecáveis.',
      subtitle:
        'Viva a autêntica técnica brasileira de manicure e pedicure em um estúdio acolhedor no Colorado. Cutilagem de precisão, acabamento em gel luminoso e rituais pensados para o seu bem-estar.',
      ctaPrimary: 'Agende Seu Horário',
      ctaSecondary: 'Ver Resultados',
      scriptNote: 'Unhas Lindas, Dias Mais Leves ♡',
      studioBadgeTitle: 'Brazilian Nail Studio',
      studioBadgeSub: 'Denver, Colorado • Atendimento Exclusivo',
      trust: [
        { title: 'Técnica Brasileira', desc: 'Cutilagem precisa e limpa' },
        { title: 'Higiene Rigorosa', desc: 'Protocolo completo de esterilização' },
        { title: 'Unhas Saudáveis', desc: 'Brilho intenso sem agredir' },
        { title: 'Cuidado no Colorado', desc: 'Hidratação para clima seco' },
      ],
    },
    services: {
      eyebrow: 'NOSSOS SERVIÇOS',
      title: 'Cuidado com Perfeição',
      subtitle:
        'Cada atendimento é feito sem pressa, com olhar artesanal e técnicas que mantêm suas unhas naturais fortes, saudáveis e impecáveis.',
      viewAll: 'Agendar Serviço',
      bookAction: 'Agendar',
    },
    about: {
      eyebrow: 'POR QUE A BRAZILIAN NAILS CO.',
      title: 'Mais do que um Estúdio de Unhas',
      scriptNote: 'Autocuidado Combina com Você ♡',
      lead: 'Criado por Thais na região sul de Denver, o Brazilian Nails Co. une o acabamento impecável da técnica brasileira com um atendimento humano, calmo e acolhedor.',
      quote:
        '“Porque a beleza pode até ser o motivo da visita, mas a humanidade precisa ser a essência do encontro. No fim, o esmalte sai. Mas a forma como fazemos alguém se sentir permanece.”',
      quoteAuthor: '— Thais, Fundadora da Brazilian Nails Co.',
      pillars: [
        {
          title: 'Técnica Brasileira Autêntica',
          desc: 'Cutilagem minuciosa e contorno perfeito que mantêm a beleza por muito mais tempo.',
        },
        {
          title: 'Produtos Selecionados',
          desc: 'Géis de alta performance e ativos hidratantes seguros para a saúde das unhas.',
        },
        {
          title: 'Ambiente Calmo & Exclusivo',
          desc: 'Atendimento 1-a-1 à luz de velas em Denver — seu momento real de pausa.',
        },
        {
          title: 'Feito Sob Medida',
          desc: 'Do nude leitoso delicado ao famoso gel magnético Velvet Cat-Eye.',
        },
      ],
      cta: 'Reserve Seu Momento',
    },
    footRescue: {
      badge: 'PROTOCOLO EXCLUSIVO • COLORADO',
      title: 'Foot Rescue',
      titleAccent: 'Regeneração Profunda para os Pés',
      description:
        'O clima seco do Colorado pede um cuidado que vai muito além do Spa dos Pés tradicional. O protocolo Foot Rescue foi desenvolvido para tratar ressecamento intenso, fissuras e devolver o conforto real.',
      benefits: [
        'Regenera a pele ressecada e rachada',
        'Hidrata profundamente no clima seco do Colorado',
        'Devolve maciez aveludada e bem-estar',
      ],
      scriptQuote: '“Pés bem cuidados te levam mais longe.”',
      cta: 'Agende Seu Foot Rescue',
      note: 'Disponível avulso ou combinado com Pedicure Brasileira',
    },
    gallery: {
      eyebrow: 'RESULTADOS QUE FALAM POR SI',
      title: 'Inspirações do Nosso Estúdio',
      subtitle:
        '100% trabalhos reais realizados no nosso estúdio no Colorado. Toque em qualquer foto para ampliar ou pedir o mesmo acabamento no seu agendamento.',
      instagramLink: 'Seguir @braziliannails.co',
      filters: {
        all: 'Todos',
        cateye: 'Velvet Cat-Eye',
        manicure: 'Naturais & Francesinha',
        bold: 'Clássicos & Marcantes',
        pedicure: 'Pedicure & Arte',
      },
      tapHint: 'Ampliar & Pedir Esse Visual',
    },
    giftVoucher: {
      eyebrow: 'VALE-PRESENTE DE LUXO',
      title: 'Presenteie Autocuidado.',
      description:
        'Não sabe o que oferecer a alguém especial? Presenteie com nosso Gift Voucher oficial Brazilian Nails — uma experiência para sentir, viver e recordar.',
      scriptNote: 'Pequenos Detalhes, Grande Carinho ♡',
      cta: 'Solicitar Gift Voucher',
      badge: 'Disponível em Versão Física com Laço Dourado e Digital',
    },
    reviews: {
      eyebrow: 'FEEDBACKS REAIS',
      title: 'Clientes Reais. Unhas Perfeitas.',
      subtitle:
        'O carinho de quem confia na nossa técnica brasileira em Denver, Littleton e Greenwood Village.',
      highlightCta: 'Veja mais no destaque FEEDBACKS do Instagram',
    },
    ctaBanner: {
      eyebrow: 'PRONTA PARA O SEU PRÓXIMO HORÁRIO?',
      title: 'Viva a Experiência Brazilian Nails no Colorado',
      subtitle:
        'Escolha seu serviço favorito e envie sua preferência de dia e horário para reservar seu atendimento exclusivo.',
      primary: 'Solicitar Agendamento',
      secondary: 'Chamar no Instagram',
    },
    footer: {
      tagline: 'Unhas saudáveis. Resultados impecáveis.',
      quickLinks: 'Navegação',
      ourServices: 'Serviços',
      contactTitle: 'Estúdio',
      location: 'Denver Metro • Littleton & Greenwood Village, CO',
      hours: 'Com Hora Marcada (Ter – Sáb)',
      bookingNote: 'Agendamentos via Direct no Instagram',
      scriptNote: 'Unhas Lindas, Dias Mais Leves ♡',
      rights: 'Todos os direitos reservados.',
      originBadge: 'Técnica Brasileira 🇧🇷 • Baseada no Colorado 🇺🇸',
    },
    modal: {
      eyebrow: 'SOLICITAÇÃO DE HORÁRIO',
      title: 'Agende Seu Atendimento',
      subtitle:
        'Selecione o serviço e sua preferência de horário. Preparamos sua mensagem pronta para enviar direto no Direct do @braziliannails.co.',
      nameLabel: 'Seu Nome',
      namePlaceholder: 'Ex.: Mariana Silva',
      serviceLabel: 'Serviço Desejado',
      styleLabel: 'Inspiração Escolhida (Opcional)',
      stylePlaceholder: 'Ex.: Cat-Eye Veludo Rosé',
      whenLabel: 'Dia / Período de Preferência',
      whenPlaceholder: 'Ex.: Sábado pela manhã ou sexta à tarde',
      notesLabel: 'Observações (Opcional)',
      notesPlaceholder: 'Preciso de remoção de gel, formato curto quadrado, adicionar Foot Rescue...',
      copyAndOpen: 'Copiar & Abrir Direct no Instagram',
      copiedSuccess: 'Mensagem copiada! Abrindo @braziliannails.co...',
      justCopy: 'Apenas Copiar Mensagem',
      copiedOnly: 'Mensagem copiada!',
      previewLabel: 'Prévia da Mensagem',
    },
    mobileBar: {
      book: 'Agendar',
      instagram: 'Instagram',
    },
  },
} as const
