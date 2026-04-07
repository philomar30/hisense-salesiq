export type UIKey =
  | "appTitle"
  | "appSubtitle"
  | "appTagline"
  | "trainingSessionsCompleted"
  | "chooseCategoryLabel"
  | "refrigerators"
  | "washingMachines"
  | "washerDryers"
  | "products"
  | "product"
  | "categorySelected"
  | "tapAgainDeselect"
  | "featureQuiz"
  | "featureQuizDesc"
  | "featureExplorer"
  | "featureExplorerDesc"
  | "matchingChallenge"
  | "matchingChallengeDesc"
  | "yourDetails"
  | "fullName"
  | "country"
  | "storeLocation"
  | "namePlaceholder"
  | "selectCountry"
  | "storePlaceholder"
  | "startTraining"
  | "trainOnRefrigerators"
  | "trainOnWashingMachines"
  | "trainOnWasherDryers"
  | "selectCategoryHint"
  | "changeProductHint"
  | "adminAccess"
  | "adminLogin"
  | "adminLoginDesc"
  | "passwordPlaceholder"
  | "cancel"
  | "login"
  | "incorrectPassword"
  | "nameRequired"
  | "countryRequired"
  | "storeRequired"
  | "player"
  | "points"
  | "score"
  | "questionOf"
  | "baseReward"
  | "timeBonus"
  | "streakBonus"
  | "correct"
  | "notQuite"
  | "timesUp"
  | "nextQuestion"
  | "reviewAnswers"
  | "quizComplete"
  | "accuracy"
  | "pointsSoFar"
  | "correctAnswers"
  | "categoryMastery"
  | "mastered"
  | "developing"
  | "needsWork"
  | "answerReview"
  | "tapToSeeDetails"
  | "youAnswered"
  | "correctAnswer"
  | "continueToExplorer"
  | "explorerUnlockHint"
  | "certPlatinum"
  | "certGold"
  | "certSilver"
  | "certBronze"
  | "certTrainee"
  | "focusAreas"
  | "focusAreasHint"
  | "featureExplorerTitle"
  | "deepDiveDesc"
  | "explored"
  | "all"
  | "vsCompetitors"
  | "promoterTip"
  | "keyBenefit"
  | "continueToMatching"
  | "matchingTitle"
  | "matchInstructions"
  | "features"
  | "benefits"
  | "perfect"
  | "wellDone"
  | "keepGoing"
  | "trainingComplete"
  | "totalPoints"
  | "quizScore"
  | "badges"
  | "achievementsEarned"
  | "promoterLeaderboard"
  | "downloadExcel"
  | "keySellingTips"
  | "trainAnotherProduct"
  | "chooseYourProduct"
  | "allProducts"
  | "fridges"
  | "washers"
  | "dryers"
  | "backToIntro"
  | "promoterTrainingProgram"
  | "matchingComplete"
  | "scoreX"
  | "timeX"
  | "clearScores"
  | "confirmClearScores"
  | "clearScoresConfirm"
  | "selectProduct"
  | "matchingResultPerfect"
  | "matchingResultGood"
  | "matchingResultOk"
  | "bonusPoints"
  | "continueToResults"
  | "gorenjeRange"
  | "trainOnGorenje"
  | "gorenje";

type TranslationMap = Record<UIKey, string>;

const en: TranslationMap = {
  appTitle: "HISENSE",
  appSubtitle: "Promoter Training Game",
  appTagline: "{count} Products · Quiz · Explorer · Matching Challenge",
  trainingSessionsCompleted: "{count} training session{s} completed so far",
  chooseCategoryLabel: "Choose a category to train on",
  refrigerators: "Refrigerators",
  washingMachines: "Washing Machines",
  washerDryers: "Washer Dryers",
  products: "products",
  product: "product",
  categorySelected: "{icon} {label} selected — tap again to deselect",
  tapAgainDeselect: "tap again to deselect",
  featureQuiz: "Feature Quiz",
  featureQuizDesc: "12 timed product questions",
  featureExplorer: "Feature Explorer",
  featureExplorerDesc: "Deep-dive with promoter tips",
  matchingChallenge: "Matching Challenge",
  matchingChallengeDesc: "Match features to benefits",
  yourDetails: "Your Details",
  fullName: "Full Name",
  country: "Country",
  storeLocation: "Store / Location",
  namePlaceholder: "Your name...",
  selectCountry: "Select country...",
  storePlaceholder: "e.g. Mall of Emirates",
  startTraining: "Start Training",
  trainOnRefrigerators: "Train on Refrigerators",
  trainOnWashingMachines: "Train on Washing Machines",
  trainOnWasherDryers: "Train on Washer Dryers",
  selectCategoryHint: "Select a category above, or browse all products",
  changeProductHint: "You can change product after entering your details",
  adminAccess: "Admin Access",
  adminLogin: "Admin Login",
  adminLoginDesc: "Enter the admin password to access score management.",
  passwordPlaceholder: "Password...",
  cancel: "Cancel",
  login: "Login",
  incorrectPassword: "Incorrect password. Please try again.",
  nameRequired: "Please enter your name to continue",
  countryRequired: "Please select your country",
  storeRequired: "Please enter your store or location",
  player: "Player",
  points: "Points",
  score: "Score",
  questionOf: "Question {current} of {total}",
  baseReward: "Base reward: +{pts}pts",
  timeBonus: "+ up to {pts}pts time bonus",
  streakBonus: "{streak} Streak! +50pts bonus",
  correct: "Correct!",
  notQuite: "Not quite...",
  timesUp: "Time's up!",
  nextQuestion: "Next Question",
  reviewAnswers: "Review My Answers",
  quizComplete: "Quiz Complete!",
  accuracy: "Accuracy",
  pointsSoFar: "Points So Far",
  correctAnswers: "Correct",
  categoryMastery: "Category Mastery",
  mastered: "Mastered",
  developing: "Developing",
  needsWork: "Needs Work",
  answerReview: "Answer Review",
  tapToSeeDetails: "Tap a question to see details",
  youAnswered: "You answered:",
  correctAnswer: "Correct:",
  continueToExplorer: "Continue to Feature Explorer",
  explorerUnlockHint: "Feature Explorer unlocks +500 bonus points · Matching Challenge follows",
  certPlatinum: "Platinum Certification",
  certGold: "Gold Certification",
  certSilver: "Silver Certification",
  certBronze: "Bronze Certification",
  certTrainee: "Trainee",
  focusAreas: "💡 Focus areas for next time:",
  focusAreasHint: "pay extra attention to these in the Feature Explorer.",
  featureExplorerTitle: "Feature Explorer",
  deepDiveDesc: "Tap each feature to learn everything about it",
  explored: "Explored",
  all: "All",
  vsCompetitors: "vs Competitors",
  promoterTip: "Promoter Tip",
  keyBenefit: "Key Benefit",
  continueToMatching: "Continue to Matching Challenge",
  matchingTitle: "Matching Challenge",
  matchInstructions: "Match each feature to its correct benefit",
  features: "Features",
  benefits: "Benefits",
  perfect: "Perfect!",
  wellDone: "Well Done!",
  keepGoing: "Keep Going!",
  trainingComplete: "Training Complete!",
  totalPoints: "Total Points",
  quizScore: "Quiz Score",
  badges: "Badges",
  achievementsEarned: "Achievements Earned",
  promoterLeaderboard: "Promoter Leaderboard",
  downloadExcel: "Download Excel Report",
  keySellingTips: "Key Selling Tips — Take These to the Floor",
  trainAnotherProduct: "Train Another Product",
  chooseYourProduct: "Choose Your Product",
  allProducts: "All Products",
  fridges: "Fridges",
  washers: "Washers",
  dryers: "Dryers",
  backToIntro: "Back to Intro",
  promoterTrainingProgram: "Promoter Training Program",
  matchingComplete: "Matching Complete!",
  scoreX: "Score: {score}/{total}",
  timeX: "Time: {time}s",
  clearScores: "Clear All Scores",
  confirmClearScores: "Are you sure? This cannot be undone.",
  clearScoresConfirm: "Yes, Clear All",
  selectProduct: "Select a product to begin",
  matchingResultPerfect: "Outstanding! Perfect matching score!",
  matchingResultGood: "Great work! You know your features well.",
  matchingResultOk: "Good effort! Review the Feature Explorer and try again.",
  bonusPoints: "+{pts} bonus points",
  continueToResults: "Continue to Results",
  gorenjeRange: "Gorenje Range",
  trainOnGorenje: "Train on Gorenje",
  gorenje: "Gorenje",
};

const ar: TranslationMap = {
  appTitle: "هايسنس",
  appSubtitle: "لعبة تدريب المروّجين",
  appTagline: "{count} منتجات · كويز · استكشاف · تحدي المطابقة",
  trainingSessionsCompleted: "{count} جلسة تدريب{s} مكتملة حتى الآن",
  chooseCategoryLabel: "اختار الفئة اللي تبي تتدرب عليها",
  refrigerators: "ثلاجات",
  washingMachines: "غسالات",
  washerDryers: "غسالات مع مجففات",
  products: "منتجات",
  product: "منتج",
  categorySelected: "{icon} {label} — انقر مرة ثانية للإلغاء",
  tapAgainDeselect: "انقر مرة ثانية للإلغاء",
  featureQuiz: "كويز الميزات",
  featureQuizDesc: "12 سؤال موقوت عن المنتج",
  featureExplorer: "استكشاف الميزات",
  featureExplorerDesc: "تعمّق مع نصايح البيع",
  matchingChallenge: "تحدي المطابقة",
  matchingChallengeDesc: "طابق الميزات مع الفوائد",
  yourDetails: "معلوماتك",
  fullName: "الاسم الكامل",
  country: "الدولة",
  storeLocation: "المحل / الموقع",
  namePlaceholder: "اسمك...",
  selectCountry: "اختار الدولة...",
  storePlaceholder: "مثلاً: مول الإمارات",
  startTraining: "ابدأ التدريب",
  trainOnRefrigerators: "تدرّب على الثلاجات",
  trainOnWashingMachines: "تدرّب على الغسالات",
  trainOnWasherDryers: "تدرّب على الغسالات المجففات",
  selectCategoryHint: "اختار فئة من فوق، أو تصفح كل المنتجات",
  changeProductHint: "تقدر تغير المنتج بعد ما تدخل معلوماتك",
  adminAccess: "دخول الإدارة",
  adminLogin: "تسجيل دخول المدير",
  adminLoginDesc: "أدخل كلمة المرور للوصول لإدارة النتائج.",
  passwordPlaceholder: "كلمة المرور...",
  cancel: "إلغاء",
  login: "دخول",
  incorrectPassword: "كلمة المرور غلط. حاول مرة ثانية.",
  nameRequired: "أدخل اسمك عشان تكمل",
  countryRequired: "اختار دولتك",
  storeRequired: "أدخل اسم المحل أو الموقع",
  player: "المروّج",
  points: "نقاط",
  score: "النتيجة",
  questionOf: "السؤال {current} من {total}",
  baseReward: "المكافأة الأساسية: +{pts} نقطة",
  timeBonus: "+ حتى {pts} نقطة مكافأة الوقت",
  streakBonus: "{streak} متتالي! +50 نقطة إضافية",
  correct: "صح! 🎉",
  notQuite: "مو صح...",
  timesUp: "خلص الوقت!",
  nextQuestion: "السؤال الجاي",
  reviewAnswers: "راجع إجاباتي",
  quizComplete: "انتهى الكويز!",
  accuracy: "الدقة",
  pointsSoFar: "النقاط حتى الآن",
  correctAnswers: "صحيح",
  categoryMastery: "إتقان الفئات",
  mastered: "ممتاز",
  developing: "جيد",
  needsWork: "يحتاج مراجعة",
  answerReview: "مراجعة الإجابات",
  tapToSeeDetails: "انقر سؤال تشوف التفاصيل",
  youAnswered: "إجابتك:",
  correctAnswer: "الصواب:",
  continueToExplorer: "روح لاستكشاف الميزات",
  explorerUnlockHint: "استكشاف الميزات يفتح +500 نقطة · تحدي المطابقة يجي بعدها",
  certPlatinum: "شهادة بلاتينية",
  certGold: "شهادة ذهبية",
  certSilver: "شهادة فضية",
  certBronze: "شهادة برونزية",
  certTrainee: "متدرب",
  focusAreas: "💡 مجالات التركيز للمرة الجاية:",
  focusAreasHint: "انتبه لها أكثر في استكشاف الميزات.",
  featureExplorerTitle: "استكشاف الميزات",
  deepDiveDesc: "انقر كل ميزة تتعلم عنها كل شي",
  explored: "مستكشف",
  all: "الكل",
  vsCompetitors: "مقابل المنافسين",
  promoterTip: "نصيحة البيع",
  keyBenefit: "أهم فائدة",
  continueToMatching: "روح لتحدي المطابقة",
  matchingTitle: "تحدي المطابقة",
  matchInstructions: "طابق كل ميزة مع فائدتها الصحيحة",
  features: "الميزات",
  benefits: "الفوائد",
  perfect: "مثالي!",
  wellDone: "أحسنت!",
  keepGoing: "كمّل!",
  trainingComplete: "انتهى التدريب!",
  totalPoints: "إجمالي النقاط",
  quizScore: "نتيجة الكويز",
  badges: "شارات",
  achievementsEarned: "الإنجازات المكتسبة",
  promoterLeaderboard: "قائمة المروّجين",
  downloadExcel: "تحميل تقرير Excel",
  keySellingTips: "أهم نصايح البيع — خذها معك للأرضية",
  trainAnotherProduct: "تدرّب على منتج ثاني",
  chooseYourProduct: "اختار منتجك",
  allProducts: "كل المنتجات",
  fridges: "ثلاجات",
  washers: "غسالات",
  dryers: "مجففات",
  backToIntro: "رجوع",
  promoterTrainingProgram: "برنامج تدريب المروّجين",
  matchingComplete: "انتهت المطابقة!",
  scoreX: "النتيجة: {score}/{total}",
  timeX: "الوقت: {time}ث",
  clearScores: "مسح كل النتائج",
  confirmClearScores: "متأكد؟ ما يمكن الرجوع.",
  clearScoresConfirm: "نعم، امسح الكل",
  selectProduct: "اختار منتجاً عشان تبدأ",
  matchingResultPerfect: "ممتاز! نتيجة مطابقة مثالية!",
  matchingResultGood: "عمل رائع! تعرف ميزاتك زين.",
  matchingResultOk: "مجهود حلو! راجع استكشاف الميزات وحاول مرة ثانية.",
  bonusPoints: "+{pts} نقطة إضافية",
  continueToResults: "روح للنتائج",
  gorenjeRange: "مجموعة غورينيه",
  trainOnGorenje: "تدرّب على غورينيه",
  gorenje: "غورينيه",
};

export const uiStrings: Record<"en" | "ar", TranslationMap> = { en, ar };
