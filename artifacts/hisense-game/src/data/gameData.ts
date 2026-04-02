export interface Question {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  points: number;
}

export interface Feature {
  id: string;
  name: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  benefit: string;
  color: string;
}

export interface MatchPair {
  id: number;
  feature: string;
  benefit: string;
}

export const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    category: "Technology",
    question: "What does 'PureView' refer to in the Hisense PureView refrigerator?",
    options: [
      "A transparent glass door panel for full visibility of contents",
      "A pure white exterior color design",
      "A purity-focused water filtration system",
      "An energy efficiency rating system"
    ],
    correctIndex: 0,
    explanation: "PureView features a panoramic glass door that gives you a full, clear view of your refrigerator contents without opening the door — saving energy and making it easy to find items quickly.",
    points: 100
  },
  {
    id: 2,
    category: "Cooling",
    question: "What cooling technology does the Hisense PureView use to maintain even temperatures throughout?",
    options: [
      "Single fan system",
      "Multi-Air Flow (Multi-Zone cooling)",
      "Gravity-based convection only",
      "Peltier module cooling"
    ],
    correctIndex: 1,
    explanation: "Multi-Air Flow technology distributes cold air evenly throughout all compartments, eliminating hot spots and ensuring consistent temperature for optimal food preservation.",
    points: 100
  },
  {
    id: 3,
    category: "Preservation",
    question: "Which technology in the PureView helps keep fruits and vegetables fresh for longer?",
    options: [
      "Vacuum sealing",
      "UV sterilization",
      "Humidity-controlled crisper drawers",
      "Nitrogen infusion"
    ],
    correctIndex: 2,
    explanation: "Humidity-controlled crisper drawers maintain the ideal moisture level for fruits and vegetables, extending freshness significantly compared to standard drawers.",
    points: 150
  },
  {
    id: 4,
    category: "Energy",
    question: "What energy rating does the Hisense PureView typically achieve?",
    options: [
      "A (standard efficiency)",
      "A++ or A+++ (high efficiency)",
      "B (moderate efficiency)",
      "C (basic efficiency)"
    ],
    correctIndex: 1,
    explanation: "The Hisense PureView achieves A++ or A+++ energy ratings, making it one of the most energy-efficient refrigerators in its class — saving customers money on electricity bills.",
    points: 100
  },
  {
    id: 5,
    category: "Design",
    question: "What is a key selling point of the PureView's door design for customers?",
    options: [
      "It opens from both sides like a French door",
      "The glass panel lets you see inside without opening the door",
      "It has a built-in TV screen",
      "The door is made of solid stainless steel"
    ],
    correctIndex: 1,
    explanation: "The see-through glass panel means customers never need to open the door to check what's inside — reducing cold air loss, saving energy, and keeping food fresher.",
    points: 100
  },
  {
    id: 6,
    category: "Features",
    question: "Which smart feature does the Hisense PureView offer for temperature management?",
    options: [
      "Only manual dial control",
      "Digital temperature display and electronic controls",
      "Voice-activated thermostat only",
      "No temperature control — it uses ambient room temp"
    ],
    correctIndex: 1,
    explanation: "The PureView features precise digital temperature controls with an easy-to-read display, allowing users to set exact temperatures for optimal food preservation.",
    points: 150
  },
  {
    id: 7,
    category: "Technology",
    question: "What does the No Frost technology in the PureView prevent?",
    options: [
      "The fridge from making ice",
      "Ice buildup inside the refrigerator and freezer",
      "The door from sealing properly",
      "Condensation on the glass panel"
    ],
    correctIndex: 1,
    explanation: "No Frost technology prevents ice buildup inside the refrigerator and freezer compartments, eliminating the need for manual defrosting and maintaining consistent performance.",
    points: 100
  },
  {
    id: 8,
    category: "Benefits",
    question: "Why is the PureView glass door panel beneficial for a family household?",
    options: [
      "It makes the fridge look like a shop display",
      "Children can see what's available without opening the door, reducing energy waste",
      "It allows sunlight to keep food warm",
      "Glass doors are easier to clean than metal"
    ],
    correctIndex: 1,
    explanation: "Families save energy because members — especially children — can quickly see what's inside without standing with the door open, which typically wastes significant cold air.",
    points: 150
  },
  {
    id: 9,
    category: "Capacity",
    question: "Which PureView configuration offers the most storage space for large families?",
    options: [
      "Mini bar version",
      "French door or multi-door version with large total capacity",
      "Counter-depth compact model",
      "Single door bar fridge version"
    ],
    correctIndex: 1,
    explanation: "The multi-door PureView configurations offer the largest total capacity, with separate compartments for different food types and maximum usable storage space for large households.",
    points: 100
  },
  {
    id: 10,
    category: "Sales",
    question: "When a customer asks why the PureView costs more than a basic fridge, what is the BEST response?",
    options: [
      "Tell them it's because of the Hisense brand name",
      "Explain that the energy savings, food preservation, and premium features deliver long-term value",
      "Suggest they buy a cheaper model instead",
      "Tell them the price is non-negotiable"
    ],
    correctIndex: 1,
    explanation: "The best sales approach focuses on value: energy savings reduce electricity bills, better food preservation reduces waste, and premium features improve daily quality of life — making the higher upfront cost worthwhile.",
    points: 200
  },
  {
    id: 11,
    category: "Features",
    question: "What type of interior lighting does the Hisense PureView use for maximum visibility?",
    options: [
      "Incandescent bulbs",
      "LED lighting throughout the interior",
      "Fluorescent tubes",
      "No interior lighting"
    ],
    correctIndex: 1,
    explanation: "LED lighting provides bright, even illumination throughout the refrigerator interior, uses less energy than traditional bulbs, generates less heat, and lasts much longer.",
    points: 100
  },
  {
    id: 12,
    category: "Technology",
    question: "Which antibacterial technology feature helps keep the PureView hygienic?",
    options: [
      "Chlorine treatment of shelves",
      "Ag+ (silver ion) or antibacterial coating on interior surfaces",
      "Daily UV light cleaning cycle",
      "Ozone injection system"
    ],
    correctIndex: 1,
    explanation: "Silver ion (Ag+) antibacterial technology inhibits bacterial growth on interior surfaces, keeping the refrigerator hygienic and preventing odors — a key health and hygiene selling point.",
    points: 150
  }
];

export const FEATURES: Feature[] = [
  {
    id: "pureview-glass",
    name: "PureView Glass Door",
    icon: "👁️",
    shortDesc: "See-through panoramic glass panel",
    fullDesc: "The signature PureView glass door panel allows you to see all contents without opening the refrigerator. The smart glass provides full visibility while maintaining insulation.",
    benefit: "Reduces door-opening frequency by up to 30%, saving energy and keeping food fresher longer",
    color: "from-cyan-500/20 to-blue-500/20"
  },
  {
    id: "multi-airflow",
    name: "Multi-Air Flow",
    icon: "🌬️",
    shortDesc: "Even cooling in every corner",
    fullDesc: "Advanced Multi-Air Flow system distributes cold air through multiple vents positioned throughout the refrigerator, eliminating temperature variations and ensuring every item is perfectly chilled.",
    benefit: "Extends food freshness by maintaining consistent temperature throughout all compartments",
    color: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "no-frost",
    name: "Total No Frost",
    icon: "❄️",
    shortDesc: "Never defrost manually again",
    fullDesc: "Total No Frost technology prevents ice from forming inside both the refrigerator and freezer sections. Automatic defrost cycles run quietly when needed, maintaining peak performance.",
    benefit: "Saves hours of manual defrosting and maintains optimal cooling efficiency year-round",
    color: "from-sky-500/20 to-cyan-500/20"
  },
  {
    id: "humidity-control",
    name: "Humidity Control Drawers",
    icon: "🥦",
    shortDesc: "Ideal moisture for fruits & veg",
    fullDesc: "Dedicated crisper drawers with adjustable humidity control create the perfect microenvironment for fruits and vegetables. High humidity for leafy greens, lower for fruits.",
    benefit: "Keeps produce fresh up to twice as long as standard refrigerator drawers",
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    id: "led-lighting",
    name: "Full LED Interior",
    icon: "💡",
    shortDesc: "Bright, energy-efficient lighting",
    fullDesc: "Energy-efficient LED lighting illuminates every corner of the refrigerator interior. LEDs generate less heat, use 75% less energy than incandescent bulbs, and last for thousands of hours.",
    benefit: "Better visibility, lower heat output inside fridge, lower energy consumption",
    color: "from-yellow-500/20 to-amber-500/20"
  },
  {
    id: "antibacterial",
    name: "Ag+ Antibacterial",
    icon: "🛡️",
    shortDesc: "Silver ion hygiene protection",
    fullDesc: "Silver ion (Ag+) antibacterial technology is built into the interior surfaces and drawers. Silver ions actively inhibit bacterial growth, preventing cross-contamination and odors.",
    benefit: "Creates a cleaner, more hygienic food storage environment for your family's health",
    color: "from-purple-500/20 to-violet-500/20"
  },
  {
    id: "digital-control",
    name: "Digital Temperature Control",
    icon: "🌡️",
    shortDesc: "Precise electronic thermostat",
    fullDesc: "An intuitive digital control panel lets you set precise temperatures for both the fridge and freezer sections. Clear LED display shows current and target temperatures at a glance.",
    benefit: "Optimal food preservation at exactly the right temperature for different food types",
    color: "from-teal-500/20 to-cyan-500/20"
  },
  {
    id: "energy-efficiency",
    name: "A++ Energy Rating",
    icon: "⚡",
    shortDesc: "Top-tier energy efficiency",
    fullDesc: "Hisense PureView achieves A++ or A+++ energy efficiency ratings through advanced compressor technology, superior insulation, and intelligent cooling management systems.",
    benefit: "Save significantly on electricity bills compared to standard refrigerators — pays for itself over time",
    color: "from-lime-500/20 to-green-500/20"
  }
];

export const MATCH_PAIRS: MatchPair[] = [
  { id: 1, feature: "PureView Glass Door", benefit: "See contents without opening" },
  { id: 2, feature: "Multi-Air Flow", benefit: "Even temperature in all zones" },
  { id: 3, feature: "Total No Frost", benefit: "Never defrost manually" },
  { id: 4, feature: "Humidity Control", benefit: "Keeps produce fresh longer" },
  { id: 5, feature: "LED Lighting", benefit: "Energy-efficient bright interior" },
  { id: 6, feature: "Ag+ Antibacterial", benefit: "Inhibits bacterial growth" },
  { id: 7, feature: "A++ Energy Rating", benefit: "Lower electricity bills" },
  { id: 8, feature: "Digital Controls", benefit: "Precise temperature setting" }
];

export const ACHIEVEMENTS = [
  { id: "first_blood", name: "First Answer", desc: "Answer your first question", icon: "🎯", threshold: 1 },
  { id: "hot_streak", name: "Hot Streak", desc: "3 correct answers in a row", icon: "🔥", threshold: 3 },
  { id: "quick_draw", name: "Quick Draw", desc: "Answer within 5 seconds", icon: "⚡", threshold: 0 },
  { id: "perfect", name: "Perfect Round", desc: "Complete a stage without mistakes", icon: "⭐", threshold: 0 },
  { id: "expert", name: "Hisense Expert", desc: "Score over 80%", icon: "🏆", threshold: 80 },
  { id: "master", name: "PureView Master", desc: "Complete all stages", icon: "👑", threshold: 0 },
];
