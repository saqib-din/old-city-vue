// ─────────────────────────────────────────────────────────────
//  OLD CITY SAND WASHING L.L.C — site content
//  Catalogue, services, fleet & group content.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Old City Sand Washing L.L.C',
  short: 'Old City',
  license: '901825',
  reg: '1784720',
  founded: 2021,
  groupSince: 2015,
  address: '5 16A Street, Ras Al Khor Industrial Area 1, Dubai, UAE',
  addressShort: 'Ras Al Khor Industrial Area 1, Dubai',
  phones: [
    { label: '+971 4 283 2732', href: '+97142832732' },
    { label: '+971 55 350 0022', href: '+971553500022' }
  ],
  email: 'm.awais@oldcity.ae',
  whatsapp: '971561390087',
  whatsappLabel: '+971 56 139 0087',
  hours: 'Mon – Sat · 08:00 – 18:00',
  hoursNote: 'Closed on Sundays',
  licenseIssued: '25/08/2020',
  licenseExpires: '24/08/2026',
  mapSrc:
    'https://www.google.com/maps?q=Ras%20Al%20Khor%20Industrial%20Area%201%2C%20Dubai&output=embed'
}

export const waLink = (text = 'Hello Old City Sand Washing LLC - I want a quote') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const yards = [
  {
    name: 'Dubai Yard & Head Office',
    tag: 'Sand washing · Stone crushing',
    address: '5 16A Street, Ras Al Khor Industrial Area 1, Dubai',
    icon: 'bi-buildings-fill',
    map: 'https://www.google.com/maps/dir/?api=1&destination=No%205%2C%20Street%2016A%2C%20Ras%20Al%20Khor%20Industrial%20Area%201%2C%20Dubai%2C%20UAE'
  },
  {
    name: 'Sharjah Yard',
    tag: 'Equipment · Storage',
    address: 'Plot 3552, Al Sajaa Industrial Area, Sharjah',
    icon: 'bi-truck-flatbed',
    map: 'https://www.google.com/maps/dir/?api=1&destination=25.3265637%2C55.6321365'
  }
]

export const deliveryAreas = ['Dubai', 'Jebel Ali', 'Sharjah']
export const truckBans = ['06:00 – 09:30', '12:00 – 15:00', '17:00 – 20:00']

export const stats = [
  { n: 2015, suffix: '', label: 'Group operating since', plain: true },
  { n: 50, suffix: '+', label: 'Projects delivered' },
  { n: 30, suffix: '+', label: 'Marine & beach projects' },
  { n: 15, suffix: '+', label: 'Earthmoving & hauling machines' }
]

// ── truck sizes used by the calculator ──
export const trucks = [
  { key: 'pickup', name: 'Pickup', model: 'Mitsubishi Fuso', m3: 3, img: '/img/fleet-pickup.jpg', best: 'Villas, small jobs & tight access', icon: 'bi-truck' },
  { key: 'six', name: '6-Wheel Tipper', model: 'Scania P410', m3: 20, img: '/img/fleet-6wheel.jpg', best: 'City sites & mid-size projects', icon: 'bi-truck-front-fill' },
  { key: 'trailer', name: '3-Axle Trailer', model: 'Mercedes-Benz Actros', m3: 45, img: '/img/fleet-trailer.jpg', best: 'Bulk supply & long-haul runs', icon: 'bi-truck-flatbed' }
]

// ── MATERIALS ──
const commonSupply = { k: 'Supply', v: 'Bulk tipper loads — 3, 20 or 45 m³' }
const sieve = { k: 'Testing', v: 'Sieve analysis available on request' }

export const materials = [
  {
    slug: 'white-sand',
    cat: 'sand',
    name: 'White Sand',
    aka: 'Washed sand · Beach sand',
    img: '/img/white-sand.webp',
    tint: '#e9dcc3',
    density: 1.6,
    short: 'Fully washed beach sand for plaster, surface preparation, play areas and reclamation.',
    overview:
      'Our white sand is beach sand that is washed at our Ras Al Khor plant to remove silt, shell and fines. It is supplied in two grades: Grade A, fully washed and screened, and Grade B, unfiltered for bulk and reclamation work. It is the go-to sand for wall plastering, paver bedding, children’s play areas and man-made beaches.',
    grades: [
      { t: 'Grade A', d: 'Fully washed and screened — clean, bright and consistent for finishing work.' },
      { t: 'Grade B', d: 'Unfiltered beach sand — economical for reclamation, filling and bulk works.' }
    ],
    spec: [
      { k: 'Material', v: 'Beach sand, washed' },
      { k: 'Grading', v: '4 mm screen · D50 ≈ 0.3 mm' },
      { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' },
      { k: 'Supply', v: 'Bulk tipper loads or 1–2 t jumbo bags' },
      sieve
    ],
    uses: ['Wall plastering', 'Children’s playgrounds & sandpits', 'Landscaping', 'Artificial beaches', 'Beach volleyball & sports', 'Paver bedding', 'General construction'],
    faqs: [
      { q: 'What is the difference between Grade A and Grade B?', a: 'Grade A is fully washed and screened for finishing work such as plaster and play areas. Grade B is unfiltered and used where volume matters more than appearance, such as filling and reclamation.' },
      { q: 'Can you supply in bags?', a: 'Yes. Besides bulk tipper loads we can supply 1–2 tonne jumbo bags for sites with limited storage space.' },
      { q: 'What is the minimum order?', a: 'The minimum order is one pickup load of 3 m³.' }
    ]
  },
  {
    slug: 'black-sand',
    cat: 'sand',
    name: 'Black Sand',
    aka: 'Dry-mix sand',
    img: '/img/black-sand.jpg',
    tint: '#3a3a3c',
    density: 1.6,
    short: 'Dark, sharp sand used in dry-mix mortar with OPC and black cement.',
    overview:
      'Black sand is a sharp, dark sand favoured by block factories and dry-mix producers. Combined with OPC or black cement it gives strong mortar and blocks with a uniform dark finish. We stock it at our Dubai yard and deliver on our own tipper fleet.',
    spec: [{ k: 'Material', v: 'Black sand, screened' }, { k: 'Main use', v: 'Dry mix with OPC / black cement' }, { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' }, commonSupply, sieve],
    uses: ['Dry-mix mortar', 'Cement block production', 'Masonry & plaster mixes', 'Construction filling'],
    faqs: [
      { q: 'What is black sand mainly used for?', a: 'Mostly in dry-mix mortar and block production together with OPC or black cement.' },
      { q: 'Do you deliver to block factories?', a: 'Yes — repeat bulk deliveries on 20 m³ and 45 m³ trucks are our everyday work.' }
    ]
  },
  {
    slug: 'red-sand',
    cat: 'sand',
    name: 'Red Sand',
    aka: 'Dune sand · Sweet soil',
    img: '/img/red-sand.jpg',
    tint: '#c9733f',
    density: 1.55,
    short: 'Red dune sand and sweet soil for interlock, blocks, agriculture and landscaping.',
    overview:
      'Red sand — also known as dune sand or sweet soil — is a fine desert sand with a natural red tone. It is used for interlock tile bedding, cement block production, agriculture and landscaping. Sweet soil is the preferred base for lawns and planting beds.',
    spec: [{ k: 'Material', v: 'Red dune sand / sweet soil' }, { k: 'Texture', v: 'Fine, rounded grains' }, { k: 'Bulk density', v: '≈ 1.55 t/m³ (loose)' }, commonSupply, sieve],
    uses: ['Interlock tile bedding', 'Cement blocks', 'Agriculture & farming', 'Landscaping & lawns', 'Planting beds'],
    faqs: [
      { q: 'What is sweet soil?', a: 'Sweet soil is a red sand with low salt content that is ideal for planting, lawns and agriculture.' },
      { q: 'Is red sand suitable for interlock?', a: 'Yes, it is commonly used as bedding sand for interlock paving.' }
    ]
  },
  {
    slug: 'silica-sand',
    cat: 'sand',
    name: 'Silica Sand',
    aka: 'High-purity sand',
    img: '/img/silica-sand.jpg',
    tint: '#f3efe6',
    density: 1.5,
    short: 'Over 95% purity silica sand for golf courses, beach clubs and specialist uses.',
    overview:
      'Our silica sand has a silica content of over 95%, giving a bright, clean and uniform sand. It is chosen for golf bunkers, beach clubs, hotel beaches and other applications where colour, cleanliness and drainage are important.',
    spec: [{ k: 'Purity', v: 'SiO₂ > 95%' }, { k: 'Colour', v: 'Bright white' }, { k: 'Bulk density', v: '≈ 1.5 t/m³ (loose)' }, commonSupply, sieve],
    uses: ['Golf course bunkers', 'Beach clubs & hotels', 'Sports surfaces', 'Filtration & specialist use'],
    faqs: [
      { q: 'How pure is your silica sand?', a: 'Over 95% silica content. A test certificate can be shared on request.' },
      { q: 'Is it suitable for golf bunkers?', a: 'Yes, it is one of its most common uses thanks to its colour and drainage.' }
    ]
  },
  {
    slug: 'play-area-sand',
    cat: 'sand',
    name: 'Play Area Sand',
    aka: 'Soft beach sand · Kids sand',
    img: '/img/play-sand.jpg',
    tint: '#efe2c8',
    density: 1.6,
    short: 'Washed, 3 mm screened and shell-free — soft and safe for children’s play areas.',
    overview:
      'Play area sand is beach sand that is washed and passed through a 3 mm screen so it is soft, clean and free of shells and sharp particles. It is supplied to schools, nurseries, parks, villas and hotels for sandpits and playgrounds.',
    spec: [{ k: 'Material', v: 'Washed beach sand' }, { k: 'Screen', v: '3 mm · shell-free' }, { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' }, { k: 'Supply', v: 'Bulk loads or jumbo bags' }, sieve],
    uses: ['School & nursery playgrounds', 'Sandpits', 'Parks & community areas', 'Villas & hotel kids clubs'],
    faqs: [
      { q: 'Is the sand safe for children?', a: 'It is washed and screened to 3 mm, removing shells and sharp particles, so it is soft underfoot.' },
      { q: 'Can a small quantity be delivered to a villa?', a: 'Yes — our 3 m³ pickup is made for villas and tight access.' }
    ]
  },
  {
    slug: 'filling-sand',
    cat: 'sand',
    name: 'Filling Sand',
    aka: 'Back-filling · Dafan sand',
    img: '/img/filling-sand.jpg',
    tint: '#cdb08a',
    density: 1.6,
    short: 'Excavated and hauled on our own fleet for back-filling, levelling and site raising.',
    overview:
      'Filling sand (dafan) is excavated and hauled on our own trucks and machinery, which keeps the price competitive for large volumes. It is used for back-filling around foundations, raising plot levels and general earthworks.',
    spec: [{ k: 'Material', v: 'Excavated filling sand' }, { k: 'Use', v: 'Back-filling & levelling' }, { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' }, commonSupply, { k: 'Testing', v: 'Compaction tests on request' }],
    uses: ['Back-filling foundations', 'Raising plot levels', 'Site levelling', 'Earthworks'],
    faqs: [
      { q: 'Can you also spread and compact it?', a: 'Yes. With our loaders and compactors we can supply, spread and compact on site.' },
      { q: 'What volumes can you handle?', a: 'The group supplies 1,800 – 2,700 m³ per day across all materials.' }
    ]
  },
  {
    slug: 'road-base',
    cat: 'aggregate',
    name: 'Road Base',
    aka: 'Sub-base material',
    img: '/img/road-base.webp',
    tint: '#9a8a76',
    density: 2.0,
    short: 'Quarry-crushed road base from RAK and Fujairah crushers for roads and foundations.',
    overview:
      'Road base and sub-base material is produced at quarry crushers in Ras Al Khaimah and Fujairah. It is graded for strong compaction under roads, car parks, yards and heavy-duty foundations. A recycled road base alternative is available from our own plant.',
    spec: [{ k: 'Source', v: 'RAK & Fujairah quarry crushers' }, { k: 'Use', v: 'Road base / sub-base layers' }, { k: 'Bulk density', v: '≈ 2.0 t/m³ (loose)' }, { k: 'Minimum order', v: '20 m³' }, { k: 'Testing', v: 'CBR & grading on request' }],
    uses: ['Road construction', 'Car parks & yards', 'Heavy-duty foundations', 'Temporary access roads'],
    faqs: [
      { q: 'What is the minimum order for road base?', a: 'Road base is supplied from 20 m³ (one 6-wheel tipper).' },
      { q: 'Do you have a cheaper option?', a: 'Yes — recycled road base from our Ras Al Khor plant is an economical alternative.' }
    ]
  },
  {
    slug: 'recycled-road-base',
    cat: 'aggregate',
    name: 'Recycled Road Base',
    aka: 'From C&D waste',
    img: '/img/recycled-road-base.jpg',
    hero: '/img/plant-1.jpg',
    tint: '#8c8378',
    density: 1.9,
    short: 'Crushed from construction & demolition waste at our plant — excellent CBR values.',
    overview:
      'Recycled road base is crushed and screened from construction and demolition waste at our Ras Al Khor plant. It reaches excellent CBR values, costs less than quarry material and keeps waste out of landfill — the sustainable choice for sub-base and temporary roads.',
    spec: [{ k: 'Source', v: 'Recycled C&D waste — Ras Al Khor plant' }, { k: 'Performance', v: 'Excellent CBR values' }, { k: 'Bulk density', v: '≈ 1.9 t/m³ (loose)' }, commonSupply, { k: 'Testing', v: 'CBR test on request' }],
    uses: ['Sub-base layers', 'Temporary roads & parking', 'Site access & yards', 'Back-filling'],
    faqs: [
      { q: 'Is recycled road base as strong as quarry road base?', a: 'For most sub-base and temporary works it performs very well, with excellent CBR values. Test results can be shared.' },
      { q: 'Where is it produced?', a: 'At our own crushing plant in Ras Al Khor Industrial Area 1, Dubai.' }
    ]
  },
  {
    slug: 'aggregate',
    cat: 'aggregate',
    name: 'Crushed Aggregate',
    aka: '3/4 · 3/8 · 3/16 · 20–40',
    img: '/img/aggregate.webp',
    tint: '#7d7c78',
    density: 1.5,
    short: 'Crushed gravel in 3/4, 3/8, 3/16 and 20–40 mm — bulk or bagged.',
    overview:
      'Crushed aggregate is supplied in the standard UAE sizes — 3/4, 3/8, 3/16 and 20–40 mm — for concrete, drainage, base layers and landscaping. Available in bulk tipper loads or bags.',
    spec: [{ k: 'Sizes', v: '3/4" · 3/8" · 3/16" · 20–40 mm' }, { k: 'Use', v: 'Concrete, drainage, base layers' }, { k: 'Bulk density', v: '≈ 1.5 t/m³ (loose)' }, { k: 'Supply', v: 'Bulk loads or bags' }, sieve],
    uses: ['Concrete production', 'Drainage layers', 'Base layers', 'Pipe bedding', 'Landscaping'],
    faqs: [
      { q: 'Which sizes do you stock?', a: '3/4", 3/8", 3/16" and 20–40 mm.' },
      { q: 'Can I buy bagged aggregate?', a: 'Yes — bags are available as well as bulk loads.' }
    ]
  },
  {
    slug: 'landscaping-gravel',
    cat: 'aggregate',
    name: 'Landscaping Gravel',
    aka: 'Decorative gravel',
    img: '/img/gravel.svg',
    tint: '#b9a58a',
    density: 1.5,
    short: 'Coloured decorative limestone gravel from Oman for gardens and landscapes.',
    overview:
      'Decorative landscaping gravel is coloured limestone sourced from Oman. It is used for gardens, pathways, villa landscaping, hotel grounds and feature areas where colour and finish matter.',
    spec: [{ k: 'Material', v: 'Coloured limestone (Oman)' }, { k: 'Use', v: 'Decorative landscaping' }, { k: 'Bulk density', v: '≈ 1.5 t/m³ (loose)' }, { k: 'Supply', v: 'Bulk loads or bags' }, { k: 'Samples', v: 'Colour samples on request' }],
    uses: ['Gardens & pathways', 'Villa landscaping', 'Hotels & resorts', 'Feature & rock gardens'],
    faqs: [
      { q: 'Which colours are available?', a: 'Several natural limestone colours. Ask us for current stock and samples.' },
      { q: 'Do you deliver small quantities?', a: 'Yes, from a 3 m³ pickup load.' }
    ]
  }
]

// ── CONTRACTING SERVICES ──
export const services = [
  {
    slug: 'beach-profiling',
    name: 'Beach Profiling & Nourishment',
    tag: 'Marine contracting',
    img: '/img/beach-profiling.jpg',
    hero: '/img/eq-wa380.jpg',
    icon: 'bi-water',
    short: 'Beach nourishment and profiling for five-star hotels, island resorts and events.',
    overview:
      'We build, nourish and re-profile beaches — supplying the washed sand and running the machines that place and shape it. The group has delivered 30+ marine projects for five-star hotels, private island resorts and major events including the FIFA Beach Soccer World Cup, as well as beach nourishment at Bluewaters Island in front of Ain Dubai.',
    features: ['Washed beach sand supply', 'Beach profiling & re-shaping', 'Beach nourishment', 'Event beaches & sports courts', 'Marine earthworks', 'Own loaders & excavators'],
    highlights: [{ n: '30+', t: 'Marine projects' }, { n: 'Bluewaters', t: 'Island beach nourishment' }, { n: 'FIFA', t: 'Beach Soccer World Cup' }]
  },
  {
    slug: 'excavation',
    name: 'Excavation & Back-filling',
    tag: 'Earthworks',
    img: '/img/excavation.jpg',
    hero: '/img/plant-3.jpg',
    icon: 'bi-cone-striped',
    short: 'Excavation sub-contracting with DM permits, our own machines and our own trucks.',
    overview:
      'We take on excavation as a sub-contractor — from basements and foundations to bulk dig and trenching — and handle the Dubai Municipality permits. Because we own the excavators, loaders and tippers, we can dig, haul away and back-fill without waiting on third parties.',
    features: ['Bulk & basement excavation', 'Trenching', 'Back-filling & compaction', 'Muck-away haulage', 'DM permit handling', 'Own fleet & operators'],
    highlights: [{ n: 'DM', t: 'Permits handled' }, { n: '15+', t: 'Machines' }, { n: '45 m³', t: 'Trailer haulage' }]
  },
  {
    slug: 'temporary-road-works',
    name: 'Temporary Road Works',
    tag: 'Roads & parking',
    img: '/img/road-works.jpg',
    hero: '/img/eq-case.jpg',
    icon: 'bi-sign-merge-right-fill',
    short: 'Temporary roads and parking areas on desert land — supplied, laid and CBR-tested.',
    overview:
      'For events, labour camps and construction sites we build temporary roads and parking areas on desert land. We supply road base or recycled road base, spread, level and compact it with our own machines, and carry out CBR testing so the surface is ready for traffic.',
    features: ['Temporary access roads', 'Parking areas on desert land', 'Road base / recycled base supply', 'Grading & compaction', 'CBR testing', 'Event & camp sites'],
    highlights: [{ n: 'CBR', t: 'Tested surfaces' }, { n: 'Turnkey', t: 'Supply + lay + compact' }, { n: 'Recycled', t: 'Base option' }]
  },
  {
    slug: 'equipment-rental',
    name: 'Heavy Equipment Rental',
    tag: 'Plant hire',
    img: '/img/eq-loader.png',
    hero: '/img/eq-volvo.webp',
    icon: 'bi-gear-wide-connected',
    short: 'Wheel loaders, excavators, backhoes, compactors and skid steers — with operators.',
    overview:
      'Hire wheel loaders, crawler excavators, backhoes, compactors and skid steers on daily, weekly or monthly terms. Every machine comes with a certified operator, third-party inspection and CPM insurance — bare hire is available on request.',
    features: ['10-hour shifts', 'Certified operators', 'Third-party inspected', 'CPM insured', 'Daily · weekly · monthly', 'Bare hire on request'],
    highlights: [{ n: '10 h', t: 'Per shift' }, { n: '3rd-party', t: 'Certified inspection' }, { n: 'CPM', t: 'Fully insured' }],
    rental: true
  }
]

// ── PLANT HIRE FLEET ──
export const equipment = [
  { name: 'Komatsu WA380', type: 'Wheel Loader', weight: '≈ 18.5 t', spec: '≈ 3.0 m³ bucket', img: '/img/eq-wa380.jpg', cut: '/img/eq-loader.png' },
  { name: 'Hyundai 450 LC-7', type: 'Crawler Excavator', weight: '≈ 45 t', spec: '≈ 2.2 m³ bucket', img: '/img/eq-excavator.png', contain: true },
  { name: 'Volvo EC360', type: 'Crawler Excavator', weight: '≈ 36 t class', spec: '2026 model', img: '/img/eq-volvo.webp' },
  { name: 'JCB 3DX', type: 'Backhoe Loader', weight: '≈ 7.5 t', spec: '≈ 4.7 m dig depth', img: '/img/eq-jcb.jpg' },
  { name: 'CASE 1107', type: 'Vibratory Compactor', weight: '≈ 11 t', spec: 'Single drum roller', img: '/img/eq-case.jpg' },
  { name: 'CAT 247B', type: 'Skid Steer Loader', weight: '≈ 3.0 t', spec: '≈ 620 kg rated load', img: '/img/eq-cat.jpg', cut: '/img/eq-skidsteer.png' }
]

export const hirePlans = [
  { t: 'Daily', d: '10-hour shift', note: 'Short jobs & one-off tasks' },
  { t: 'Weekly', d: '6 working days', note: 'Most popular', hot: true },
  { t: 'Monthly', d: '26 working days', note: 'Best rate' }
]

export const group = [
  { name: 'MKBH Building Materials Trading LLC', note: 'Materials & contracting', icon: 'bi-buildings' },
  { name: 'Blue Coast Marine Contracting LLC', note: 'Marine & beach works', icon: 'bi-water' },
  { name: 'Old City Sand Washing LLC', note: 'Sand washing plant', icon: 'bi-droplet-half', self: true },
  { name: 'Old City C&D Waste Recycling LLC', note: 'Construction & demolition recycling', icon: 'bi-recycle' }
]

export const faqs = [
  { cat: 'Materials', q: 'Which materials do you supply?', a: 'White (washed / beach), black, red, silica, play area and filling sand, plus road base, recycled road base, crushed aggregate and decorative landscaping gravel.' },
  { cat: 'Materials', q: 'Are you a supplier or a trader?', a: 'A supplier. Our group runs its own sand washing plant, crusher, tipper fleet and operators — material does not pass through middlemen.' },
  { cat: 'Materials', q: 'How much can you supply per day?', a: 'Between 1,800 and 2,700 m³ per day — roughly 40 to 60 three-axle trailers.' },
  { cat: 'Ordering & Delivery', q: 'What is the minimum order?', a: '3 m³ (one pickup load) for most materials. Road base starts from 20 m³.' },
  { cat: 'Ordering & Delivery', q: 'Do you deliver the same day?', a: 'Often, yes — order in the morning and we will try to deliver the same day, subject to stock and truck restriction hours.' },
  { cat: 'Ordering & Delivery', q: 'Where do you deliver?', a: 'Dubai, Jebel Ali and Sharjah from our Ras Al Khor and Al Sajaa yards. Ask us about other emirates.' },
  { cat: 'Ordering & Delivery', q: 'What are the truck restriction hours?', a: 'Heavy trucks cannot move in Dubai during 06:00–09:30, 12:00–15:00 and 17:00–20:00, so deliveries are planned around those windows.' },
  { cat: 'Ordering & Delivery', q: 'Can you price a full BOQ or tender?', a: 'Yes. Send your BOQ or material schedule and we will return a full priced quotation.' },
  { cat: 'Services', q: 'Do your hired machines come with operators?', a: 'Yes — each machine comes with a certified operator, third-party inspection and CPM insurance. Bare hire is available on request.' },
  { cat: 'Company', q: 'Is Old City Sand Washing licensed?', a: 'Yes. Trade License No. 901825 (Registration No. 1784720), Ras Al Khor Industrial Area 1, Dubai. The license can be viewed on our License page.' },
  { cat: 'Company', q: 'Which group is Old City part of?', a: 'Old City Sand Washing LLC is part of the same group as MKBH Building Materials Trading LLC, Blue Coast Marine Contracting LLC and Old City C&D Waste Recycling LLC.' }
]

export const findMaterial = (slug) => materials.find((m) => m.slug === slug)
export const findService = (slug) => services.find((s) => s.slug === slug)
