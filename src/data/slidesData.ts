export interface SlideMeta {
  id: number;
  title: string;
  section: string;
  speakerNote: string;
}

export const DECK_SLIDES: SlideMeta[] = [
  {
    id: 1,
    title: 'CryoCap — Title & Identity',
    section: 'Cover',
    speakerNote:
      'Welcome judges. This is BMED-05, CryoCap—a semi-automated, compressor-free scalp cooling system designed to prevent chemotherapy-induced alopecia at a fraction of commercial cost. Everything you see today is Phase 1: calibrated thermal modeling, safety architecture, and our live digital twin before bench fabrication.',
  },
  {
    id: 2,
    title: 'The Gap & Engineering Objective',
    section: 'Problem',
    speakerNote:
      'Chemo hair loss hits 65% of patients, including over 26,000 new breast cancer cases yearly in Egypt. The SCALP trial showed 50.5% preservation when scalp skin stays at 18 to 22 degrees, yet commercial chillers cost $1,500 to $3,000 per course. Our goal is sustained 18–22°C cooling under 1,500 EGP in prototype parts.',
  },
  {
    id: 3,
    title: 'System Architecture & Early Lab Work',
    section: 'System',
    speakerNote:
      'CryoCap uses a closed loop: swappable 1 kg frozen eutectic pouches chill 30% glycerol, pumped by a 12 V DC pump through a flat-channel cap monitored by an ESP32 and six NTC sensors. On the left is our AI concept render; on the right are our preliminary bench materials—Epsom salt mix and glycerol coolant.',
  },
  {
    id: 4,
    title: 'Chemistry & Thermal Storage',
    section: 'Chemistry',
    speakerNote:
      'Why MgSO₄? Mixing 354 g Epsom salt with 646 g distilled water gives a 17.3 wt% eutectic freezing as MgSO₄·11H₂O at −3.7°C to −3.9°C—matching Paxman’s −4 to −5°C coolant without frostbite risk like NaCl at −21°C or warming drift like plain ice at 0°C. Our 30% glycerol stays liquid down to −9.5°C.',
  },
  {
    id: 5,
    title: 'Thermal Load, Energy Budget & Flow',
    section: 'Physics',
    speakerNote:
      'An adult scalp of 0.06 m² demands about 60 W for initial pull-down and 10 to 20 W steady hold. At 200–250 kJ/kg latent heat and 70% usable capacity, a typical 4-hour session needs 2.2 to 2.8 kg of PCM—which is why swappable 1 kg cartridges are central. Higher flow boosts pull-down; slower flow raises coil effectiveness.',
  },
  {
    id: 6,
    title: 'Five Engineering Upgrades',
    section: 'Upgrades',
    speakerNote:
      'Modeling exposed five real design flaws before we built anything. We upgraded taped round tubes to a flat heat-sealed bladder, split one high-pressure loop into four parallel zones, switched bulky steel probes to thin MF52 NTC beads, replaced dry gauze with dampened hair plus neoprene, and replaced a decaying water bag with an ESP32-held 37°C plate.',
  },
  {
    id: 7,
    title: 'Digital Twin & Cooling Dose',
    section: 'Software',
    speakerNote:
      'Our live web simulator at cryo-cap.vercel.app models T1 through T6, triggers 1 kg cartridge swap alerts, and exports ESP32-ready 10-second CSV logs. Most originally, it tracks a digital Cooling Dose Record—cumulative minutes in 18–22°C—something even Paxman’s clinical registry did not log session by session.',
  },
  {
    id: 8,
    title: 'Calibrated Heat-Flow Predictions',
    section: 'Model',
    speakerNote:
      'These are clearly labeled Phase 1 modeled predictions, accurate to plus or minus 2–3°C pending bench validation. Layer B with eutectic holds ~19°C—about 1.3°C colder than plain ice and 2.3°C colder than taped tubes—removing ~3.4 W. Notice dry thick hair warms the scalp past 22°C, highlighting why hair prep matters.',
  },
  {
    id: 9,
    title: '10×10 cm Bench Rig & Safety Chain',
    section: 'Hardware',
    speakerNote:
      'Because ISEF rules prohibit testing on people, we designed a 10×10 cm heated aluminum plate representing one-sixth of a scalp, scaled to 50 mL/min flow. It holds 37°C via an IRLZ44N MOSFET on ESP32 pin 25, protected by a three-layer chain: a 2 A fuse, a 60°C KSD301 hardware cut-off switch, and a 45°C firmware shut-off.',
  },
  {
    id: 10,
    title: 'Validation Protocol (E1–E6)',
    section: 'Protocol',
    speakerNote:
      'Six single-variable experiments validate every hypothesis: E1 checks plateau stability over 10 cycles, E2 compares eutectic versus plain ice, E3 compares Layer A versus Layer B, E4 tests hair contact, E5 tests flow rate, and E6 measures endurance per kilogram. Pass marks are −3 to −4.5°C plateau, at least 1°C advantage over ice, dry skin at or below 22°C, and ±0.5°C repeatability.',
  },
  {
    id: 11,
    title: 'Competitive Advantage & Economics',
    section: 'Impact',
    speakerNote:
      'Compared to Paxman and DigniCap at $1,500–$3,000 per course, CryoCap prototypes for 1,465 EGP (~$27) using only a standard chest freezer—no compressor or ultra-low freezer needed. Our bench validation plate adds just 330–380 EGP. We target Egyptian public and university oncology units and NGO hospitals like Baheya.',
  },
  {
    id: 12,
    title: 'Roadmap & Exhibition Close',
    section: 'Close',
    speakerNote:
      'Phase 1 is complete with our model, digital twin, safety chain, and protocol. Next for BASEF, we build the 350 EGP test plate, run E1–E6, and replace every modeled graph with measured curves. Long term: mannequin testing with wigs, IRB hospital pilot, and EDA / ISO 13485 regulatory clearance. Thank you—happy to take your questions or demo the live simulator.',
  },
];

export const EUTECTIC_COMPARISONS = [
  { name: 'NaCl Eutectic', temp: -21.0, range: '−21.0°C', note: 'Overcooling / frostbite risk', color: '#475569', highlight: false },
  { name: 'KCl Eutectic', temp: -10.7, range: '−10.7°C', note: 'Too cold for scalp skin', color: '#64748B', highlight: false },
  { name: 'Paxman Chiller', temp: -4.5, range: '−4.0 to −5.0°C', note: 'Commercial compressor loop', color: '#0369A1', highlight: false },
  { name: 'CryoCap MgSO₄·11H₂O', temp: -3.8, range: '−3.7 to −3.9°C', note: 'Flat phase-change plateau', color: '#0EA5E9', highlight: true },
  { name: 'Na₂SO₄ Eutectic', temp: -1.2, range: '−1.2°C', note: 'Too warm for full margin', color: '#D97706', highlight: false },
  { name: 'Plain Water Ice', temp: 0.0, range: '0.0°C → drifts', note: 'Warms as meltwater dilutes', color: '#94A3B8', highlight: false },
];

export const ENERGY_BUDGET_SESSIONS = [
  { label: 'Short Session', detail: '1 h infusion · 3 h total', minKg: 1.7, maxKg: 2.2, pct: 44 },
  { label: 'Typical Session', detail: '2 h infusion · 4 h total', minKg: 2.2, maxKg: 2.8, pct: 56 },
  { label: 'Long Session', detail: '3 h infusion · 6 h total', minKg: 4.0, maxKg: 5.0, pct: 100 },
];

export const FIVE_UPGRADES = [
  {
    id: 1,
    before: 'Taped IV tubes (15 mm pitch)',
    after: 'Heat-sealed flat bladder (Layer B)',
    gain: '~2.3°C colder contact',
  },
  {
    id: 2,
    before: 'Single series loop (~1.3 bar)',
    after: '4 parallel zones, 6 mm lines',
    gain: '~0.08 bar pressure drop',
  },
  {
    id: 3,
    before: '6 mm steel DS18B20 probes',
    after: 'Thin MF52 10k NTC beads',
    gain: 'Flush scalp contact',
  },
  {
    id: 4,
    before: 'Dry gauze + thick hair gap',
    after: 'Dampened hair + S/M/L neoprene cover',
    gain: '3–4°C saved',
  },
  {
    id: 5,
    before: '40°C decaying water bag',
    after: 'ESP32-held 37°C active test plate',
    gain: 'Realistic blood heat',
  },
];

export const E1_E6_MATRIX = [
  { id: 'E1', key: false, name: 'Plateau & Durability', variable: '100 g eutectic vs ice, 10 cycles', metric: 'Plateau °C & min', runs: '3 each' },
  { id: 'E2', key: true, name: 'Eutectic vs Plain Ice', variable: 'Frozen pouch chemistry', metric: 'Skin °C delta', runs: '3 + 3' },
  { id: 'E3', key: true, name: 'Layer A vs Layer B', variable: 'Taped tube vs heat-sealed bladder', metric: 'Skin °C & R', runs: '3 + 3' },
  { id: 'E4', key: false, name: 'Hair Contact', variable: 'None / wet / damp / dry / double dry', metric: 'Skin °C profile', runs: '2 each' },
  { id: 'E5', key: false, name: 'Flow Rate', variable: '25, 50, 100 mL/min (roller clamp)', metric: 'Skin °C & T3−T2', runs: '2 each' },
  { id: 'E6', key: false, name: 'Endurance', variable: 'One 250 g pouch until T2 > 0°C', metric: 'Hours per kg', runs: '2 runs' },
];

export const DECK_COMPETITION = [
  {
    metric: 'Cooling Source',
    cryocap: 'MgSO₄ eutectic (−3.7°C) + loop',
    paxman: 'Refrigeration compressor (−4 to −5°C)',
    manual: 'Frozen gel / ice (0°C or rapid drift)',
  },
  {
    metric: 'Nursing Burden',
    cryocap: 'Quick 1 kg pouch swap + alerts',
    paxman: 'Automated, stationary',
    manual: 'Manual cap swaps every 20–30 min',
  },
  {
    metric: 'Infrastructure',
    cryocap: 'Standard chest freezer only',
    paxman: 'Dedicated chiller unit + AC power',
    manual: 'Medical ultra-low freezer',
  },
  {
    metric: 'Session Telemetry',
    cryocap: 'Cooling Dose Record + 10 s CSV',
    paxman: 'No routine skin-temp logging',
    manual: 'None',
  },
  {
    metric: 'Cost Benchmark',
    cryocap: '1,465 EGP (~$27) prototype · 2–3k EGP kit*',
    paxman: '$1,500–$3,000+ / course',
    manual: 'High logistical / course cost',
  },
];

export const DECK_CITATIONS = [
  'Nangia et al. 2017 (JAMA — SCALP trial)',
  'Janssen et al. 2005',
  'Rao 1995',
  'Genceli et al. (MgSO₄·11H₂O)',
  'GLOBOCAN 2022 (Egypt)',
];
