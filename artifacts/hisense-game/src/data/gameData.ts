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
  category: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  benefit: string;
  promoterTip: string;
  color: string;
}

export interface MatchPair {
  id: number;
  feature: string;
  benefit: string;
}

export const QUIZ_QUESTIONS: Question[] = [
  // HiSmart
  {
    id: 1,
    category: "HiSmart",
    question: "The PureView Door has two lighting modes. What does SenseLight do?",
    options: [
      "You tap the glass to illuminate the fridge contents",
      "It automatically lights up as you approach within one meter",
      "It turns on only when you open the door",
      "It flashes to warn you when food is about to expire"
    ],
    correctIndex: 1,
    explanation: "SenseLight automatically illuminates the PureView Door when you approach within one meter — perfect for when your hands are full of groceries. TouchLight requires a tap to switch on or off.",
    points: 100
  },
  {
    id: 2,
    category: "HiSmart",
    question: "What is the screen size of the Intelligent Hub on the PureView Series?",
    options: [
      "4.3-inch TFT touchscreen",
      "5.5-inch LCD display",
      "6.86-inch TFT touchscreen",
      "8-inch OLED display"
    ],
    correctIndex: 2,
    explanation: "The Intelligent Hub features a 6.86-inch TFT touchscreen seamlessly integrated into the refrigerator door, giving you a large, comfortable screen for recipes, food inventory, and smart home control.",
    points: 100
  },
  {
    id: 3,
    category: "HiSmart",
    question: "What percentage of bacteria does the Advanced UV Ice & Water Treatment Technology eliminate?",
    options: [
      "50% of bacteria",
      "75% of bacteria",
      "90% of bacteria",
      "99.9% of bacteria"
    ],
    correctIndex: 3,
    explanation: "The Advanced UV Ice & Water Treatment Technology uses UV sterilisation to eliminate 99.9% of bacteria, ensuring every drop of water and every cube of ice is purified for complete peace of mind.",
    points: 150
  },
  {
    id: 4,
    category: "HiSmart",
    question: "Compared to traditional systems, how much faster does Express Ice produce ice?",
    options: [
      "10% faster",
      "25% faster",
      "50% faster",
      "Twice as fast (100% faster)"
    ],
    correctIndex: 2,
    explanation: "Express Ice produces ice up to 50% faster than traditional ice-making systems, keeping you ready for every occasion — from weekday dinners to weekend parties.",
    points: 100
  },
  {
    id: 5,
    category: "HiSmart",
    question: "What can customers do with the Food Inventory feature on the Intelligent Hub?",
    options: [
      "Only see a list of what's in the fridge via camera",
      "Add items, name them, set expiration dates and receive notifications",
      "Order groceries directly from the screen",
      "Scan barcodes to auto-add items"
    ],
    correctIndex: 1,
    explanation: "The Food Inventory feature lets you add food items, give them names, and set expiration dates. You'll then receive notifications when they are about to expire — reducing food waste and keeping your family organised.",
    points: 100
  },
  {
    id: 6,
    category: "HiSmart",
    question: "What is the ConnectLife app used for on the PureView Series?",
    options: [
      "Ordering food for home delivery",
      "Controlling and adjusting temperature settings remotely from anywhere",
      "Connecting to the TV in the living room",
      "Downloading recipes to a USB drive"
    ],
    correctIndex: 1,
    explanation: "The ConnectLife app lets you adjust fridge temperature settings from anywhere — at home, on the road, or at the office — ensuring your food is always fresh no matter where you are.",
    points: 100
  },
  // HiFresh
  {
    id: 7,
    category: "HiFresh",
    question: "What is the temperature range of the My Fresh Choice convertible zone?",
    options: [
      "-10°C to +10°C",
      "-18°C to +5°C",
      "-5°C to +8°C",
      "0°C to +4°C"
    ],
    correctIndex: 1,
    explanation: "The My Fresh Choice zone can be adjusted from -18°C to +5°C, meaning it can function as either a full freezer or a fridge compartment — adapting to whatever storage you need.",
    points: 150
  },
  {
    id: 8,
    category: "HiFresh",
    question: "What does the Cool Fresh Box (0°C Fresh Box) specialise in?",
    options: [
      "Making ice cubes faster",
      "Keeping beverages at the perfect drinking temperature",
      "Providing an optimal environment to keep fruits and vegetables fresh for longer",
      "Rapid chilling of warm food or drinks"
    ],
    correctIndex: 2,
    explanation: "The Cool Fresh Box / 0°C Fresh Box is a precision-engineered zone designed to keep fruits and vegetables fresh for longer by maintaining an optimal storage temperature and humidity environment.",
    points: 100
  },
  {
    id: 9,
    category: "HiFresh",
    question: "What makes the Anti-Bacterial Guard special inside the PureView fridge?",
    options: [
      "It uses UV light inside each drawer",
      "A highly effective antibacterial liner keeps the interior bacteria-free",
      "It releases antibacterial gas every 12 hours",
      "Silver ions are sprayed onto food automatically"
    ],
    correctIndex: 1,
    explanation: "The Anti-Bacterial Guard uses a highly effective antibacterial liner built into the fridge interior, keeping it bacteria-free so your food stays cleaner, healthier and more hygienic.",
    points: 100
  },
  // HiStyle
  {
    id: 10,
    category: "HiStyle",
    question: "What advantage does the Premium Flat Door Design offer?",
    options: [
      "It makes the fridge easier to clean with a special coating",
      "It integrates the refrigerator into kitchen cabinets for a smooth, flush appearance",
      "It allows the door to open 180 degrees for full access",
      "The flat design reduces the fridge's electricity usage"
    ],
    correctIndex: 1,
    explanation: "The Premium Flat Door Design integrates the refrigerator seamlessly into kitchen cabinets, creating a smooth, flush surface that maximises space and gives the kitchen an overall premium, built-in look.",
    points: 100
  },
  {
    id: 11,
    category: "HiStyle",
    question: "What everyday problem do the Metal Glide Drawers solve?",
    options: [
      "Drawers that stick or break when storing heavy items",
      "Difficulty seeing inside dark drawers",
      "Condensation building up inside plastic drawers",
      "Drawers that require batteries to open automatically"
    ],
    correctIndex: 0,
    explanation: "Metal Glide Drawers have sturdy metal runners that glide open smoothly and handle large, heavy items with ease. No more worrying about drawers breaking under the weight of heavy groceries.",
    points: 100
  },
  // HiComfy
  {
    id: 12,
    category: "HiComfy",
    question: "What is the total storage capacity of the PureView Series (model BCD-600W)?",
    options: [
      "450 litres",
      "512 litres",
      "575 litres",
      "615 litres"
    ],
    correctIndex: 3,
    explanation: "The PureView Series BCD-600W has a total capacity of 615 litres across its compartments — Fridge (365L), Freezer (121L) and My Fresh Choice zone (129L) — ideal for large families.",
    points: 100
  },
  {
    id: 13,
    category: "HiComfy",
    question: "What does the Sliding Shelf allow you to do?",
    options: [
      "Slide the entire shelf out of the fridge for cleaning",
      "Slide the front half of the shelf inward to create extra vertical space for tall items",
      "Slide the shelf to a different compartment automatically",
      "Lock the shelf in place to prevent items from falling"
    ],
    correctIndex: 1,
    explanation: "The Sliding Shelf lets you slide its front half inward, instantly creating more vertical space above for tall items like large bottles, jugs or tall cake bases — no need to remove the shelf entirely.",
    points: 100
  },
  {
    id: 14,
    category: "HiComfy",
    question: "What makes the Cantilever Shelves different from standard fridge shelves?",
    options: [
      "They are heated to prevent food from freezing on the shelf",
      "They are made from toughened glass and are fixed in position",
      "They are fully adjustable and glide effortlessly to any height you need",
      "They automatically level themselves if the fridge is uneven"
    ],
    correctIndex: 2,
    explanation: "Cantilever Shelves are fully adjustable and glide effortlessly to any height, easily accommodating tall bottles, large containers or even a three-layer cake. No more trying to tetris your groceries!",
    points: 100
  },
  // HiEco
  {
    id: 15,
    category: "HiEco",
    question: "What does the Door Alarm function on the PureView Series do?",
    options: [
      "It alarms when unauthorised access to the fridge is detected",
      "It alerts you if the fridge or freezer door has been left open",
      "It beeps every hour to remind you to check food expiry dates",
      "It locks the door automatically after 10 minutes"
    ],
    correctIndex: 1,
    explanation: "The Door Alarm uses a smart sensor to detect when the fridge or freezer door has been left open, alerting you so your food stays fresh and cold air isn't wasted.",
    points: 100
  },
  // Sales & Positioning
  {
    id: 16,
    category: "Sales",
    question: "A customer says 'I don't want to keep opening the fridge to check if I need something.' Which PureView feature is your BEST answer?",
    options: [
      "The Intelligent Hub recipe screen",
      "The PureView Door with SenseLight — see inside without opening",
      "The ConnectLife app to check remotely",
      "The Food Inventory system"
    ],
    correctIndex: 1,
    explanation: "The PureView Door is the perfect answer here. SenseLight automatically illuminates the transparent window when you approach, letting customers see exactly what's inside without ever opening the door — saving energy and time.",
    points: 200
  },
  {
    id: 17,
    category: "Sales",
    question: "A customer is concerned about hygiene and bacteria in their fridge. Which TWO features would you highlight?",
    options: [
      "Metal Glide Drawers and Sliding Shelf",
      "Anti-Bacterial Guard and Advanced UV Ice & Water Treatment",
      "Door Alarm and ConnectLife App",
      "Intelligent Hub and Express Ice"
    ],
    correctIndex: 1,
    explanation: "For hygiene-conscious customers, lead with Anti-Bacterial Guard (antibacterial liner eliminating bacteria inside) and Advanced UV Ice & Water Treatment (99.9% bacteria elimination in water and ice) — these are the most powerful hygiene proof points.",
    points: 200
  },
  {
    id: 18,
    category: "Sales",
    question: "Which category name does Hisense use to group the PureView Door, Intelligent Hub, UV Treatment, and ConnectLife App?",
    options: [
      "HiStyle",
      "HiFresh",
      "HiComfy",
      "HiSmart"
    ],
    correctIndex: 3,
    explanation: "HiSmart covers all the smart technology features: PureView Door, Intelligent Hub, UV Ice & Water Treatment, Express Ice, Food Inventory, Recipes, Voice Control, and ConnectLife App.",
    points: 150
  }
];

export const FEATURES: Feature[] = [
  {
    id: "pureview-door",
    name: "PureView Door",
    category: "HiSmart",
    icon: "👁️",
    shortDesc: "See inside without opening",
    fullDesc: "The PureView Door is a sophisticated transparent window that gives you instant visibility into your fridge without opening it. It has two lighting modes: TouchLight (tap to illuminate) and SenseLight (auto-illuminates as you approach within 1 meter — perfect when your hands are full).",
    benefit: "Never open the door just to check if you have milk again. Save cold air, save energy, find food instantly.",
    promoterTip: "Demonstrate SenseLight by walking up to the fridge — the wow factor sells itself. Ask: 'How many times do you open your fridge just to look?'",
    color: "from-cyan-500/20 to-blue-500/20"
  },
  {
    id: "intelligent-hub",
    name: "Intelligent Hub",
    category: "HiSmart",
    icon: "📱",
    shortDesc: "6.86\" smart touchscreen on your fridge",
    fullDesc: "A 6.86-inch TFT touchscreen integrated into the refrigerator door that acts as the command centre of your kitchen. Manage food inventory with expiration alerts, browse recipes on a big screen, and control connected smart home devices — hands-free with voice control.",
    benefit: "Transforms your fridge into the brain of your connected kitchen. No more forgetting what's in the fridge or running out of dinner ideas.",
    promoterTip: "Show the recipe feature on the large screen and contrast it with a tiny phone screen. Ask: 'Wouldn't you rather plan meals on a screen this size?'",
    color: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "uv-ice-water",
    name: "UV Ice & Water Treatment",
    category: "HiSmart",
    icon: "💧",
    shortDesc: "99.9% bacteria-free water & ice",
    fullDesc: "Advanced UV sterilisation technology eliminates 99.9% of bacteria from both water and ice. Choose between chilled water, crushed ice or crescent ice. Express Ice produces ice up to 50% faster than traditional systems — so you're always stocked up.",
    benefit: "Every sip and every ice cube is purified and safe. Perfect for families with children or health-conscious customers.",
    promoterTip: "Lead with the 99.9% stat — it's powerful and memorable. Ask: 'Would you like to know exactly how clean your family's drinking water is?'",
    color: "from-sky-500/20 to-cyan-500/20"
  },
  {
    id: "food-inventory",
    name: "Food Inventory",
    category: "HiSmart",
    icon: "📋",
    shortDesc: "Track expiry dates, get alerts",
    fullDesc: "Via the Intelligent Hub, customers can add food items, name them, and set expiration dates. The fridge then sends notifications when items are about to expire — reducing food waste and helping families plan better.",
    benefit: "Significantly reduces food waste and saves money by alerting you before food goes off. Know exactly what you have at all times.",
    promoterTip: "Great for families who throw away food regularly. Ask: 'How much food do you think goes to waste in your house each month?'",
    color: "from-green-500/20 to-teal-500/20"
  },
  {
    id: "voice-control",
    name: "Voice Control",
    category: "HiSmart",
    icon: "🎙️",
    shortDesc: "Hands-free control — just speak",
    fullDesc: "Built-in voice control understands and responds to natural commands. Get reminders about expiring ingredients, ask for drink preparation instructions, or control other smart home devices — all without touching anything, whether your hands are full of groceries or covered in flour.",
    benefit: "True hands-free convenience — ideal for busy cooks and parents juggling tasks in the kitchen.",
    promoterTip: "Demonstrate with a live command. Customers love this. Say: 'Imagine cooking and just asking your fridge what's expiring this week.'",
    color: "from-purple-500/20 to-violet-500/20"
  },
  {
    id: "connectlife",
    name: "ConnectLife App",
    category: "HiSmart",
    icon: "📡",
    shortDesc: "Control your fridge from anywhere",
    fullDesc: "The ConnectLife app lets customers adjust fridge temperature settings from anywhere — at home, on the road, or at the office. Simply use the app on a smartphone to monitor and control the fridge remotely.",
    benefit: "Peace of mind that your food is always at the right temperature, even when you're not home.",
    promoterTip: "Great for people who travel for work. Ask: 'Have you ever come home to find the fridge was left at the wrong temperature?'",
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    id: "my-fresh-choice",
    name: "My Fresh Choice",
    category: "HiFresh",
    icon: "🔄",
    shortDesc: "Convert between fridge & freezer",
    fullDesc: "The My Fresh Choice zone (129L) can be converted between fridge and freezer, with temperatures adjustable from -18°C to +5°C. This flexible compartment adapts to whatever storage you need — extra fridge space for a party or extra freezer space for bulk shopping.",
    benefit: "Flexibility to match your lifestyle. Host a dinner party needing more fridge space? No problem. Bulk buy for the freezer? Easy.",
    promoterTip: "Highlight the 129L size — that's almost as big as a small standalone fridge. Ask: 'Do your storage needs change week to week?'",
    color: "from-orange-500/20 to-amber-500/20"
  },
  {
    id: "cool-fresh-box",
    name: "Cool Fresh Box (0°C Zone)",
    category: "HiFresh",
    icon: "🥦",
    shortDesc: "Keeps produce fresh longer at 0°C",
    fullDesc: "The Cool Fresh Box / 0°C Fresh Box is a precision-engineered storage zone that keeps fruits and vegetables in an optimal environment at 0°C, preserving their nutrition, texture and taste significantly longer than standard fridge shelves.",
    benefit: "Your produce stays fresher for longer, reducing waste and always having crisp, nutritious fruit and veg ready to eat.",
    promoterTip: "Ask customers how often they throw away soft or wilted vegetables. Then show them this zone as the solution.",
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    id: "antibacterial-guard",
    name: "Anti-Bacterial Guard",
    category: "HiFresh",
    icon: "🛡️",
    shortDesc: "Antibacterial liner kills bacteria inside",
    fullDesc: "A highly effective antibacterial liner is built into the fridge interior surfaces and drawers, keeping the entire interior bacteria-free. This protects both hygiene and the original taste and texture of food stored inside.",
    benefit: "A cleaner, healthier fridge interior that preserves food quality and gives families peace of mind about what they're eating.",
    promoterTip: "Pair this with the UV Ice & Water feature when talking to hygiene-focused customers — it's the ultimate one-two punch for health-conscious families.",
    color: "from-teal-500/20 to-green-500/20"
  },
  {
    id: "flat-door-design",
    name: "Premium Flat Door Design",
    category: "HiStyle",
    icon: "🏠",
    shortDesc: "Flush fit into kitchen cabinets",
    fullDesc: "Hisense's flat door design integrates the refrigerator seamlessly into kitchen cabinetry. Viewed from the side, the fridge has a completely smooth, flush surface — maximising space utilisation and creating a premium, built-in kitchen aesthetic.",
    benefit: "Elevates the entire kitchen design. The fridge becomes part of the kitchen, not just an appliance sitting in it.",
    promoterTip: "Walk customers through the side profile view. Ask: 'Is your kitchen designed as a showcase space?' — then show how the PureView fits in perfectly.",
    color: "from-slate-500/20 to-gray-500/20"
  },
  {
    id: "dark-stainless",
    name: "Dark Stainless Steel Finish",
    category: "HiStyle",
    icon: "✨",
    shortDesc: "Fingerprint-resistant premium finish",
    fullDesc: "A premium Dark Stainless Steel finish with a rich, deep tone and subtle reflective sheen. Advanced coating technology resists fingerprints, water spots and everyday wear — maintaining a showroom-quality appearance with minimal maintenance, even in busy family homes.",
    benefit: "Stunning to look at and effortless to maintain. No constant wiping of fingerprints — it stays beautiful with everyday use.",
    promoterTip: "Press your finger on the display model and show how it doesn't smudge. This is always impressive to customers who have struggled with fingerprint-covered fridges.",
    color: "from-zinc-500/20 to-slate-500/20"
  },
  {
    id: "metal-glide-drawers",
    name: "Metal Glide Drawers",
    category: "HiStyle",
    icon: "📦",
    shortDesc: "Smooth, durable metal runners",
    fullDesc: "Metal Glide Drawers are built with sturdy metal runners that glide open and close smoothly. Unlike plastic drawers, they can handle large, heavy items with ease — making it simple to view and access everything inside.",
    benefit: "Durable, smooth drawers that won't crack or jam under the weight of heavy groceries. Built to last for years.",
    promoterTip: "Open and close the drawer slowly to demonstrate the smooth glide. Customers immediately feel the quality difference from plastic drawers.",
    color: "from-gray-500/20 to-zinc-500/20"
  },
  {
    id: "large-capacity",
    name: "Large Capacity (615L)",
    category: "HiComfy",
    icon: "📐",
    shortDesc: "615L total — 4-door design",
    fullDesc: "The PureView BCD-600W offers 615 litres of total storage — 365L fridge, 121L freezer, and 129L My Fresh Choice zone — across a four-door design. Everything is organised and accessible at a glance, with room for any size or type of food.",
    benefit: "Do your entire weekly shop without worrying about space. Everything has its place, and you can see it all instantly.",
    promoterTip: "Break the capacity down: 'That's a 365L fridge, a full-sized 121L freezer, AND a 129L flexible zone. It's like having three appliances in one.'",
    color: "from-indigo-500/20 to-blue-500/20"
  },
  {
    id: "sliding-shelf",
    name: "Sliding Shelf",
    category: "HiComfy",
    icon: "↔️",
    shortDesc: "Extra space for tall bottles & items",
    fullDesc: "The Sliding Shelf allows the front half to slide inward, instantly creating extra vertical space above — perfect for storing tall items like large bottles, jugs or tall cake stands without removing the shelf entirely.",
    benefit: "No more removing shelves or doing awkward fridge Tetris to fit tall items. Simply slide and store.",
    promoterTip: "Demonstrate the sliding motion on the showroom model. The instant 'aha' reaction from customers is a strong buying signal.",
    color: "from-cyan-500/20 to-sky-500/20"
  },
  {
    id: "cantilever-shelves",
    name: "Cantilever Shelves",
    category: "HiComfy",
    icon: "🔧",
    shortDesc: "Fully adjustable to any height",
    fullDesc: "Cantilever Shelves are fully adjustable and glide effortlessly to any height. They accommodate overflowing baskets, towering bottles or even a three-layer cake. No more rearranging your entire fridge to fit one awkward item.",
    benefit: "Complete flexibility — configure the fridge your way, every time. Your fridge adapts to your food, not the other way around.",
    promoterTip: "Ask: 'Have you ever bought a tall bottle and couldn't fit it in the fridge?' Then show how simple it is to adjust the shelf.",
    color: "from-violet-500/20 to-purple-500/20"
  },
  {
    id: "door-alarm",
    name: "Door Alarm",
    category: "HiEco",
    icon: "🔔",
    shortDesc: "Alerts you if the door is left open",
    fullDesc: "A smart sensor detects when the fridge or freezer door has been left open and triggers an alert. This simple but effective feature prevents cold air loss and protects food freshness — particularly useful in busy households with children.",
    benefit: "Protects your food and saves energy. Never return home to a warm fridge full of spoiled food again.",
    promoterTip: "This resonates strongly with parents. Ask: 'Do your kids ever leave the fridge door open?' — then introduce this as the solution.",
    color: "from-red-500/20 to-orange-500/20"
  }
];

export const MATCH_PAIRS: MatchPair[] = [
  { id: 1, feature: "PureView Door (SenseLight)", benefit: "See inside without opening the door" },
  { id: 2, feature: "UV Ice & Water Treatment", benefit: "Eliminates 99.9% of bacteria in ice & water" },
  { id: 3, feature: "My Fresh Choice Zone", benefit: "Converts from fridge to freezer (-18°C to +5°C)" },
  { id: 4, feature: "Intelligent Hub", benefit: "6.86\" touchscreen for recipes & food management" },
  { id: 5, feature: "Anti-Bacterial Guard", benefit: "Antibacterial liner keeps interior bacteria-free" },
  { id: 6, feature: "ConnectLife App", benefit: "Control temperature remotely from anywhere" },
  { id: 7, feature: "Cantilever Shelves", benefit: "Fully adjustable to any height you need" },
  { id: 8, feature: "Door Alarm", benefit: "Alerts you when the door is left open" },
  { id: 9, feature: "Express Ice", benefit: "50% faster ice production" },
  { id: 10, feature: "Cool Fresh Box (0°C)", benefit: "Keeps fruits & vegetables fresh for longer" }
];

export const CATEGORIES = [
  { id: "HiSmart", label: "HiSmart", icon: "🧠", desc: "Smart living technology", color: "text-cyan-400" },
  { id: "HiFresh", label: "HiFresh", icon: "🌿", desc: "Freshness & hygiene", color: "text-green-400" },
  { id: "HiStyle", label: "HiStyle", icon: "✨", desc: "Premium design", color: "text-purple-400" },
  { id: "HiComfy", label: "HiComfy", icon: "🏡", desc: "Comfort & convenience", color: "text-yellow-400" },
  { id: "HiEco", label: "HiEco", icon: "♻️", desc: "Energy & protection", color: "text-emerald-400" },
];

export const PRODUCT_SPEC = {
  model: "BCD-600W",
  totalCapacity: "615L",
  fridgeCapacity: "365L",
  freezerCapacity: "121L",
  freshChoiceCapacity: "129L",
  dimensions: "914 × 730 × 1790mm",
};

export const ACHIEVEMENTS = [
  { id: "first_blood", name: "First Answer", desc: "Answer your first question", icon: "🎯", threshold: 1 },
  { id: "hot_streak", name: "Hot Streak", desc: "3 correct answers in a row", icon: "🔥", threshold: 3 },
  { id: "quick_draw", name: "Quick Draw", desc: "Answer within 5 seconds", icon: "⚡", threshold: 0 },
  { id: "perfect", name: "Perfect Round", desc: "Complete matching with no mistakes", icon: "⭐", threshold: 0 },
  { id: "expert", name: "Hisense Expert", desc: "Score over 80% in the quiz", icon: "🏆", threshold: 80 },
  { id: "master", name: "PureView Master", desc: "Complete all three stages", icon: "👑", threshold: 0 },
];
