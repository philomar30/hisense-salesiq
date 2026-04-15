import type { ProductConfig } from "./types";

export const pureflatProduct: ProductConfig = {
  id: "pureflat",
  name: "PureFlat Smart Series",
  seriesName: "PureFlat Smart",
  model: "BCD-628W",
  tagline: "Experience the Smart & Connected Life.",
  type: "fridge",
  division: "HA" as const,
  brand: "Hisense" as const,
  icon: "🖥️",
  color: "from-indigo-500 to-purple-600",
  spec: {
    model: "BCD-628W",
    totalCapacity: "614L",
    iceProduction: "1.2 kg/day",
    screenSize: "21 inches",
    recipes: "182 recipes",
    weatherConditions: "40 conditions",
  },
  specHighlights: [
    { label: "Total", value: "614L" },
    { label: "Screen", value: "21\"" },
    { label: "Ice/day", value: "1.2kg" },
    { label: "Recipes", value: "182" },
  ],
  categories: [
    { icon: "🧠", label: "HiSmart", desc: "ConnectLife Hub, Food Inventory, Chef Recipes, Self Diagnostics" },
    { icon: "✨", label: "HiStyle", desc: "Flat Door Design, Recessed Handle, Concealed Hinge, Soft LED" },
    { icon: "🏡", label: "HiComfy", desc: "614L Capacity, XXL Door Balcony, Plumbed Ice & Water" },
    { icon: "🌿", label: "HiFresh", desc: "Snack Box, Metal-Tech Cooling, Moisture Fresh Crisper" },
    { icon: "♻️", label: "HiEco", desc: "Digital Temp Sensors, energy-efficient Soft LED Lights" },
  ],
  categoryMeta: [
    { id: "HiSmart", label: "HiSmart", icon: "🧠", color: "text-cyan-400" },
    { id: "HiStyle", label: "HiStyle", icon: "✨", color: "text-yellow-400" },
    { id: "HiComfy", label: "HiComfy", icon: "🏡", color: "text-purple-400" },
    { id: "HiFresh", label: "HiFresh", icon: "🌿", color: "text-green-400" },
    { id: "HiEco", label: "HiEco", icon: "♻️", color: "text-emerald-400" },
    { id: "Sales", label: "Sales", icon: "💬", color: "text-orange-400" },
  ],
  quizQuestions: [
    {
      id: 1, category: "HiSmart",
      question: "What is the screen size of the ConnectLife Hub integrated into the PureFlat Smart Series?",
      options: ["10-inch", "15-inch", "21-inch", "27-inch"],
      correctIndex: 2,
      explanation: "The PureFlat Smart Series features a 21-inch smart screen integrated into the refrigerator door — far larger than a typical phone, making it the centrepiece of a digital kitchen.",
      points: 100
    },
    {
      id: 2, category: "HiSmart",
      question: "How many chef recipes can promoters demonstrate on the PureFlat Smart Series screen?",
      options: ["50 recipes", "100 recipes", "150 recipes", "182 recipes"],
      correctIndex: 3,
      explanation: "The Chef Recipes feature gives access to 182 recipes directly on the 21-inch screen — far more comfortable than looking at a small phone screen while cooking.",
      points: 100
    },
    {
      id: 3, category: "HiSmart",
      question: "What does the Screen Sharing feature allow you to do?",
      options: ["Mirror your phone screen to the 21-inch fridge display", "Share your recipe list with friends via Wi-Fi", "Project a photo on the kitchen wall", "Show your fridge contents on your TV"],
      correctIndex: 0,
      explanation: "Screen Sharing lets you mirror your Android phone to the 21-inch fridge screen — so you never miss the big game or your favourite show while cooking in the kitchen.",
      points: 150
    },
    {
      id: 4, category: "HiSmart",
      question: "How much ice can the Ice & Water Dispenser on the PureFlat Smart Series produce per day?",
      options: ["0.5 kg", "0.8 kg", "1.2 kg", "2.5 kg"],
      correctIndex: 2,
      explanation: "The Ice & Water Dispenser can produce 1.2 kg of ice per day for the whole family, offering cubed ice, crushed ice, or chilled water — all without opening the fridge door.",
      points: 100
    },
    {
      id: 5, category: "HiSmart",
      question: "How many weather conditions can the Weather feature on the PureFlat Smart Series display?",
      options: ["10 conditions", "20 conditions", "40 conditions", "100 conditions"],
      correctIndex: 2,
      explanation: "The Weather feature supports 40 different weather conditions and shows real-time temperature and icons — helping you plan your day without needing a separate device.",
      points: 100
    },
    {
      id: 6, category: "HiSmart",
      question: "What does the Self Diagnostics feature do on the PureFlat Smart Series?",
      options: ["Monitors food freshness automatically", "Performs a self-diagnosis scan and reports any detected problems", "Checks the energy usage and optimises it", "Scans the freezer for ice build-up"],
      correctIndex: 1,
      explanation: "Self Diagnostics performs a self-diagnosis scan and reports any problems found — providing detailed information that can be shared with customer service for faster resolution.",
      points: 100
    },
    {
      id: 7, category: "HiSmart",
      question: "What does the Food Inventory feature on the PureFlat Smart Series allow you to do?",
      options: ["Automatically detect food using an internal camera", "Add items, set expiration dates, and receive notifications before food expires", "Scan grocery receipts to add items automatically", "Connect to a supermarket app for automatic restocking"],
      correctIndex: 1,
      explanation: "The Food Inventory feature lets you add items, name them, and set expiration dates. You'll receive notifications when they're about to expire — reducing food waste.",
      points: 100
    },
    {
      id: 8, category: "HiFresh",
      question: "What does the Metal-Tech Cooling system use to deliver consistent, energy-efficient cooling?",
      options: ["A copper heat exchanger on the back wall", "A metal back wall that distributes cold air evenly", "A network of metal pipes throughout the fridge", "A stainless steel inner liner with cooling channels"],
      correctIndex: 1,
      explanation: "Metal-Tech Cooling combines a metal back wall for consistent, energy-efficient cooling — delivering even temperatures throughout the fridge while also enhancing the premium design aesthetic.",
      points: 150
    },
    {
      id: 9, category: "HiFresh",
      question: "What does the Moisture Fresh Crisper allow users to control?",
      options: ["The temperature of the crisper independently", "The humidity in the drawer manually to suit different foods", "The airflow into the crisper from the main fridge", "The size of the crisper by adjusting dividers"],
      correctIndex: 1,
      explanation: "The Moisture Fresh Crisper lets you regulate humidity manually — different foods need different humidity levels to stay crisp and fresh for longer.",
      points: 100
    },
    {
      id: 10, category: "HiFresh",
      question: "What percentage of bacteria does the Antibacterial Guard in the PureFlat Smart Series eliminate?",
      options: ["50%", "75%", "90%", "99.9%"],
      correctIndex: 3,
      explanation: "The Antibacterial Guard inner liner prevents fungi and bacteria growth — eliminating up to 99.9% of bacteria for a cleaner, healthier storage environment.",
      points: 100
    },
    {
      id: 11, category: "HiStyle",
      question: "What advantage do the Integrated Metal Recessed Handles offer?",
      options: ["They can be removed for easy cleaning", "They provide a modern look and fit seamlessly into any kitchen design", "They are heated in winter to avoid cold to the touch", "They light up when the fridge is open"],
      correctIndex: 1,
      explanation: "The Integrated Metal Recessed Handles combine ergonomic function with a sleek look — perfectly fitting any kitchen design while providing a premium, built-in appearance.",
      points: 100
    },
    {
      id: 12, category: "HiStyle",
      question: "What does the Concealed Hinge on the PureFlat Smart Series provide?",
      options: ["Faster door opening", "A seamless appearance that reduces the risk of cabinet scratches", "Automatic door closing after 30 seconds", "A wider opening angle for better access"],
      correctIndex: 1,
      explanation: "Concealed Hinges provide a seamless frontal view — significantly minimising the risk of scratches or damage to your kitchen cabinets while looking elegant from every angle.",
      points: 100
    },
    {
      id: 13, category: "HiComfy",
      question: "What is the total capacity of the PureFlat Smart Series BCD-628W?",
      options: ["525L", "580L", "614L", "650L"],
      correctIndex: 2,
      explanation: "The PureFlat Smart Series BCD-628W offers 614 litres of total capacity in a side-by-side design, ensuring you can find everything you need at a glance.",
      points: 100
    },
    {
      id: 14, category: "HiComfy",
      question: "How wide is the XXL Door Balcony shelf on the PureFlat Smart Series?",
      options: ["75mm", "90mm", "105mm", "120mm"],
      correctIndex: 2,
      explanation: "The XXL Door Balcony is 105mm wide — providing the perfect place to store larger items and giving you quick access to the things you reach for most often.",
      points: 150
    },
    {
      id: 15, category: "Sales",
      question: "A customer wants to manage their grocery shopping more efficiently. Which two PureFlat Smart features work best together?",
      options: ["Chef Recipes and Timer", "Food Inventory and Shopping List", "Photo Wall and Albums", "Message Board and Weather"],
      correctIndex: 1,
      explanation: "Food Inventory tracks what you have with expiry alerts, while Shopping List syncs to your smartphone — together they eliminate forgotten items and over-buying at the supermarket.",
      points: 200
    },
    {
      id: 16, category: "Sales",
      question: "How does the PureFlat Smart Series differ from a standard smart fridge when it comes to kitchen integration?",
      options: ["It has more compartments than standard fridges", "The Premium Flat Door Design with recessed handles creates a seamless built-in look", "It connects to more smart home devices than competitor products", "It uses a different cooling system that generates less heat"],
      correctIndex: 1,
      explanation: "The Premium Flat Door Design with recessed handles lets the fridge integrate discretely into kitchen cabinets — creating a seamless, built-in look that maximises space and elevates the kitchen's premium aesthetic.",
      points: 200
    },
    {
      id: 17, category: "HiSmart",
      question: "What is the Message Board feature on the PureFlat Smart Series used for?",
      options: ["Displaying social media notifications from your phone", "Leaving reminders or posting notes for your family on the fridge screen", "Receiving messages from Hisense customer service", "Displaying supermarket specials and promotions"],
      correctIndex: 1,
      explanation: "The Message Board lets you leave reminders or post notes for family members on the 21-inch screen — replacing sticky notes with a fun, digital family communication board.",
      points: 100
    },
    {
      id: 18, category: "HiFresh",
      question: "What is the purpose of the Snack Box in the PureFlat Smart Series?",
      options: ["To freeze snacks quickly for parties", "A separate storage area that keeps snacks organised and prevents odors from mixing with other foods", "To warm snacks to the perfect eating temperature", "A locked compartment to prevent children accessing treats"],
      correctIndex: 1,
      explanation: "The Snack Box provides a separate, dedicated storage area that keeps snacks neatly organised and prevents their odors from mixing with other foods — always in the best condition for snacking.",
      points: 100
    },
  ],
  features: [
    {
      id: "connectlife-hub", name: "ConnectLife Hub (21\")", category: "HiSmart", icon: "🖥️",
      shortDesc: "21-inch smart screen in your kitchen",
      fullDesc: "A 21-inch smart touchscreen integrated into the fridge door — the centrepiece of a digital kitchen. Manage all connected home appliances via the unified ConnectLife platform, view device statuses, access recipes, share photos, and control your smart home from one place.",
      benefit: "Your kitchen becomes a connected command centre. One screen for everything — cooking, family communication, smart home control.",
      promoterTip: "Turn on the screen and demonstrate the ConnectLife platform. Ask: 'What would you do with a 21-inch screen in your kitchen every day?'",
      color: "from-indigo-500/20 to-purple-500/20"
    },
    {
      id: "message-board", name: "Message Board", category: "HiSmart", icon: "📝",
      shortDesc: "Digital sticky notes for the family",
      fullDesc: "Leave reminders or post notes for your family directly on the 21-inch fridge screen — replacing scattered paper sticky notes with a fun, always-visible digital family communication board.",
      benefit: "Never miss an important reminder. Keep the family organised with a shared, always-on digital board right in the kitchen.",
      promoterTip: "Ask: 'How many sticky notes does your family use?' Then show how the Message Board replaces them all. Great for parents.",
      color: "from-yellow-500/20 to-amber-500/20"
    },
    {
      id: "albums-photo-wall", name: "Albums & Photo Wall", category: "HiSmart", icon: "🖼️",
      shortDesc: "Share & display family photos on screen",
      fullDesc: "Share your favourite photos from your Android phone to the 21-inch screen via Bluetooth. Set them as screensavers or create a Photo Wall collage — arrange photos in different combinations and layouts, even crop them to your liking.",
      benefit: "Your cherished memories on display in the heart of your home. The kitchen becomes a living family gallery.",
      promoterTip: "Show how a photo from a phone can appear on the big screen in seconds. 'Imagine your family holiday photos on this screen every day.'",
      color: "from-pink-500/20 to-rose-500/20"
    },
    {
      id: "screen-sharing", name: "Screen Sharing", category: "HiSmart", icon: "📺",
      shortDesc: "Mirror your phone to the fridge screen",
      fullDesc: "Mirror your Android phone to the 21-inch fridge screen — so you can watch the big game, follow a video tutorial, or stay connected while cooking without needing a separate TV in the kitchen.",
      benefit: "Never miss important moments while in the kitchen. Watch, follow tutorials, or stay connected on the biggest screen in the room.",
      promoterTip: "This is a showstopper demo. Mirror a video to the screen and say: 'Now you never have to miss the game just because you're cooking.'",
      color: "from-blue-500/20 to-indigo-500/20"
    },
    {
      id: "shopping-list", name: "Shopping List", category: "HiSmart", icon: "🛒",
      shortDesc: "Create & sync your shopping list",
      fullDesc: "Create a shopping list on the 21-inch touchscreen, and it automatically updates on your smartphone. Know exactly what you need to buy before you leave the house — and where to put it when you get home.",
      benefit: "No more forgotten items or duplicate purchases. Your list is always current and always with you on your phone.",
      promoterTip: "Ask: 'How many times have you forgotten something at the supermarket this month?' Then show the list-to-phone sync in action.",
      color: "from-green-500/20 to-teal-500/20"
    },
    {
      id: "food-inventory-pf", name: "Food Inventory", category: "HiSmart", icon: "📋",
      shortDesc: "Track what's in your fridge",
      fullDesc: "Add food items to the inventory, name them, and set expiration dates. The fridge sends notifications when items are about to expire — helping your family significantly reduce food waste.",
      benefit: "Know exactly what you have, use it before it expires, and stop throwing money in the bin.",
      promoterTip: "Ask: 'How much does your family spend on food that gets thrown away?' Then show the expiry notification in action.",
      color: "from-emerald-500/20 to-green-500/20"
    },
    {
      id: "chef-recipes", name: "Chef Recipes", category: "HiSmart", icon: "👨‍🍳",
      shortDesc: "182 recipes on a big screen",
      fullDesc: "Access 182 chef recipes directly on the 21-inch screen. Plan meals for the week, find inspiration, and follow step-by-step instructions on a screen large enough to see comfortably from across the kitchen.",
      benefit: "No more dinner decision stress. No more squinting at a tiny phone screen while cooking. 182 recipes, always at hand.",
      promoterTip: "Open a recipe and say: 'Compared to your phone, how much easier is this to follow while cooking?' The size difference speaks for itself.",
      color: "from-orange-500/20 to-red-500/20"
    },
    {
      id: "self-diagnostics", name: "Self Diagnostics", category: "HiSmart", icon: "🔧",
      shortDesc: "Instantly checks for any issues",
      fullDesc: "The fridge performs a self-diagnosis scan and reports any problems found on screen, with detailed information ready to share with customer service — resolving issues faster and more efficiently.",
      benefit: "No guesswork when something seems wrong. Get instant clarity and share accurate info with technicians for quicker resolution.",
      promoterTip: "Reassure customers: 'If there's ever a problem, the fridge tells you exactly what it is — and what to do about it.'",
      color: "from-red-500/20 to-pink-500/20"
    },
    {
      id: "flat-door-pf", name: "Premium Flat Door Design", category: "HiStyle", icon: "🏠",
      shortDesc: "Seamless built-in kitchen look",
      fullDesc: "The Premium Flat Door Design with Integrated Metal Recessed Handles allows the fridge to integrate discretely into kitchen cabinets — making better use of space and creating a seamless, built-in look.",
      benefit: "Transforms the fridge from a separate appliance into part of the kitchen architecture. The ultimate in modern kitchen design.",
      promoterTip: "Walk customers to the side of the fridge and show the flush profile. Ask: 'Can you see how this disappears into the kitchen?'",
      color: "from-slate-500/20 to-gray-500/20"
    },
    {
      id: "concealed-hinge", name: "Concealed Hinge", category: "HiStyle", icon: "🔒",
      shortDesc: "No visible hinges, no cabinet scratches",
      fullDesc: "An elegant frontal view with concealed hinges provides a seamless appearance while significantly minimising the risk of scratches or damage to kitchen cabinets.",
      benefit: "Protects your kitchen investment. No ugly exposed hinges, no scratched cabinet doors — just clean, elegant lines.",
      promoterTip: "Point out the absence of hinges from the front. Ask: 'Have you ever had a fridge that scratched your cabinets?'",
      color: "from-zinc-500/20 to-slate-500/20"
    },
    {
      id: "soft-led", name: "Soft LED Lights", category: "HiStyle", icon: "💡",
      shortDesc: "Brighter, gentler, more efficient",
      fullDesc: "Soft LED lights are brighter and more efficient than standard fridge bulbs, illuminating the entire fridge interior while remaining gentle on the eyes. They also consume significantly less energy than traditional lighting.",
      benefit: "See everything clearly without harsh glare, and save energy at the same time. A small detail that makes a real difference.",
      promoterTip: "Open the fridge door and point out the even, soft illumination. 'Notice there are no dark corners — every shelf is clearly visible.'",
      color: "from-yellow-500/20 to-amber-500/20"
    },
    {
      id: "metal-tech-cooling", name: "Metal-Tech Cooling", category: "HiFresh", icon: "❄️",
      shortDesc: "Metal back wall for even, efficient cooling",
      fullDesc: "Metal-Tech Cooling uses a metal back wall to deliver consistent, energy-efficient cooling throughout the entire fridge space — combining superior cooling performance with a sleek, premium aesthetic.",
      benefit: "More consistent temperatures mean fresher food for longer, anywhere in the fridge. No more warm spots or frozen produce.",
      promoterTip: "Gently knock on the back wall and say: 'This metal surface is what delivers perfectly even cooling throughout the entire fridge.'",
      color: "from-sky-500/20 to-blue-500/20"
    },
    {
      id: "moisture-fresh-crisper", name: "Moisture Fresh Crisper", category: "HiFresh", icon: "🥬",
      shortDesc: "Manually adjustable humidity for produce",
      fullDesc: "The Moisture Fresh Crisper allows you to regulate the humidity in the drawer manually to meet different storage requirements — keeping fruits and vegetables fresh, crisp, and delicious longer than traditional refrigeration.",
      benefit: "Give every type of produce the exact humidity it needs. Leafy greens, fruits, and vegetables all stay crispier for longer.",
      promoterTip: "Show the humidity control slider and ask: 'Did you know different foods need different humidity? Now you can get it exactly right.'",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      id: "snack-box", name: "Snack Box", category: "HiFresh", icon: "🍫",
      shortDesc: "Dedicated snack storage zone",
      fullDesc: "A separate, dedicated storage area that keeps snacks neatly organised and easily accessible, preventing their odors from mixing with other foods and maintaining peak freshness.",
      benefit: "Snacks always fresh, always organised, and always easy to grab. No more snack smell transferring to other food.",
      promoterTip: "Ask: 'Where do the kids' snacks end up in your current fridge?' Then show this as the organised, dedicated solution.",
      color: "from-amber-500/20 to-orange-500/20"
    },
    {
      id: "xxl-door-balcony", name: "XXL Door Balcony", category: "HiComfy", icon: "🚪",
      shortDesc: "105mm wide for large bottles",
      fullDesc: "The XXL Door Balcony from Hisense is 105mm wide — providing the perfect dedicated space for larger items like wine bottles and soft drink bottles, freeing up interior shelf space.",
      benefit: "Keep large bottles organised and accessible without using up valuable interior shelf space. Always quick access to what you reach for most.",
      promoterTip: "Load the door shelf with different bottle sizes and say: 'At 105mm wide, even the largest bottles sit securely and don't roll around.'",
      color: "from-indigo-500/20 to-blue-500/20"
    },
    {
      id: "ice-water-dispenser-pf", name: "Ice & Water Dispenser", category: "HiComfy", icon: "🧊",
      shortDesc: "Cubed, crushed ice or chilled water",
      fullDesc: "An on-door ice and water dispenser that produces 1.2 kg of ice per day for the whole family. Choose between cubed ice, crushed ice, or chilled water — all without ever opening the fridge door.",
      benefit: "Cold drinks on demand, any time of day, without opening the fridge. Perfect for entertaining and daily refreshment.",
      promoterTip: "Demonstrate all three options — cubed, crushed, and water. Ask: 'Which of these would your family use the most?'",
      color: "from-cyan-500/20 to-sky-500/20"
    },
    {
      id: "antibacterial-pf", name: "Antibacterial Guard", category: "HiFresh", icon: "🛡️",
      shortDesc: "99.9% bacteria-free interior liner",
      fullDesc: "The antibacterial inner liner prevents fungi and bacteria growth throughout the entire fridge interior, providing a better hygienic storage environment for the whole family.",
      benefit: "A provably cleaner fridge interior that protects your family's health and keeps food tasting its best.",
      promoterTip: "Pair with the Ice & Water Dispenser when speaking to hygiene-focused customers: 'Clean from the water you drink to the air inside the fridge.'",
      color: "from-teal-500/20 to-green-500/20"
    },
  ],
  matchPairs: [
    { id: 1, feature: "ConnectLife Hub", benefit: "21-inch smart screen to manage your digital kitchen" },
    { id: 2, feature: "Screen Sharing", benefit: "Mirror your phone to the fridge screen while cooking" },
    { id: 3, feature: "Ice & Water Dispenser", benefit: "Produces 1.2 kg of ice/day — cubed, crushed, or water" },
    { id: 4, feature: "Antibacterial Guard", benefit: "Prevents 99.9% bacteria growth in the fridge interior" },
    { id: 5, feature: "Premium Flat Door Design", benefit: "Recessed handles for a seamless built-in kitchen look" },
    { id: 6, feature: "Metal-Tech Cooling", benefit: "Metal back wall for even, consistent cooling throughout" },
    { id: 7, feature: "Moisture Fresh Crisper", benefit: "Manually adjust humidity to keep produce crisp longer" },
    { id: 8, feature: "Chef Recipes", benefit: "Access 182 recipes on the big screen, hands-free" },
    { id: 9, feature: "XXL Door Balcony", benefit: "105mm wide shelf for bottles — free up interior space" },
    { id: 10, feature: "Self Diagnostics", benefit: "Instantly reports problems and speeds up service resolution" },
  ],
  achievements: [
    { id: "perfect-quiz", name: "Perfect Quiz", icon: "🏅", description: "100% on the quiz" },
    { id: "speed-demon", name: "Speed Demon", icon: "⚡", description: "Answer 3 in a row in under 5 seconds" },
    { id: "streak-master", name: "Streak Master", icon: "🔥", description: "5-question streak" },
    { id: "explorer", name: "Feature Explorer", icon: "🔍", description: "View all features in Explorer" },
    { id: "match-master", name: "Match Master", icon: "🎯", description: "All matches with no errors" },
    { id: "legend", name: "PureFlat Legend", icon: "👑", description: "Score 3000+ points" },
  ],
  sellingTips: [
    { icon: "🖥️", feature: "ConnectLife Hub (21\")", tip: "Turn on the screen and navigate around. 'This isn't just a fridge — it's the control centre of your connected kitchen.'" },
    { icon: "📺", feature: "Screen Sharing", tip: "Mirror a video to the screen mid-demo. 'Imagine never missing the game just because you're cooking. That's the PureFlat Smart.'"},
    { icon: "🧊", feature: "Ice & Water Dispenser", tip: "Demo all three options — cubed ice, crushed ice, water. Ask: 'Which one would your family use every day?'" },
    { icon: "🛡️", feature: "Antibacterial Guard", tip: "For health-conscious customers: '99.9% bacteria-free interior — from the liner to the water to the ice.'"},
    { icon: "🏠", feature: "Premium Flat Door Design", tip: "Walk to the side of the fridge. 'Look how flush this sits. It doesn't look like an appliance — it looks like the kitchen.'"},
  ],
};
