import type { ProductConfig } from "./types";

export const washer1iProduct: ProductConfig = {
  id: "washer-1i",
  name: "Series 1i Washing Machine",
  seriesName: "1i Series",
  model: "WF1I (6–13kg)",
  tagline: "Pure Performance, Smart Laundry.",
  type: "washer",
  division: "HA" as const,
  brand: "Hisense" as const,
  icon: "🫧",
  color: "from-blue-500 to-cyan-600",
  spec: {
    series: "Hisense 1i Series",
    capacityRange: "6 kg – 13 kg",
    drumVolumes: "38L – 76L",
    spinSpeed: "1200 – 1400 rpm",
    displaySize: "170×70mm LED",
    control: "Touch Control",
  },
  specHighlights: [
    { label: "Capacity", value: "6–13kg" },
    { label: "Display", value: "170×70mm" },
    { label: "Spin", value: "1400rpm" },
    { label: "Control", value: "Touch" },
  ],
  categories: [
    { icon: "💎", label: "Unique", desc: "Pure Jet, Automix Dispenser, Quick Wash — top differentiators" },
    { icon: "🏆", label: "Leading", desc: "iFit, Quicker, Auto program, A-class energy rating" },
    { icon: "🔧", label: "Essential", desc: "Steam, Allergy Care, Hygiene Guard, Anti Crease, Drum Clean" },
    { icon: "🎨", label: "Design", desc: "Touch Control, Large display, Double Door option" },
  ],
  categoryMeta: [
    { id: "Unique", label: "Unique", icon: "💎", color: "text-cyan-400" },
    { id: "Leading", label: "Leading", icon: "🏆", color: "text-yellow-400" },
    { id: "Essential", label: "Essential", icon: "🔧", color: "text-purple-400" },
    { id: "Design", label: "Design", icon: "🎨", color: "text-pink-400" },
    { id: "Sales", label: "Sales", icon: "💬", color: "text-orange-400" },
  ],
  quizQuestions: [
    {
      id: 1, category: "Unique",
      question: "What does the Pure Jet feature do on the 1i Washing Machine?",
      options: ["Sprays detergent directly onto clothing before the wash", "Sprays pure water to clean the door glass and door seal during the rinse cycle", "Creates a jet of hot steam to sanitise the drum", "Pressurises water to increase washing power by 50%"],
      correctIndex: 1,
      explanation: "Pure Jet sprays pure water (not detergent) onto the door glass and rubber seal during the rinsing cycle — keeping the machine's interior clean, reducing bacteria and mold build-up.",
      points: 100
    },
    {
      id: 2, category: "Unique",
      question: "How does the Automix Dispenser on the 1i series work differently from a standard soap box?",
      options: ["It measures detergent automatically by weight", "A roller design rotates with the water flow, mixing detergent thoroughly into dense foam", "It uses ultrasonic vibrations to dissolve detergent", "It pre-heats detergent for better dissolving at low temperatures"],
      correctIndex: 1,
      explanation: "The Automix Dispenser features an innovative roller design. The water impact rotates the roller, mixing detergent thoroughly to generate dense foam — improving cleaning efficiency and reducing residue.",
      points: 150
    },
    {
      id: 3, category: "Leading",
      question: "What does the iFit feature mean for the 11kg 1i Washing Machine?",
      options: ["The machine automatically fits the wash cycle to the load size", "A depth of 590mm allows it to be integrated seamlessly into kitchen cabinets", "iFit activates when the machine detects an unbalanced load", "The machine fits into a 60cm wide gap — same as a standard fridge"],
      correctIndex: 1,
      explanation: "iFit (available on the 11kg model) has a depth of 590mm — allowing the machine to integrate seamlessly into a standard kitchen cabinet for a cleaner, more organised living space.",
      points: 100
    },
    {
      id: 4, category: "Leading",
      question: "What is unique about the Quicker function on the 1i series?",
      options: ["It cuts wash time by 50% but uses 30% more water", "It can be pressed multiple times — each press further reduces the wash time", "It only works on the Cotton program at 60°C", "It speeds up the spin cycle but not the wash cycle"],
      correctIndex: 1,
      explanation: "The Quicker function can be pressed multiple times on 1i — each press further reduces the wash time. The QP series only has Quicker on select models. On 8kg+ models it supports a 2kg load (vs 1kg on QP).",
      points: 150
    },
    {
      id: 5, category: "Design",
      question: "How does the 1i display compare to the previous QP series in size?",
      options: ["They are the same size", "1i has a smaller 155×60mm display vs the QP's 170×70mm", "1i has a larger 170×70mm display vs the QP's 155×60mm", "The 1i uses a circular display vs the QP's rectangular display"],
      correctIndex: 2,
      explanation: "The 1i features a larger 170×70mm LED display versus the QP's 155×60mm display — giving clearer program information and a more premium user experience.",
      points: 100
    },
    {
      id: 6, category: "Design",
      question: "What type of control panel does the 1i Washing Machine use?",
      options: ["Traditional press buttons", "Rotary dial only", "Touch Control", "Voice Control"],
      correctIndex: 2,
      explanation: "The 1i Washing Machine uses Touch Control — a step up from the QP's press control. The intuitive touch interface makes selecting programs easier and gives the product a premium feel.",
      points: 100
    },
    {
      id: 7, category: "Essential",
      question: "What does the Steam program do on the 1i Washing Machine?",
      options: ["Pre-heats the drum to 90°C before the wash begins", "Uses high-temperature steam to sanitise clothes and eliminate bacteria", "Adds steam to prevent clothes wrinkling during the wash", "Steams clothes for 10 minutes after the wash cycle ends"],
      correctIndex: 1,
      explanation: "Steam uses high-temperature steam to penetrate fabrics and eliminate bacteria — supporting programs like Allergy Care, Cotton, and Synthetics for a deeper, more hygienic clean.",
      points: 100
    },
    {
      id: 8, category: "Essential",
      question: "What does the Hygiene Guard program do?",
      options: ["Runs the drum at high speed to remove all detergent residue", "Releases steam to eliminate 99.99% of bacteria from clothing and the drum", "Uses UV light inside the drum to sanitise clothes", "Adds a sanitising rinse at the end of every cycle"],
      correctIndex: 1,
      explanation: "Hygiene Guard releases steam from the bottom of the drum, and high-temperature steam thoroughly penetrates clothes — eliminating 99.99% of bacteria for a provably hygienic result.",
      points: 100
    },
    {
      id: 9, category: "Unique",
      question: "Why should promoters highlight the Pure Jet feature for hygiene-focused customers?",
      options: ["It pre-treats stains with a detergent jet before the wash", "It keeps the door glass and rubber seal clean, reducing mold and bacteria build-up inside the machine", "It sprays a disinfectant solution at the end of every cycle", "It cleans the soap drawer automatically after each use"],
      correctIndex: 1,
      explanation: "Pure Jet keeps the door glass and rubber seal clean by spraying pure water during rinsing. This prevents mold and bacteria from building up inside the machine — keeping your clothes cleaner and the machine healthier.",
      points: 150
    },
    {
      id: 10, category: "Leading",
      question: "What capacity range is the 1i Washing Machine available in?",
      options: ["4kg to 9kg", "5kg to 11kg", "6kg to 13kg", "8kg to 15kg"],
      correctIndex: 2,
      explanation: "The 1i series covers 6kg to 13kg — a broader range than the QP series (6–10kg), with the 11kg and 13kg models adding significant capacity for larger families or bulk washing needs.",
      points: 100
    },
    {
      id: 11, category: "Essential",
      question: "What does the Anti Crease function do?",
      options: ["Removes creases with a cold rinse at the end of the cycle", "Uses steam and gentle drum rotation to reduce wrinkles, minimising the need for ironing", "Spins the load at a lower speed to prevent creases forming", "Adds a fabric softener mist during the final rinse"],
      correctIndex: 1,
      explanation: "Anti Crease uses gentle steam and drum rotation to reduce wrinkles, making ironing less necessary — a practical everyday benefit that customers notice immediately.",
      points: 100
    },
    {
      id: 12, category: "Essential",
      question: "What does the Allergy Care program on the 1i series do?",
      options: ["Uses fragrance-free detergent to protect sensitive skin", "Uses high-temperature steam to eliminate allergens from fabrics", "Adds an extra cold rinse to remove all detergent residue", "Reduces spin speed to prevent fabric stress for allergy sufferers"],
      correctIndex: 1,
      explanation: "Allergy Care uses high-temperature steam to eliminate allergens from fabrics — particularly beneficial for households with young children or allergy-sensitive family members.",
      points: 100
    },
    {
      id: 13, category: "Leading",
      question: "What is the Bedding Care program designed to handle?",
      options: ["Delicate silk and lace fabrics that need a gentle wash", "Large, heavy bedding items that need a specialised wash cycle", "Baby clothes requiring extra-gentle treatment", "Sportswear needing a cold-water cycle"],
      correctIndex: 1,
      explanation: "Bedding Care is specifically designed for large, heavy bedding items — a program that the 1i has and is an upgrade over some QP models that have Sportswear instead.",
      points: 100
    },
    {
      id: 14, category: "Sales",
      question: "A customer is worried about mold and bacteria building up inside their washing machine. Which 1i feature addresses this directly?",
      options: ["Auto program", "Allergy Care", "Pure Jet", "Anti Crease"],
      correctIndex: 2,
      explanation: "Pure Jet sprays pure water to clean the door glass and rubber seal during rinsing — this directly addresses mold and bacteria build-up in the most vulnerable parts of the machine.",
      points: 200
    },
    {
      id: 15, category: "Sales",
      question: "Which feature combination makes the 1i Washing Machine most appealing for a customer with limited kitchen space?",
      options: ["Steam and Allergy Care", "iFit (590mm depth) and Touch Control", "Automix Dispenser and Quick Wash", "Quicker and Drum Clean"],
      correctIndex: 1,
      explanation: "iFit (available on the 11kg model) offers a 590mm depth for seamless kitchen cabinet integration, combined with the premium Touch Control panel — making it both space-efficient and high-end.",
      points: 200
    },
    {
      id: 16, category: "Unique",
      question: "What is the key benefit of the Automix Dispenser's roller design for cleaning performance?",
      options: ["It doses detergent based on load weight automatically", "It ensures detergent is thoroughly dissolved and mixed before entering the drum, creating dense foam", "It pre-mixes fabric softener with the wash water", "It removes detergent residue from the drum after each cycle"],
      correctIndex: 1,
      explanation: "The roller design ensures detergent is thoroughly dissolved and mixed — creating dense, rich foam that penetrates fabrics better and leaves less residue on clothes.",
      points: 150
    },
    {
      id: 17, category: "Design",
      question: "What optional appearance feature is available on the 1i series?",
      options: ["Chrome trim rings around the porthole", "Double Door option across the range", "Coloured LED drum lighting", "A stainless steel drum visible through the glass"],
      correctIndex: 1,
      explanation: "The 1i series offers an optional Double Door across the range — a premium design element that gives the washing machine a high-end, furniture-like appearance.",
      points: 100
    },
    {
      id: 18, category: "Essential",
      question: "What does Drum Clean do on the 1i Washing Machine?",
      options: ["Sprays the inside of the drum with a cleaning agent", "Runs a high-temperature cleaning cycle to remove residue, bacteria, and odours from the drum", "Physically scrubs the drum interior with a rotating brush", "Dries the drum interior using hot air after washing"],
      correctIndex: 1,
      explanation: "Drum Clean runs a specialised high-temperature cycle to remove residue, bacteria, and odours from inside the drum — keeping the machine clean and extending its lifespan.",
      points: 100
    },
  ],
  features: [
    {
      id: "pure-jet", name: "Pure Jet", category: "Unique", icon: "💧",
      shortDesc: "Sprays pure water to clean door & seal",
      fullDesc: "Pure Jet is equipped on all 1i washing machines and washer-dryers. During the rinsing cycle, it sprays pure water onto the door glass and rubber door seal — keeping them clean and reducing the risk of mold and bacteria build-up inside the machine.",
      benefit: "Your machine stays cleaner inside — so your clothes stay cleaner too. Fewer bacteria means fewer bad odours.",
      promoterTip: "Open the door and show the nozzle. 'This sprays pure water on the rubber seal during rinsing. Your machine stays as clean as your clothes.'",
      color: "from-cyan-500/20 to-blue-500/20"
    },
    {
      id: "automix-dispenser", name: "Automix Dispenser", category: "Unique", icon: "🌀",
      shortDesc: "Roller mixes detergent into dense foam",
      fullDesc: "An innovative roller design in the soap drawer rotates with the impact of the water flow, mixing detergent with water to create rich, dense foam before it enters the drum. This delivers excellent cleaning results while reducing detergent residue on clothes.",
      benefit: "Better cleaning with less residue. Your clothes come out cleaner and detergent is fully used — not wasted.",
      promoterTip: "Show the soap drawer roller and explain: 'The water pressure spins this roller — it creates dense foam that cleans clothes far more effectively than standard machines.'",
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "quick-wash-1i", name: "Quick Wash", category: "Unique", icon: "⚡",
      shortDesc: "Fast, efficient cleaning for smaller loads",
      fullDesc: "Quick Wash delivers a fast and efficient cleaning cycle optimised for lighter loads. On 1i models 8kg and above, it supports a 2kg load — double the 1kg supported by QP models — making it more practical for everyday quick washes.",
      benefit: "Less waiting, more living. Get a clean, fresh wash done in a fraction of the time when you need it most.",
      promoterTip: "Ask: 'How often do you need clean clothes in a hurry?' Then show the Quick Wash time and load size advantage over standard machines.",
      color: "from-yellow-500/20 to-orange-500/20"
    },
    {
      id: "ifit-1i", name: "iFit (11kg model)", category: "Leading", icon: "📐",
      shortDesc: "590mm depth fits kitchen cabinets",
      fullDesc: "The 11kg iFit model has been designed with a depth of 590mm — allowing it to integrate seamlessly into standard kitchen cabinets while still providing a generous 11kg wash capacity.",
      benefit: "The best of both worlds: large capacity and perfect kitchen fit. No wasted space, no cabinet door problems.",
      promoterTip: "Compare the depth to standard machines. 'At 590mm, this slides perfectly into your cabinet — try fitting a standard 11kg machine in the same space.'",
      color: "from-indigo-500/20 to-blue-500/20"
    },
    {
      id: "quicker-1i", name: "Quicker Function", category: "Leading", icon: "🚀",
      shortDesc: "Press multiple times to cut cycle time further",
      fullDesc: "The Quicker function shortens the wash cycle time. On 1i models 8kg+, pressing Quicker twice further reduces the time (an improvement over QP models where each click only has one effect).",
      benefit: "Get laundry done faster when time is short — without compromising on cleanliness.",
      promoterTip: "Press Quicker on the panel and show the time reducing. For 8kg+ models, press it again to show the additional reduction — unique to the 1i series.",
      color: "from-purple-500/20 to-violet-500/20"
    },
    {
      id: "auto-program", name: "Auto Program", category: "Leading", icon: "🤖",
      shortDesc: "Automatically optimises the wash for your load",
      fullDesc: "The Auto program intelligently detects the load and selects the optimal wash settings — simplifying laundry for customers who don't want to think about selecting cycles manually.",
      benefit: "Put clothes in, select Auto, and let the machine do the thinking. Perfect results without the guesswork.",
      promoterTip: "For customers who find washing machines confusing: 'Just use Auto — it figures out the right settings for whatever you put in.'",
      color: "from-green-500/20 to-teal-500/20"
    },
    {
      id: "steam-1i", name: "Steam", category: "Essential", icon: "☁️",
      shortDesc: "High-temperature steam for deep cleaning",
      fullDesc: "Steam is built into the 1i series, supporting multiple programs including Allergy Care, Baby Care, Cotton, and Synthetics. High-temperature steam penetrates fabrics deeply for a more thorough, hygienic clean.",
      benefit: "A hospital-level clean for everyday fabrics. Kill bacteria, remove allergens, and refresh clothes — all with steam.",
      promoterTip: "Activate the steam visible from the drum door on a demo. 'See that steam? That's what eliminates 99.99% of bacteria from your family's clothes.'",
      color: "from-sky-500/20 to-blue-500/20"
    },
    {
      id: "allergy-care-1i", name: "Allergy Care", category: "Essential", icon: "🌸",
      shortDesc: "Steam kills allergens in fabric",
      fullDesc: "Allergy Care uses high-temperature steam to eliminate allergens from fabrics — essential for households with allergy sufferers, young children, or those with sensitive skin.",
      benefit: "Cleaner, safer clothes for allergy-sensitive family members. Reduce allergen load in bedding and everyday clothing.",
      promoterTip: "Lead with this for customers with children or allergy concerns: 'Allergy Care uses steam to eliminate the allergens that a standard wash cycle leaves behind.'",
      color: "from-pink-500/20 to-rose-500/20"
    },
    {
      id: "hygiene-guard-1i", name: "Hygiene Guard", category: "Essential", icon: "🛡️",
      shortDesc: "Steam eliminates 99.99% of bacteria",
      fullDesc: "Hygiene Guard releases high-temperature steam from the bottom of the drum, thoroughly penetrating clothing to eliminate 99.99% of bacteria — one of the most powerful hygiene statements in the range.",
      benefit: "Scientifically proven: 99.99% of bacteria eliminated from every load. Your family's clothes are as clean as they can be.",
      promoterTip: "Use the 99.99% figure confidently. Ask: 'Does your current machine guarantee that level of bacteria elimination?'",
      color: "from-teal-500/20 to-green-500/20"
    },
    {
      id: "anti-crease-1i", name: "Anti Crease", category: "Essential", icon: "👔",
      shortDesc: "Reduces wrinkles, less ironing needed",
      fullDesc: "Anti Crease uses gentle steam and drum rotation to reduce wrinkles in clothing after the cycle — significantly reducing the need for ironing and keeping fabrics looking fresh.",
      benefit: "Save time on ironing. Clothes come out smoother, looking better — especially important for work shirts and dress clothes.",
      promoterTip: "Ask: 'How much time do you spend ironing each week?' Then show Anti Crease as the feature that gives that time back.",
      color: "from-amber-500/20 to-yellow-500/20"
    },
    {
      id: "bedding-care-1i", name: "Bedding Care", category: "Leading", icon: "🛏️",
      shortDesc: "Specialised cycle for heavy bedding",
      fullDesc: "Bedding Care is a specialised program designed for large, heavy items like duvets, pillows, and bedding — handling the unique requirements of bulk items that standard cycles struggle with.",
      benefit: "Clean bulky bedding properly at home — no more expensive laundromat visits for your duvets and pillows.",
      promoterTip: "Ask: 'Where do you currently wash your duvet?' If they use a laundromat, show Bedding Care as the solution that brings that job home.",
      color: "from-blue-500/20 to-slate-500/20"
    },
    {
      id: "drum-clean-1i", name: "Drum Clean", category: "Essential", icon: "🔄",
      shortDesc: "Deep cleans the drum for machine longevity",
      fullDesc: "Drum Clean runs a specialised high-temperature cleaning cycle that removes residue, bacteria, and odours from inside the drum — maintaining machine performance and extending its lifespan.",
      benefit: "A clean machine washes clothes better and lasts longer. Prevent bad odours and residue build-up over time.",
      promoterTip: "Explain this as maintenance for the machine's health: 'Like servicing your car, Drum Clean keeps the machine performing at its best.'",
      color: "from-zinc-500/20 to-gray-500/20"
    },
    {
      id: "touch-control-1i", name: "Touch Control Panel", category: "Design", icon: "👆",
      shortDesc: "Premium touch interface",
      fullDesc: "The 1i uses a premium Touch Control panel with a 170×70mm LED display — significantly larger and more intuitive than the QP series' press control and smaller 155×60mm display.",
      benefit: "Easy, intuitive control at a glance. The larger display clearly shows all program information without squinting.",
      promoterTip: "Compare the display side by side with a competitor or the QP. The 1i's larger, cleaner touch panel is an immediate visual upgrade.",
      color: "from-gray-500/20 to-zinc-500/20"
    },
  ],
  matchPairs: [
    { id: 1, feature: "Pure Jet", benefit: "Cleans door glass and seal during every rinse cycle" },
    { id: 2, feature: "Automix Dispenser", benefit: "Roller mixes detergent into dense foam for better cleaning" },
    { id: 3, feature: "iFit (11kg)", benefit: "590mm depth for seamless kitchen cabinet integration" },
    { id: 4, feature: "Hygiene Guard", benefit: "Steam eliminates 99.99% of bacteria from clothing" },
    { id: 5, feature: "Allergy Care", benefit: "High-temperature steam removes allergens from fabrics" },
    { id: 6, feature: "Anti Crease", benefit: "Steam and drum rotation reduces wrinkles — less ironing" },
    { id: 7, feature: "Quicker (8kg+)", benefit: "Press twice to further reduce cycle time" },
    { id: 8, feature: "Bedding Care", benefit: "Specialised cycle for heavy duvets and pillows" },
    { id: 9, feature: "Touch Control", benefit: "170×70mm LED display — larger and clearer than competitors" },
    { id: 10, feature: "Auto Program", benefit: "Detects load and automatically selects optimal settings" },
  ],
  achievements: [
    { id: "perfect-quiz", name: "Perfect Quiz", icon: "🏅", description: "100% on the quiz" },
    { id: "speed-demon", name: "Speed Demon", icon: "⚡", description: "Answer 3 in a row in under 5 seconds" },
    { id: "streak-master", name: "Streak Master", icon: "🔥", description: "5-question streak" },
    { id: "explorer", name: "Feature Explorer", icon: "🔍", description: "View all features in Explorer" },
    { id: "match-master", name: "Match Master", icon: "🎯", description: "All matches with no errors" },
    { id: "legend", name: "1i Expert", icon: "👑", description: "Score 3000+ points" },
  ],
  sellingTips: [
    { icon: "💧", feature: "Pure Jet", tip: "Show the nozzle position. 'Every rinse, this sprays pure water on the door seal. No more mold, no more bad smells.'"},
    { icon: "🌀", feature: "Automix Dispenser", tip: "Open the drawer and show the roller. 'This spins with the water pressure and creates dense foam — clothes get cleaner with less detergent.'"},
    { icon: "🛡️", feature: "Hygiene Guard", tip: "Lead with '99.99% bacteria eliminated'. Ask: 'Does your current machine guarantee that?'" },
    { icon: "📐", feature: "iFit (11kg)", tip: "For customers with limited space: 'You get an 11kg machine that fits into a standard cabinet. You don't have to sacrifice capacity for space.'"},
    { icon: "👔", feature: "Anti Crease", tip: "Ask how much time they spend ironing. Then show Anti Crease. 'What would you do with that time back each week?'"},
  ],
};
