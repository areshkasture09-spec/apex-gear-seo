export type ProductCategory =
  | 'Car Care & Detailing'
  | 'Dash Cams & Electronics'
  | 'Interior Accessories'
  | 'Performance Parts'
  | 'Wheels & Lighting';

export interface Product {
  id: string;
  category: ProductCategory;
  title: string;
  priceDisplay: string;
  priceInr: number;
  spec: string;
  detail: string;
  imageUrl: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkLabel: string;
  linkCategory: ProductCategory;
}

export const ALL_CATEGORY = 'all' as const;
export type FilterCategory = typeof ALL_CATEGORY | ProductCategory;

export const CATEGORIES: { id: FilterCategory; label: string }[] = [
  { id: ALL_CATEGORY, label: 'All Gear' },
  { id: 'Car Care & Detailing', label: 'Car Care & Detailing' },
  { id: 'Dash Cams & Electronics', label: 'Dash Cams & Electronics' },
  { id: 'Interior Accessories', label: 'Interior Accessories' },
  { id: 'Performance Parts', label: 'Performance Parts' },
  { id: 'Wheels & Lighting', label: 'Wheels & Lighting' },
];

export const CATEGORY_NAMES: ProductCategory[] = [
  'Car Care & Detailing',
  'Dash Cams & Electronics',
  'Interior Accessories',
  'Performance Parts',
  'Wheels & Lighting',
];

export const PRODUCTS: Product[] = [
  {
    id: 'apexshield-9h-ceramic',
    category: 'Car Care & Detailing',
    title: 'ApexShield 9H Ceramic Coating Kit',
    priceDisplay: '₹3,499',
    priceInr: 3499,
    spec: 'SiO2 9H Hardness • 24-Month UV & Hydrophobic Shield',
    detail:
      'Includes 50ml 9H ceramic bottle, suede applicator block, and 2x edgeless 400GSM microfiber towels. Safe for clear coats and matte wraps.',
    imageUrl: '/src/assets/images/prod_ceramic_kit_1797782605110.jpg',
    imageAlt:
      'ApexShield 9H Ceramic Coating Kit — Car Care & Detailing: matte black 50ml SiO2 glass bottle with suede applicator block and charcoal microfiber cloths',
  },
  {
    id: 'profoam-brass-snow-cannon',
    category: 'Car Care & Detailing',
    title: 'ProFoam Brass Snow Cannon 1L',
    priceDisplay: '₹2,299',
    priceInr: 2299,
    spec: '1/4" Quick Connect • 1.1mm Brass Orifice • 3000 PSI',
    detail:
      'Machined solid-brass nozzle core with adjustable vertical/horizontal fan spray and wide-mouth 1L HDPE bottle for thick pre-wash dwell foam.',
    imageUrl: '/src/assets/images/prod_foam_cannon_1797782605301.jpg',
    imageAlt:
      'ProFoam Brass Snow Cannon 1L — Car Care & Detailing: pressure washer foam gun with solid brushed brass nozzle, quick-connect fitting, and amber bottle',
  },
  {
    id: 'apexvision-4k-dash-cam',
    category: 'Dash Cams & Electronics',
    title: 'ApexVision 4K Dual Dash Cam',
    priceDisplay: '₹14,999',
    priceInr: 14999,
    spec: '4K Sony STARVIS 2 • 5GHz Wi-Fi • Supercapacitor',
    detail:
      'Dual-channel front 4K + rear 1080p HDR recording with built-in GPS logger, 24h parking mode support, and heat-resistant supercapacitor.',
    imageUrl: '/src/assets/images/prod_dashcam_4k_1797782605892.jpg',
    imageAlt:
      'ApexVision 4K Dual Dash Cam — Dash Cams & Electronics: matte black front camera with coated glass lens and compact rear 1080p module',
  },
  {
    id: 'airpulse-digital-inflator',
    category: 'Dash Cams & Electronics',
    title: 'AirPulse Digital Tyre Inflator',
    priceDisplay: '₹3,899',
    priceInr: 3899,
    spec: '150 PSI Max • Auto-Stop • 6000mAh USB-C Battery',
    detail:
      'Cordless high-torque compressor inflates a standard R16 car tyre from 25 to 35 PSI in under 3 minutes with ±1 PSI digital accuracy.',
    imageUrl: '/src/assets/images/prod_tire_inflator_1797782605986.jpg',
    imageAlt:
      'AirPulse Digital Tyre Inflator — Dash Cams & Electronics: cordless 150 PSI compressor showing 32 PSI amber LED readout with braided brass hose',
  },
  {
    id: 'trackmat-5d-floor-mats',
    category: 'Interior Accessories',
    title: 'TrackMat 5D Laser-Fit Floor Mats',
    priceDisplay: '₹4,799',
    priceInr: 4799,
    spec: 'Odorless TPE • Raised Spill Lip • OEM Anchor Clips',
    detail:
      '3D laser-scanned cabin coverage with anti-slip backing and raised edges to trap monsoon mud, sand, and spills.',
    imageUrl: '/src/assets/images/prod_floor_mats_1797782606716.jpg',
    imageAlt:
      'TrackMat 5D Laser-Fit Floor Mats — Interior Accessories: custom molded matte black odorless TPE car mats with raised spill lips and anchor clips',
  },
  {
    id: 'billetmag-qi2-mount',
    category: 'Interior Accessories',
    title: 'BilletMag Qi2 Dash Phone Mount',
    priceDisplay: '₹2,699',
    priceInr: 2699,
    spec: 'CNC 6061 Aluminum • 15W Qi2 • N52 Magnet Ring',
    detail:
      'Zero-rattle ball-joint mount machined from billet aluminum with 3M VHB base and 15W fast wireless charging.',
    imageUrl: '/src/assets/images/prod_magsafe_mount_1797782606775.jpg',
    imageAlt:
      'BilletMag Qi2 Dash Phone Mount — Interior Accessories: CNC-machined anodized black 6061 aluminum magnetic wireless charger with amber LED ring',
  },
  {
    id: 'velocityflow-cold-air-intake',
    category: 'Performance Parts',
    title: 'VelocityFlow Carbon Cold Air Intake',
    priceDisplay: '₹18,499',
    priceInr: 18499,
    spec: 'Dry Cone Filter • +9 WHP Dyno Gain • 76mm Mandrel',
    detail:
      'Autoclave carbon fiber heat-shield airbox paired with a washable dry-media cone filter for sharper throttle response.',
    imageUrl: '/src/assets/images/prod_air_intake.svg',
    imageAlt:
      'VelocityFlow Carbon Cold Air Intake — Performance Parts: 76mm mandrel carbon fiber pipe with silicone coupler clamps and dry cone air filter',
  },
  {
    id: 'trackbite-brake-pads',
    category: 'Performance Parts',
    title: 'TrackBite Ceramic Street Brake Pads',
    priceDisplay: '₹6,499',
    priceInr: 6499,
    spec: '0.48μ Friction • 650°C Fade Limit • Low-Dust',
    detail:
      'Chamfered carbon-ceramic compound engineered for spirited highway braking with minimal rotor wear and quiet daily stops.',
    imageUrl: '/src/assets/images/prod_brake_pads.svg',
    imageAlt:
      'TrackBite Ceramic Street Brake Pads — Performance Parts: chamfered low-dust carbon-ceramic friction compound pair with anodized amber backing plate',
  },
  {
    id: 'lumenpro-bi-led-kit',
    category: 'Wheels & Lighting',
    title: 'LumenPro 120W Bi-LED Headlight Kit',
    priceDisplay: '₹7,999',
    priceInr: 7999,
    spec: '6000K Crisp White • Dual Copper Pipe • CANBUS Ready',
    detail:
      'Plug-and-play H4/H7 projector-tuned LED pair with sharp cutoff line to eliminate oncoming glare while boosting highway reach.',
    imageUrl: '/src/assets/images/prod_led_headlight.svg',
    imageAlt:
      'LumenPro 120W Bi-LED Headlight Kit — Wheels & Lighting: pair of 6000K bulbs with dual copper heat pipes, finned cooling bases, and CANBUS driver',
  },
  {
    id: 'plush-microfiber-kit',
    category: 'Car Care & Detailing',
    title: 'Plush Microfiber Drying & Detailing Kit',
    priceDisplay: '₹1,299',
    priceInr: 1299,
    spec: '800 GSM edgeless towels, swirl-free finish',
    detail:
      'Three-pack ultra-plush 800 GSM Korean microfiber towels with ultrasonic edgeless cut to absorb water cleanly without marring soft clear coats.',
    imageUrl: '/src/assets/images/prod_microfiber_kit.svg',
    imageAlt:
      'Plush Microfiber Drying & Detailing Kit — Car Care & Detailing: stack of three edgeless 800 GSM Korean microfiber towels in charcoal, amber, and graphite',
  },
  {
    id: 'apexscan-obd2-scanner',
    category: 'Dash Cams & Electronics',
    title: 'ApexScan Bluetooth OBD2 Engine Diagnostic Scanner',
    priceDisplay: '₹1,899',
    priceInr: 1899,
    spec: 'reads fault codes, live engine RPM & temp data via app',
    detail:
      "Plugs into your car's 16-pin OBD2 port to read and clear check-engine DTCs, monitor coolant temp, and log real-time telemetry on iOS and Android.",
    imageUrl: '/src/assets/images/prod_obd2_scanner.svg',
    imageAlt:
      'ApexScan Bluetooth OBD2 Engine Diagnostic Scanner — Dash Cams & Electronics: 16-pin adapter dongle paired with live RPM, coolant temp, and DTC status readout',
  },
  {
    id: 'apexglow-ambient-lighting',
    category: 'Interior Accessories',
    title: 'ApexGlow App-Controlled Ambient Interior Lighting Kit',
    priceDisplay: '₹2,499',
    priceInr: 2499,
    spec: '64-color RGB fibre optic strips, music sync',
    detail:
      'Concealed 5-in-1 acrylic fibre optic cabin strips powered via 12V fuse tap or USB-C with Bluetooth app dimming and beat-reactive mode.',
    imageUrl: '/src/assets/images/prod_ambient_lights.svg',
    imageAlt:
      'ApexGlow App-Controlled Ambient Interior Lighting Kit — Interior Accessories: illuminated amber and ice-blue fibre optic cabin strips across dashboard and doors',
  },
  {
    id: 'aeroflex-radiator-hose',
    category: 'Performance Parts',
    title: 'AeroFlex Silicone Radiator Hose Kit',
    priceDisplay: '₹4,499',
    priceInr: 4499,
    spec: '4-ply reinforced heat-resistant engine bay cooling hoses',
    detail:
      'Burst-tested to 220°C and 6 bar pressure with polyester-reinforced 4-ply silicone walls and stainless T-bolt clamps.',
    imageUrl: '/src/assets/images/prod_radiator_hose.svg',
    imageAlt:
      'AeroFlex Silicone Radiator Hose Kit — Performance Parts: 4-ply reinforced heat-resistant amber and matte black coolant hoses with stainless T-bolt clamps',
  },
  {
    id: 'apextrap-oil-catch-can',
    category: 'Performance Parts',
    title: 'ApexTrap Aluminium Oil Catch Can',
    priceDisplay: '₹3,299',
    priceInr: 3299,
    spec: 'billet CNC separator, keeps intake valves clean',
    detail:
      'Baffled 300ml 6061-T6 billet aluminum PCV separator with stainless mesh filter, dipstick, and AN10 fittings to trap blow-by oil mist.',
    imageUrl: '/src/assets/images/prod_oil_catch_can.svg',
    imageAlt:
      'ApexTrap Aluminium Oil Catch Can — Performance Parts: CNC-machined 300ml baffled 6061-T6 billet separator with AN10 fittings and sight tube',
  },
  {
    id: 'rigidbar-strut-brace',
    category: 'Performance Parts',
    title: 'RigidBar Front Strut Tower Brace',
    priceDisplay: '₹5,999',
    priceInr: 5999,
    spec: 'under-hood chassis stiffener for sharper cornering',
    detail:
      'One-piece twin-tube extruded aluminum strut bar with steel mounting plates to reduce front-end flex during hard cornering.',
    imageUrl: '/src/assets/images/prod_strut_brace.svg',
    imageAlt:
      'RigidBar Front Strut Tower Brace — Performance Parts: extruded twin-tube aluminum chassis stiffener bar with anodized amber tower mounting plates',
  },
  {
    id: 'forgedline-18-alloy-wheels',
    category: 'Wheels & Lighting',
    title: 'ForgedLine 18-Inch Alloy Wheel Set',
    priceDisplay: '₹48,999',
    priceInr: 48999,
    spec: 'lightweight flow-formed matte bronze rims',
    detail:
      'Set of 4 flow-formed 18x8J alloy wheels (5x114.3 / 5x112 PCD, ET38) engineered for lower unsprung mass and big-brake clearance.',
    imageUrl: '/src/assets/images/prod_alloy_wheels.svg',
    imageAlt:
      'ForgedLine 18-Inch Alloy Wheel Set — Wheels & Lighting: lightweight flow-formed 18x8J matte bronze twin-split five-spoke rim with 5-lug hub',
  },
  {
    id: 'griplock-lug-nut-kit',
    category: 'Wheels & Lighting',
    title: 'GripLock Forged Alloy Lug Nut Kit',
    priceDisplay: '₹2,199',
    priceInr: 2199,
    spec: 'anodized steel anti-theft wheel fasteners',
    detail:
      '20-piece cold-forged chromoly M12x1.5 / M12x1.25 closed-end lug nuts with 60° conical seat and unique spline security key.',
    imageUrl: '/src/assets/images/prod_lug_nuts.svg',
    imageAlt:
      'GripLock Forged Alloy Lug Nut Kit — Wheels & Lighting: anodized amber and gunmetal chromoly M12 anti-theft wheel fasteners with chrome spline key',
  },
  {
    id: 'tyreguard-tpms-kit',
    category: 'Wheels & Lighting',
    title: 'TyreGuard Wireless TPMS Sensor Kit',
    priceDisplay: '₹3,999',
    priceInr: 3999,
    spec: 'real-time tyre pressure & temperature monitor',
    detail:
      'Solar-charged dash receiver with 4 IP67 external valve sensors that alert instantly on slow leaks, high temp, or pressure drops.',
    imageUrl: '/src/assets/images/prod_tpms_kit.svg',
    imageAlt:
      'TyreGuard Wireless TPMS Sensor Kit — Wheels & Lighting: solar-charged dashboard receiver displaying PSI and temp with four IP67 external valve sensors',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'supercapacitor-dash-cams',
    question: 'Why do supercapacitor dash cams matter for Indian summers?',
    answer:
      'Parked car cabins in India routinely exceed 65°C, which causes lithium-ion dash cam batteries to swell or fail prematurely. Supercapacitor dash cams operate reliably up to 75°C while saving the final 4K HDR video clip on ignition off.',
    linkLabel: 'browse our heat-tested 4K dash cams',
    linkCategory: 'Dash Cams & Electronics',
  },
  {
    id: 'ceramic-vs-wax',
    question: 'Are 9H ceramic coatings better than traditional carnauba wax?',
    answer:
      'Yes. SiO2 9H ceramic coatings chemically bond to automotive clear coat for 18–24 months of UV, bird-dropping, and monsoon water-spot protection, whereas traditional carnauba wax typically washes off within 4–8 weeks.',
    linkLabel: 'explore our 9H ceramic coating & car detailing kits',
    linkCategory: 'Car Care & Detailing',
  },
  {
    id: 'led-warranty',
    question: 'Will plug-and-play LED headlight bulbs void my vehicle warranty?',
    answer:
      'CANBUS-ready plug-and-play Bi-LED headlight kits connect directly to OEM factory couplers with zero wire splicing or relay cutting, preserving electrical warranties and allowing instant reversal to stock halogen bulbs.',
    linkLabel: 'view CANBUS-ready Bi-LED headlight upgrades',
    linkCategory: 'Wheels & Lighting',
  },
  {
    id: 'obd2-engine-health',
    question: "How does a Bluetooth OBD2 scanner check my car's engine health?",
    answer:
      'A Bluetooth OBD2 scanner plugs into the 16-pin diagnostic port under your dashboard and streams live ECU engine data—coolant temperature, RPM, battery voltage, and stored fault codes—straight to your phone so you can catch issues early.',
    linkLabel: 'browse OBD2 engine diagnostic scanners',
    linkCategory: 'Dash Cams & Electronics',
  },
  {
    id: 'alloy-wheel-sizing',
    question: 'How do I choose the right alloy wheel size without rubbing or speedometer error?',
    answer:
      "Match your vehicle's factory PCD bolt pattern and center bore, stay within +1 or +2 inches of stock rim diameter, and pair with a lower-profile tyre so overall rolling diameter stays within 2% of OEM spec for accurate speed readings.",
    linkLabel: 'explore our 18-inch forged alloy wheel set',
    linkCategory: 'Wheels & Lighting',
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
