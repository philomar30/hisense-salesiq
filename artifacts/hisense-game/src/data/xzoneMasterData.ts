import type { ProductConfig } from "./types";

export const xzoneMasterProduct: ProductConfig = {
  id: "xzone-master",
  name: "X-zone Master Series",
  seriesName: "X-zone Master",
  model: "X-in-One Washer Dryer",
  tagline: "Your Laundry, Your Rules.",
  type: "washer-dryer",
  division: "HA" as const,
  brand: "Hisense" as const,
  icon: "💨",
  color: "from-rose-500 to-orange-600",
  spec: {
    series: "X-zone Master",
    type: "Washer Dryer Combo",
    washCapacity: "12 kg",
    dryCapacity: "8 kg",
    miniDrums: "2 × 1 kg dedicated care zones",
    heatPumpTemp: "40°C gentle drying",
    energySaving: "50% vs conventional dryers",
    noiseLevel: "< 49 dB (all drums running)",
    vibration: "< 0.3mm",
    autoDosing: "20 loads",
  },
  specHighlights: [
    { label: "Wash", value: "12kg" },
    { label: "Dry", value: "8kg" },
    { label: "Care Zones", value: "2×1kg" },
    { label: "Noise", value: "<49dB" },
  ],
  categories: [
    { icon: "💎", label: "Unique", desc: "X-in-One, Heat Pump (40°C), Modular Design — top differentiators" },
    { icon: "🏆", label: "Leading", desc: "DIV System, iPlay™, AI Super Wash & Dry (13 sensors)" },
    { icon: "🔧", label: "Essential", desc: "ConnectLife, Auto Dosing, iJet, Drum Light, Hygiene Guard" },
  ],
  categoryMeta: [
    { id: "Unique", label: "Unique", icon: "💎", color: "text-rose-400" },
    { id: "Leading", label: "Leading", icon: "🏆", color: "text-yellow-400" },
    { id: "Essential", label: "Essential", icon: "🔧", color: "text-purple-400" },
    { id: "Sales", label: "Sales", icon: "💬", color: "text-orange-400" },
  ],
  quizQuestions: [
    {
      id: 1, category: "Unique",
      question: "What is the full capacity breakdown of the X-zone Master X-in-One system?",
      options: ["10kg washer + 6kg dryer", "12kg washer + 8kg heat pump dryer + 2×1kg dedicated care zones", "14kg washer + 10kg dryer + 1kg care zone", "12kg washer + 12kg condenser dryer"],
      correctIndex: 1,
      explanation: "The X-in-One combines: 12kg washing capacity, 8kg heat pump drying, and dual 1kg dedicated care zones for delicate items like baby bibs, silk, or pet toys — all in one system.",
      points: 150
    },
    {
      id: 2, category: "Unique",
      question: "At what temperature does the Heat Pump drying system operate?",
      options: ["20°C", "40°C", "60°C", "80°C"],
      correctIndex: 1,
      explanation: "The Heat Pump dries at a gentle 40°C — like sunlight — preventing shrinkage and fabric damage. Conventional dryers use 65°C+ which harms delicate fabrics.",
      points: 100
    },
    {
      id: 3, category: "Unique",
      question: "How much energy does the Heat Pump drying system save compared to conventional dryers?",
      options: ["20% less energy", "35% less energy", "50% less energy", "70% less energy"],
      correctIndex: 2,
      explanation: "The Heat Pump saves 50% in energy compared to conventional dryers — using superior internal heat circulation to dry clothes efficiently at a gentle 40°C.",
      points: 100
    },
    {
      id: 4, category: "Unique",
      question: "What does the Modular Design of the X-zone Master allow?",
      options: ["The drum can be removed for cleaning", "Vertical stacking, side-by-side placement, or standalone use — scalable from 3 to 9 drums", "The door can be repositioned to open from either side", "The machine can be converted between a washer and a dryer by changing modules"],
      correctIndex: 1,
      explanation: "Modular Design allows vertical stacking, side-by-side placement, or standalone use — and you can scale from 3 to 5, 7, or 9 drums to meet growing laundry demands. Your laundry, your layout.",
      points: 150
    },
    {
      id: 5, category: "Leading",
      question: "What does the DIV System in the X-zone Master stand for, and what noise level does it achieve?",
      options: ["3 Direct Drive + 5 Inverter + 8 Vibration Reduction; below 49 dB", "5 Direct Inverter + 3 Vibration dampers; below 55 dB", "Dual Inverter + Vibration dampener; below 45 dB", "Direct Inverter Vibration; below 60 dB"],
      correctIndex: 0,
      explanation: "DIV System = 3 Direct Drive + 5 Inverter + 8 Vibration Reduction technologies. Even when all three drums run simultaneously, noise stays below 49 dB and vibration below 0.3mm.",
      points: 150
    },
    {
      id: 6, category: "Leading",
      question: "What is the maximum vibration level of the X-zone Master's DIV System?",
      options: ["Less than 1.5mm", "Less than 0.8mm", "Less than 0.5mm", "Less than 0.3mm"],
      correctIndex: 3,
      explanation: "Even with all three drums running simultaneously, the DIV System keeps vibration below 0.3mm — so the machine stays stable and quiet no matter how heavy the load.",
      points: 100
    },
    {
      id: 7, category: "Leading",
      question: "How many sensors does AI Super Wash & Dry use to optimise the wash-dry cycle?",
      options: ["5 sensors", "8 sensors", "13 sensors", "20 sensors"],
      correctIndex: 2,
      explanation: "AI Super Wash & Dry is equipped with 13 sensors that auto-detect load weight, turbidity, and temperature — intelligently adjusting water and power usage for precise, hands-off results.",
      points: 100
    },
    {
      id: 8, category: "Essential",
      question: "How long does the Wash & Dry 49' program take to complete?",
      options: ["20 minutes", "35 minutes", "49 minutes", "60 minutes"],
      correctIndex: 2,
      explanation: "Wash & Dry 49' completes a full wash and dry cycle in just 49 minutes for a 1kg load — perfect for everyday items that need to be clean and dry quickly.",
      points: 100
    },
    {
      id: 9, category: "Essential",
      question: "How many loads of detergent can the Auto Dosing system on the X-zone Master store?",
      options: ["10 loads", "15 loads", "20 loads", "27 loads"],
      correctIndex: 2,
      explanation: "The X-zone Master's Auto Dosing system stores up to 20 loads of detergent — automatically dispensing the precise amount based on load weight, with the left dispenser also able to hold softener.",
      points: 100
    },
    {
      id: 10, category: "Essential",
      question: "What does the Drum Light feature do after the wash-dry cycle completes?",
      options: ["Flashes to indicate a fault", "Remains illuminated to remind you to remove your clothes", "Displays a colour code for the washing program used", "Turns red if clothes are not removed within 30 minutes"],
      correctIndex: 1,
      explanation: "The Drum Light stays illuminated after the cycle is complete — reminding you to remove your clothes. Even when the machine is off, opening the door keeps the drum light on for easy access.",
      points: 100
    },
    {
      id: 11, category: "Unique",
      question: "Why is the X-in-One system ideal for families who wash different types of garments?",
      options: ["It has a separate detergent for each drum type", "Precision care for every fabric — baby items, silk, and regular clothes can all be washed in one cycle without cross-contamination", "It uses artificial intelligence to sort clothes automatically between drums", "The drums rotate at different speeds simultaneously for multi-fabric loads"],
      correctIndex: 1,
      explanation: "X-in-One provides isolated care for every fabric type. Baby bibs, pet toys, and delicate silk items can be cleaned in the dedicated 1kg care zones — completely separate from the main load, eliminating cross-contamination.",
      points: 150
    },
    {
      id: 12, category: "Leading",
      question: "What does the iPlay™ screen on the X-zone Master help customers do?",
      options: ["Watch TV while waiting for the wash to finish", "Clearly understand each cycle and function via vibrant colour display, and select programs by knob or touch", "Connect the machine to a smartphone for remote control", "Access the machine's self-diagnosis results"],
      correctIndex: 1,
      explanation: "iPlay™ uses a 3.55-inch TFT colour screen to clearly explain every cycle and function in vibrant colour — making program selection intuitive via knob or touchscreen for all age groups.",
      points: 100
    },
    {
      id: 13, category: "Essential",
      question: "What does Eco Refresh on the X-zone Master save compared to a traditional wash cycle?",
      options: ["30% less energy", "50% less time", "96% less water", "75% less detergent"],
      correctIndex: 2,
      explanation: "Eco Refresh saves up to 96% more water than traditional washing cycles — quickly revitalising clothes by smoothing out wrinkles with just a tiny amount of water.",
      points: 100
    },
    {
      id: 14, category: "Essential",
      question: "What does Allergy Care on the X-zone Master achieve that is independently verified?",
      options: ["Removes 95% of pet hair from clothing", "Eliminates 99.99% of harmful bacteria including E.coli and Staphylococcus aureus — tested by SGS", "Removes all synthetic fragrance from clothing", "Reduces allergen levels to hospital-grade standards"],
      correctIndex: 1,
      explanation: "Allergy Care's sterilisation drying eliminates 99.99% of harmful bacteria including E.coli and Staphylococcus aureus — independently tested by SGS, making it a scientifically credible claim.",
      points: 150
    },
    {
      id: 15, category: "Sales",
      question: "A family has a newborn and is worried about cross-contamination between baby clothes and adult clothing. Which X-zone Master feature is your best answer?",
      options: ["Allergy Care program in the main drum", "The dedicated 1kg Baby Care zone in X-in-One — completely separate, isolated washing for baby items", "Hygiene Guard with 99.99% bacteria elimination", "Separate wash cycles run back-to-back for different loads"],
      correctIndex: 1,
      explanation: "X-in-One's dedicated 1kg Baby Care zone provides completely isolated washing for baby items — no cross-contamination with adult clothes, delicate fabrics handled with precision care.",
      points: 200
    },
    {
      id: 16, category: "Unique",
      question: "What does Heat Pump technology prevent that conventional dryers at 65°C cannot?",
      options: ["It prevents clothes from over-spinning during drying", "It prevents shrinkage and fabric damage by drying at a gentle 40°C instead of 65°C+", "It prevents condensation from building up inside the drum", "It prevents static electricity from building up on synthetic fabrics"],
      correctIndex: 1,
      explanation: "Conventional dryers use 65°C+ which harms delicate fabrics — causing shrinkage, colour fading, and weakening fibres. The Heat Pump's 40°C is gentle enough for delicate and high-end garments.",
      points: 150
    },
    {
      id: 17, category: "Leading",
      question: "What does iFit mean for the X-zone Master system?",
      options: ["The machine auto-fits the cycle length to the load size", "A 595mm depth profile for seamless kitchen cabinet integration, supporting 12+1+1kg capacity", "iFit monitors fitness metrics and optimises cycles for sportswear", "The machine fits into standard laundry alcoves without modifications"],
      correctIndex: 1,
      explanation: "iFit on the X-zone Master means a 595mm depth profile — allowing seamless kitchen integration while still providing the full 12+1+1kg combined capacity, eliminating spatial constraints.",
      points: 100
    },
    {
      id: 18, category: "Sales",
      question: "A customer living in a small apartment wants one appliance that washes AND dries without using massive amounts of energy. What is your answer?",
      options: ["The 1i series with the Quicker function", "The X-zone Master with Heat Pump drying — washes and dries at 40°C using 50% less energy than conventional dryers", "The 5i series with Eco Refresh for quick refresh cycles", "The PureFlat Smart Series with Metal-Tech Cooling for temperature efficiency"],
      correctIndex: 1,
      explanation: "The X-zone Master's Heat Pump drying gives a full wash AND dry in one machine, using 50% less energy than conventional dryers. Ideal for apartments without space or budget for two separate appliances.",
      points: 200
    },
  ],
  features: [
    {
      id: "x-in-one", name: "X-in-One System", category: "Unique", icon: "🔀",
      shortDesc: "12kg wash + 8kg dry + 2×1kg care zones",
      fullDesc: "The X-in-One is the flagship innovation: a 12kg washing drum, an 8kg heat pump drying system, and two dedicated 1kg care zones — all in one machine. Each zone provides isolated, precision care for different fabric types simultaneously, eliminating cross-contamination between delicate items and regular clothes.",
      benefit: "One machine does everything. Baby clothes, silk, delicates, and regular loads all cared for separately in a single cycle. No compromises.",
      promoterTip: "Ask: 'How do you currently wash your baby's clothes separately from yours?' Then show X-in-One as the solution that handles everything in one go.",
      color: "from-rose-500/20 to-orange-500/20"
    },
    {
      id: "heat-pump", name: "Heat Pump Drying", category: "Unique", icon: "🌡️",
      shortDesc: "40°C gentle dry — saves 50% energy",
      fullDesc: "The Heat Pump system circulates heat internally via an integrated condenser, evaporator, and compressor — delivering a precise, gentle 40°C dry that protects even the most delicate fabrics from shrinkage and damage. Compared to conventional 65°C dryers, it saves 50% in energy.",
      benefit: "Dry your most precious garments without fear of shrinkage. Save 50% on drying energy. The only dryer technology that truly cares for clothes.",
      promoterTip: "Compare: 'Conventional dryers run at 65°C — that's why clothes shrink. Our Heat Pump runs at 40°C, like natural sunlight drying, but in minutes.'",
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      id: "modular-design", name: "Modular Design", category: "Unique", icon: "🧩",
      shortDesc: "Stack, side-by-side, or standalone — your choice",
      fullDesc: "The X-zone Master's modular design allows vertical stacking, side-by-side placement, or standalone use. You can also scale from 3 to 5, 7, or 9 drums as your laundry needs grow — making it adaptable for apartments, large homes, and commercial settings.",
      benefit: "Your laundry space, designed your way. Scale as your family grows. Arrange to fit any room layout without architectural constraints.",
      promoterTip: "Show the stacked configuration diagram. 'Whether it's a one-bedroom apartment or a large family home, this adapts to your space and grows with you.'",
      color: "from-indigo-500/20 to-purple-500/20"
    },
    {
      id: "div-system", name: "DIV System", category: "Leading", icon: "🔇",
      shortDesc: "3+5+8 tech: <49dB, <0.3mm vibration",
      fullDesc: "The DIV System integrates 3 Direct Drive, 5 Inverter, and 8 Vibration Reduction technologies — delivering ultra-smooth, whisper-quiet operation below 49 dB with vibration of less than 0.3mm, even when all three drums run simultaneously.",
      benefit: "Run the machine anytime without disturbing the household. Below 49 dB is quieter than a library — virtually silent laundry.",
      promoterTip: "Run the machine and stand next to it. 'That's below 49 decibels — you could use this in the early morning without waking anyone up.'",
      color: "from-slate-500/20 to-zinc-500/20"
    },
    {
      id: "iplay-xz", name: "iPlay™ (3.55\" TFT)", category: "Leading", icon: "🖥️",
      shortDesc: "Colour screen — intuitive for every user",
      fullDesc: "The iPlay 3.55-inch TFT colour screen enhances the laundry routine with vibrant colour and clarity, clearly illustrating cycles and functions. Programs can be selected via the control knob or touchscreen — making even complex wash-dry cycles simple to set up.",
      benefit: "No manual needed. Every function explained in colour at a glance — from quick washes to complex wash-and-dry programs.",
      promoterTip: "Turn on the panel. 'Notice how each program shows in vibrant colour? Even first-time users know exactly what to select.'",
      color: "from-violet-500/20 to-purple-500/20"
    },
    {
      id: "ai-super-wash-dry", name: "AI Super Wash & Dry", category: "Leading", icon: "🤖",
      shortDesc: "13 sensors for fully automated results",
      fullDesc: "Equipped with 13 sensors, AI Super Wash & Dry auto-detects load weight, turbidity (water cloudiness), and temperature to optimise wash-dry cycles. Flow agent and refrigerant sensors further maximise energy efficiency — delivering precise results with zero manual input.",
      benefit: "Zero guesswork. 13 sensors mean the machine always uses the exact right amount of water, energy, and time for your load.",
      promoterTip: "Ask: 'What if your machine could figure out the perfect settings for any load automatically?' Then introduce AI Super Wash & Dry's 13 sensors.",
      color: "from-cyan-500/20 to-blue-500/20"
    },
    {
      id: "auto-dosing-xz", name: "Auto Dosing", category: "Essential", icon: "🧪",
      shortDesc: "Stores 20 loads, auto-dispenses perfectly",
      fullDesc: "Auto Dosing automatically selects the precise amount of detergent based on load weight — storing up to 20 loads of detergent. The left dispenser can hold either softener or detergent for maximum flexibility.",
      benefit: "Perfect detergent dosing every time. Less residue on clothes. Less waste. Never measure detergent manually again.",
      promoterTip: "Show the dispenser: '20 loads stored. It doses precisely based on load weight — no residue, no overdosing, no underdosing.'",
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "drum-light", name: "Drum Light", category: "Essential", icon: "💡",
      shortDesc: "Stays on after cycle to remind you",
      fullDesc: "The Drum Light stays illuminated after the wash-dry cycle is complete to remind you to remove your clothes. Even when the machine is off, opening the door keeps the light on — helping you retrieve every last sock and small item.",
      benefit: "Never leave clothes sitting in the machine. Always clearly see every item when unloading — even small items in a dark drum.",
      promoterTip: "Open the door after a demo cycle. 'The light stays on to remind you — and when the machine is off, opening the door lights it up automatically.'",
      color: "from-yellow-500/20 to-amber-500/20"
    },
    {
      id: "wash-dry-49", name: "Wash & Dry 49'", category: "Essential", icon: "⏱️",
      shortDesc: "Washed AND dried in 49 minutes",
      fullDesc: "Wash & Dry 49' completes a full wash-and-dry cycle in just 49 minutes for a 1kg load — the perfect solution for everyday laundry items that need to be clean and dry quickly without sacrificing care.",
      benefit: "Put clothes in dirty, take them out clean and dry in under an hour. Perfect for small loads in a hurry.",
      promoterTip: "Ask: 'What if you could have clean, dry clothes in 49 minutes from a cold, dirty start?' This is the answer for busy professionals and families.",
      color: "from-teal-500/20 to-cyan-500/20"
    },
    {
      id: "ijet-xz", name: "iJet™ Technology", category: "Essential", icon: "🚿",
      shortDesc: "Triple-spray for 38% better cleaning",
      fullDesc: "iJet™ combines a recirculating jet, pure water spray, and pre-mixing function — boosting wash effectiveness by 38% in the Quick Wash program. The pre-mixing function dissolves detergent before it touches clothes for a deeper, gentler clean.",
      benefit: "Dramatically better cleaning in Quick Wash. Your clothes come out cleaner because the water and detergent penetrate fabrics more deeply.",
      promoterTip: "Open the door to show the nozzles: 'These two nozzles — one pure water spray, one recirculating jet — together boost cleaning by 38%. Even on Quick Wash.'",
      color: "from-sky-500/20 to-blue-500/20"
    },
    {
      id: "allergy-care-xz", name: "Allergy Care", category: "Essential", icon: "🌸",
      shortDesc: "SGS-tested: 99.99% bacteria eliminated",
      fullDesc: "Allergy Care's sterilisation drying process uses high-temperature hot air to eliminate 99.99% of harmful bacteria — including E.coli and Staphylococcus aureus — independently tested and verified by SGS.",
      benefit: "Independently certified: 99.99% bacteria eliminated. The most credible hygiene claim you can make to any customer.",
      promoterTip: "Show the SGS certification reference. 'SGS-tested — that means a third party verified the 99.99% figure. This isn't just a marketing claim.'",
      color: "from-pink-500/20 to-rose-500/20"
    },
    {
      id: "eco-refresh-xz", name: "Eco Refresh", category: "Essential", icon: "🌱",
      shortDesc: "96% less water, removes wrinkles fast",
      fullDesc: "Eco Refresh revitalises clothes by smoothing out wrinkles with just a tiny amount of water — saving up to 96% more water than a traditional washing cycle. Perfect for clothes that just need freshening up.",
      benefit: "Refresh clothes in minutes, use almost no water. Sustainable, fast, and practical for lightly worn items.",
      promoterTip: "Eco Refresh is great for sustainable-minded customers: 'Imagine refreshing your clothes with 96% less water. That's the equivalent of a full kettle vs a bathtub.'",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      id: "ifit-xz", name: "iFit™ Integration", category: "Leading", icon: "📐",
      shortDesc: "595mm depth fits into kitchen cabinets",
      fullDesc: "iFit™ provides a 595mm depth profile — allowing the X-zone Master to integrate seamlessly into kitchen cabinetry while delivering the full 12+1+1kg combined capacity. Eliminates the spatial constraints that make most washer-dryers impossible to install in modern kitchens.",
      benefit: "A full washer-dryer system that fits into your kitchen like a standard appliance. Maximum capacity, minimum footprint.",
      promoterTip: "For apartment customers: 'Most washer-dryers can't fit into a standard kitchen. At 595mm deep, this one can — without giving up any capacity.'",
      color: "from-purple-500/20 to-violet-500/20"
    },
  ],
  matchPairs: [
    { id: 1, feature: "X-in-One System", benefit: "12kg wash + 8kg dry + 2×1kg isolated care zones" },
    { id: 2, feature: "Heat Pump (40°C)", benefit: "Gentle drying that saves 50% energy vs conventional" },
    { id: 3, feature: "Modular Design", benefit: "Stack, side-by-side, or standalone — scales 3 to 9 drums" },
    { id: 4, feature: "DIV System", benefit: "Below 49 dB noise and under 0.3mm vibration" },
    { id: 5, feature: "AI Super Wash & Dry", benefit: "13 sensors auto-optimise every wash-dry cycle" },
    { id: 6, feature: "Wash & Dry 49'", benefit: "1kg load washed AND dried in just 49 minutes" },
    { id: 7, feature: "Allergy Care", benefit: "SGS-certified: 99.99% bacteria eliminated" },
    { id: 8, feature: "Auto Dosing", benefit: "Stores 20 loads, auto-dispenses the right amount" },
    { id: 9, feature: "Drum Light", benefit: "Stays on after cycle — reminds you to remove clothes" },
    { id: 10, feature: "Eco Refresh", benefit: "Removes wrinkles using 96% less water" },
  ],
  achievements: [
    { id: "perfect-quiz", name: "Perfect Quiz", icon: "🏅", description: "100% on the quiz" },
    { id: "speed-demon", name: "Speed Demon", icon: "⚡", description: "Answer 3 in a row in under 5 seconds" },
    { id: "streak-master", name: "Streak Master", icon: "🔥", description: "5-question streak" },
    { id: "explorer", name: "Feature Explorer", icon: "🔍", description: "View all features in Explorer" },
    { id: "match-master", name: "Match Master", icon: "🎯", description: "All matches with no errors" },
    { id: "legend", name: "X-zone Master", icon: "👑", description: "Score 3000+ points" },
  ],
  sellingTips: [
    { icon: "🔀", feature: "X-in-One", tip: "Ask: 'How do you separate baby clothes, silk, and regular laundry?' Then show X-in-One handling all three simultaneously in isolated zones."},
    { icon: "🌡️", feature: "Heat Pump (40°C)", tip: "'Conventional dryers run at 65°C — that's why clothes shrink. At 40°C, we dry like sunlight, not like an oven. 50% less energy too.'"},
    { icon: "🔇", feature: "DIV System", tip: "Run all three drums and ask them to listen. 'Below 49 decibels. That's quieter than a library — you can run this overnight.'"},
    { icon: "⏱️", feature: "Wash & Dry 49'", tip: "Ask: 'What if you could put clothes in and have them washed AND dried in under an hour?' That's exactly what this program does for a 1kg load."},
    { icon: "🌸", feature: "Allergy Care", tip: "'SGS independently verified this: 99.99% of E.coli and Staphylococcus aureus eliminated. For families with allergy sufferers, this is the most important number in laundry.'"},
  ],
};
