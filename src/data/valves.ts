// ============================================================
// 100valves Industrial Flow Control Parametric Data Engine
// Clean English technical base + real local photography paths
// ============================================================

export const SITE_CONTACT = {
  brand: '100valves',
  domain: '100valves.com',
  url: 'https://100valves.com',
  email: 'sales@100valves.com',
  whatsappDigits: '17864082951',
  whatsappDisplay: '+1 (786) 408-2951',
  whatsappUrl: 'https://wa.me/17864082951',
  ogImage: '/images/og-valve-hero.jpg',
} as const;

export const BASE_TYPES = [
  {
    slug: 'super-duplex-cryogenic-valve',
    name: 'Super Duplex Cryogenic & H2/CCUS Valve',
    code: 'BS 6364 / ISO 15848-1',
    icon: 'snowflake',
    image: '/images/valves/cryogenic-ball-valve.webp',
    alt: 'Super duplex cryogenic extended bonnet ball and gate valves for hydrogen and CCUS pipelines',
    desc: 'Extended-bonnet cryogenic ball and gate valves in ASTM A182 F53/F55 super duplex and 316L for supercritical CO2 CCUS, green hydrogen, and LNG/LH2 isolation.',
    count: 68,
    featured: true,
  },
  {
    slug: 'ball-valve',
    name: 'Ball Valve',
    code: 'API 6D / ISO 17292',
    icon: 'circle',
    image: '/images/valves/ball-valve.webp',
    alt: 'Flanged stainless steel trunnion industrial ball valve',
    desc: 'Quarter-turn floating and trunnion-mounted rotary isolation valves engineered for tight shutoff and low pressure drop.',
    count: 240,
    featured: false,
  },
  {
    slug: 'gate-valve',
    name: 'Gate Valve',
    code: 'API 600 / ASME B16.34',
    icon: 'square',
    image: '/images/valves/gate-valve.webp',
    alt: 'Flanged API 600 cast steel rising stem industrial gate valve',
    desc: 'Linear-motion OS&Y rising-stem and pressure-seal gate valves providing full-bore, piggable isolation.',
    count: 180,
    featured: false,
  },
  {
    slug: 'butterfly-valve',
    name: 'Butterfly Valve',
    code: 'API 609 / EN 593',
    icon: 'diamond',
    image: '/images/valves/butterfly-valve.webp',
    alt: 'Industrial flanged gearbox-operated butterfly valve',
    desc: 'Concentric, double-offset, and triple-offset quarter-turn disc valves for large-diameter isolation and process throttling.',
    count: 160,
    featured: false,
  },
  {
    slug: 'globe-valve',
    name: 'Globe Valve',
    code: 'BS 1873 / API 623',
    icon: 'hexagon',
    image: '/images/valves/globe-valve.webp',
    alt: 'Flanged industrial cast steel throttling globe valve',
    desc: 'Linear throttling valve with Stellite-hardfaced plug and seat or bellows seal for steam and thermal oil duty.',
    count: 140,
    featured: false,
  },
  {
    slug: 'check-valve',
    name: 'Check Valve',
    code: 'API 594 / BS 1868',
    icon: 'arrow',
    image: '/images/valves/check-valve.webp',
    alt: 'Industrial flanged swing and dual-plate check valve',
    desc: 'Swing, dual-plate, and axial spring-assisted non-return valves protecting pumps and compressors from flow reversal.',
    count: 120,
    featured: false,
  },
  {
    slug: 'needle-valve',
    name: 'Needle Valve',
    code: 'ASME B16.34 / MSS SP-99',
    icon: 'needle',
    image: '/images/valves/needle-valve.webp',
    alt: 'Stainless steel 316 high-pressure instrumentation needle valve',
    desc: 'Fine-threaded stem instrumentation valves for accurate micro-flow metering and high-pressure manifold isolation.',
    count: 96,
    featured: false,
  },
  {
    slug: 'plug-valve',
    name: 'Plug Valve',
    code: 'API 599 / API 6D',
    icon: 'plug',
    image: '/images/valves/plug-valve.webp',
    alt: 'Industrial flanged steel lubricated plug valve',
    desc: 'Quarter-turn lubricated and PTFE-sleeved plug valves for slurry, sour gas, and multi-port diverting service.',
    count: 84,
    featured: false,
  },
  {
    slug: 'diaphragm-valve',
    name: 'Diaphragm Valve',
    code: 'EN 13397 / 3-A',
    icon: 'dome',
    image: '/images/valves/diaphragm-valve.webp',
    alt: 'Industrial flanged weir-type lined diaphragm valve',
    desc: 'Weir and straight-through elastomer or PTFE-diaphragm valves for corrosive chemicals and hygienic CIP/SIP loops.',
    count: 72,
    featured: false,
  },
  {
    slug: 'relief-valve',
    name: 'Safety Relief Valve',
    code: 'ASME Sec VIII / API 526',
    icon: 'shield',
    image: '/images/valves/relief-valve.webp',
    alt: 'Flanged spring-loaded ASME industrial safety pressure relief valve',
    desc: 'Spring-loaded and pilot-operated pressure relief valves protecting vessels and piping against overpressure events.',
    count: 64,
    featured: false,
  },
  {
    slug: 'control-valve',
    name: 'Control Valve',
    code: 'IEC 60534 / FCI 70-2',
    icon: 'sliders',
    image: '/images/valves/control-valve.webp',
    alt: 'Pneumatic actuated industrial globe control valve with positioner',
    desc: 'Automated globe and rotary modulating control valves with anti-cavitation cages and smart 4-20mA/HART positioners.',
    count: 110,
    featured: false,
  },
  {
    slug: 'solenoid-valve',
    name: 'Solenoid Valve',
    code: 'ISO 15848 / IP65-ATEX',
    icon: 'bolt',
    image: '/images/valves/solenoid-valve.webp',
    alt: 'Industrial stainless steel 2-way solenoid shutoff valve',
    desc: 'Direct-acting and pilot-operated electromechanical shutoff valves for automated pneumatic and process skids.',
    count: 88,
    featured: false,
  },
] as const;

export interface BlueOceanSkuItem {
  sku: string;
  categorySlug: string;
  attributeSlug: string;
  nameKey: 'sku1' | 'sku2' | 'sku3';
  image: string;
  sizeRange: string;
  pressureClass: string;
  tempRange: string;
  material: string;
  standards: readonly string[];
}

export const BLUE_OCEAN_SKUS: readonly BlueOceanSkuItem[] = [
  {
    sku: 'HV-SD-CBV600',
    categorySlug: 'super-duplex-cryogenic-valve',
    attributeSlug: 'pneumatic-flanged-super-duplex-f53-class600',
    nameKey: 'sku1',
    image: '/images/valves/cryogenic-ball-valve.webp',
    sizeRange: 'DN50 – DN400 (2" – 16")',
    pressureClass: 'ASME Class 300 / 600 / 900',
    tempRange: '-50°C to +250°C (F53/F55) / -196°C (316L Cryo)',
    material: 'ASTM A182 F53/F55 Super Duplex · F316L Cryogenic',
    standards: ['API 6D', 'BS 6364', 'ISO 15848-1 Class AH', 'NACE MR0175'],
  },
  {
    sku: 'HV-SD-CGV900',
    categorySlug: 'super-duplex-cryogenic-valve',
    attributeSlug: 'manual-flanged-super-duplex-f53-class900',
    nameKey: 'sku2',
    image: '/images/valves/cryogenic-gate-valve.webp',
    sizeRange: 'DN50 – DN600 (2" – 24")',
    pressureClass: 'ASME Class 300 / 600 / 900 / 1500',
    tempRange: '-196°C to +200°C (BS 6364 316L) / -50°C to +250°C (F55)',
    material: 'ASTM A351 CF8M / A182 F55 Super Duplex + Stellite 6',
    standards: ['API 600', 'BS 6364', 'ISO 28921-1', 'ASME B16.34'],
  },
  {
    sku: 'HV-H2-HPBV1500',
    categorySlug: 'super-duplex-cryogenic-valve',
    attributeSlug: 'electric-butt-weld-316l-class1500',
    nameKey: 'sku3',
    image: '/images/valves/hydrogen-high-pressure-valve.webp',
    sizeRange: 'DN15 – DN150 (1/2" – 6")',
    pressureClass: 'ASME Class 900 / 1500 (Up to 250 bar)',
    tempRange: '-46°C to +260°C',
    material: 'Forged ASTM A182 F316L / F53 + HVOF Carbide Trim',
    standards: ['ASME B16.34', 'API 608', 'API 607', 'ISO 15848-1 Class AH'],
  },
] as const;

export const ACTUATIONS = [
  { slug: 'manual', name: 'Manual', label: 'Handwheel / Gearbox' },
  { slug: 'pneumatic', name: 'Pneumatic', label: 'Rack & Pinion / Scotch Yoke' },
  { slug: 'electric', name: 'Electric', label: 'Multi-Turn / Quarter-Turn Motor' },
  { slug: 'hydraulic', name: 'Hydraulic', label: 'High-Torque Fluid Actuated' },
] as const;

export const MATERIALS = [
  { slug: 'super-duplex-f53', name: 'Super Duplex F53 / F55 (UNS S32750)', short: 'F53/F55' },
  { slug: '316l', name: '316L Stainless Steel (Cryogenic)', short: '316L' },
  { slug: 'duplex', name: 'Duplex Stainless 2205', short: 'Duplex 2205' },
  { slug: 'wcb', name: 'Carbon Steel A216 WCB', short: 'WCB' },
  { slug: 'cf8m', name: 'Cast Stainless A351 CF8M', short: 'CF8M' },
  { slug: '304ss', name: '304 Stainless Steel', short: '304 SS' },
] as const;

export const CONNECTIONS = [
  { slug: 'flanged', name: 'Flanged RF/RTJ', standard: 'ASME B16.5 / EN 1092-1' },
  { slug: 'butt-weld', name: 'Butt Weld', standard: 'ASME B16.25' },
  { slug: 'socket-weld', name: 'Socket Weld', standard: 'ASME B16.11' },
  { slug: 'threaded', name: 'Threaded', standard: 'NPT / BSP' },
  { slug: 'wafer', name: 'Wafer / Lug', standard: 'API 609 / EN 593' },
] as const;

export const PRESSURES = [
  { slug: 'pn16', name: 'PN16', bar: 16 },
  { slug: 'pn40', name: 'PN40', bar: 40 },
  { slug: 'class150', name: 'Class 150', bar: 20 },
  { slug: 'class300', name: 'Class 300', bar: 51 },
  { slug: 'class600', name: 'Class 600', bar: 103 },
  { slug: 'class900', name: 'Class 900', bar: 155 },
  { slug: 'class1500', name: 'Class 1500', bar: 258 },
] as const;

export const INDUSTRIES = [
  {
    slug: 'hydrogen-ccus',
    name: 'Hydrogen & CCUS Cryogenic',
    tagline: 'Super Duplex F53/F55 & 316L Isolation Valves for H2 & Supercritical CO2',
    img: '/images/industries/industry-hydrogen-ccus.webp',
    alt: 'Green hydrogen electrolysis and industrial stainless steel gas manifold piping skid',
    color: '#0284c7',
    specs: ['BS 6364', 'ISO 15848-1 AH', 'API 6D', 'NACE MR0175'],
  },
  {
    slug: 'oil-gas',
    name: 'Oil & Gas',
    tagline: 'API-Rated Valves for Upstream, Midstream & Downstream Pipelines',
    img: '/images/industries/industry-oil-gas.webp',
    alt: 'Oil and natural gas pipeline pressure regulation manifold with industrial valves',
    color: '#b45309',
    specs: ['API 6D', 'API 600', 'API 623', 'NACE MR0175'],
  },
  {
    slug: 'chemical',
    name: 'Chemical & Petrochemical',
    tagline: 'Corrosion-Resistant & Low-Emission Valves for Aggressive Media',
    img: '/images/industries/industry-chemical.webp',
    alt: 'Petrochemical plant process piping columns and corrosion-resistant industrial valves',
    color: '#0e7490',
    specs: ['ISO 15848-1', 'PTFE/PFA Lined', 'API 607 Fire-Safe'],
  },
  {
    slug: 'water-treatment',
    name: 'Water & Wastewater',
    tagline: 'Reliable Flow Control for Municipal, Desalination & Industrial Water',
    img: '/images/industries/industry-water.webp',
    alt: 'Industrial municipal water treatment facility pipeline and pumping manifold',
    color: '#1d4ed8',
    specs: ['EN 593', 'AWWA C504', 'Duplex Seawater'],
  },
  {
    slug: 'power-generation',
    name: 'Power Generation',
    tagline: 'High-Pressure High-Temperature Valves for Steam & Combined Cycle Plants',
    img: '/images/industries/industry-power.webp',
    alt: 'Thermal power station high-pressure steam turbine and piping assembly',
    color: '#7c3aed',
    specs: ['ASME Class 900-2500', 'Pressure-Seal Bonnet', 'ASME B16.34'],
  },
  {
    slug: 'pharmaceutical',
    name: 'Pharmaceutical & Sanitary',
    tagline: 'Drainable 316L Diaphragm & Sanitary Valves for CIP/SIP Loops',
    img: '/images/industries/industry-pharma.webp',
    alt: 'Sanitary 316L stainless steel pharmaceutical cleanroom piping and aseptic valves',
    color: '#059669',
    specs: ['3-A Sanitary', 'EHEDG', 'EN 10204 3.1'],
  },
  {
    slug: 'marine',
    name: 'Marine & Offshore',
    tagline: 'Duplex & Super Duplex Valves for Seawater & FPSO Topsides',
    img: '/images/industries/industry-marine.webp',
    alt: 'Offshore FPSO oil and gas production deck seawater and process piping',
    color: '#0f766e',
    specs: ['Super Duplex F53/F55', 'NORSOK M-650', 'API 609'],
  },
] as const;

export const ENGINEERING_STANDARDS = [
  { name: 'ASME B16.34', desc: 'Flanged, Threaded & Welding End Valve Pressure-Temp Ratings', code: 'Class 150–2500' },
  { name: 'API 6D / API 600', desc: 'Pipeline Ball Valves & Bolted Bonnet Steel Gate Valves', code: 'DN15–DN1200' },
  { name: 'BS 6364 / ISO 28921-1', desc: 'Extended-Bonnet Cryogenic Isolation Valve Design & Cold Testing', code: 'Down to -196°C' },
  { name: 'ISO 15848-1 Class AH', desc: 'Helium Mass Spectrometer Fugitive Emission Stem Qualification', code: 'H2 / CO2 Tightness' },
  { name: 'NACE MR0175 / ISO 15156', desc: 'H2S Sour Service & Chloride Stress Cracking Metallurgy Compliance', code: 'F53 / F55 / 316L' },
  { name: 'EN 10204 3.1 MTC', desc: 'Full Heat-Number Material Traceability & PMI Verification', code: 'FAT / Witness Test' },
] as const;

export const ENGINEERING_METRICS = [
  { value: 12, suffix: '', labelKey: 'families', separator: '' },
  { value: 2500, suffix: '', labelKey: 'maxClass', separator: ',' },
  { value: 196, suffix: '°C', prefix: '-', labelKey: 'minTemp', separator: '' },
  { value: 100, suffix: '%', labelKey: 'tested', separator: '' },
] as const;

export type BaseType = (typeof BASE_TYPES)[number];
export type Industry = (typeof INDUSTRIES)[number];

// ============================================================
// SEO Attribute Combo Engine
// Supports multi-hyphen attribute slugs such as "super-duplex-f53", "butt-weld"
// ============================================================

export interface ParsedAttribute {
  type: 'actuation' | 'material' | 'connection' | 'pressure';
  slug: string;
  name: string;
  detail?: string;
}

const ALL_ATTRIBUTES: Record<string, ParsedAttribute> = {};
for (const a of ACTUATIONS) {
  ALL_ATTRIBUTES[a.slug] = { type: 'actuation', slug: a.slug, name: a.name, detail: a.label };
}
for (const m of MATERIALS) {
  ALL_ATTRIBUTES[m.slug] = { type: 'material', slug: m.slug, name: m.name, detail: m.short };
}
for (const c of CONNECTIONS) {
  ALL_ATTRIBUTES[c.slug] = { type: 'connection', slug: c.slug, name: c.name, detail: c.standard };
}
for (const p of PRESSURES) {
  ALL_ATTRIBUTES[p.slug] = { type: 'pressure', slug: p.slug, name: p.name, detail: `${p.bar} bar` };
}

const KNOWN_ATTR_SLUGS = Object.keys(ALL_ATTRIBUTES).sort((a, b) => b.length - a.length);

/** Parse a composite attribute slug into typed attribute parts (supports hyphenated slugs). */
export function parseAttributeSlug(slug: string): ParsedAttribute[] {
  const found: ParsedAttribute[] = [];
  let rest = slug;
  while (rest.length > 0) {
    let matched = false;
    for (const candidate of KNOWN_ATTR_SLUGS) {
      if (rest === candidate || rest.startsWith(`${candidate}-`)) {
        found.push(ALL_ATTRIBUTES[candidate]);
        rest = rest.slice(candidate.length).replace(/^-/, '');
        matched = true;
        break;
      }
    }
    if (!matched) {
      const nextDash = rest.indexOf('-');
      if (nextDash === -1) break;
      rest = rest.slice(nextDash + 1);
    }
  }
  return found;
}

export function getAttribute(slug: string): ParsedAttribute | undefined {
  return ALL_ATTRIBUTES[slug];
}

export function findActuation(attrs: ParsedAttribute[]): ParsedAttribute | undefined {
  return attrs.find((a) => a.type === 'actuation');
}
export function findMaterial(attrs: ParsedAttribute[]): ParsedAttribute | undefined {
  return attrs.find((a) => a.type === 'material');
}
export function findConnection(attrs: ParsedAttribute[]): ParsedAttribute | undefined {
  return attrs.find((a) => a.type === 'connection');
}
export function findPressure(attrs: ParsedAttribute[]): ParsedAttribute | undefined {
  return attrs.find((a) => a.type === 'pressure');
}

export function buildComboTitle(valveName: string, attrs: ParsedAttribute[]): string {
  const names = attrs.map((a) => a.name);
  return `${names.join(' ')} ${valveName}`;
}

export interface SeoComboEntry {
  category: string;
  attribute: string;
}

/** Generate all static SEO combo routes including blue-ocean cryogenic & H2 CCUS SKUs */
export function generateAllSeoCombos(): SeoComboEntry[] {
  const entries: SeoComboEntry[] = [];
  const seen = new Set<string>();
  const pushUnique = (category: string, attribute: string) => {
    const k = `${category}/${attribute}`;
    if (!seen.has(k)) {
      seen.add(k);
      entries.push({ category, attribute });
    }
  };

  // Blue-ocean SKU exact combo routes
  for (const sku of BLUE_OCEAN_SKUS) {
    pushUnique(sku.categorySlug, sku.attributeSlug);
  }

  for (const valve of BASE_TYPES) {
    for (const a of ACTUATIONS) pushUnique(valve.slug, a.slug);
    for (const m of MATERIALS) pushUnique(valve.slug, m.slug);
    for (const c of CONNECTIONS) pushUnique(valve.slug, c.slug);
    for (const p of PRESSURES) pushUnique(valve.slug, p.slug);
  }

  const highValueCombos = [
    ['pneumatic', 'flanged', '316l'],
    ['pneumatic', 'flanged', 'super-duplex-f53', 'class600'],
    ['manual', 'flanged', 'super-duplex-f53', 'class900'],
    ['electric', 'butt-weld', '316l', 'class1500'],
    ['electric', 'flanged', 'wcb'],
    ['manual', 'flanged', 'duplex', 'class300'],
    ['pneumatic', 'flanged', '316l', 'pn16'],
    ['electric', 'flanged', 'cf8m', 'class300'],
  ];

  for (const valve of BASE_TYPES.slice(0, 5)) {
    for (const combo of highValueCombos) {
      pushUnique(valve.slug, combo.join('-'));
    }
  }

  return entries;
}
