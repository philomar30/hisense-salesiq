import type { ProductConfig } from "./types";

export const washer5iProduct: ProductConfig = {
  id: "washer-5i",
  name: "Series 5i Washing Machine",
  seriesName: "5i Infinite Series",
  model: "WF5I1245BWR (12kg)",
  tagline: "Advanced Technology. Outstanding Performance.",
  type: "washer",
  icon: "🌊",
  color: "from-violet-500 to-indigo-600",
  spec: {
    series: "Hisense Infinite Series",
    model: "WF5I1245BWR",
    capacity: "12 kg",
    energyRating: "A-40%",
    depth: "595mm (iFit)",
    drumDiameter: "536mm (Max Drum)",
    autoDosing: "27 loads",
  },
  specHighlights: [
    { label: "Capacity", value: "12kg" },
    { label: "Energy", value: "A-40%" },
    { label: "Drum", value: "536mm" },
    { label: "Dosing", value: "27 loads" },
  ],
  categories: [
    { icon: "💎", label: "Unique", desc: "iPlay™ TFT screen, iFit™ depth, iJet™ wash technology" },
    { icon: "🏆", label: "Key Features", desc: "Auto Dosing, Max Drum, Eco Refresh, Quick Wash & Quicker" },
    { icon: "🔧", label: "Essential", desc: "Stain Removal, Steam, Allergy Care, Drum Clean, Hygiene Guard" },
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
      question: "What type and size of screen does the iPlay™ feature on the 5i Washing Machine use?",
      options: ["1.5-inch LCD monochrome display", "3.55-inch TFT colour touchscreen", "5-inch OLED display", "6.86-inch TFT touchscreen"],
      correctIndex: 1,
      explanation: "iPlay™ features a 3.55-inch TFT colour screen that clearly illustrates cycles and functions in vibrant colour — making program selection easy via knob or touchscreen.",
      points: 100
    },
    {
      id: 2, category: "Unique",
      question: "What is the depth of the 5i Washing Machine with iFit™ technology?",
      options: ["640mm", "610mm", "595mm", "545mm"],
      correctIndex: 2,
      explanation: "The 5i features iFit™ at 595mm depth — 40mm less than conventional 9kg models in the same capacity range — making it ideal for bathroom and kitchen environments with limited space.",
      points: 100
    },
    {
      id: 3, category: "Unique",
      question: "By how much does iJet™ technology boost washing effectiveness in the Quick Wash program?",
      options: ["15%", "25%", "38%", "50%"],
      correctIndex: 2,
      explanation: "iJet™ boosts washing effectiveness by 38% in the Quick Wash program, using a hybrid recirculating jet combined with pure water spray and pre-mixing to deliver superior cleaning.",
      points: 150
    },
    {
      id: 4, category: "Key Features",
      question: "How many loads of detergent can the Auto Dosing system on the 5i store at once?",
      options: ["10 loads", "15 loads", "20 loads", "27 loads"],
      correctIndex: 3,
      explanation: "The Auto Dosing system can store up to 27 loads of detergent — automatically dispensing the precise amount based on load weight. The left dispenser can also hold either softener or detergent.",
      points: 100
    },
    {
      id: 5, category: "Key Features",
      question: "What is the diameter of the Max Drum on the 5i Washing Machine?",
      options: ["460mm", "496mm", "520mm", "536mm"],
      correctIndex: 3,
      explanation: "The Max Drum has a diameter of 536mm — one of the largest in its class. This allows clothes to tumble freely, improves cleaning results, and makes loading and unloading easier.",
      points: 100
    },
    {
      id: 6, category: "Key Features",
      question: "How much water does Eco Refresh save compared to a traditional washing cycle?",
      options: ["30% less water", "60% less water", "80% less water", "96% less water"],
      correctIndex: 3,
      explanation: "Eco Refresh saves up to 96% more water than traditional wash cycles — quickly refreshing clothes by smoothing out wrinkles with minimal water. Perfect for fabrics that just need a quick pick-me-up.",
      points: 150
    },
    {
      id: 7, category: "Key Features",
      question: "How long does the Quick Wash cycle take for a 5kg load on the 5i?",
      options: ["15 minutes", "30 minutes", "45 minutes", "49 minutes"],
      correctIndex: 1,
      explanation: "The Quick Wash cycle takes 30 minutes for a 5kg load, and 49 minutes for the full 12kg capacity — fast, efficient cleaning without compromising on results.",
      points: 100
    },
    {
      id: 8, category: "Key Features",
      question: "How much laundry time does the Quicker function save on the 5i?",
      options: ["Up to 20%", "Up to 35%", "Up to 57%", "Up to 70%"],
      correctIndex: 2,
      explanation: "The Quicker function saves up to 57% of laundry time by shortening the wash cycle. Best of all, cleaning results are not compromised — you still get outstanding washing performance.",
      points: 100
    },
    {
      id: 9, category: "Key Features",
      question: "How many types of stains can the Stain Removal feature on the 5i handle?",
      options: ["3 stain types", "6 stain types", "9 stain types", "15 stain types"],
      correctIndex: 2,
      explanation: "Stain Removal automatically adjusts temperature, speed, and washing time based on the stain type to tackle 9 of the toughest everyday stains — keeping clothes fresh and protected.",
      points: 150
    },
    {
      id: 10, category: "Unique",
      question: "What is the model number of the Series 5i Washing Machine?",
      options: ["WF5I9042BWP", "WF5I1245BWR", "WF1I1342BWM", "WD1I1142BWL2"],
      correctIndex: 1,
      explanation: "The Series 5i Washing Machine model number is WF5I1245BWR — a 12kg, A-40% energy-rated machine from Hisense's premium Infinite Series.",
      points: 100
    },
    {
      id: 11, category: "Unique",
      question: "What energy rating does the 5i Washing Machine (WF5I1245BWR) carry?",
      options: ["A-10%", "A-20%", "A-30%", "A-40%"],
      correctIndex: 3,
      explanation: "The 5i carries an A-40% energy rating — one of the best in class, meaning it uses significantly less energy than a standard A-rated machine. A compelling selling point for energy-conscious customers.",
      points: 100
    },
    {
      id: 12, category: "Essential",
      question: "What does Hygiene Guard on the 5i do that a standard wash cannot?",
      options: ["Adds a UV sanitise rinse after the main wash", "Releases steam to eliminate 99.99% of bacteria from clothing", "Uses ozone treatment to neutralise odours", "Adds a hospital-grade disinfectant during the final rinse"],
      correctIndex: 1,
      explanation: "Hygiene Guard releases steam from the drum bottom — the high-temperature steam penetrates clothes deeply to eliminate 99.99% of bacteria. Far beyond what standard wash temperatures achieve.",
      points: 100
    },
    {
      id: 13, category: "Sales",
      question: "A customer with dirty sports clothes needs a quick but effective wash. Which 5i feature combination should you lead with?",
      options: ["Eco Refresh and Anti Crease", "iJet™ and Quick Wash", "Auto Dosing and Stain Removal", "Max Drum and Hygiene Guard"],
      correctIndex: 1,
      explanation: "iJet™ boosts washing effectiveness by 38% in the Quick Wash program — so sports clothes get cleaned properly and quickly. The combination is a perfect answer for athletes and active families.",
      points: 200
    },
    {
      id: 14, category: "Sales",
      question: "A customer says their bathroom is too small for a large washing machine. How does the 5i address this?",
      options: ["The 5i has a smaller drum than other 12kg machines", "iFit™ at 595mm is 40mm less depth than standard 9kg machines in the same category", "The 5i can be wall-mounted to save floor space", "The 5i has a foldable door that opens upward instead of outward"],
      correctIndex: 1,
      explanation: "iFit™ makes the 5i 595mm deep — 40mm less than conventional models in the 9kg range. You get 12kg of capacity in a machine that fits into tighter spaces than many smaller competitors.",
      points: 200
    },
    {
      id: 15, category: "Key Features",
      question: "How does the Auto Dosing system on the 5i know how much detergent to use?",
      options: ["The user selects the load size on the screen manually", "The machine automatically weighs the load and dispenses the precise amount of detergent", "It uses a proximity sensor to detect how full the drum is", "It measures the water conductivity to calculate the detergent needed"],
      correctIndex: 1,
      explanation: "Auto Dosing automatically selects the precise amount of detergent based on the weight of the load — eliminating waste, residue, and the need for the customer to measure detergent manually.",
      points: 150
    },
    {
      id: 16, category: "Unique",
      question: "What makes iJet™ technology different from a standard water jet wash system?",
      options: ["It uses hot steam jets instead of water", "It combines a recirculating jet, pure water spray, and pre-mixing function for 38% better effectiveness", "It adds a detergent jet directly onto heavily soiled areas", "It uses air pressure instead of water to clean fabrics"],
      correctIndex: 1,
      explanation: "iJet™ combines three technologies: a hybrid recirculating jet, pure water spray, and a pre-mixing function that dissolves detergent before it touches clothes — boosting effectiveness by 38%.",
      points: 150
    },
    {
      id: 17, category: "Essential",
      question: "What does Allergy Care on the 5i do for families with sensitive skin?",
      options: ["Uses fragrance-free, dermatologically tested settings", "Uses high-temperature steam to eliminate allergens, dust mites, and bacteria from fabrics", "Adds an extra cold rinse to remove all detergent from clothing", "Uses a shorter, gentler cycle to protect sensitive skin"],
      correctIndex: 1,
      explanation: "Allergy Care uses high-temperature steam to eliminate allergens, dust mites, and bacteria — scientifically proven to provide a cleaner, safer result for allergy-sensitive family members.",
      points: 100
    },
    {
      id: 18, category: "Unique",
      question: "What advantage does the iPlay™ TFT colour screen offer elderly customers?",
      options: ["It has a simplified mode with fewer visible options", "Vibrant colours clearly explain each cycle and function — even the elderly can easily understand which program to select", "It has a larger font size option for those with poor eyesight", "The screen is raised higher on the machine for better visibility"],
      correctIndex: 1,
      explanation: "iPlay™ uses vibrant TFT colours to clearly illustrate each cycle and function — making program selection intuitive for everyone, including elderly customers who may struggle with complex, text-heavy panels.",
      points: 100
    },
  ],
  features: [
    {
      id: "iplay", name: "iPlay™ (3.55\" TFT Screen)", category: "Unique", icon: "🖥️",
      shortDesc: "Vibrant colour screen makes programs clear",
      fullDesc: "The iPlay 3.55-inch TFT colour screen presents each function in vibrant colours, clearly explaining cycles and functions. Programs can be selected via the control knob or touchscreen — giving customers intuitive control and a stylish, modern design.",
      benefit: "No more confusion about washing programs. Every function is clearly explained in colour — even elderly customers find it easy.",
      promoterTip: "Turn on the panel and compare the colour clarity with a standard machine. 'Even without reading the manual, you can see exactly what each program does.'",
      color: "from-violet-500/20 to-purple-500/20"
    },
    {
      id: "ifit-5i", name: "iFit™ Design", category: "Unique", icon: "📐",
      shortDesc: "595mm depth — 40mm less than competitors",
      fullDesc: "The iFit™ design provides a 595mm depth — 40mm less than conventional 9kg models — while accommodating loads of up to 12 kg. It fits perfectly into bathroom and kitchen environments with limited floor space.",
      benefit: "12kg capacity in a machine that fits where others won't. Maximise laundry capacity without sacrificing precious space.",
      promoterTip: "Open the drum door and show the depth. 'This is a 12kg machine, but it's shallower than a standard 9kg competitor. More capacity. Less space needed.'",
      color: "from-indigo-500/20 to-blue-500/20"
    },
    {
      id: "ijet", name: "iJet™ Technology", category: "Unique", icon: "🚿",
      shortDesc: "38% more washing effectiveness",
      fullDesc: "iJet™ boosts every wash cycle's effectiveness by 38% in the Quick Wash program, using three combined technologies: a hybrid recirculating jet that pushes water through fabrics, a pure water spray, and a pre-mixing function that dissolves detergent before it touches clothes.",
      benefit: "Dramatically more effective cleaning — especially in Quick Wash. Spotlessly clean clothes in less time.",
      promoterTip: "Open the drum door and show the two nozzles: 'One sprays pure water, the other recirculates the laundry water. Together they achieve 38% better effectiveness.'",
      color: "from-cyan-500/20 to-sky-500/20"
    },
    {
      id: "auto-dosing-5i", name: "Auto Dosing", category: "Key Features", icon: "🧪",
      shortDesc: "Stores 27 loads, auto-dispenses perfectly",
      fullDesc: "Auto Dosing automatically selects the precise amount of detergent based on the weight of the load. It stores up to 27 loads of detergent — and the left dispenser can hold either softener or detergent, giving even more flexibility.",
      benefit: "Never think about measuring detergent again. Perfect dosing every time, less waste, less residue on clothes.",
      promoterTip: "Show the large dispenser capacity: '27 loads filled at once — you only refill it monthly. And it always doses the exact right amount.'",
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "max-drum", name: "Max Drum (536mm)", category: "Key Features", icon: "⭕",
      shortDesc: "536mm drum for maximum space and cleaning",
      fullDesc: "The Max Drum is 536mm in diameter — one of the largest in its class. This allows clothes to tumble freely during the wash, improving cleaning performance and making loading and unloading much easier.",
      benefit: "More room for clothes to move means a better clean. Larger opening makes loading and unloading effortless — especially for bulky items.",
      promoterTip: "Show the drum opening size: 'Even with a full 12kg load, there's room for clothes to tumble freely. That's why it cleans better.'",
      color: "from-teal-500/20 to-cyan-500/20"
    },
    {
      id: "eco-refresh", name: "Eco Refresh", category: "Key Features", icon: "🌱",
      shortDesc: "96% less water, removes wrinkles quickly",
      fullDesc: "The Eco Refresh program quickly freshens up clothes by smoothing out wrinkles with minimal water — using up to 96% less water than a traditional washing cycle. Perfect for fabrics that just need a quick refresh, not a full wash.",
      benefit: "Refresh clothes in minutes, use almost no water. Perfect for lightly worn clothes, travel-creased items, or anything that just needs a freshen-up.",
      promoterTip: "Ask: 'Have you ever re-worn clothes just because ironing is a hassle?' Eco Refresh freshens and de-wrinkles in minutes, almost no water used.",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      id: "quick-wash-5i", name: "Quick Wash & Quicker", category: "Key Features", icon: "⚡",
      shortDesc: "30 min for 5kg, 57% time saving",
      fullDesc: "Quick Wash delivers efficient cleaning in 30 minutes for 5kg, or 49 minutes for a full 12kg load. The Quicker function further reduces cycle time by up to 57% — without compromising on cleaning results.",
      benefit: "Clean clothes in a fraction of the time. The Quicker function is the ultimate time-saver for busy households.",
      promoterTip: "Show the timer on the panel for Quick Wash and then activate Quicker to show the reduction. 'Up to 57% faster — and the clothes are just as clean.'",
      color: "from-yellow-500/20 to-amber-500/20"
    },
    {
      id: "stain-removal", name: "Stain Removal", category: "Key Features", icon: "🧹",
      shortDesc: "Auto tackles 9 tough stain types",
      fullDesc: "Stain Removal automatically adjusts temperature, speed, and washing time based on the type of stain — effectively handling 9 of the toughest everyday stains while being gentle on fabrics.",
      benefit: "No more pre-treatment or guesswork. Tell the machine what stain it is, and it handles the rest — protecting fabrics while removing the stain.",
      promoterTip: "List some of the 9 stains it handles. 'Grass, oil, wine, coffee — you select the stain type and the machine adjusts everything automatically.'",
      color: "from-red-500/20 to-orange-500/20"
    },
    {
      id: "hygiene-guard-5i", name: "Hygiene Guard", category: "Essential", icon: "🛡️",
      shortDesc: "Steam eliminates 99.99% bacteria",
      fullDesc: "Hygiene Guard releases steam from the bottom of the drum, with high-temperature steam thoroughly penetrating clothing to eliminate 99.99% of bacteria — scientifically tested and proven.",
      benefit: "Provably the cleanest wash your clothes have ever had. 99.99% bacteria-free results every time.",
      promoterTip: "Activate and show the steam from the drum. '99.99% bacteria eliminated — that's a scientific fact, not a marketing claim.'",
      color: "from-teal-500/20 to-green-500/20"
    },
    {
      id: "allergy-care-5i", name: "Allergy Care", category: "Essential", icon: "🌸",
      shortDesc: "Steam removes allergens from fabrics",
      fullDesc: "Allergy Care uses high-temperature steam to eliminate allergens, dust mites, and bacteria from fabrics — tested by SGS to provide certified allergy-safe results.",
      benefit: "Safer laundry for allergy sufferers. Scientifically tested to remove what standard washing leaves behind.",
      promoterTip: "For customers with allergies or young children: 'SGS-tested and certified. This doesn't just wash — it makes clothes genuinely allergy-safe.'",
      color: "from-pink-500/20 to-rose-500/20"
    },
    {
      id: "energy-rating-5i", name: "A-40% Energy Rating", category: "Key Features", icon: "⚡",
      shortDesc: "One of the best energy ratings in class",
      fullDesc: "The 5i carries an A-40% energy rating — 40% more energy efficient than a standard A-rated machine. Over the lifetime of the machine, this translates to significant savings on electricity bills.",
      benefit: "Significantly lower running costs. An investment that pays back over time through energy savings — especially on a 12kg machine used frequently.",
      promoterTip: "Calculate the annual savings vs a standard machine. 'At A-40%, the energy savings over 5 years could more than cover the price difference.'",
      color: "from-emerald-500/20 to-teal-500/20"
    },
  ],
  matchPairs: [
    { id: 1, feature: "iPlay™ (3.55\" TFT)", benefit: "Vibrant colour screen clearly shows all program functions" },
    { id: 2, feature: "iFit™ Design", benefit: "595mm depth — 40mm less than standard 9kg machines" },
    { id: 3, feature: "iJet™ Technology", benefit: "38% more effective washing using triple-spray system" },
    { id: 4, feature: "Auto Dosing", benefit: "Stores 27 loads, auto-dispenses the exact right amount" },
    { id: 5, feature: "Max Drum (536mm)", benefit: "Clothes tumble freely for better cleaning and easier loading" },
    { id: 6, feature: "Eco Refresh", benefit: "Removes wrinkles using 96% less water than a regular wash" },
    { id: 7, feature: "Quick Wash", benefit: "Cleans a 5kg load in just 30 minutes" },
    { id: 8, feature: "Stain Removal", benefit: "Auto-adjusts settings to tackle 9 types of tough stains" },
    { id: 9, feature: "Hygiene Guard", benefit: "Steam eliminates 99.99% of bacteria from every load" },
    { id: 10, feature: "A-40% Energy Rating", benefit: "40% more efficient than a standard A-rated machine" },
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
    { icon: "🚿", feature: "iJet™", tip: "Open the drum to show two nozzles. '38% better cleaning in Quick Wash — recirculating jet + pure water spray. Together they outperform a standard machine.'"},
    { icon: "📐", feature: "iFit™", tip: "'This 12kg machine fits into a space smaller than most 9kg competitors. More capacity. Less floor space needed. No compromise.'"},
    { icon: "🧪", feature: "Auto Dosing", tip: "'27 loads stored. It weighs your clothes and doses precisely. You never measure detergent again, and clothes come out with zero residue.'"},
    { icon: "🌱", feature: "Eco Refresh", tip: "'96% less water. For lightly worn clothes, this is a refresh in minutes, not a full wash. Sustainable and practical.'"},
    { icon: "⚡", feature: "A-40% Energy", tip: "Calculate the savings. 'A-40% means this machine could save you R500–R800 in electricity per year compared to a standard A machine.'"},
  ],
};
