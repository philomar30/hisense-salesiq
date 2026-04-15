import type { ProductConfig } from "./types";

export const washer5iProduct: ProductConfig = {
  id: "washer-5i",
  name: "Series 5i Washing Machine",
  seriesName: "infinite5i",
  model: "infinite5i — 10kg (UAE)",
  tagline: "Refine Cleanliness — iPlay™, iJet™ & iFit™ technology.",
  type: "washer",
  division: "HA" as const,
  brand: "Hisense" as const,
  icon: "🌊",
  color: "from-violet-500 to-indigo-600",
  spec: {
    model: "Hisense infinite5i",
    capacity: "10 kg",
    spinSpeed: "1500 RPM",
    depth: "550mm (iFit™)",
    drumDiameter: "536mm",
    display: "3.55\" TFT Color",
    motor: "BLDC Inverter",
    energyRating: "5 Star",
    waterRating: "5 Star",
    noiseLevel: "61 dB",
    color: "Black (UAE)",
    connectivity: "ConnectLife WiFi",
  },
  specHighlights: [
    { label: "Capacity", value: "10kg" },
    { label: "Energy", value: "5 Star" },
    { label: "Noise", value: "61dB" },
    { label: "Depth", value: "550mm" },
  ],
  categories: [
    { icon: "💎", label: "Unique", desc: "iPlay™ TFT screen, iFit™ slim design, iJet™ 38% better clean" },
    { icon: "🏆", label: "Key Features", desc: "Quicker function, 71% energy save, quick wash options, allergy care" },
    { icon: "🔧", label: "Essential", desc: "ConnectLife WiFi, steam sterilisation, anti-crease, drum clean" },
    { icon: "💬", label: "Sales", desc: "Customer scenario handling and objection responses" },
  ],
  categoryMeta: [
    { id: "Unique", label: "Unique", icon: "💎", color: "text-cyan-400" },
    { id: "Key Features", label: "Key Features", icon: "🏆", color: "text-yellow-400" },
    { id: "Essential", label: "Essential", icon: "🔧", color: "text-purple-400" },
    { id: "Sales", label: "Sales", icon: "💬", color: "text-orange-400" },
  ],
  quizQuestions: [
    {
      id: 1, category: "Unique",
      question: "What type and size of display does the iPlay™ feature use on the infinite5i?",
      options: ["1.5-inch LCD monochrome", "3.55-inch TFT colour touchscreen", "5-inch OLED display", "6.86-inch LED display"],
      correctIndex: 1,
      explanation: "iPlay™ features a 3.55-inch TFT colour screen — presenting every wash cycle in vibrant colour. Select programs via the control knob or touchscreen. No competitor in this segment offers a full-colour display.",
      points: 100
    },
    {
      id: 2, category: "Unique",
      question: "What is the depth of the infinite5i with iFit™ slim design technology?",
      options: ["640mm", "610mm", "550mm", "495mm"],
      correctIndex: 2,
      explanation: "The infinite5i uses iFit™ at just 550mm depth — the slimmest in its class for a 10kg machine. It fits perfectly under countertops and into tight kitchen or bathroom spaces.",
      points: 100
    },
    {
      id: 3, category: "Unique",
      question: "By how much does iJet™ technology boost washing effectiveness in the Quick Wash program?",
      options: ["15%", "25%", "38%", "50%"],
      correctIndex: 2,
      explanation: "iJet™ boosts washing effectiveness by 38% in the Quick Wash program, combining a hybrid recirculating jet, pure water spray, and pre-mixing function that dissolves detergent before it touches clothes.",
      points: 150
    },
    {
      id: 4, category: "Key Features",
      question: "How much energy does the infinite5i's Cold Wash technology save compared to warm cycles?",
      options: ["30%", "50%", "60%", "71%"],
      correctIndex: 3,
      explanation: "Cold Wash technology saves up to 71% on energy. It's the only machine in its class with both 5-star energy AND 5-star water ratings — the lowest running costs in the segment.",
      points: 150
    },
    {
      id: 5, category: "Unique",
      question: "What is the drum diameter of the infinite5i?",
      options: ["460mm", "496mm", "525mm", "536mm"],
      correctIndex: 3,
      explanation: "The infinite5i has a 536mm drum — the largest in its class. Clothes tumble freely for a better clean, and the large opening makes loading and unloading effortless.",
      points: 100
    },
    {
      id: 6, category: "Key Features",
      question: "What are the three Quick Wash cycle times available on the infinite5i?",
      options: ["10, 20 and 40 min", "15, 30 and 49 min", "20, 35 and 60 min", "30, 45 and 60 min"],
      correctIndex: 1,
      explanation: "The infinite5i offers 15-minute Quick Wash for light loads, 30-minute Express Wash for daily wear, and 49-minute Full Wash for heavier loads — plus the exclusive Quicker function to cut time even further.",
      points: 100
    },
    {
      id: 7, category: "Key Features",
      question: "What is the exclusive Quicker function on the infinite5i?",
      options: ["A turbo spin cycle that completes in 5 minutes", "A double-activation feature that cuts cycle time even further, only on Hisense 5i", "An automatic pre-soak that speeds up stain removal", "A fast-dry mode that runs after every wash"],
      correctIndex: 1,
      explanation: "Quicker is an exclusive Hisense 5i feature: activate it twice to cut cycle time even further. No competitor in this segment offers this function.",
      points: 150
    },
    {
      id: 8, category: "Key Features",
      question: "What noise level does the infinite5i operate at during washing?",
      options: ["72 dB", "67 dB", "61 dB", "55 dB"],
      correctIndex: 2,
      explanation: "At just 61 dB — quieter than a normal conversation — the infinite5i can run any time without disturbing the household. The dryer companion is even quieter at 57 dB, the lowest in its class.",
      points: 100
    },
    {
      id: 9, category: "Key Features",
      question: "What percentage of bacteria does the Allergy Care steam feature eliminate?",
      options: ["90%", "95.5%", "99%", "99.99%"],
      correctIndex: 3,
      explanation: "Allergy Care eliminates 99.99% of bacteria including Staphylococcus aureus and E. coli. Tested and certified by SGS. The antibacterial drum material keeps the machine hygienic between washes.",
      points: 100
    },
    {
      id: 10, category: "Essential",
      question: "What connectivity does ConnectLife provide on the infinite5i?",
      options: ["Bluetooth only", "USB data sync", "WiFi with Smart Link and AI Assist", "NFC tap-to-start"],
      correctIndex: 2,
      explanation: "ConnectLife provides WiFi connectivity including Smart Link (washer automatically communicates with the dryer), Smart Assist AI to select the perfect wash, and Energy Monitoring to track usage and costs.",
      points: 100
    },
    {
      id: 11, category: "Unique",
      question: "Which competitive advantage does the infinite5i have in terms of display vs Samsung, LG, and Bosch?",
      options: ["It has the largest display at 6-inches", "It is the only model with a full-colour TFT display — all competitors only have LED panels", "It has a voice-controlled display", "It has a touchscreen that is also waterproof"],
      correctIndex: 1,
      explanation: "Samsung WW7000D, LG FHP1410Z5M, and Bosch WGB2560XGC all use basic LED displays. Only the Hisense infinite5i has a 3.55-inch full-colour TFT touchscreen — a major visible differentiator on the showroom floor.",
      points: 150
    },
    {
      id: 12, category: "Unique",
      question: "What spin speed does the infinite5i offer compared to Samsung, LG, and Bosch in the same segment?",
      options: ["All are equal at 1400 RPM", "5i is lower at 1200 RPM", "5i is higher at 1500 RPM vs competitors' 1400 RPM", "5i is the same as Samsung at 1600 RPM"],
      correctIndex: 2,
      explanation: "The infinite5i spins at 1500 RPM while Samsung WW7000D, LG FHP1410Z5M, and Bosch WGB2560XGC all spin at 1400 RPM. Higher spin speed means clothes come out drier — saving energy on tumble drying.",
      points: 150
    },
    {
      id: 13, category: "Sales",
      question: "A family with young children says they need a machine that is safe for kids' clothes. Which features should you lead with?",
      options: ["iFit™ and Eco Refresh", "iPlay™ display and drum size", "Allergy Care (99.99% bacteria) and Cold Wash energy savings", "ConnectLife app and Quicker function"],
      correctIndex: 2,
      explanation: "Lead with Allergy Care: SGS-certified 99.99% bacteria elimination is the strongest safety message for families. Combine with Cold Wash savings — safe for children AND saves 71% on energy bills.",
      points: 200
    },
    {
      id: 14, category: "Sales",
      question: "A busy professional says they never have time for laundry. Which feature combination should you highlight?",
      options: ["Drum size and Allergy Care", "Quick Wash 15 min, Quicker function, Smart Link auto-dryer, and ConnectLife app control", "iPlay™ display and energy rating", "Cold Wash and water rating"],
      correctIndex: 1,
      explanation: "The perfect answer: 15-min Quick Wash for everyday clothes, Quicker to cut time further, Smart Link so the dryer auto-starts after washing, and control from their phone via ConnectLife. Maximum time efficiency.",
      points: 200
    },
    {
      id: 15, category: "Sales",
      question: "A customer says the 5i is too expensive. What is your best response based on running costs?",
      options: ["Offer them a smaller capacity model instead", "Show that 5-star energy + 5-star water ratings = lowest running costs; 71% energy saving offsets price difference over time", "Offer a discount voucher", "Compare it to the most expensive competitor"],
      correctIndex: 1,
      explanation: "Dual 5-star ratings mean the lowest running costs in the segment. 71% energy savings with Cold Wash, plus 5-star water rating, means total cost of ownership over 5 years can make the price difference negligible.",
      points: 200
    },
    {
      id: 16, category: "Key Features",
      question: "The infinite5i's dryer companion exceeds the 10-star energy rating. By how much?",
      options: ["By 2%", "By 5%", "By 10%", "By 15%"],
      correctIndex: 2,
      explanation: "The infinite5i companion tumble dryer exceeds the 10-star energy rating by 10% — making it the most energy-efficient dryer in its class. A powerful selling point when selling the paired washer-dryer setup.",
      points: 150
    },
    {
      id: 17, category: "Essential",
      question: "What does Smart Link on the ConnectLife app do automatically?",
      options: ["Orders detergent when it runs out", "Communicates between washer and dryer — dryer auto-starts when wash cycle finishes", "Alerts the user to remove clothes after the cycle", "Adjusts water temperature based on weather data"],
      correctIndex: 1,
      explanation: "Smart Link automatically communicates between the washer and the paired dryer. When the wash cycle finishes, the dryer automatically sets itself up for the next cycle — zero manual steps required.",
      points: 100
    },
    {
      id: 18, category: "Sales",
      question: "A customer has never heard of Hisense and questions the brand's reliability. What is your strongest response?",
      options: ["Tell them to look it up online", "Hisense is the #2 TV brand globally; BLDC inverter motor and premium build quality make it as reliable as any established brand", "Offer them an extended warranty at extra cost", "Compare it to a local no-name brand"],
      correctIndex: 1,
      explanation: "Hisense is the #2 TV brand globally — a technology leader with proven reliability. The infinite5i uses a BLDC inverter motor for long-term durability. Premium build quality rivals any competitor in the segment.",
      points: 200
    },
  ],
  features: [
    {
      id: "iplay", name: "iPlay™ — 3.55\" TFT Display", category: "Unique", icon: "🖥️",
      shortDesc: "Full-colour TFT screen — only one in its class",
      fullDesc: "A 3.55-inch colour TFT touchscreen that makes selecting wash cycles effortless. Visual icons clearly illustrate every program in vibrant colour. Control via knob or touchscreen. No competitor in this segment offers a full-colour display — Samsung, LG, and Bosch all use basic LED panels.",
      benefit: "Promoters can literally point to the screen vs a competitor next to it on the floor. The difference is immediately visible to any customer.",
      promoterTip: "Stand next to a competitor machine and point to both displays. 'This is a smartphone-quality screen. That's a basic LED. Which would you prefer in your home?' The comparison sells itself.",
      color: "from-violet-500/20 to-purple-500/20"
    },
    {
      id: "ifit-5i", name: "iFit™ — 550mm Slim Design", category: "Unique", icon: "📐",
      shortDesc: "Slimmest 10kg machine at 550mm deep",
      fullDesc: "Only 550mm deep but holds up to 10kg of laundry. The largest drum in its class (536mm diameter) fits perfectly into tight kitchen spaces and under countertops without sacrificing capacity. Designed specifically for homes with limited space.",
      benefit: "Customers with small kitchens or bathrooms can now have a full 10kg machine where they thought it was impossible. More capacity in less space — no compromise.",
      promoterTip: "Measure the depth with your hand against the machine. 'This is a full 10kg machine in just 550mm. Most competitors need 600mm+ for the same capacity. It fits under any countertop.'",
      color: "from-indigo-500/20 to-blue-500/20"
    },
    {
      id: "ijet", name: "iJet™ — 38% Better Clean", category: "Unique", icon: "🚿",
      shortDesc: "Hybrid jet technology for 38% more effectiveness",
      fullDesc: "Hybrid recirculating jet technology sprays water from multiple angles, boosting wash effectiveness by 38%. The pre-mixing function dissolves detergent completely before it touches clothes — protecting fabrics while delivering a deeper clean. Three technologies combined: recirculating jet + pure water spray + pre-mixing.",
      benefit: "Dramatically more effective cleaning — especially in Quick Wash mode. Clothes come out properly clean even on a 15-minute cycle.",
      promoterTip: "Point to the two nozzles in the drum: 'One sprays pure water, the other recirculates laundry water. Together they hit 38% better effectiveness — that's why the Quick Wash actually works properly.'",
      color: "from-cyan-500/20 to-sky-500/20"
    },
    {
      id: "whisper-quiet", name: "Whisper Quiet — 61 dB", category: "Key Features", icon: "🤫",
      shortDesc: "Quieter than a conversation — run anytime",
      fullDesc: "At just 61 dB during washing — quieter than a normal conversation — the infinite5i can run at any hour without disturbing anyone in the household. The companion dryer is even quieter at 57 dB, the lowest in its class for a dryer. A Night Mode provides additional quiet operation.",
      benefit: "Night laundry is no longer an issue. Families can run cycles while children sleep, or during late-night off-peak energy hours — maximising savings.",
      promoterTip: "Start a cycle and ask the customer to speak normally next to it. 'You're louder than this machine. That means night laundry, baby-nap laundry — whenever you need it, without disturbing anyone.'",
      color: "from-slate-500/20 to-gray-500/20"
    },
    {
      id: "cold-wash", name: "71% Energy Save — Cold Wash", category: "Key Features", icon: "🌿",
      shortDesc: "Dual 5-star energy AND water ratings",
      fullDesc: "Save up to 71% on energy with Cold Wash technology. The only machine in its class with both 5-star energy AND 5-star water ratings. The dryer exceeds the 10-star rating by 10%. Energy Monitoring via ConnectLife tracks usage and costs in real time.",
      benefit: "Lowest running costs in the segment — by a wide margin. The savings over time genuinely offset the purchase price for budget-conscious customers.",
      promoterTip: "Show the dual 5-star rating labels: 'Every other machine in this price range has 4.5-star water. This is the only one with 5+5. Cold Wash cuts energy by 71% — that's real monthly bill savings.'",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      id: "allergy-care-5i", name: "Allergy Care — 99.99% Sterilisation", category: "Key Features", icon: "🌸",
      shortDesc: "SGS-certified steam kills 99.99% bacteria",
      fullDesc: "Steam-based sterilisation eliminates 99.99% of bacteria including Staphylococcus aureus and E. coli. Tested and certified by SGS — a globally recognised testing body. Antibacterial drum material keeps the machine hygienic between washes.",
      benefit: "For families with children, allergy sufferers, or health-conscious customers — this is the strongest hygiene argument. SGS certification gives it authority beyond marketing claims.",
      promoterTip: "Name the bacteria: 'This is tested against Staphylococcus aureus and E. coli. SGS certified — that's a global testing lab, not just a factory claim.' Works exceptionally well with parents.",
      color: "from-pink-500/20 to-rose-500/20"
    },
    {
      id: "quick-wash-5i", name: "Quick Wash Options", category: "Key Features", icon: "⚡",
      shortDesc: "15 / 30 / 49 min — plus exclusive Quicker",
      fullDesc: "Three speed tiers: 15-minute Quick Wash for light loads, 30-minute Express Wash for standard daily wear, and 49-minute Full Wash for heavier loads. Plus the exclusive Quicker function — activate twice to cut cycle time even further. Only available on Hisense 5i.",
      benefit: "Every customer type has a fast option: the busy professional uses 15-min daily, families use Express for school uniforms, and the Quicker feature saves even more time when needed.",
      promoterTip: "Show the three options on the display and then demonstrate Quicker: 'Activate this twice and it cuts the time even further — and no other machine in this segment has this feature.'",
      color: "from-yellow-500/20 to-amber-500/20"
    },
    {
      id: "connectlife", name: "ConnectLife — Smart Home Ready", category: "Essential", icon: "📱",
      shortDesc: "WiFi, Smart Link, AI Assist, Energy Monitor",
      fullDesc: "WiFi-connected via the ConnectLife app. Smart Link automatically communicates between washer and dryer — the dryer sets itself up when the wash finishes. Smart Assist uses AI to select the perfect wash program based on your load. Energy Monitoring tracks usage and costs in real time from your phone.",
      benefit: "Start a load from anywhere, never forget wet laundry, track energy costs monthly. Smart Link means the full wash-to-dry cycle is automatic — no human intervention.",
      promoterTip: "Open the ConnectLife app on your phone: 'Start a cycle from the office, get a notification when it's done, and the dryer automatically sets up — all from here.' Show the energy monitoring graph.",
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "spin-speed-5i", name: "1500 RPM Spin Speed", category: "Unique", icon: "🔄",
      shortDesc: "100 RPM faster than Samsung, LG & Bosch",
      fullDesc: "The infinite5i spins at 1500 RPM while Samsung WW7000D, LG FHP1410Z5M, and Bosch WGB2560XGC all max out at 1400 RPM. Higher spin speed extracts more water from clothes — meaning less time needed in the dryer and lower overall drying costs.",
      benefit: "Clothes come out significantly drier. Less tumble dry time needed — saving energy and protecting fabrics from excessive heat exposure.",
      promoterTip: "Pull up the spec comparison: 'Hisense 1500 RPM, Samsung 1400, LG 1400, Bosch 1400. That extra 100 RPM means clothes come out drier — less time in the dryer every single load.'",
      color: "from-teal-500/20 to-cyan-500/20"
    },
    {
      id: "anti-crease", name: "Anti Crease", category: "Essential", icon: "👔",
      shortDesc: "Prevents wrinkles during wash and after",
      fullDesc: "The Anti Crease function periodically tumbles clothes after the cycle ends, preventing permanent creasing while you're delayed in removing them. Combined with the 1500 RPM spin and Eco Refresh, the infinite5i offers the most complete anti-wrinkle system in its class.",
      benefit: "Clothes come out ready to wear — or at least require minimal ironing. For busy customers who sometimes forget laundry for hours, this is a genuine lifestyle benefit.",
      promoterTip: "'Forgot laundry for 2 hours after the cycle? Anti Crease keeps tumbling periodically so your clothes aren't a wrinkled mess. How many times does that happen to you in a month?'",
      color: "from-orange-500/20 to-amber-500/20"
    },
    {
      id: "drum-clean-5i", name: "Drum Clean Program", category: "Essential", icon: "🧽",
      shortDesc: "Keeps drum hygienic between washes",
      fullDesc: "A dedicated Drum Clean program removes detergent residue, odour-causing bacteria, and limescale from the drum and door seal. Combined with the antibacterial drum material, it keeps the machine fresh and performing at its best over its lifetime.",
      benefit: "Machine stays fresh for years — no mould smell, no residue transfer to clean clothes. Lower maintenance costs and longer machine life.",
      promoterTip: "Open the door and let the customer smell the drum: 'This is what a clean machine smells like. Run Drum Clean once a month and it stays this way for the life of the machine.'",
      color: "from-teal-500/20 to-green-500/20"
    },
    {
      id: "bldc-motor", name: "BLDC Inverter Motor", category: "Essential", icon: "⚙️",
      shortDesc: "Premium motor for reliability and quiet operation",
      fullDesc: "The BLDC (Brushless DC) Inverter Motor delivers precise drum control, quieter operation, and significantly longer service life compared to conventional motors. It also contributes to the machine's industry-leading energy efficiency ratings.",
      benefit: "Reliability customers can count on for the long term. The motor is the heart of the machine — BLDC inverter is the premium standard across all leading appliance brands.",
      promoterTip: "'The motor is what determines how long a washing machine lasts. BLDC inverter is the same technology used in premium Samsung, LG, and Bosch machines — and it's in every Hisense 5i.'",
      color: "from-slate-500/20 to-gray-500/20"
    },
  ],
  matchPairs: [
    { id: 1, feature: "iPlay™ Display", benefit: "Full-colour 3.55\" TFT screen — only in this segment" },
    { id: 2, feature: "iFit™ Design", benefit: "550mm depth — slimmest 10kg machine in its class" },
    { id: 3, feature: "iJet™ Technology", benefit: "38% more effective cleaning via triple-spray hybrid system" },
    { id: 4, feature: "Cold Wash (71%)", benefit: "Saves 71% energy — dual 5-star energy AND water rating" },
    { id: 5, feature: "Whisper Quiet", benefit: "61 dB — quieter than a conversation, runs any time" },
    { id: 6, feature: "Allergy Care", benefit: "SGS-certified 99.99% bacteria elimination via steam" },
    { id: 7, feature: "Quicker Function", benefit: "Exclusive double-activation to cut cycle time further" },
    { id: 8, feature: "ConnectLife", benefit: "WiFi Smart Link auto-starts dryer when washing finishes" },
    { id: 9, feature: "1500 RPM Spin", benefit: "100 RPM faster than Samsung, LG & Bosch in same segment" },
    { id: 10, feature: "BLDC Inverter Motor", benefit: "Premium brushless motor for long-term reliability" },
  ],
  achievements: [
    { id: "perfect-quiz", name: "Perfect Quiz", icon: "🏅", description: "100% on the quiz" },
    { id: "speed-demon", name: "Speed Demon", icon: "⚡", description: "Answer 3 in a row in under 5 seconds" },
    { id: "streak-master", name: "Streak Master", icon: "🔥", description: "5-question streak" },
    { id: "explorer", name: "Feature Explorer", icon: "🔍", description: "View all features in Explorer" },
    { id: "match-master", name: "Match Master", icon: "🎯", description: "All matches with no errors" },
    { id: "legend", name: "5i Legend", icon: "👑", description: "Score 3000+ points" },
  ],
  sellingTips: [
    { icon: "👨‍👩‍👧", feature: "Family with Kids", tip: "10kg handles big family loads. Allergy Care kills 99.99% bacteria — safe for children. Quick Wash 15 min for everyday school clothes. Smart Assist picks the right cycle automatically." },
    { icon: "💼", feature: "Busy Professional", tip: "Quick Wash options: 15, 30, or 49 minutes. Quicker function cuts time even further. Smart Link auto-sets dryer after wash finishes. Control everything from the ConnectLife app." },
    { icon: "💰", feature: "Budget-Conscious", tip: "71% energy savings with Cold Wash. Dual 5-star ratings = lowest running costs in segment. Energy Monitoring tracks your savings in real time. Dryer exceeds 10-star rating by 10%." },
    { icon: "🎨", feature: "Design Lover", tip: "Sleek BLACK finish — premium look for UAE homes. 3.55\" TFT colour display — like a smartphone. Slim 550mm depth fits flush under countertops. Stackable or side-by-side configurations available." },
    { icon: "🌙", feature: "Night Owl", tip: "61 dB washer — quieter than a conversation. 57 dB dryer — lowest in the market. Night mode for extra quiet operation. Won't disturb family or neighbours at any hour." },
  ],
  competitorComparison: {
    competitors: [
      { name: "Samsung", model: "WW10DB7U34GB", badge: "Bespoke AI WW7000D" },
      { name: "LG", model: "FHP1410Z5M", badge: "AI DD™" },
      { name: "Bosch", model: "WGB2560XGC", badge: "Series 8" },
      { name: "Electrolux", model: "EWF1043R7SC", badge: "UltimateCare 700" },
    ],
    rows: [
      { feature: "Drum Size", hisense: "536mm ✅", competitors: ["495mm", "525mm", "515mm", "510mm"], hisenseWins: true },
      { feature: "Energy Rating", hisense: "5 Star ✅", competitors: ["4.5 Star", "5 Star", "5 Star", "4.5 Star"], hisenseWins: true },
      { feature: "Water Rating", hisense: "5 Star ✅", competitors: ["4.5 Star", "4.5 Star", "4.5 Star", "4.5 Star"], hisenseWins: true },
      { feature: "Display", hisense: "3.55\" TFT Colour ✅", competitors: ["LED", "LED", "LED", "LED"], hisenseWins: true },
      { feature: "Spin Speed", hisense: "1500 RPM ✅", competitors: ["1400 RPM", "1400 RPM", "1400 RPM", "1400 RPM"], hisenseWins: true },
      { feature: "Quick Wash", hisense: "15 / 30 / 49 min ✅", competitors: ["15 min", "14 min", "15 min", "15 min"], hisenseWins: true },
      { feature: "Quicker Function", hisense: "Yes ✅", competitors: ["No", "No", "No", "No"], hisenseWins: true },
      { feature: "Cold Wash", hisense: "Yes ✅", competitors: ["No", "No", "No", "No"], hisenseWins: true },
      { feature: "Anti Crease", hisense: "Yes ✅", competitors: ["No", "No", "No", "No"], hisenseWins: true },
      { feature: "WiFi", hisense: "ConnectLife ✅", competitors: ["SmartThings", "ThinQ", "Home Connect", "No"], hisenseWins: false },
    ],
  },
};
