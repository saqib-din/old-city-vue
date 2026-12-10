// ─────────────────────────────────────────────────────────────
//  OLD CITY TRADING L.L.C — site content
//  Catalogue, services, fleet & group content.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Old City Trading L.L.C',
  short: 'Old City',
  // Trade license shown on the site: OLD CITY TRADING L.L.C (see ./license.js)
  license: '1667048',
  reg: '2952614',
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
  licenseIssued: '18/11/2026',
  licenseExpires: '17/11/2027',
  mapSrc:
    'https://www.google.com/maps?q=Ras%20Al%20Khor%20Industrial%20Area%201%2C%20Dubai&output=embed'
}

export const waLink = (text = 'Hello Old City Trading LLC - I want a quote') =>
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
    short: 'Clean washed beach sand for plastering, paving beds, play areas and land reclamation.',
    overview:
      'White sand starts as beach sand and is washed at the Ras Al Khor plant to take out silt, shell and fine dust. It comes in two grades: Grade A is washed and screened for finishing work, while Grade B is left unscreened for filling and reclamation. Contractors use it for wall plaster, interlock bedding, children’s play areas and man-made beaches.',
    grades: [
      { t: 'Grade A', d: 'Washed and screened — bright, clean and even for finishing jobs.' },
      { t: 'Grade B', d: 'Unscreened beach sand — a lower-cost choice for filling and reclamation.' }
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
      { q: 'How do Grade A and Grade B differ?', a: 'Grade A is washed and screened, so it suits plaster, play areas and other visible work. Grade B is not screened and is used where volume counts more than finish, such as filling and reclamation.' },
      { q: 'Is bagged sand available?', a: 'Yes. Alongside tipper loads we supply 1–2 tonne jumbo bags for sites with little storage space.' },
      { q: 'What is the smallest order?', a: 'One pickup load of 3 m³.' }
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
    short: 'Sharp, dark sand for dry-mix mortar with OPC or black cement.',
    overview:
      'Black sand has angular, dark grains that bind well in mortar. Block factories and dry-mix plants blend it with OPC or black cement for strong blocks and mortar with an even dark colour. We keep it in stock at the Dubai yard and deliver it on our own tippers.',
    spec: [{ k: 'Material', v: 'Black sand, screened' }, { k: 'Main use', v: 'Dry mix with OPC / black cement' }, { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' }, commonSupply, sieve],
    uses: ['Dry-mix mortar', 'Cement block production', 'Masonry & plaster mixes', 'Construction filling'],
    faqs: [
      { q: 'Where is black sand mainly used?', a: 'In dry-mix mortar and block making, blended with OPC or black cement.' },
      { q: 'Can you supply block factories regularly?', a: 'Yes — repeat bulk deliveries on 20 m³ and 45 m³ trucks are part of our daily work.' }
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
    short: 'Red dune sand and sweet soil for interlock, blocks, farming and landscaping.',
    overview:
      'Red sand, also called dune sand or sweet soil, is a fine desert sand with a warm natural colour. It is used as bedding under interlock paving, in block production, on farms and in landscaping, and the sweet-soil grade is a good base for lawns and planting beds.',
    spec: [{ k: 'Material', v: 'Red dune sand / sweet soil' }, { k: 'Texture', v: 'Fine, rounded grains' }, { k: 'Bulk density', v: '≈ 1.55 t/m³ (loose)' }, commonSupply, sieve],
    uses: ['Interlock tile bedding', 'Cement blocks', 'Agriculture & farming', 'Landscaping & lawns', 'Planting beds'],
    faqs: [
      { q: 'What does “sweet soil” mean?', a: 'It is red sand with a low salt content, which makes it suitable for lawns, planting and farming.' },
      { q: 'Can red sand be used under interlock?', a: 'Yes, it is a common bedding sand for interlock paving.' }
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
    short: 'Bright silica sand above 95% purity for golf courses, beach clubs and specialist work.',
    overview:
      'Our silica sand contains more than 95% silica, which gives it a bright, clean and even look. It is chosen for golf bunkers, beach clubs, hotel beaches and other places where colour, cleanliness and drainage matter.',
    spec: [{ k: 'Purity', v: 'SiO₂ > 95%' }, { k: 'Colour', v: 'Bright white' }, { k: 'Bulk density', v: '≈ 1.5 t/m³ (loose)' }, commonSupply, sieve],
    uses: ['Golf course bunkers', 'Beach clubs & hotels', 'Sports surfaces', 'Filtration & specialist use'],
    faqs: [
      { q: 'How pure is the silica sand?', a: 'Silica content is above 95%. We can share a test certificate on request.' },
      { q: 'Does it work for golf bunkers?', a: 'Yes — its colour and drainage make it one of the most popular bunker sands.' }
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
    short: 'Soft, washed sand screened to 3 mm with no shells — safe for children’s play areas.',
    overview:
      'Play area sand is washed beach sand passed through a 3 mm screen, leaving it soft, clean and free from shells and sharp bits. Schools, nurseries, parks, villas and hotels order it for sandpits and playgrounds.',
    spec: [{ k: 'Material', v: 'Washed beach sand' }, { k: 'Screen', v: '3 mm · shell-free' }, { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' }, { k: 'Supply', v: 'Bulk loads or jumbo bags' }, sieve],
    uses: ['School & nursery playgrounds', 'Sandpits', 'Parks & community areas', 'Villas & hotel kids clubs'],
    faqs: [
      { q: 'Is it safe for children?', a: 'Yes. It is washed and screened to 3 mm, which removes shells and sharp particles and keeps it soft underfoot.' },
      { q: 'Can you deliver a small amount to a villa?', a: 'Yes — our 3 m³ pickup is ideal for villas and narrow access.' }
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
    short: 'Excavated sand, hauled on our own trucks, for back-filling, levelling and raising plots.',
    overview:
      'Filling sand (dafan) is dug and transported with our own machines and trucks, which keeps large volumes affordable. It is used to back-fill around foundations, raise plot levels and complete general earthworks.',
    spec: [{ k: 'Material', v: 'Excavated filling sand' }, { k: 'Use', v: 'Back-filling & levelling' }, { k: 'Bulk density', v: '≈ 1.6 t/m³ (loose)' }, commonSupply, { k: 'Testing', v: 'Compaction tests on request' }],
    uses: ['Back-filling foundations', 'Raising plot levels', 'Site levelling', 'Earthworks'],
    faqs: [
      { q: 'Can you spread and compact it too?', a: 'Yes. Our loaders and rollers can place and compact the sand after delivery.' },
      { q: 'How much can you deliver?', a: 'Across all materials the group sends out 1,800 – 2,700 m³ per day.' }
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
    short: 'Crushed quarry road base from RAK and Fujairah for roads, yards and foundations.',
    overview:
      'Road base and sub-base are crushed at quarries in Ras Al Khaimah and Fujairah and graded to compact firmly under roads, car parks, yards and heavy foundations. If budget is tight, recycled road base from our own plant is a good alternative.',
    spec: [{ k: 'Source', v: 'RAK & Fujairah quarry crushers' }, { k: 'Use', v: 'Road base / sub-base layers' }, { k: 'Bulk density', v: '≈ 2.0 t/m³ (loose)' }, { k: 'Minimum order', v: '20 m³' }, { k: 'Testing', v: 'CBR & grading on request' }],
    uses: ['Road construction', 'Car parks & yards', 'Heavy-duty foundations', 'Temporary access roads'],
    faqs: [
      { q: 'What is the minimum road base order?', a: '20 m³, which is one six-wheel tipper.' },
      { q: 'Is there a lower-cost option?', a: 'Yes — recycled road base from our Ras Al Khor plant costs less than quarry material.' }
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
    short: 'Made from crushed construction and demolition waste at our plant, with strong CBR results.',
    overview:
      'Recycled road base is crushed and screened from construction and demolition waste at our Ras Al Khor plant. It reaches strong CBR values, costs less than quarry stone and keeps waste out of landfill, making it a sensible choice for sub-base layers and temporary roads.',
    spec: [{ k: 'Source', v: 'Recycled C&D waste — Ras Al Khor plant' }, { k: 'Performance', v: 'Excellent CBR values' }, { k: 'Bulk density', v: '≈ 1.9 t/m³ (loose)' }, commonSupply, { k: 'Testing', v: 'CBR test on request' }],
    uses: ['Sub-base layers', 'Temporary roads & parking', 'Site access & yards', 'Back-filling'],
    faqs: [
      { q: 'Does recycled base perform like quarry base?', a: 'For most sub-base and temporary works it performs very well, with strong CBR results that we can share.' },
      { q: 'Where is it made?', a: 'At our crushing plant in Ras Al Khor Industrial Area 1, Dubai.' }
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
    short: 'Crushed stone in 3/4, 3/8, 3/16 and 20–40 mm, in bulk or in bags.',
    overview:
      'We supply crushed aggregate in the sizes most used in the UAE — 3/4, 3/8, 3/16 and 20–40 mm — for concrete, drainage, base layers and landscaping. It can be delivered loose by tipper or packed in bags.',
    spec: [{ k: 'Sizes', v: '3/4" · 3/8" · 3/16" · 20–40 mm' }, { k: 'Use', v: 'Concrete, drainage, base layers' }, { k: 'Bulk density', v: '≈ 1.5 t/m³ (loose)' }, { k: 'Supply', v: 'Bulk loads or bags' }, sieve],
    uses: ['Concrete production', 'Drainage layers', 'Base layers', 'Pipe bedding', 'Landscaping'],
    faqs: [
      { q: 'Which sizes are in stock?', a: '3/4", 3/8", 3/16" and 20–40 mm.' },
      { q: 'Can I order aggregate in bags?', a: 'Yes, bagged aggregate is available as well as bulk loads.' }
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
    short: 'Coloured limestone gravel from Oman for gardens, paths and landscapes.',
    overview:
      'Our decorative gravel is coloured limestone sourced from Oman. Landscapers use it for gardens, walkways, villa grounds, hotels and feature areas where colour and finish are part of the design.',
    spec: [{ k: 'Material', v: 'Coloured limestone (Oman)' }, { k: 'Use', v: 'Decorative landscaping' }, { k: 'Bulk density', v: '≈ 1.5 t/m³ (loose)' }, { k: 'Supply', v: 'Bulk loads or bags' }, { k: 'Samples', v: 'Colour samples on request' }],
    uses: ['Gardens & pathways', 'Villa landscaping', 'Hotels & resorts', 'Feature & rock gardens'],
    faqs: [
      { q: 'What colours can I choose?', a: 'Several natural limestone colours — ask us for current stock and samples.' },
      { q: 'Do you deliver small quantities?', a: 'Yes, starting from a 3 m³ pickup load.' }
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
    cover: 'plant-5',
    icon: 'bi-water',
    short: 'Beach nourishment and shaping for luxury hotels, island resorts and events.',
    overview:
      'We create, top up and reshape beaches — supplying the washed sand and running the machines that place and grade it. The group has completed more than 30 coastal projects for luxury hotels, private island resorts and large events such as the FIFA Beach Soccer World Cup, including beach nourishment on Bluewaters Island facing Ain Dubai.',
    features: ['Washed beach sand supply', 'Beach profiling & re-shaping', 'Beach nourishment', 'Event beaches & sports courts', 'Marine earthworks', 'Own loaders & excavators'],
    highlights: [{ n: '30+', t: 'Marine projects' }, { n: 'Bluewaters', t: 'Island beach nourishment' }, { n: 'FIFA', t: 'Beach Soccer World Cup' }]
  },
  {
    slug: 'excavation',
    name: 'Excavation & Back-filling',
    tag: 'Earthworks',
    img: '/img/excavation.jpg',
    hero: '/img/plant-3.jpg',
    cover: 'plant-3',
    icon: 'bi-cone-striped',
    short: 'Excavation subcontracting with DM permits, our own machines and our own trucks.',
    overview:
      'We work as an excavation subcontractor on basements, foundations, bulk digs and trenches, and we take care of the Dubai Municipality permits. Owning the excavators, loaders and tippers means we can dig, cart away and back-fill without relying on outside suppliers.',
    features: ['Bulk & basement excavation', 'Trenching', 'Back-filling & compaction', 'Muck-away haulage', 'DM permit handling', 'Own fleet & operators'],
    highlights: [{ n: 'DM', t: 'Permits handled' }, { n: '15+', t: 'Machines' }, { n: '45 m³', t: 'Trailer haulage' }]
  },
  {
    slug: 'temporary-road-works',
    name: 'Temporary Road Works',
    tag: 'Roads & parking',
    img: '/img/road-works.jpg',
    hero: '/img/eq-case.jpg',
    cover: 'plant-1',
    icon: 'bi-sign-merge-right-fill',
    short: 'Temporary roads and parking on open desert land — supplied, laid and CBR-tested.',
    overview:
      'For events, labour camps and building sites we lay temporary roads and car parks on desert ground. We bring quarry or recycled road base, spread, level and compact it with our machines, then run CBR tests so the surface is ready to take traffic.',
    features: ['Temporary access roads', 'Parking areas on desert land', 'Road base / recycled base supply', 'Grading & compaction', 'CBR testing', 'Event & camp sites'],
    highlights: [{ n: 'CBR', t: 'Tested surfaces' }, { n: 'Turnkey', t: 'Supply + lay + compact' }, { n: 'Recycled', t: 'Base option' }]
  },
  {
    slug: 'equipment-rental',
    name: 'Heavy Equipment Rental',
    tag: 'Plant hire',
    img: '/img/eq-loader.png',
    hero: '/img/eq-volvo.webp',
    cover: 'plant-6',
    icon: 'bi-gear-wide-connected',
    short: 'Loaders, excavators, backhoes, rollers and skid steers — with operators.',
    overview:
      'Rent wheel loaders, crawler excavators, backhoes, rollers and skid steers by the day, week or month. Each machine comes with a certified operator, third-party inspection and CPM insurance, and hire without an operator can be arranged on request.',
    features: ['10-hour shifts', 'Certified operators', 'Third-party inspected', 'CPM insured', 'Daily · weekly · monthly', 'Bare hire on request'],
    highlights: [{ n: '10 h', t: 'Per shift' }, { n: '3rd-party', t: 'Certified inspection' }, { n: 'CPM', t: 'Fully insured' }],
    rental: true
  }
]

// ── PLANT HIRE FLEET ──
export const equipment = [
  { name: 'Komatsu WA380', type: 'Wheel Loader', weight: '≈ 18.5 t', spec: '≈ 3.0 m³ bucket', img: '/img/eq-wa380.jpg' },
  { name: 'Hyundai 450 LC-7', type: 'Crawler Excavator', weight: '≈ 45 t', spec: '≈ 2.2 m³ bucket', img: '/img/eq-excavator-cut.png', contain: true },
  { name: 'Volvo EC360', type: 'Crawler Excavator', weight: '≈ 36 t class', spec: '2026 model', img: '/img/eq-volvo.webp' },
  { name: 'JCB 3DX', type: 'Backhoe Loader', weight: '≈ 7.5 t', spec: '≈ 4.7 m dig depth', img: '/img/eq-jcb.jpg' },
  { name: 'CASE 1107', type: 'Vibratory Compactor', weight: '≈ 11 t', spec: 'Single drum roller', img: '/img/eq-case.jpg' },
  { name: 'CAT 247B', type: 'Skid Steer Loader', weight: '≈ 3.0 t', spec: '≈ 620 kg rated load', img: '/img/eq-cat.jpg' }
]

export const hirePlans = [
  { t: 'Daily', d: '10-hour shift', note: 'Short jobs & one-off tasks' },
  { t: 'Weekly', d: '6 working days', note: 'Most popular', hot: true },
  { t: 'Monthly', d: '26 working days', note: 'Best rate' }
]

export const group = [
  { name: 'MKBH Building Materials Trading LLC', note: 'Materials & contracting', icon: 'bi-buildings' },
  { name: 'Blue Coast Marine Contracting LLC', note: 'Marine & beach works', icon: 'bi-water' },
  { name: 'Old City Sand Washing LLC', note: 'Sand washing plant', icon: 'bi-droplet-half' },
  { name: 'Old City C&D Waste Recycling LLC', note: 'Construction & demolition recycling', icon: 'bi-recycle' },
  { name: 'Old City Trading L.L.C', note: 'Building & construction materials trading', icon: 'bi-shop', self: true }
]

export const faqs = [
  { cat: 'Materials', q: 'What materials can you supply?', a: 'Washed white, black, red, silica, play area and filling sand, along with quarry and recycled road base, crushed aggregate and decorative landscaping gravel.' },
  { cat: 'Materials', q: 'Do you produce the material or resell it?', a: 'We produce it. The group runs its own washing plant, crusher, tipper fleet and operators, so there is no middleman between the stockpile and your site.' },
  { cat: 'Materials', q: 'What is your daily capacity?', a: 'Between 1,800 and 2,700 m³ a day — about 40 to 60 three-axle trailer loads.' },
  { cat: 'Ordering & Delivery', q: 'What is the smallest order you accept?', a: 'One 3 m³ pickup load for most materials. Road base starts at 20 m³.' },
  { cat: 'Ordering & Delivery', q: 'Can you deliver on the same day?', a: 'Often yes. Orders placed in the morning can usually go out the same day, depending on stock and truck-ban hours.' },
  { cat: 'Ordering & Delivery', q: 'Which areas do you cover?', a: 'Dubai, Jebel Ali and Sharjah, from our yards in Ras Al Khor and Al Sajaa. Ask us about deliveries to other emirates.' },
  { cat: 'Ordering & Delivery', q: 'When are trucks not allowed on Dubai roads?', a: 'Heavy trucks are restricted in Dubai from 06:00–09:30, 12:00–15:00 and 17:00–20:00, so we schedule deliveries outside those hours.' },
  { cat: 'Ordering & Delivery', q: 'Can you price a whole BOQ or tender?', a: 'Yes. Send the BOQ or material schedule and we will return one complete quotation.' },
  { cat: 'Services', q: 'Do hired machines include an operator?', a: 'Yes — every machine is supplied with a certified operator, third-party inspection and CPM insurance. Hire without an operator is possible on request.' },
  { cat: 'Company', q: 'Is Old City a licensed company?', a: 'Yes. Old City Trading L.L.C holds Dubai Commercial License No. 1667048 (Register No. 2952614) for building and construction materials trading, valid until 17/11/2027. You can view and download the full license on our Trade License page.' },
  { cat: 'Company', q: 'Which group does Old City belong to?', a: 'Old City Trading L.L.C is a sister company of MKBH Building Materials Trading LLC, Blue Coast Marine Contracting LLC, Old City Sand Washing LLC and Old City C&D Waste Recycling LLC.' }
]

export const findMaterial = (slug) => materials.find((m) => m.slug === slug)
export const findService = (slug) => services.find((s) => s.slug === slug)
