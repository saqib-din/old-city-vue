export const site = {
  name: 'Old City Sand Washing L.L.C',
  license: '901825',
  reg: '1784720',
  founded: 2021,
  address: 'Ras Al Khor Industrial Area 1, Dubai, UAE',
  phones: [
    { label: '+971 4 283 2732', href: '+97142832732' },
    { label: '+971 55 350 0022', href: '+971553500022' }
  ],
  email: 'm.awais@oldcity.ae',
  whatsapp: '971561390087',
  whatsappLabel: '+971 56 139 0087',
  licenseIssued: '25/08/2020',
  licenseExpires: '24/08/2026',
  mapSrc:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.524427001235!2d55.35405677500817!3d25.17354777773219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5d9a62f1a7a3%3A0xf7f6c8656b5f7b0b!2sRas%20Al%20Khor%20Industrial%20Area%201%20-%20Dubai!5e0!3m2!1sen!2sae!4v1697642345678!5m2!1sen!2sae'
}

export const waLink = (text = 'Hello Old City Sand Washing LLC - I want a quote') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const emirates = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah']

export const products = [
  {
    slug: 'black-sand',
    name: 'Black Sand',
    title: 'High-Quality Black Sand',
    tag: 'Black Sand',
    icon: 'bi-layers-fill',
    swatch: 'sw-black',
    short: 'Ideal for construction and filling purposes — processed for strength and durability.',
    bestFor: 'Construction & filling',
    overview:
      'Our black sand is produced by recycling construction material and washing it to a consistent finish. It is processed for strength and durability, making it a dependable choice for construction and filling works across the UAE.',
    uses: ['Construction works', 'Filling and levelling', 'Backfilling around structures', 'General site preparation'],
    benefits: [
      { icon: 'bi-shield-fill-check', t: 'Strength & Durability', d: 'Processed to perform on demanding construction sites.' },
      { icon: 'bi-recycle', t: 'Recycled & Eco-friendly', d: 'Made from reprocessed construction waste, not virgin extraction.' },
      { icon: 'bi-truck', t: 'Reliable Supply', d: 'Delivered on schedule anywhere in the UAE.' }
    ],
    faqs: [
      { q: 'What is black sand used for?', a: 'It is ideal for construction and filling purposes, including levelling and backfilling works.' },
      { q: 'Is it recycled?', a: 'Yes. Our sands are produced by converting construction waste into usable material.' }
    ]
  },
  {
    slug: 'white-sand',
    name: 'White Sand',
    title: 'Refined White Sand',
    tag: 'White Sand',
    icon: 'bi-brush-fill',
    swatch: 'sw-white',
    short: 'Perfect for plastering and landscaping works — smooth texture and consistency.',
    bestFor: 'Plastering & landscaping',
    overview:
      'Refined white sand with a smooth texture and consistent finish. It is a popular choice for plastering and landscaping works where appearance and uniformity matter.',
    uses: ['Plastering works', 'Landscaping', 'Finishing and decorative works', 'Smooth-finish applications'],
    benefits: [
      { icon: 'bi-stars', t: 'Smooth Texture', d: 'A refined, even finish for visible and finishing works.' },
      { icon: 'bi-bar-chart-steps', t: 'Consistent Quality', d: 'Uniform material from batch to batch.' },
      { icon: 'bi-recycle', t: 'Sustainably Produced', d: 'Recycled material that supports a greener Dubai.' }
    ],
    faqs: [
      { q: 'Is white sand suitable for plastering?', a: 'Yes. Its smooth texture and consistency make it a great fit for plastering and landscaping works.' },
      { q: 'Can I order a small quantity?', a: 'Send us your required quantity through the quote tool or WhatsApp and our team will confirm what is possible.' }
    ]
  },
  {
    slug: 'red-sand',
    name: 'Red Sand',
    title: 'Quality Red Sand',
    tag: 'Red Sand',
    icon: 'bi-triangle-fill',
    swatch: 'sw-red',
    short: 'Sourced and processed for sub-base and backfilling works.',
    bestFor: 'Sub-base & backfilling',
    overview:
      'Red sand sourced and processed for sub-base and backfilling works. A practical, dependable material when you need volume and stability under and around your project.',
    uses: ['Sub-base layers', 'Backfilling', 'Site levelling', 'Foundation support works'],
    benefits: [
      { icon: 'bi-layers-half', t: 'Built for Sub-base', d: 'Processed specifically for sub-base and backfilling.' },
      { icon: 'bi-boxes', t: 'Bulk Supply', d: 'Suitable for projects of different sizes across the UAE.' },
      { icon: 'bi-clock-history', t: 'On-time Delivery', d: 'Keep your crews working with scheduled deliveries.' }
    ],
    faqs: [
      { q: 'What is red sand best for?', a: 'It is processed for sub-base and backfilling works.' },
      { q: 'Do you deliver to my site?', a: 'Yes, we deliver across the UAE with our fleet. Share your location when requesting a quote.' }
    ]
  },
  {
    slug: 'road-base',
    name: 'Road Base',
    title: 'Road Base Supply',
    tag: 'Road Base',
    icon: 'bi-sign-turn-right-fill',
    swatch: 'sw-road',
    short: 'High-grade road base suitable for roads, pavements and heavy-duty foundations.',
    bestFor: 'Roads, pavements, foundations',
    overview:
      'High-grade road base materials suitable for roads, pavements and heavy-duty foundations. Produced from recycled construction material to give your structure a strong, stable base.',
    uses: ['Road construction', 'Pavements and walkways', 'Heavy-duty foundations', 'Car parks and yards'],
    benefits: [
      { icon: 'bi-bricks', t: 'Heavy-duty Ready', d: 'Suited to roads, pavements and demanding foundations.' },
      { icon: 'bi-recycle', t: 'Recycled Content', d: 'Reduces landfill while delivering reliable performance.' },
      { icon: 'bi-truck-front-fill', t: 'Fleet Delivery', d: 'Bulk deliveries to project sites across the UAE.' }
    ],
    faqs: [
      { q: 'Is road base suitable for pavements?', a: 'Yes. It is supplied for roads, pavements and heavy-duty foundations.' },
      { q: 'How do I get pricing?', a: 'Use the quote tool or message us on WhatsApp with your quantity and location.' }
    ]
  },
  {
    slug: 'aggregate',
    name: '3/8 Aggregate',
    title: '3/8 Aggregate',
    tag: 'Aggregate',
    icon: 'bi-box-seam-fill',
    swatch: 'sw-agg',
    short: 'Durable crushed aggregates ideal for concrete, drainage and base layers.',
    bestFor: 'Concrete, drainage, base layers',
    overview:
      'Durable crushed 3/8 aggregate ideal for concrete, drainage and base layers. Supplied from our recycling operation in Ras Al Khor Industrial Area 1, Dubai.',
    uses: ['Concrete production', 'Drainage works', 'Base layers', 'General construction use'],
    benefits: [
      { icon: 'bi-shield-fill-check', t: 'Durable Material', d: 'Crushed to perform in concrete, drainage and base layers.' },
      { icon: 'bi-bar-chart-steps', t: 'Consistent Size', d: 'A dependable 3/8 grade for predictable results.' },
      { icon: 'bi-geo-alt-fill', t: 'Local Supply', d: 'Produced and loaded in Ras Al Khor, Dubai.' }
    ],
    faqs: [
      { q: 'What is 3/8 aggregate used for?', a: 'It is ideal for concrete, drainage and base layers.' },
      { q: 'Is it recycled?', a: 'Yes. It is part of our construction-waste recycling operation.' }
    ]
  },
  {
    slug: 'delivery',
    name: 'Transportation & Delivery',
    title: 'Transportation & Delivery',
    tag: 'Delivery',
    icon: 'bi-truck-front-fill',
    swatch: 'sw-del',
    service: true,
    short: 'Reliable and timely delivery across the UAE with a modern fleet.',
    bestFor: 'UAE-wide supply',
    overview:
      'Our modern fleet delivers materials to your site across the UAE. Reliable scheduling and timely arrival mean your crews are never left waiting on material.',
    uses: ['Direct-to-site material delivery', 'Scheduled and repeat deliveries', 'Project-based supply', 'UAE-wide coverage'],
    benefits: [
      { icon: 'bi-clock-history', t: 'On-time Arrival', d: 'Deliveries planned around your project schedule.' },
      { icon: 'bi-truck', t: 'Modern Fleet', d: 'Well-equipped trucks for bulk material transport.' },
      { icon: 'bi-globe-europe-africa', t: 'UAE-wide', d: 'We supply projects across the Emirates.' }
    ],
    faqs: [
      { q: 'Which areas do you deliver to?', a: 'We deliver across the UAE. Share your site location and we will confirm the schedule.' },
      { q: 'Can I schedule repeat deliveries?', a: 'Yes, contact our team to plan recurring or project-based deliveries.' }
    ]
  }
]

export const faqs = [
  { cat: 'Products', q: 'What materials do you supply?', a: 'We supply black sand, white sand, red sand, road base and 3/8 aggregate, all processed from recycled construction materials, plus transportation and delivery.' },
  { cat: 'Products', q: 'Which sand is best for plastering, filling or sub-base?', a: 'White sand suits plastering and landscaping, black sand is ideal for construction and filling, and red sand is processed for sub-base and backfilling. Not sure? Message us and we will recommend the right material.' },
  { cat: 'Products', q: 'What is 3/8 aggregate used for?', a: 'It is ideal for concrete, drainage and base layers.' },
  { cat: 'Products', q: 'Why choose recycled sand and aggregates?', a: 'Recycled materials turn construction waste into usable, quality products — reducing landfill and supporting sustainable building in the UAE without compromising on strength and durability.' },
  { cat: 'Ordering & Delivery', q: 'How do I get a price?', a: 'Use the quote tool on our website, message us on WhatsApp at +971 56 139 0087, or call +971 4 283 2732. Final pricing depends on material, quantity and delivery location.' },
  { cat: 'Ordering & Delivery', q: 'Where do you deliver?', a: 'We deliver across the UAE with a modern fleet. Tell us your site location in the quote tool or on WhatsApp and we will confirm the delivery schedule.' },
  { cat: 'Ordering & Delivery', q: 'How quickly will you reply to my enquiry?', a: 'WhatsApp and phone enquiries are answered fastest. Email and form messages are answered within 1–2 business days.' },
  { cat: 'Company', q: 'Is Old City Sand Washing a licensed company?', a: 'Yes. We operate under Trade License No. 901825 (Registration No. 1784720) from Ras Al Khor Industrial Area 1, Dubai. The license is available to view and download on our License page.' },
  { cat: 'Company', q: 'Where are you located?', a: 'Our yard and office are in Ras Al Khor Industrial Area 1, Dubai, UAE.' },
  { cat: 'Company', q: 'When was the company founded?', a: 'Old City Sand Washing LLC was founded in 2021 with a mission to lead sustainable construction material recycling in the region.' }
]
