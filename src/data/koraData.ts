import ikoyiEnclaveImg from '../assets/images/ikoyi_enclave_1798141637575.jpg';
import lekkiHorizonImg from '../assets/images/lekki_horizon_1798141636380.jpg';
import victoriaWatersImg from '../assets/images/victoria_waters_1798141638254.jpg';
import maitamaCrestImg from '../assets/images/maitama_crest_1798141638895.jpg';
import koraHeroEstateImg from '../assets/images/kora_hero_estate_1798141638751.jpg';
import koraInteriorImg from '../assets/images/kora_interior_materiality_1798141638542.jpg';

export type UnitStatus = 'Available' | 'Reserved' | 'Sold Out';

export type DeliveryStatus =
  | 'Near Completion'
  | 'Under Construction'
  | 'Foundation & Substructure';

export type TitleType =
  | 'Certificate of Occupancy (C of O)'
  | "Governor's Consent"
  | 'Federal C of O';

export type UnitTypology =
  | '2-Bed Residence'
  | '3-Bed Residence'
  | '3-Bed Terrace'
  | '4-Bed Duplex'
  | '4-Bed Pavilion'
  | 'Penthouse';

export type FloorplanLevel =
  | 'Ground Floor'
  | 'First Floor'
  | 'Penthouse / Roof Terrace';

export interface EstateUnit {
  id: string;
  estateSlug: string;
  unitCode: string;
  typology: UnitTypology;
  floorLevel: string;
  floorNumber: number;
  areaSqm: number;
  bedrooms: number;
  bathrooms: number;
  orientation: string;
  priceNgn: number;
  status: UnitStatus;
  parkingBays: number;
  serviceChargeEstNgn: number;
}

export interface RoomDimension {
  name: string;
  dimensions: string;
  areaSqm: number;
  finish: string;
}

export interface SchematicRoom {
  label: string;
  dim: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: 'living' | 'private' | 'service' | 'terrace';
}

export interface FloorplanSpec {
  level: FloorplanLevel;
  headline: string;
  internalSqm: number;
  terraceSqm: number;
  ceilingHeightM: number;
  summary: string;
  rooms: RoomDimension[];
  specifications: string[];
  schematic: SchematicRoom[];
}

export interface ConstructionMilestone {
  id: string;
  phase: string;
  weightPct: number;
  completionPct: number;
  status: 'Certified' | 'In Progress' | 'Scheduled';
  dateLabel: string;
  note: string;
}

export interface ProximityMetric {
  landmark: string;
  category: string;
  distanceKm: string;
  driveTime: string;
}

export interface MasterplanPlot {
  region: 'Lagos' | 'Abuja';
  zoneLabel: string;
  plotCode: string;
  plotAreaSqm: number;
  coverageRatio: string;
  blocks: number;
  storeys: string;
  coordinates: { x: number; y: number; w: number; h: number };
}

export interface Development {
  slug: string;
  name: string;
  shortName: string;
  district: 'Ikoyi' | 'Lekki Phase 1' | 'Victoria Island' | 'Maitama';
  city: 'Lagos' | 'Abuja';
  address: string;
  titleType: TitleType;
  titleRef: string;
  handover: string;
  deliveryStatus: DeliveryStatus;
  priceMinNgn: number;
  priceMaxNgn: number;
  projectedYieldPct: number;
  projectedAppreciationPct: number;
  image: string;
  architect: string;
  summary: string;
  thesis: string;
  escrowBank: string;
  totalGdvNgn: number;
  units: EstateUnit[];
  floorplans: FloorplanSpec[];
  milestones: ConstructionMilestone[];
  neighborhood: ProximityMetric[];
  infrastructure: string[];
  masterplan: MasterplanPlot;
}

export const HERO_MEDIA = {
  courtyard: koraHeroEstateImg,
  interior: koraInteriorImg,
};

export const CAPITAL_KPIS = [
  {
    value: '₦148B+',
    label: 'GDV Delivered',
    context: 'Cumulative across Lagos & Abuja since 2016',
  },
  {
    value: '100%',
    label: 'Title Verified',
    context: 'Independent legal audit prior to capital call',
  },
  {
    value: '4',
    label: 'Active Sites',
    context: '24 released off-plan residences in current tranche',
  },
  {
    value: '98.4%',
    label: 'On-Time Handover',
    context: 'Measured against original SPA completion schedule',
  },
];

export const EXECUTIVE_THESIS = [
  {
    number: '01',
    title: 'Perfected Statutory Title',
    description:
      'Every parcel enters construction only after full Certificate of Occupancy, Governor’s Consent, or Federal C of O verification. Buyers receive a complete legal search pack signed by external counsel before initial deposit.',
  },
  {
    number: '02',
    title: 'Escrow-Ringfenced Construction',
    description:
      'Buyer tranche payments sit in project-specific Tier-1 bank escrow accounts. Drawdowns are strictly gated behind independent Quantity Surveyor certification of completed structural milestones.',
  },
  {
    number: '03',
    title: 'Hard-Currency Yield Architecture',
    description:
      'Located exclusively in embassy, multinational, and waterfront micro-markets where executive leasing supports resilient rental yields and long-term capital preservation across currency cycles.',
  },
];

export const DEVELOPMENTS: Development[] = [
  {
    slug: 'ikoyi-enclave',
    name: 'The Ikoyi Enclave',
    shortName: 'Ikoyi Enclave',
    district: 'Ikoyi',
    city: 'Lagos',
    address: '14 Bourdillon Close, Old Ikoyi, Lagos',
    titleType: 'Certificate of Occupancy (C of O)',
    titleRef: 'LAG/IKY/CO-48219',
    handover: 'Q4 2027',
    deliveryStatus: 'Under Construction',
    priceMinNgn: 285_000_000,
    priceMaxNgn: 540_000_000,
    projectedYieldPct: 9.8,
    projectedAppreciationPct: 18.5,
    image: ikoyiEnclaveImg,
    architect: ' Studio Adebayo & Partners',
    summary:
      'A low-density courtyard estate of honed limestone residences framed by cantilevered concrete terraces, dark bronze louvres, and a 25-metre reflective lap pool inside Old Ikoyi.',
    thesis:
      'Old Ikoyi remains Lagos’s deepest store of institutional residential equity, constrained by low-rise zoning and diplomatic demand.',
    escrowBank: 'Stanbic IBTC Trustees',
    totalGdvNgn: 42_000_000_000,
    masterplan: {
      region: 'Lagos',
      zoneLabel: 'North-West Courtyard Precinct',
      plotCode: 'PLT-IKY-01',
      plotAreaSqm: 4850,
      coverageRatio: '38%',
      blocks: 2,
      storeys: 'G + 4',
      coordinates: { x: 80, y: 78, w: 230, h: 155 },
    },
    units: [
      {
        id: 'iky-a101',
        estateSlug: 'ikoyi-enclave',
        unitCode: 'IKY-A101',
        typology: '3-Bed Residence',
        floorLevel: 'Ground Floor',
        floorNumber: 0,
        areaSqm: 238,
        bedrooms: 3,
        bathrooms: 3.5,
        orientation: 'South Courtyard',
        priceNgn: 285_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 4_200_000,
      },
      {
        id: 'iky-a102',
        estateSlug: 'ikoyi-enclave',
        unitCode: 'IKY-A102',
        typology: '3-Bed Residence',
        floorLevel: 'Ground Floor',
        floorNumber: 0,
        areaSqm: 244,
        bedrooms: 3,
        bathrooms: 3.5,
        orientation: 'Pool Garden West',
        priceNgn: 298_000_000,
        status: 'Reserved',
        parkingBays: 2,
        serviceChargeEstNgn: 4_350_000,
      },
      {
        id: 'iky-b201',
        estateSlug: 'ikoyi-enclave',
        unitCode: 'IKY-B201',
        typology: '3-Bed Residence',
        floorLevel: 'First Floor',
        floorNumber: 1,
        areaSqm: 256,
        bedrooms: 3,
        bathrooms: 4,
        orientation: 'East Canopy',
        priceNgn: 325_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 4_500_000,
      },
      {
        id: 'iky-b202',
        estateSlug: 'ikoyi-enclave',
        unitCode: 'IKY-B202',
        typology: '4-Bed Duplex',
        floorLevel: 'First Floor',
        floorNumber: 1,
        areaSqm: 318,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'South-West Pool',
        priceNgn: 410_000_000,
        status: 'Available',
        parkingBays: 3,
        serviceChargeEstNgn: 5_600_000,
      },
      {
        id: 'iky-b301',
        estateSlug: 'ikoyi-enclave',
        unitCode: 'IKY-B301',
        typology: '4-Bed Duplex',
        floorLevel: 'Second Floor',
        floorNumber: 2,
        areaSqm: 324,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'Lagoon Vista',
        priceNgn: 438_000_000,
        status: 'Sold Out',
        parkingBays: 3,
        serviceChargeEstNgn: 5_750_000,
      },
      {
        id: 'iky-ph01',
        estateSlug: 'ikoyi-enclave',
        unitCode: 'IKY-PH01',
        typology: 'Penthouse',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 4,
        areaSqm: 412,
        bedrooms: 4,
        bathrooms: 5.5,
        orientation: '360° Old Ikoyi',
        priceNgn: 540_000_000,
        status: 'Available',
        parkingBays: 3,
        serviceChargeEstNgn: 7_100_000,
      },
    ],
    floorplans: [
      {
        level: 'Ground Floor',
        headline: 'Garden-Level Courtyard Residence',
        internalSqm: 196,
        terraceSqm: 42,
        ceilingHeightM: 3.4,
        summary:
          'Direct step-out access to the landscaped lap pool terrace with cross-ventilated living pavilions, acoustic triple-glazing, and discrete service entry.',
        rooms: [
          { name: 'Primary Living & Dining', dimensions: '9.4 × 5.2 m', areaSqm: 48.9, finish: 'Honed Italian Travertine' },
          { name: 'Show & Prep Kitchen', dimensions: '5.1 × 3.8 m', areaSqm: 19.4, finish: 'Walnut Veneer & Sintered Stone' },
          { name: 'Principal Suite', dimensions: '5.6 × 4.4 m', areaSqm: 24.6, finish: 'Engineered White Oak' },
          { name: 'Bedroom II (En-suite)', dimensions: '4.2 × 3.9 m', areaSqm: 16.4, finish: 'Engineered White Oak' },
          { name: 'Shaded Courtyard Loggia', dimensions: '10.5 × 4.0 m', areaSqm: 42.0, finish: 'Flamed Granite Pavers' },
        ],
        specifications: [
          'Bronze-anodised aluminium thermal-break sliding doors',
          'Concealed VRF multi-zone climate control',
          'Private staff quarters with independent stair core',
          'Smart biometric lockset and intercom access',
        ],
        schematic: [
          { label: 'Living & Dining', dim: '9.4 × 5.2m', x: 20, y: 20, w: 220, h: 120, tone: 'living' },
          { label: 'Kitchen', dim: '5.1 × 3.8m', x: 248, y: 20, w: 122, h: 80, tone: 'service' },
          { label: 'Staff / Utility', dim: '4.2 × 2.8m', x: 248, y: 108, w: 122, h: 62, tone: 'service' },
          { label: 'Principal Suite', dim: '5.6 × 4.4m', x: 20, y: 148, w: 150, h: 92, tone: 'private' },
          { label: 'Suite II', dim: '4.2 × 3.9m', x: 178, y: 148, w: 100, h: 92, tone: 'private' },
          { label: 'Bath / Hall', dim: '3.6 × 3.0m', x: 286, y: 178, w: 84, h: 62, tone: 'service' },
          { label: 'Courtyard Loggia Terrace', dim: '10.5 × 4.0m', x: 20, y: 248, w: 350, h: 42, tone: 'terrace' },
        ],
      },
      {
        level: 'First Floor',
        headline: 'Elevated Canopy Duplex Layout',
        internalSqm: 264,
        terraceSqm: 54,
        ceilingHeightM: 3.3,
        summary:
          'Corner orientation designed for uninterrupted trade-wind airflow and treetop sightlines, separating formal entertaining from private upper bedroom suites.',
        rooms: [
          { name: 'Double-Volume Salon', dimensions: '10.2 × 5.8 m', areaSqm: 59.2, finish: 'Honed Travertine Slab' },
          { name: 'Family Library Lounge', dimensions: '4.8 × 4.2 m', areaSqm: 20.2, finish: 'Acoustic Timber Slats' },
          { name: 'Principal Suite', dimensions: '6.2 × 4.6 m', areaSqm: 28.5, finish: 'Smoked Oak Parquet' },
          { name: 'Bedrooms II – IV', dimensions: 'Avg. 4.3 × 3.9 m', areaSqm: 50.4, finish: 'Engineered White Oak' },
          { name: 'Wrap-Around Verandah', dimensions: '13.5 × 4.0 m', areaSqm: 54.0, finish: 'Teak Decking & Brass Rail' },
        ],
        specifications: [
          'Double-height recessed curtain pelmets with motorized wiring',
          'Miele integrated induction, steam oven, and wine chiller',
          'Dedicated 3-phase inverter backup rack inside utility closet',
          'Acoustic mineral-wool slab insulation between floor plates',
        ],
        schematic: [
          { label: 'Double-Volume Salon', dim: '10.2 × 5.8m', x: 20, y: 20, w: 230, h: 128, tone: 'living' },
          { label: 'Library', dim: '4.8 × 4.2m', x: 258, y: 20, w: 112, h: 74, tone: 'living' },
          { label: 'Show Kitchen', dim: '5.0 × 3.4m', x: 258, y: 102, w: 112, h: 66, tone: 'service' },
          { label: 'Principal Suite', dim: '6.2 × 4.6m', x: 20, y: 156, w: 145, h: 84, tone: 'private' },
          { label: 'Suite II', dim: '4.3 × 3.9m', x: 173, y: 156, w: 94, h: 84, tone: 'private' },
          { label: 'Suite III', dim: '4.2 × 3.8m', x: 275, y: 176, w: 95, h: 64, tone: 'private' },
          { label: 'Canopy Verandah', dim: '13.5 × 4.0m', x: 20, y: 248, w: 350, h: 42, tone: 'terrace' },
        ],
      },
      {
        level: 'Penthouse / Roof Terrace',
        headline: 'Full-Floor Sky Residence & Plunge Terrace',
        internalSqm: 318,
        terraceSqm: 94,
        ceilingHeightM: 3.8,
        summary:
          'Private keyed lift arrival directly into a gallery foyer opening onto a wrap-around rooftop deck with sunken seating, outdoor dining pergola, and plunge pool.',
        rooms: [
          { name: 'Panoramic Great Room', dimensions: '11.4 × 6.2 m', areaSqm: 70.7, finish: 'Bookmatched Limestone' },
          { name: 'Primary Suite & Dressing Room', dimensions: '7.5 × 5.2 m', areaSqm: 39.0, finish: 'Smoked Walnut Parquet' },
          { name: 'Private Study', dimensions: '4.6 × 3.8 m', areaSqm: 17.5, finish: 'Woven Grasscloth & Oak' },
          { name: 'Chef Kitchen & Pantry', dimensions: '6.0 × 4.2 m', areaSqm: 25.2, finish: 'Brushed Brass & Quartzite' },
          { name: 'Sky Terrace & Plunge Pool', dimensions: '18.8 × 5.0 m', areaSqm: 94.0, finish: 'Basalt Stone & Pergola' },
        ],
        specifications: [
          'Keyed private passenger elevator with service lift separation',
          'Structural slab allowance for heated plunge pool & bar',
          'Solar-integrated pergola canopy delivering 6kW offset',
          'Bespoke brushed antique brass architectural hardware',
        ],
        schematic: [
          { label: 'Roof Terrace & Plunge Pool', dim: '18.8 × 5.0m', x: 20, y: 20, w: 350, h: 68, tone: 'terrace' },
          { label: 'Panoramic Great Room', dim: '11.4 × 6.2m', x: 20, y: 96, w: 220, h: 108, tone: 'living' },
          { label: 'Chef Kitchen', dim: '6.0 × 4.2m', x: 248, y: 96, w: 122, h: 72, tone: 'service' },
          { label: 'Private Study', dim: '4.6 × 3.8m', x: 248, y: 176, w: 122, h: 52, tone: 'private' },
          { label: 'Principal Suite', dim: '7.5 × 5.2m', x: 20, y: 212, w: 156, h: 78, tone: 'private' },
          { label: 'Guest Suites', dim: '8.4 × 4.0m', x: 184, y: 236, w: 186, h: 54, tone: 'private' },
        ],
      },
    ],
    milestones: [
      { id: 'iky-m1', phase: 'Geotechnical Survey & CFA Piling', weightPct: 18, completionPct: 100, status: 'Certified', dateLabel: 'Mar 2025', note: 'Load-tested to 1.5x design capacity; signed off by LASBCA.' },
      { id: 'iky-m2', phase: 'Substructure, Raft & Basement Services', weightPct: 17, completionPct: 100, status: 'Certified', dateLabel: 'Aug 2025', note: 'Waterproofed tanking membrane pressure-tested and certified.' },
      { id: 'iky-m3', phase: 'Reinforced Concrete Superstructure', weightPct: 25, completionPct: 86, status: 'In Progress', dateLabel: 'Q2 2026', note: 'Block A topped out; Block B slab pour completed at Level 3.' },
      { id: 'iky-m4', phase: 'Facade Limestone & Bronze Glazing', weightPct: 18, completionPct: 22, status: 'In Progress', dateLabel: 'Q4 2026', note: 'First limestone shipment cleared Tin Can port; dry-fix brackets underway.' },
      { id: 'iky-m5', phase: 'MEP, VRF, Fit-Out & Joinery', weightPct: 15, completionPct: 0, status: 'Scheduled', dateLabel: 'Q2 2027', note: 'Procurement locked for Mitsubishi VRF and European sanitaryware.' },
      { id: 'iky-m6', phase: 'Landscaping, Commissioning & Handover', weightPct: 7, completionPct: 0, status: 'Scheduled', dateLabel: 'Q4 2027', note: 'Snagging period and statutory completion certificate scheduled.' },
    ],
    neighborhood: [
      { landmark: 'Bourdillon / Banana Island Link', category: 'Connectivity', distanceKm: '1.8 km', driveTime: '5 min' },
      { landmark: 'Ikoyi Club 1938', category: 'Recreation', distanceKm: '2.1 km', driveTime: '7 min' },
      { landmark: 'British International School (VI)', category: 'Education', distanceKm: '5.4 km', driveTime: '14 min' },
      { landmark: 'Lagoon Hospital Ikoyi', category: 'Healthcare', distanceKm: '1.6 km', driveTime: '6 min' },
      { landmark: 'Murtala Muhammed Intl Airport', category: 'Aviation', distanceKm: '28.5 km', driveTime: '48 min' },
    ],
    infrastructure: [
      '24/7 hybrid diesel-solar microgrid with automated ATS changeover',
      'Industrial reverse-osmosis water treatment & pressurized circulation',
      'Redundant dual-ISP fibre-to-the-home conduit across every suite',
      'Dedicated EV charging spur provisioned at every underground bay',
      '24-hour perimeter radar, license-plate gate control & concierge desk',
    ],
  },
  {
    slug: 'lekki-horizon',
    name: 'Lekki Horizon Pavilions',
    shortName: 'Lekki Horizon',
    district: 'Lekki Phase 1',
    city: 'Lagos',
    address: '8 Admiralty Sanctuary Road, Lekki Phase 1, Lagos',
    titleType: "Governor's Consent",
    titleRef: 'LAG/LEK/GC-90341',
    handover: 'Q2 2026',
    deliveryStatus: 'Near Completion',
    priceMinNgn: 165_000_000,
    priceMaxNgn: 245_000_000,
    projectedYieldPct: 11.4,
    projectedAppreciationPct: 21.0,
    image: lekkiHorizonImg,
    architect: 'Kora Design Workshop',
    summary:
      'Minimalist coastal pavilion townhouses with crisp alabaster render, deep cedar timber soffits, black steel glazing, and shaded sandy courtyard gardens designed for high-yield executive letting.',
    thesis:
      'Positioned steps from the Lekki–Ikoyi Link Bridge corridor, capturing rapid diaspora short-let and senior tech-sector leasing demand with earliest handover.',
    escrowBank: 'Access Bank Private Trust',
    totalGdvNgn: 26_500_000_000,
    masterplan: {
      region: 'Lagos',
      zoneLabel: 'East Coastal Garden Strip',
      plotCode: 'PLT-LKH-02',
      plotAreaSqm: 3600,
      coverageRatio: '44%',
      blocks: 3,
      storeys: 'G + 2',
      coordinates: { x: 350, y: 120, w: 210, h: 135 },
    },
    units: [
      {
        id: 'lkh-p101',
        estateSlug: 'lekki-horizon',
        unitCode: 'LKH-P101',
        typology: '3-Bed Terrace',
        floorLevel: 'Ground Floor',
        floorNumber: 0,
        areaSqm: 178,
        bedrooms: 3,
        bathrooms: 3.5,
        orientation: 'Frangipani Court',
        priceNgn: 165_000_000,
        status: 'Sold Out',
        parkingBays: 2,
        serviceChargeEstNgn: 2_650_000,
      },
      {
        id: 'lkh-p102',
        estateSlug: 'lekki-horizon',
        unitCode: 'LKH-P102',
        typology: '3-Bed Terrace',
        floorLevel: 'Ground Floor',
        floorNumber: 0,
        areaSqm: 182,
        bedrooms: 3,
        bathrooms: 3.5,
        orientation: 'East Morning Light',
        priceNgn: 174_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 2_750_000,
      },
      {
        id: 'lkh-p201',
        estateSlug: 'lekki-horizon',
        unitCode: 'LKH-P201',
        typology: '4-Bed Pavilion',
        floorLevel: 'First Floor',
        floorNumber: 1,
        areaSqm: 216,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'South Courtyard',
        priceNgn: 205_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 3_100_000,
      },
      {
        id: 'lkh-p202',
        estateSlug: 'lekki-horizon',
        unitCode: 'LKH-P202',
        typology: '4-Bed Pavilion',
        floorLevel: 'First Floor',
        floorNumber: 1,
        areaSqm: 222,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'Corner Garden',
        priceNgn: 218_000_000,
        status: 'Reserved',
        parkingBays: 2,
        serviceChargeEstNgn: 3_200_000,
      },
      {
        id: 'lkh-p301',
        estateSlug: 'lekki-horizon',
        unitCode: 'LKH-P301',
        typology: '4-Bed Pavilion',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 2,
        areaSqm: 238,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'Coastal Breeze West',
        priceNgn: 232_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 3_350_000,
      },
      {
        id: 'lkh-p302',
        estateSlug: 'lekki-horizon',
        unitCode: 'LKH-P302',
        typology: 'Penthouse',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 2,
        areaSqm: 254,
        bedrooms: 4,
        bathrooms: 5,
        orientation: 'End-Plot Horizon',
        priceNgn: 245_000_000,
        status: 'Available',
        parkingBays: 3,
        serviceChargeEstNgn: 3_550_000,
      },
    ],
    floorplans: [
      {
        level: 'Ground Floor',
        headline: 'Open Courtyard Entry & Living Pavilion',
        internalSqm: 136,
        terraceSqm: 42,
        ceilingHeightM: 3.2,
        summary:
          'Seamless indoor-outdoor terrace framed by cedar soffits and native coastal planting, engineered for high natural light and passive cooling.',
        rooms: [
          { name: 'Open Living & Dining', dimensions: '8.2 × 4.9 m', areaSqm: 40.2, finish: 'Sandblasted Porcelain' },
          { name: 'Integrated Kitchen', dimensions: '4.5 × 3.2 m', areaSqm: 14.4, finish: 'Matte Lacquer & Quartz' },
          { name: 'Guest Suite', dimensions: '4.0 × 3.5 m', areaSqm: 14.0, finish: 'Warm Timber Vinyl Plank' },
          { name: 'Front & Rear Courts', dimensions: '10.5 × 4.0 m', areaSqm: 42.0, finish: 'Travertine Stepping Stones' },
        ],
        specifications: [
          'Thermally broken black steel-look aluminium sliders',
          'Cedar tongue-and-groove exterior overhang soffits',
          'Elevated flood-resilient finished floor level (+1.2m above datum)',
          'Pre-wired inverter solar roof array junction box',
        ],
        schematic: [
          { label: 'Front Garden Court', dim: '10.5 × 2.0m', x: 20, y: 20, w: 350, h: 36, tone: 'terrace' },
          { label: 'Living & Dining Pavilion', dim: '8.2 × 4.9m', x: 20, y: 64, w: 228, h: 120, tone: 'living' },
          { label: 'Kitchen', dim: '4.5 × 3.2m', x: 256, y: 64, w: 114, h: 74, tone: 'service' },
          { label: 'Utility', dim: '3.0 × 2.4m', x: 256, y: 146, w: 114, h: 38, tone: 'service' },
          { label: 'Guest Suite', dim: '4.0 × 3.5m', x: 20, y: 192, w: 148, h: 58, tone: 'private' },
          { label: 'Stair / Entry Hall', dim: '4.8 × 3.2m', x: 176, y: 192, w: 194, h: 58, tone: 'service' },
          { label: 'Rear Coastal Terrace', dim: '10.5 × 2.0m', x: 20, y: 258, w: 350, h: 32, tone: 'terrace' },
        ],
      },
      {
        level: 'First Floor',
        headline: 'Three-Suite Family Sanctuary',
        internalSqm: 168,
        terraceSqm: 28,
        ceilingHeightM: 3.1,
        summary:
          'Private bedroom floor buffered from living areas by a central study landing, each room opening onto shaded louvered balconies.',
        rooms: [
          { name: 'Principal Bedroom', dimensions: '5.4 × 4.4 m', areaSqm: 23.8, finish: 'Brushed Oak Engineered' },
          { name: 'Bedroom II', dimensions: '4.1 × 3.8 m', areaSqm: 15.6, finish: 'Brushed Oak Engineered' },
          { name: 'Bedroom III', dimensions: '4.0 × 3.6 m', areaSqm: 14.4, finish: 'Brushed Oak Engineered' },
          { name: 'Upper Study Landing', dimensions: '3.6 × 3.0 m', areaSqm: 10.8, finish: 'Acoustic Plaster' },
          { name: 'Twin Balcony Loggias', dimensions: '7.0 × 4.0 m', areaSqm: 28.0, finish: 'Composite Timber Deck' },
        ],
        specifications: [
          'Rain-shower enclosures with brushed gunmetal fixtures',
          'Full-height floor-to-ceiling wardrobe joinery included',
          'Split inverter AC units installed across all suites',
          'Cat-6 Ethernet drops inside study and principal suite',
        ],
        schematic: [
          { label: 'Principal Suite', dim: '5.4 × 4.4m', x: 20, y: 20, w: 185, h: 120, tone: 'private' },
          { label: 'Walk-in / Bath', dim: '4.2 × 3.6m', x: 213, y: 20, w: 157, h: 72, tone: 'service' },
          { label: 'Study Landing', dim: '3.6 × 3.0m', x: 213, y: 100, w: 157, h: 66, tone: 'living' },
          { label: 'Suite II', dim: '4.1 × 3.8m', x: 20, y: 148, w: 168, h: 98, tone: 'private' },
          { label: 'Suite III', dim: '4.0 × 3.6m', x: 196, y: 174, w: 174, h: 72, tone: 'private' },
          { label: 'Balcony Loggias', dim: '14.0 × 2.0m', x: 20, y: 254, w: 350, h: 36, tone: 'terrace' },
        ],
      },
      {
        level: 'Penthouse / Roof Terrace',
        headline: 'Rooftop Lounge & Entertaining Deck',
        internalSqm: 178,
        terraceSqm: 76,
        ceilingHeightM: 3.3,
        summary:
          'Top-level sky lounge featuring a louvered shade pergola, outdoor kitchenette counter, and coastal breeze views across Lekki Phase 1.',
        rooms: [
          { name: 'Sky Lounge Pavilion', dimensions: '6.8 × 4.5 m', areaSqm: 30.6, finish: 'Porcelain Large-Format' },
          { name: 'Primary Penthouse Suite', dimensions: '5.6 × 4.6 m', areaSqm: 25.8, finish: 'Engineered Oak' },
          { name: 'Outdoor Dining Terrace', dimensions: '12.6 × 6.0 m', areaSqm: 76.0, finish: 'Non-slip Basalt Tile' },
        ],
        specifications: [
          'Powder-coated aluminium pergola louvers with drainage gutters',
          'Waterproofed rooftop slab with dual sump outlets',
          'Outdoor bar sink & gas BBQ plumbing pre-installed',
          'Low-glare warm recessed bollard & step lighting',
        ],
        schematic: [
          { label: 'Rooftop Entertaining Deck', dim: '12.6 × 6.0m', x: 20, y: 20, w: 350, h: 92, tone: 'terrace' },
          { label: 'Sky Lounge Pavilion', dim: '6.8 × 4.5m', x: 20, y: 120, w: 196, h: 108, tone: 'living' },
          { label: 'Bar / Pantry', dim: '3.8 × 3.2m', x: 224, y: 120, w: 146, h: 66, tone: 'service' },
          { label: 'Primary Suite', dim: '5.6 × 4.6m', x: 20, y: 236, w: 220, h: 54, tone: 'private' },
          { label: 'Bath / Store', dim: '4.2 × 3.0m', x: 248, y: 194, w: 122, h: 96, tone: 'service' },
        ],
      },
    ],
    milestones: [
      { id: 'lkh-m1', phase: 'Excavation & Strip Foundation', weightPct: 16, completionPct: 100, status: 'Certified', dateLabel: 'Oct 2024', note: 'Completed ahead of dry-season schedule.' },
      { id: 'lkh-m2', phase: 'Structural Frame & Roof Slabs', weightPct: 26, completionPct: 100, status: 'Certified', dateLabel: 'Apr 2025', note: 'All 3 pavilion blocks structurally certified.' },
      { id: 'lkh-m3', phase: 'Glazing, Cedar Soffits & Plaster', weightPct: 20, completionPct: 100, status: 'Certified', dateLabel: 'Sep 2025', note: 'External weather envelope sealed and tested.' },
      { id: 'lkh-m4', phase: 'Interior Fit-Out & Joinery', weightPct: 20, completionPct: 84, status: 'In Progress', dateLabel: 'Feb 2026', note: 'Kitchens and oak wardrobes installed in 4 of 6 units.' },
      { id: 'lkh-m5', phase: 'Hybrid Solar & Water Plant', weightPct: 10, completionPct: 68, status: 'In Progress', dateLabel: 'Apr 2026', note: 'Lithium bank racks mounted; commissioning underway.' },
      { id: 'lkh-m6', phase: 'Courtyard Landscaping & Handover', weightPct: 8, completionPct: 35, status: 'In Progress', dateLabel: 'Q2 2026', note: 'Frangipani specimens delivered; snagging opens April.' },
    ],
    neighborhood: [
      { landmark: 'Lekki–Ikoyi Link Bridge', category: 'Connectivity', distanceKm: '1.2 km', driveTime: '4 min' },
      { landmark: 'Admiralty Way Retail Corridor', category: 'Lifestyle', distanceKm: '0.9 km', driveTime: '3 min' },
      { landmark: 'Victoria Island Business Hub', category: 'Commerce', distanceKm: '6.8 km', driveTime: '16 min' },
      { landmark: 'Greensprings School (Lekki)', category: 'Education', distanceKm: '7.5 km', driveTime: '18 min' },
      { landmark: 'Evercare Hospital Lekki', category: 'Healthcare', distanceKm: '2.4 km', driveTime: '8 min' },
    ],
    infrastructure: [
      '20kVA dedicated hybrid solar-inverter system per pavilion block',
      'Elevated storm-water retention drains calibrated for coastal rains',
      'Automated gatehouse with visitor QR-code pre-clearance',
      'Centralized LPG piped gas manifold with leak-shutoff sensors',
      'Full fibre-optic backbone with dual underground telecom ducts',
    ],
  },
  {
    slug: 'victoria-waters',
    name: 'Victoria Waters',
    shortName: 'Victoria Waters',
    district: 'Victoria Island',
    city: 'Lagos',
    address: '2 Ozumba Mbadiwe Waterfront, Victoria Island, Lagos',
    titleType: 'Certificate of Occupancy (C of O)',
    titleRef: 'LAG/VI/CO-71504',
    handover: 'Q3 2027',
    deliveryStatus: 'Under Construction',
    priceMinNgn: 320_000_000,
    priceMaxNgn: 650_000_000,
    projectedYieldPct: 10.5,
    projectedAppreciationPct: 19.2,
    image: victoriaWatersImg,
    architect: 'Ndiaye & Kora Waterfront Studio',
    summary:
      'A sculptural 14-storey travertine residential tower directly on the Lagos Lagoon, defined by sweeping bronze-trimmed curved balconies, private jetty promenade, and unobstructed sunset water vistas.',
    thesis:
      'True waterfront C of O supply in Victoria Island is functionally irreplaceable, driving premier corporate tenancy and resilient dollar-benchmarked lease rates.',
    escrowBank: 'Standard Chartered Trustees',
    totalGdvNgn: 68_000_000_000,
    masterplan: {
      region: 'Lagos',
      zoneLabel: 'Lagoon Promenade Waterfront',
      plotCode: 'PLT-VIC-03',
      plotAreaSqm: 5400,
      coverageRatio: '32%',
      blocks: 1,
      storeys: 'G + 14',
      coordinates: { x: 185, y: 270, w: 265, h: 120 },
    },
    units: [
      {
        id: 'vic-w201',
        estateSlug: 'victoria-waters',
        unitCode: 'VIC-W201',
        typology: '2-Bed Residence',
        floorLevel: 'First Floor',
        floorNumber: 2,
        areaSqm: 168,
        bedrooms: 2,
        bathrooms: 2.5,
        orientation: 'Lagoon West',
        priceNgn: 320_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 4_600_000,
      },
      {
        id: 'vic-w401',
        estateSlug: 'victoria-waters',
        unitCode: 'VIC-W401',
        typology: '3-Bed Residence',
        floorLevel: 'First Floor',
        floorNumber: 4,
        areaSqm: 234,
        bedrooms: 3,
        bathrooms: 3.5,
        orientation: 'Panoramic Lagoon',
        priceNgn: 395_000_000,
        status: 'Available',
        parkingBays: 2,
        serviceChargeEstNgn: 5_400_000,
      },
      {
        id: 'vic-w602',
        estateSlug: 'victoria-waters',
        unitCode: 'VIC-W602',
        typology: '3-Bed Residence',
        floorLevel: 'Mid-Tower',
        floorNumber: 6,
        areaSqm: 242,
        bedrooms: 3,
        bathrooms: 3.5,
        orientation: 'Atlantic Sunset',
        priceNgn: 425_000_000,
        status: 'Reserved',
        parkingBays: 2,
        serviceChargeEstNgn: 5_650_000,
      },
      {
        id: 'vic-w901',
        estateSlug: 'victoria-waters',
        unitCode: 'VIC-W901',
        typology: '4-Bed Duplex',
        floorLevel: 'Upper Tower',
        floorNumber: 9,
        areaSqm: 312,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'Ikoyi Bridge Vista',
        priceNgn: 515_000_000,
        status: 'Available',
        parkingBays: 3,
        serviceChargeEstNgn: 6_450_000,
      },
      {
        id: 'vic-ph01',
        estateSlug: 'victoria-waters',
        unitCode: 'VIC-PH01',
        typology: 'Penthouse',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 13,
        areaSqm: 448,
        bedrooms: 4,
        bathrooms: 5.5,
        orientation: '270° Water & City',
        priceNgn: 615_000_000,
        status: 'Sold Out',
        parkingBays: 3,
        serviceChargeEstNgn: 8_200_000,
      },
      {
        id: 'vic-ph02',
        estateSlug: 'victoria-waters',
        unitCode: 'VIC-PH02',
        typology: 'Penthouse',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 14,
        areaSqm: 472,
        bedrooms: 4,
        bathrooms: 5.5,
        orientation: 'Full Crown Lagoon',
        priceNgn: 650_000_000,
        status: 'Available',
        parkingBays: 4,
        serviceChargeEstNgn: 8_600_000,
      },
    ],
    floorplans: [
      {
        level: 'Ground Floor',
        headline: 'Waterfront Arrival Lobby & Club Deck',
        internalSqm: 142,
        terraceSqm: 36,
        ceilingHeightM: 4.6,
        summary:
          'Resident concierge lobby clad in fluted travertine leading seamlessly onto the landscaped lagoon promenade, private boat berth, and business salon.',
        rooms: [
          { name: 'Double-Height Lobby', dimensions: '12.0 × 6.5 m', areaSqm: 78.0, finish: 'Fluted Roman Travertine' },
          { name: 'Private Residents Lounge', dimensions: '7.4 × 5.0 m', areaSqm: 37.0, finish: 'Smoked Oak & Leather' },
          { name: 'Mail & Concierge Suite', dimensions: '4.5 × 3.2 m', areaSqm: 14.4, finish: 'Brushed Bronze Millwork' },
          { name: 'Promenade Drop-Off Terrace', dimensions: '12.0 × 3.0 m', areaSqm: 36.0, finish: 'Flamed Basalt Pavers' },
        ],
        specifications: [
          'Controlled lagoon seawall reinforced with marine-grade concrete piles',
          'Dedicated private jetty mooring slots for resident water shuttles',
          'Air-conditioned porte-cochère and valet staging bay',
          'Separate contractor & delivery service corridor',
        ],
        schematic: [
          { label: 'Lagoon Promenade & Jetty', dim: '18.0 × 3.0m', x: 20, y: 20, w: 350, h: 48, tone: 'terrace' },
          { label: 'Double-Height Lobby', dim: '12.0 × 6.5m', x: 20, y: 76, w: 224, h: 122, tone: 'living' },
          { label: 'Residents Salon', dim: '7.4 × 5.0m', x: 252, y: 76, w: 118, h: 122, tone: 'living' },
          { label: 'Concierge / Mail', dim: '4.5 × 3.2m', x: 20, y: 206, w: 138, h: 84, tone: 'service' },
          { label: 'Lift Core & Back of House', dim: '9.8 × 4.2m', x: 166, y: 206, w: 204, h: 84, tone: 'service' },
        ],
      },
      {
        level: 'First Floor',
        headline: 'Curved-Balcony Waterfront Suite',
        internalSqm: 196,
        terraceSqm: 38,
        ceilingHeightM: 3.3,
        summary:
          'Typical tower floorplate angled toward sunset over the lagoon. Floor-to-ceiling low-iron glass removes visual barriers between living salon and water.',
        rooms: [
          { name: 'Lagoon Living & Dining', dimensions: '9.6 × 5.4 m', areaSqm: 51.8, finish: 'Honed Travertine' },
          { name: 'Open Gallery Kitchen', dimensions: '4.8 × 3.6 m', areaSqm: 17.3, finish: 'Bronze Mirror & Quartzite' },
          { name: 'Primary Water Suite', dimensions: '5.5 × 4.3 m', areaSqm: 23.7, finish: 'Herringbone Oak' },
          { name: 'Suites II & III', dimensions: 'Avg. 4.1 × 3.8 m', areaSqm: 31.2, finish: 'Engineered Oak' },
          { name: 'Curved Lagoon Balcony', dimensions: '12.6 × 3.0 m', areaSqm: 38.0, finish: 'Teak & Laminated Glass' },
        ],
        specifications: [
          'Marine-grade coastal anodized bronze frames rated to 180km/h wind',
          'Acoustic laminated double glazing (STC 44 urban noise attenuation)',
          'Pressurized stairwell & EN-standard fire-rated lift lobbies',
          'Chilled-water central air conditioning with room-level metering',
        ],
        schematic: [
          { label: 'Curved Lagoon Balcony', dim: '12.6 × 3.0m', x: 20, y: 20, w: 350, h: 42, tone: 'terrace' },
          { label: 'Lagoon Living & Dining', dim: '9.6 × 5.4m', x: 20, y: 70, w: 232, h: 118, tone: 'living' },
          { label: 'Gallery Kitchen', dim: '4.8 × 3.6m', x: 260, y: 70, w: 110, h: 78, tone: 'service' },
          { label: 'Utility / Store', dim: '3.2 × 2.8m', x: 260, y: 156, w: 110, h: 32, tone: 'service' },
          { label: 'Primary Suite', dim: '5.5 × 4.3m', x: 20, y: 196, w: 142, h: 94, tone: 'private' },
          { label: 'Suite II', dim: '4.1 × 3.8m', x: 170, y: 196, w: 96, h: 94, tone: 'private' },
          { label: 'Suite III', dim: '4.0 × 3.7m', x: 274, y: 196, w: 96, h: 94, tone: 'private' },
        ],
      },
      {
        level: 'Penthouse / Roof Terrace',
        headline: 'Full-Crown Lagoon Sky Residence',
        internalSqm: 364,
        terraceSqm: 108,
        ceilingHeightM: 4.1,
        summary:
          'Single-residence crown floor with unobstructed 270-degree views of the Lagos Lagoon, Atlantic coastline, and Victoria Island skyline.',
        rooms: [
          { name: 'Crown Salon & Dining', dimensions: '12.8 × 6.4 m', areaSqm: 81.9, finish: 'Roman Travertine Slab' },
          { name: 'Primary Sanctuary & Spa', dimensions: '8.2 × 5.4 m', areaSqm: 44.3, finish: 'Walnut & Calacatta Stone' },
          { name: 'Private Cinema / Study', dimensions: '5.0 × 4.2 m', areaSqm: 21.0, finish: 'Acoustic Bouclé Panels' },
          { name: 'Chef Scullery & Wine Cellar', dimensions: '6.4 × 4.2 m', areaSqm: 26.9, finish: 'Brushed Brass & Slate' },
          { name: 'Wrap-Around Horizon Terrace', dimensions: '27.0 × 4.0 m', areaSqm: 108.0, finish: 'Marine Teak & Travertine' },
        ],
        specifications: [
          'Two direct keyed high-speed elevators opening to private foyer',
          'Temperature-controlled 240-bottle wine vault cabinetry',
          'Motorized solar shading integrated inside perimeter soffit',
          'Private rooftop infinity plunge pool structural basin included',
        ],
        schematic: [
          { label: 'Wrap-Around Horizon Terrace & Pool', dim: '27.0 × 4.0m', x: 20, y: 20, w: 350, h: 58, tone: 'terrace' },
          { label: 'Crown Salon & Dining', dim: '12.8 × 6.4m', x: 20, y: 86, w: 230, h: 112, tone: 'living' },
          { label: 'Chef Scullery & Wine', dim: '6.4 × 4.2m', x: 258, y: 86, w: 112, h: 72, tone: 'service' },
          { label: 'Cinema / Study', dim: '5.0 × 4.2m', x: 258, y: 166, w: 112, h: 66, tone: 'private' },
          { label: 'Primary Sanctuary & Spa', dim: '8.2 × 5.4m', x: 20, y: 206, w: 170, h: 84, tone: 'private' },
          { label: 'Suites II – IV', dim: '9.4 × 4.0m', x: 198, y: 240, w: 172, h: 50, tone: 'private' },
        ],
      },
    ],
    milestones: [
      { id: 'vic-m1', phase: 'Marine Seawall & Deep Bored Piles', weightPct: 22, completionPct: 100, status: 'Certified', dateLabel: 'Nov 2024', note: '42m deep piles socketed into competent sand layer.' },
      { id: 'vic-m2', phase: 'Podium & Basement Car Park', weightPct: 14, completionPct: 100, status: 'Certified', dateLabel: 'May 2025', note: '3-level podium parking structure handed to MEP crew.' },
      { id: 'vic-m3', phase: 'Tower Core & Curved Floorplates', weightPct: 28, completionPct: 72, status: 'In Progress', dateLabel: 'Q3 2026', note: 'Level 10 slab cured; curved formwork tracking Level 11.' },
      { id: 'vic-m4', phase: 'Travertine Cladding & Curtain Wall', weightPct: 18, completionPct: 18, status: 'In Progress', dateLabel: 'Q1 2027', note: 'Low-iron acoustic glazing mock-up passed wind & water test.' },
      { id: 'vic-m5', phase: 'High-Speed Lifts & Interior Fit-Out', weightPct: 12, completionPct: 0, status: 'Scheduled', dateLabel: 'Q2 2027', note: 'Kone destination-dispatch lift shafts under fabrication.' },
      { id: 'vic-m6', phase: 'Jetty Promenade & Handover', weightPct: 6, completionPct: 0, status: 'Scheduled', dateLabel: 'Q3 2027', note: 'Marine pontoon licensing secured with NIWA.' },
    ],
    neighborhood: [
      { landmark: 'Civic Tower & Ozumba Financial Row', category: 'Commerce', distanceKm: '0.7 km', driveTime: '3 min' },
      { landmark: 'Lagos Motor Boat Club', category: 'Recreation', distanceKm: '2.9 km', driveTime: '8 min' },
      { landmark: 'American International School', category: 'Education', distanceKm: '3.6 km', driveTime: '11 min' },
      { landmark: 'Reddington Hospital VI', category: 'Healthcare', distanceKm: '2.2 km', driveTime: '7 min' },
      { landmark: 'Murtala Muhammed Intl Airport', category: 'Aviation', distanceKm: '31.0 km', driveTime: '52 min' },
    ],
    infrastructure: [
      'Central gas-turbine-ready power plant with N+1 backup generators',
      'Private waterfront jetty with resident shuttle mooring',
      'Marine-grade corrosion-resistant MEP risers and façade fixings',
      'Pressurized wellness floor: gym, lap pool, sauna & yoga terrace',
      'Automated BMS energy metering accessible from diaspora mobile app',
    ],
  },
  {
    slug: 'maitama-crest',
    name: 'Maitama Crest',
    shortName: 'Maitama Crest',
    district: 'Maitama',
    city: 'Abuja',
    address: 'Plot 211 Gana Crest Ridge, Maitama, Abuja',
    titleType: 'Federal C of O',
    titleRef: 'FCT/MTM/FC-19408',
    handover: 'Q1 2028',
    deliveryStatus: 'Foundation & Substructure',
    priceMinNgn: 420_000_000,
    priceMaxNgn: 780_000_000,
    projectedYieldPct: 9.2,
    projectedAppreciationPct: 16.8,
    image: maitamaCrestImg,
    architect: 'Zaria Civic Architecture Collective',
    summary:
      'Terraced granite-hill diplomatic residences carved into the northern slope of Maitama, combining earth-toned stone colonnades, dark bronze mashrabiya screens, and commanding vistas across Abuja.',
    thesis:
      'High-security hillside residences in Maitama command multi-year embassy and institutional leases with low vacancy and blue-chip sovereign covenant.',
    escrowBank: 'FBNQuest Merchant Trustees',
    totalGdvNgn: 54_000_000_000,
    masterplan: {
      region: 'Abuja',
      zoneLabel: 'Gana Granite Hillside Reserve',
      plotCode: 'PLT-MTM-04',
      plotAreaSqm: 7200,
      coverageRatio: '28%',
      blocks: 3,
      storeys: 'Terraced G + 3',
      coordinates: { x: 140, y: 92, w: 300, h: 195 },
    },
    units: [
      {
        id: 'mtm-c101',
        estateSlug: 'maitama-crest',
        unitCode: 'MTM-C101',
        typology: '3-Bed Residence',
        floorLevel: 'Ground Floor',
        floorNumber: 0,
        areaSqm: 288,
        bedrooms: 3,
        bathrooms: 4,
        orientation: 'Terraced Olive Court',
        priceNgn: 420_000_000,
        status: 'Available',
        parkingBays: 3,
        serviceChargeEstNgn: 5_100_000,
      },
      {
        id: 'mtm-c102',
        estateSlug: 'maitama-crest',
        unitCode: 'MTM-C102',
        typology: '4-Bed Duplex',
        floorLevel: 'Ground Floor',
        floorNumber: 0,
        areaSqm: 342,
        bedrooms: 4,
        bathrooms: 4.5,
        orientation: 'East Ridge Garden',
        priceNgn: 495_000_000,
        status: 'Available',
        parkingBays: 3,
        serviceChargeEstNgn: 5_850_000,
      },
      {
        id: 'mtm-c201',
        estateSlug: 'maitama-crest',
        unitCode: 'MTM-C201',
        typology: '4-Bed Duplex',
        floorLevel: 'First Floor',
        floorNumber: 1,
        areaSqm: 368,
        bedrooms: 4,
        bathrooms: 5,
        orientation: 'Valley West Sunset',
        priceNgn: 545_000_000,
        status: 'Reserved',
        parkingBays: 3,
        serviceChargeEstNgn: 6_200_000,
      },
      {
        id: 'mtm-c202',
        estateSlug: 'maitama-crest',
        unitCode: 'MTM-C202',
        typology: '4-Bed Duplex',
        floorLevel: 'First Floor',
        floorNumber: 1,
        areaSqm: 382,
        bedrooms: 4,
        bathrooms: 5,
        orientation: 'Diplomatic Park View',
        priceNgn: 590_000_000,
        status: 'Available',
        parkingBays: 4,
        serviceChargeEstNgn: 6_500_000,
      },
      {
        id: 'mtm-c301',
        estateSlug: 'maitama-crest',
        unitCode: 'MTM-C301',
        typology: 'Penthouse',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 3,
        areaSqm: 486,
        bedrooms: 5,
        bathrooms: 5.5,
        orientation: 'South Escarpment',
        priceNgn: 710_000_000,
        status: 'Available',
        parkingBays: 4,
        serviceChargeEstNgn: 7_900_000,
      },
      {
        id: 'mtm-ph01',
        estateSlug: 'maitama-crest',
        unitCode: 'MTM-PH01',
        typology: 'Penthouse',
        floorLevel: 'Penthouse / Roof Terrace',
        floorNumber: 3,
        areaSqm: 540,
        bedrooms: 5,
        bathrooms: 6.5,
        orientation: 'Full Ridge Panorama',
        priceNgn: 780_000_000,
        status: 'Sold Out',
        parkingBays: 4,
        serviceChargeEstNgn: 8_800_000,
      },
    ],
    floorplans: [
      {
        level: 'Ground Floor',
        headline: 'Hillside Colonnade Diplomatic Villa',
        internalSqm: 242,
        terraceSqm: 46,
        ceilingHeightM: 3.6,
        summary:
          'Deep colonnaded stone loggias shield interior reception rooms from Abuja’s afternoon heat while preserving direct access to private walled gardens.',
        rooms: [
          { name: 'Formal Reception Hall', dimensions: '10.4 × 5.8 m', areaSqm: 60.3, finish: 'Brushed Local Sandstone' },
          { name: 'Diplomatic Dining Room', dimensions: '6.0 × 4.6 m', areaSqm: 27.6, finish: 'Travertine & Walnut' },
          { name: 'Prep & Catering Kitchen', dimensions: '5.8 × 4.2 m', areaSqm: 24.4, finish: 'Granite & Steel' },
          { name: 'Guest Suite & Powder Room', dimensions: '5.2 × 4.0 m', areaSqm: 20.8, finish: 'Honed Limestone' },
          { name: 'Shaded Stone Colonnade', dimensions: '11.5 × 4.0 m', areaSqm: 46.0, finish: 'Bush-Hammered Granite' },
        ],
        specifications: [
          'Reinforced perimeter security walling & ballistic entry door option',
          'Dedicated 2-room domestic wing with separate side-gate approach',
          'Passive thermal mass stone cladding lowering cooling load by 28%',
          'Private drive-in garage with motor-court turning circle',
        ],
        schematic: [
          { label: 'Formal Reception Hall', dim: '10.4 × 5.8m', x: 20, y: 20, w: 224, h: 122, tone: 'living' },
          { label: 'Diplomatic Dining', dim: '6.0 × 4.6m', x: 252, y: 20, w: 118, h: 76, tone: 'living' },
          { label: 'Catering Kitchen', dim: '5.8 × 4.2m', x: 252, y: 104, w: 118, h: 78, tone: 'service' },
          { label: 'Guest Suite', dim: '5.2 × 4.0m', x: 20, y: 150, w: 150, h: 88, tone: 'private' },
          { label: 'Staff Wing / Entry', dim: '6.2 × 3.8m', x: 178, y: 190, w: 192, h: 48, tone: 'service' },
          { label: 'Shaded Stone Colonnade', dim: '11.5 × 4.0m', x: 20, y: 246, w: 350, h: 44, tone: 'terrace' },
        ],
      },
      {
        level: 'First Floor',
        headline: 'Bronze-Screened Private Family Wing',
        internalSqm: 312,
        terraceSqm: 56,
        ceilingHeightM: 3.4,
        summary:
          'Elevated bedroom floor wrapped in operable bronze mashrabiya privacy screens offering filtered hill light and commanding views over Maitama’s canopy.',
        rooms: [
          { name: 'Family Salon & Terrace', dimensions: '7.6 × 4.8 m', areaSqm: 36.5, finish: 'White Oak Parquet' },
          { name: 'Primary Suite & Lounge', dimensions: '7.0 × 5.0 m', areaSqm: 35.0, finish: 'Smoked Oak & Linen' },
          { name: 'Bedrooms II – IV', dimensions: 'Avg. 4.6 × 4.2 m', areaSqm: 57.9, finish: 'Engineered Oak' },
          { name: 'Prayer / Reading Room', dimensions: '4.0 × 3.5 m', areaSqm: 14.0, finish: 'Timber Slats & Plaster' },
          { name: 'Screened Panorama Balcony', dimensions: '14.0 × 4.0 m', areaSqm: 56.0, finish: 'Honed Sandstone' },
        ],
        specifications: [
          'Operable perforated bronze screens calibrated for solar control',
          'Central safe-room core wall engineered in reinforced concrete',
          'Dual solar water heating cylinders with recirculation loops',
          'Bespoke solid mahogany interior doors with concealed hinges',
        ],
        schematic: [
          { label: 'Primary Suite & Lounge', dim: '7.0 × 5.0m', x: 20, y: 20, w: 184, h: 118, tone: 'private' },
          { label: 'Family Salon', dim: '7.6 × 4.8m', x: 212, y: 20, w: 158, h: 118, tone: 'living' },
          { label: 'Suite II', dim: '4.6 × 4.2m', x: 20, y: 146, w: 112, h: 92, tone: 'private' },
          { label: 'Suite III', dim: '4.6 × 4.2m', x: 140, y: 146, w: 112, h: 92, tone: 'private' },
          { label: 'Suite IV / Study', dim: '4.5 × 4.0m', x: 260, y: 146, w: 110, h: 92, tone: 'private' },
          { label: 'Bronze-Screened Balcony', dim: '14.0 × 4.0m', x: 20, y: 246, w: 350, h: 44, tone: 'terrace' },
        ],
      },
      {
        level: 'Penthouse / Roof Terrace',
        headline: 'Crestline Executive Pavilion',
        internalSqm: 416,
        terraceSqm: 124,
        ceilingHeightM: 3.9,
        summary:
          'Private upper sanctuary commanding an unbroken panorama across the Abuja basin, designed with infinity terrace basin, shaded pergola dining, and five en-suite wings.',
        rooms: [
          { name: 'Escarpment Great Room', dimensions: '13.2 × 6.5 m', areaSqm: 85.8, finish: 'Roman Travertine' },
          { name: 'Primary Ridge Wing', dimensions: '8.4 × 5.6 m', areaSqm: 47.0, finish: 'Walnut & Marble' },
          { name: 'Executive Office', dimensions: '5.4 × 4.2 m', areaSqm: 22.7, finish: 'Oiled Oak Panelling' },
          { name: 'Rooftop Infinity Terrace', dimensions: '24.8 × 5.0 m', areaSqm: 124.0, finish: 'Granite & Steel Pergola' },
        ],
        specifications: [
          'Dedicated 30kW rooftop photovoltaic canopy included',
          'Heated rooftop plunge basin overlooking granite escarpment',
          'Embassy-grade access control & backup communications conduit',
          'Private internal passenger lift connecting garage to terrace',
        ],
        schematic: [
          { label: 'Rooftop Infinity Terrace & Basin', dim: '24.8 × 5.0m', x: 20, y: 20, w: 350, h: 64, tone: 'terrace' },
          { label: 'Escarpment Great Room', dim: '13.2 × 6.5m', x: 20, y: 92, w: 228, h: 112, tone: 'living' },
          { label: 'Executive Office', dim: '5.4 × 4.2m', x: 256, y: 92, w: 114, h: 72, tone: 'private' },
          { label: 'Pantry / Utility', dim: '4.5 × 3.2m', x: 256, y: 172, w: 114, h: 48, tone: 'service' },
          { label: 'Primary Ridge Wing', dim: '8.4 × 5.6m', x: 20, y: 212, w: 184, h: 78, tone: 'private' },
          { label: 'Guest Suites IV–V', dim: '8.8 × 3.8m', x: 212, y: 228, w: 158, h: 62, tone: 'private' },
        ],
      },
    ],
    milestones: [
      { id: 'mtm-m1', phase: 'Hillside Rock Excavation & Retaining Walls', weightPct: 24, completionPct: 100, status: 'Certified', dateLabel: 'Sep 2025', note: 'Granite anchor bolts tensioned and signed off by FCDA.' },
      { id: 'mtm-m2', phase: 'Substructure Foundations & Services Trench', weightPct: 18, completionPct: 58, status: 'In Progress', dateLabel: 'Q2 2026', note: 'Terrace Block A raft complete; Block B rebar inspection next.' },
      { id: 'mtm-m3', phase: 'Terraced Concrete Frame & Colonnades', weightPct: 24, completionPct: 0, status: 'Scheduled', dateLabel: 'Q4 2026', note: 'Pre-cast stone colonnade formwork scheduled.' },
      { id: 'mtm-m4', phase: 'Stone Cladding & Bronze Screens', weightPct: 16, completionPct: 0, status: 'Scheduled', dateLabel: 'Q2 2027', note: 'Local quarry sample blocks approved by architect.' },
      { id: 'mtm-m5', phase: 'Solar Microgrid, MEP & Interior Joinery', weightPct: 12, completionPct: 0, status: 'Scheduled', dateLabel: 'Q4 2027', note: 'Preliminary MEP coordination complete.' },
      { id: 'mtm-m6', phase: 'Terrace Gardens & Handover', weightPct: 6, completionPct: 0, status: 'Scheduled', dateLabel: 'Q1 2028', note: 'Diplomatic handover compliance audit scheduled.' },
    ],
    neighborhood: [
      { landmark: 'Embassy & Diplomatic Enclave', category: 'Governance', distanceKm: '1.4 km', driveTime: '5 min' },
      { landmark: 'Transcorp Hilton Abuja', category: 'Hospitality', distanceKm: '3.2 km', driveTime: '8 min' },
      { landmark: 'IBB International Golf Club', category: 'Recreation', distanceKm: '4.1 km', driveTime: '11 min' },
      { landmark: 'Nizamiye Hospital', category: 'Healthcare', distanceKm: '8.9 km', driveTime: '17 min' },
      { landmark: 'Nnamdi Azikiwe Intl Airport', category: 'Aviation', distanceKm: '42.0 km', driveTime: '44 min' },
    ],
    infrastructure: [
      'Embassy-spec guardhouse with double airlock vehicle sally port',
      'Estate-wide 120kW solar-hybrid microgrid & battery reserve',
      'Dedicated deep borehole array with UV filtration & storage',
      'Rainwater harvesting cisterns feeding terraced olive gardens',
      'Underground armoured power & dual-route fibre cabling',
    ],
  },
];

export interface UnitWithEstate {
  unit: EstateUnit;
  estate: Development;
}

export function getAllUnits(): UnitWithEstate[] {
  return DEVELOPMENTS.flatMap((estate) =>
    estate.units.map((unit) => ({ unit, estate }))
  );
}

export function findUnitById(unitId: string | null): UnitWithEstate | null {
  if (!unitId) return null;
  for (const estate of DEVELOPMENTS) {
    const unit = estate.units.find((u) => u.id === unitId);
    if (unit) return { unit, estate };
  }
  return null;
}

export function getDevelopmentBySlug(slug: string | undefined): Development | undefined {
  return DEVELOPMENTS.find((d) => d.slug === slug);
}

export function getWeightedProgress(milestones: ConstructionMilestone[]): number {
  const totalWeight = milestones.reduce((acc, m) => acc + m.weightPct, 0);
  if (totalWeight === 0) return 0;
  const weightedSum = milestones.reduce(
    (acc, m) => acc + m.weightPct * (m.completionPct / 100),
    0
  );
  return Math.round((weightedSum / totalWeight) * 100);
}

export function getEstateAvailability(estate: Development) {
  const total = estate.units.length;
  const available = estate.units.filter((u) => u.status === 'Available').length;
  const reserved = estate.units.filter((u) => u.status === 'Reserved').length;
  const sold = estate.units.filter((u) => u.status === 'Sold Out').length;
  return { total, available, reserved, sold };
}
