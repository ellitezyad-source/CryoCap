export interface MaterialItem {
  item: string;
  quantity: string;
  usage: string;
  source: string;
  costEgp: string;
  verified?: boolean;
}

export interface ComparisonRow {
  feature: string;
  cryocap: string;
  paxman: string;
  amma: string;
  coldGel: string;
}

export interface ExperimentCard {
  id: 'E1' | 'E2' | 'E3' | 'E4' | 'E5' | 'E6';
  title: string;
  isKey?: boolean;
  question: string;
  variableChanged: string;
  metric: string;
  runs: string;
  modeledPrediction: string;
  detailNote: string;
}

export interface PinoutEntry {
  sensor: string;
  gpio: string;
  location: string;
  component: string;
  role: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  status: 'Current' | 'Next' | 'Future';
  timeframe: string;
  summary: string;
  deliverables: string[];
}

export interface JudgeQA {
  question: string;
  answer: string;
}

export interface CitationItem {
  authors: string;
  title: string;
  venue: string;
  link?: string;
}

export const PROTOTYPE_BOM: MaterialItem[] = [
  {
    item: 'Epsom salt (MgSO₄·7H₂O)',
    quantity: '354 g / kg PCM',
    usage: 'PCM cold battery (17.3 wt% anhydrous)',
    source: 'Pharmacy',
    costEgp: '100',
    verified: true,
  },
  {
    item: 'Distilled water',
    quantity: '2 L',
    usage: 'PCM pouches and coolant dilution',
    source: 'Pharmacy',
    costEgp: '50',
    verified: true,
  },
  {
    item: 'Silicone cap shell',
    quantity: '1 piece',
    usage: 'Secures cooling assembly to head',
    source: 'Pharmacy',
    costEgp: '150',
    verified: true,
  },
  {
    item: 'Gauze',
    quantity: '10 cm² (note: expand for full cap)',
    usage: 'Protective pad between cap and scalp',
    source: 'Pharmacy',
    costEgp: '25',
    verified: true,
  },
  {
    item: 'IV extension sets',
    quantity: '3 sets',
    usage: 'Flexible coolant tubing (15 mm pitch)',
    source: 'Pharmacy',
    costEgp: '75',
    verified: true,
  },
  {
    item: 'Glycerol (30% aqueous mix)',
    quantity: '302 g',
    usage: 'Non-freezing coolant (-9.5°C fp)',
    source: 'Chemical supplier',
    costEgp: '150',
    verified: true,
  },
  {
    item: 'ESP32 microcontroller',
    quantity: '1 module',
    usage: 'Sensor reading, PWM heater, CSV logging',
    source: 'Electronics store',
    costEgp: '200',
    verified: true,
  },
  {
    item: 'Temperature sensors (NTC 10k / probe)',
    quantity: '1 probe + beads',
    usage: 'Bath, tubing, core & skin monitoring',
    source: 'Electronics store',
    costEgp: '85',
    verified: true,
  },
  {
    item: '12 V DC circulation pump',
    quantity: '1 pump',
    usage: 'Circulates coolant through cap/plate',
    source: 'Electronics store',
    costEgp: '170',
    verified: true,
  },
  {
    item: 'Power supply (12 V)',
    quantity: '1 module',
    usage: 'Powers pump and control electronics',
    source: 'Electronics store',
    costEgp: '150',
    verified: true,
  },
  {
    item: 'Aluminium sheet (0.1 mm)',
    quantity: 'Heat spreader',
    usage: 'Spreads cold across cooling zone',
    source: 'Supermarket',
    costEgp: '25',
    verified: true,
  },
  {
    item: 'Insulated cold box',
    quantity: '1 box',
    usage: 'Holds PCM pouches and coolant bath',
    source: 'Home supply store',
    costEgp: '200',
    verified: true,
  },
  {
    item: 'Sealable freezer pouches',
    quantity: '6 pcs',
    usage: 'Swappable flat 1 kg PCM cartridges',
    source: 'Home supply store',
    costEgp: '85',
    verified: true,
  },
];

export const TEST_PLATE_BOM: MaterialItem[] = [
  {
    item: 'Aluminium sheet, 10×10 cm, 2 mm',
    quantity: '1 plate',
    usage: 'Core plate held at 37°C',
    source: 'Aluminium workshop (scrap)',
    costEgp: '30*',
  },
  {
    item: 'Cement resistors, 3.3 Ω 5 W',
    quantity: '4 pcs (series = 13.2 Ω)',
    usage: 'Heater (10.9 W max at 12 V)',
    source: 'Electronics shop',
    costEgp: '20*',
  },
  {
    item: 'IRLZ44N logic-level MOSFET',
    quantity: '1 pc',
    usage: 'Fast PWM heater switch (GPIO 25)',
    source: 'Makers Electronics',
    costEgp: '40',
    verified: true,
  },
  {
    item: 'NTC 10k beads (MF52, B3950)',
    quantity: '8 pcs (spares incl.)',
    usage: 'Sensors T2–T6 (thin bead for skin)',
    source: 'Makers Electronics',
    costEgp: '16',
    verified: true,
  },
  {
    item: 'Fixed 10 kΩ resistors',
    quantity: '8 pcs',
    usage: 'Voltage dividers for NTC sensors',
    source: 'Electronics shop',
    costEgp: '8*',
  },
  {
    item: 'Waterproof NTC 10k probe',
    quantity: '1 pc',
    usage: 'Sensor T1 submerged in bath',
    source: 'Makers Electronics',
    costEgp: '40',
    verified: true,
  },
  {
    item: 'KSD301 60°C NC thermal switch',
    quantity: '1 pc',
    usage: 'Hardware Layer 2 safety cut-off',
    source: 'Makers Electronics',
    costEgp: '17',
    verified: true,
  },
  {
    item: '2 A fuse and holder',
    quantity: '1 set',
    usage: 'Hardware Layer 1 short-circuit guard',
    source: 'Electronics shop',
    costEgp: '10*',
  },
  {
    item: 'Thermal paste',
    quantity: '1 tube',
    usage: 'Heater resistors & T4 coupling',
    source: 'Electronics / PC shop',
    costEgp: '20*',
  },
  {
    item: 'Breadboard & jumper wires',
    quantity: '1 set',
    usage: 'Prototyping wiring',
    source: 'Electronics shop',
    costEgp: '60*',
  },
  {
    item: 'EVA craft foam sheet, 2 mm',
    quantity: '1 sheet',
    usage: 'Simulates scalp tissue layer',
    source: 'Stationery shop',
    costEgp: '15*',
  },
  {
    item: 'Polystyrene foam & cold box',
    quantity: 'Lid, 5 cm base & box',
    usage: 'Thermal insulation & bath housing',
    source: 'Packaging / pharmacy',
    costEgp: '0–45*',
  },
  {
    item: 'Freezer zip bags',
    quantity: '1 pack',
    usage: 'Cooling Layer B & PCM pouches',
    source: 'Supermarket',
    costEgp: '25*',
  },
  {
    item: 'Kitchen foil, baking paper, tape, glue',
    quantity: '1 set',
    usage: 'Skin layer, Layer A, heat-sealing',
    source: 'Home / stationery',
    costEgp: '20–35*',
  },
  {
    item: 'Gauze & barber hair',
    quantity: '1 pad (~3 mm)',
    usage: 'Reusable hair pad for E4 tests',
    source: 'Pharmacy / barber',
    costEgp: '10*',
  },
];

export const SYSTEM_COMPARISON: ComparisonRow[] = [
  {
    feature: 'Estimated cost',
    cryocap: '1,465 EGP (~$27 USD prototype)',
    paxman: '$1,500–$2,200 / course (US)',
    amma: 'High hospital lease / cap kit',
    coldGel: '$150–$600 (manual swaps)',
  },
  {
    feature: 'Cooling source',
    cryocap: 'MgSO₄·11H₂O eutectic PCM (-3.7°C to -3.9°C)',
    paxman: 'Mechanical refrigeration compressor',
    amma: 'Ice-water bath + electric pump',
    coldGel: 'Pre-frozen gel packs (no pump)',
  },
  {
    feature: 'Coolant temperature',
    cryocap: '≈ -2.5°C supply (plateau -3.7°C)',
    paxman: '-4°C to -5°C active loop',
    amma: '≈ +0.5°C (drifts as ice melts)',
    coldGel: 'Starts cold, warms rapidly in 20–30 min',
  },
  {
    feature: 'Scalp skin target',
    cryocap: '18–22°C (modeled ~19.0°C Layer B)',
    paxman: '18–22°C (published ~18°C damp)',
    amma: '20–24°C depending on hair & dilution',
    coldGel: 'Variable; poor thermal stability',
  },
  {
    feature: 'Infrastructure required',
    cryocap: 'Standard chest freezer + 12 V / battery',
    paxman: 'Mains AC + wheeled chiller unit',
    amma: 'Ice maker + AC outlet',
    coldGel: 'Ultra-low freezer (-20°C) + nurse labor',
  },
  {
    feature: 'Thermal dose logging',
    cryocap: 'Built-in ESP32 10 s CSV dose record',
    paxman: 'Coolant log (no direct skin dose log)',
    amma: 'No per-patient skin logging',
    coldGel: 'None',
  },
  {
    feature: 'Power-outage resilience',
    cryocap: 'Compatible with 12 V battery backup',
    paxman: 'Halts immediately on AC loss',
    amma: 'Halts pump on AC loss',
    coldGel: 'Passive (requires frequent swaps)',
  },
];

export const EXPERIMENTS: ExperimentCard[] = [
  {
    id: 'E1',
    title: 'Eutectic Plateau & Cycle Stability',
    question: 'Does 100 g of MgSO₄ eutectic hold a flatter, colder phase-change plateau than plain ice?',
    variableChanged: '100 g eutectic sample vs. 100 g plain ice in closed box (10 freeze–thaw cycles)',
    metric: 'Plateau temperature (°C) and duration (min)',
    runs: '3 runs each',
    modeledPrediction: 'Eutectic plateau near -3.7°C to -3.9°C vs. plain ice 0°C; passes if -3.0 to -4.5°C',
    detailNote: 'Plain ice lasts longer per gram because of higher latent heat (~334 kJ/kg), whereas MgSO₄ wins on lower plateau temperature.',
  },
  {
    id: 'E2',
    title: 'Eutectic vs. Plain Ice Cooling',
    isKey: true,
    question: 'How much colder is the scalp skin foil under MgSO₄ eutectic pouches than plain ice?',
    variableChanged: 'Only pouch fill: MgSO₄·11H₂O eutectic vs. plain ice (Layer B, dry hair, 50 mL/min)',
    metric: 'Skin avg (T5/T6) over minutes 30–40',
    runs: '3 + 3 runs',
    modeledPrediction: '~19.0°C (eutectic) vs. ~20.3°C (plain ice) — ≈1.3°C colder',
    detailNote: 'Local fair pass mark: eutectic beats plain ice by at least 1.0°C with repeat runs agreeing within ±0.5°C.',
  },
  {
    id: 'E3',
    title: 'Layer A (Tubes) vs. Layer B (Bladder)',
    isKey: true,
    question: 'How much thermal resistance is eliminated by heat-sealed wide channels vs. round IV tubing?',
    variableChanged: 'Layer A (IV tube taped on foil, 15 mm pitch) vs. Layer B (heat-sealed freezer bag bladder)',
    metric: 'Skin avg (°C) & layer resistance R = (T_skin − T2)·A / P_cool',
    runs: '3 + 3 runs',
    modeledPrediction: '~22.0°C (Layer A) vs. ~19.0°C (Layer B) — ≈2.3–3.0°C improvement',
    detailNote: 'Broad-contact flat channels eliminate air gaps around round tubes, lowering cap-to-scalp thermal resistance.',
  },
  {
    id: 'E4',
    title: 'Hair & Contact Layer Insulation',
    question: 'How strongly do hair thickness and dampening affect the achieved scalp skin temperature?',
    variableChanged: 'Bare / wet cotton / damp pad / dry pad / double dry hair pad',
    metric: 'Skin avg (°C) for each contact layer',
    runs: '2 runs each',
    modeledPrediction: 'Bare ~2°C · Wet ~1°C · Damp ~7°C · Dry ~19°C · Double dry ~25°C',
    detailNote: 'Readings below 18°C are not failures—they demonstrate spare cooling capacity that a closed-loop pump controller can modulate.',
  },
  {
    id: 'E5',
    title: 'Coolant Flow Rate Sensitivity',
    question: 'Does doubling or halving the scaled flow rate (50 mL/min = 1/6 of full cap) alter skin temperature?',
    variableChanged: '25, 50, and 100 mL/min adjusted via IV roller clamp (measured with cup & timer)',
    metric: 'Skin avg (°C) & return-supply ΔT (T3 − T2)',
    runs: '2 runs each',
    modeledPrediction: '25 mL/min (+1.4°C) · 50 mL/min (0.0°C) · 100 mL/min (-0.7°C)',
    detailNote: 'Full cap design targets 300 mL/min across 4 parallel zones; 50 mL/min scales proportionally to the 0.01 m² test plate.',
  },
  {
    id: 'E6',
    title: 'Cartridge Endurance Test',
    question: 'How many hours of active cooling does a single 250 g eutectic pouch deliver before T2 exceeds 0°C?',
    variableChanged: 'Single 250 g eutectic pouch run continuously until supply tube T2 > 0°C',
    metric: 'Active cooling hours per kg PCM',
    runs: '2 runs',
    modeledPrediction: '~2–3 h estimated per 250 g test-plate pouch (scaled energy budget: 1 kg cartridges)',
    detailNote: 'Determines exact cartridge swap interval for 3 h (1.7–2.2 kg), 4 h (2.2–2.8 kg), and 6 h (4–5 kg) infusion sessions.',
  },
];

export const ESP32_PINOUT: PinoutEntry[] = [
  {
    sensor: 'T1',
    gpio: 'GPIO 36 (VP)',
    location: 'Submerged in coolant bath',
    component: 'Waterproof NTC 10k probe',
    role: 'Tracks PCM bath temperature & plateau drift',
  },
  {
    sensor: 'T2',
    gpio: 'GPIO 39 (VN)',
    location: 'Supply tube at plate inlet',
    component: 'NTC 10k bead (MF52, B3950)',
    role: 'Measures inlet fluid temperature; E6 trigger (>0°C)',
  },
  {
    sensor: 'T3',
    gpio: 'GPIO 34',
    location: 'Return tube at plate outlet',
    component: 'NTC 10k bead (MF52, B3950)',
    role: 'Computes ΔT for heat transfer Q = ṁ·c_p·(T3 − T2)',
  },
  {
    sensor: 'T4',
    gpio: 'GPIO 35',
    location: 'Under 2 mm aluminum core plate',
    component: 'NTC 10k bead + thermal paste',
    role: 'PID/PWM feedback for 37°C core & 45°C cut-off',
  },
  {
    sensor: 'T5',
    gpio: 'GPIO 32',
    location: 'Kitchen-foil skin surface (center)',
    component: 'Thin NTC 10k bead',
    role: 'Primary simulated scalp skin temperature sensor',
  },
  {
    sensor: 'T6',
    gpio: 'GPIO 33',
    location: 'Kitchen-foil skin (2 cm from edge)',
    component: 'Thin NTC 10k bead',
    role: 'Checks thermal uniformity across 10×10 cm zone',
  },
  {
    sensor: 'Heater PWM',
    gpio: 'GPIO 25',
    location: 'Core underside heater driver',
    component: 'IRLZ44N logic-level MOSFET',
    role: 'Switches 4×3.3 Ω 5 W series resistors (10.9 W max)',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: 'Phase 1',
    title: 'Digital Twin & System Architecture',
    status: 'Current',
    timeframe: 'Completed / Active',
    summary: 'Calibrated heat-flow modeling, safety-chain redesign, poster corrections, and ESP32 firmware planning before physical bench runs.',
    deliverables: [
      'Corrected 30% glycerol properties (1,075 kg/m³, -9.5°C fp) and MgSO₄·11H₂O hydrate formula',
      'Designed 3-layer heater safety chain (2 A fuse, KSD301 60°C NC switch, 45°C ESP32 cut-off)',
      'Built interactive digital twin simulator with CSV dose-record export and fault injection',
      'Drafted ISEF Research Plan, Risk Assessment (Form 3), and Test Plate BOM (~330–380 EGP)',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'BASEF Physical Bench Validation',
    status: 'Next',
    timeframe: 'Pre-Fair Build & Testing',
    summary: 'Assemble the 10×10 cm heated bench plate (no human subjects), calibrate all 6 NTC sensors in ice water and 37°C reference bath, and execute E1–E6.',
    deliverables: [
      'Measure baseline P_loss with lid on and pump off before running E1–E6',
      'Record empirical curves for E1 (10 freeze–thaw cycles), E2 (eutectic vs. ice), and E3 (Layer A vs. B)',
      'Complete E4 (hair pads), E5 (flow rates 25/50/100 mL/min), and E6 (250 g pouch endurance)',
      'Scale to full-head heated mannequin with 4 parallel zones and 12 V battery outage run',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Clinical Pilot & Regulatory Path',
    status: 'Future',
    timeframe: 'Post-Fair Translation',
    summary: 'Partner with Egyptian university oncology units and NGO hospitals (such as Baheya) for ethics-approved feasibility trials and local manufacturing.',
    deliverables: [
      'Obtain IRB / ethics committee approval before any human-participant testing or surveys',
      'Pursue Egyptian Drug Authority registration, ISO 13485 QMS, and IEC 60601-1 electrical safety',
      'Conduct freedom-to-operate patent review (vs. US 4,566,455, Paxman, Amma) prior to filing',
      'Validate reusable base unit + per-patient cap kit model (2,000–3,000 EGP kit hypothesis)',
    ],
  },
];

export const JUDGE_QA: JudgeQA[] = [
  {
    question: 'How is CryoCap different from Amma or a 1986 ice-water cooler (US 4,566,455)?',
    answer: 'Plain ice sits near 0°C and drifts warmer as it dilutes. CryoCap uses a MgSO₄·11H₂O eutectic PCM that holds near -3.7°C until exhausted, paired with ESP32 skin-temperature dose logging.',
  },
  {
    question: 'What scalp temperature did you achieve?',
    answer: 'Phase 1 reports modeled scalp-skin predictions (~19.0°C for Layer B + eutectic + dry hair), never coolant temperature. Physical bench measurements will replace modeled graphs in Phase 2.',
  },
  {
    question: 'Why choose MgSO₄ over NaCl, KCl, or Na₂SO₄?',
    answer: 'Na₂SO₄ (-1.2°C) is too warm to match commercial chillers; KCl (-10.7°C) and NaCl (-21°C) risk over-cooling and tissue injury. MgSO₄ (-3.7°C to -3.9°C) closely matches Paxman (-4°C to -5°C) while staying cheap and low-toxicity.',
  },
  {
    question: 'Did you test CryoCap on people?',
    answer: 'No, deliberately. ISEF/BASEF rules require IRB approval and prohibit unapproved medical procedures on humans; Phase 2 uses a calibrated 10×10 cm heated aluminum bench plate and mannequin head.',
  },
  {
    question: 'How long does one frozen cartridge last?',
    answer: 'Modeled energy budget (200–250 kJ/kg latent heat, 70% usable) estimates 1.7–2.2 kg for a 3 h session, 2.2–2.8 kg for 4 h, and 4–5 kg for 6 h—using swappable 1 kg flat pouches. E6 measures exact hours/kg.',
  },
  {
    question: 'What about contraindications and scalp metastases?',
    answer: 'Scalp cooling is contraindicated in blood cancers and cold-sensitivity disorders (e.g., cold agglutinin disease). Reported scalp metastasis risk is low in solid tumors (appearing only alongside other metastases in SCALP trial follow-up).',
  },
];

export const CITATIONS: CitationItem[] = [
  {
    authors: 'GLOBOCAN 2022 (IARC / WHO)',
    title: 'Egypt Cancer Fact Sheet — 26,845 new breast cancer cases (34.9% of female cancers)',
    venue: 'World Health Organization',
    link: 'https://gco.iarc.who.int/media/globocan/factsheets/populations/818-egypt-fact-sheet.pdf',
  },
  {
    authors: 'Genceli, F. E., Himawan, C., & Witkamp, G. J. (2005)',
    title: 'Inline determination of supersaturation and metastable zone width of MgSO₄·11H₂O',
    venue: 'Journal of Crystal Growth, 275(1–2)',
  },
  {
    authors: 'Janssen, F. E. M., Van Leeuwen, G. M. J., & Van Steenhoven, A. A. (2005)',
    title: 'Modelling of temperature and perfusion during scalp cooling',
    venue: 'Physics in Medicine & Biology, 50(17), 4065–4073',
  },
  {
    authors: 'Nangia, J. et al. (2017)',
    title: 'Effect of a scalp cooling device on alopecia in women undergoing chemotherapy for breast cancer (SCALP RCT)',
    venue: 'JAMA, 317(6), 596–605',
  },
  {
    authors: 'Rugo, H. S. et al. (2017)',
    title: 'Association between use of a scalp cooling device and alopecia after chemotherapy for breast cancer',
    venue: 'JAMA, 317(6), 606–614',
  },
  {
    authors: 'Paxman Scalp Cooling & Amma (Cooler Heads)',
    title: 'Commercial benchmark coolant temperatures and system specifications',
    venue: 'Manufacturer clinical documentation',
  },
  {
    authors: 'ISEF International Rules & Judging Criteria',
    title: 'Human participants and risk assessment standards for medical engineering prototypes',
    venue: 'Society for Science',
  },
];

export const ENERGY_BUDGET_TABLE = [
  { session: 'Short (1 h infusion)', duration: '3 h total', pcmNeeded: '1.7–2.2 kg', swaps: '2 × 1 kg pouches' },
  { session: 'Typical (2 h infusion)', duration: '4 h total', pcmNeeded: '2.2–2.8 kg', swaps: '3 × 1 kg pouches' },
  { session: 'Long (3 h infusion)', duration: '6 h total', pcmNeeded: '4.0–5.0 kg', swaps: '4–5 × 1 kg pouches' },
];
