// 2025 Hisense GCC TV Specifications
// Source: 2025_TV_Specs PowerPoint

export interface TvSpec {
  id: string;
  name: string;
  series: string;
  sizes: string;
  tier: "flagship" | "premium" | "mid" | "entry";
  display: {
    panel: string;
    brightness: string;
    refreshRate: string;
    highRefreshRate: string;
    resolution: string;
  };
  picture: {
    engine: string;
    hdr: string[];
    aiFeatures: string[];
    antiReflection?: boolean;
    pantoneValidated?: boolean;
  };
  audio: {
    system: string;
    watts: string;
    dolbyAtmos: boolean;
    wisaSoundSend?: boolean;
    devialet?: boolean;
    eARC?: boolean;
    dtsVirtualX?: boolean;
  };
  gaming: {
    gameMode: string;
    amdFreesync?: "Premium" | "Premium Pro";
    gamingInDolby?: boolean;
    gameBar?: boolean;
    vrr?: boolean;
  };
  smart: {
    os: string;
    handsFreVoice: boolean;
    alexa?: boolean;
    smartHome: boolean;
  };
  connectivity: {
    hdmi: string;
    usb: string;
    wifi: string;
    bluetooth: string;
    usbC?: boolean;
  };
  design: {
    bezelless?: boolean;
    cableSolution?: boolean;
    infinityVision?: boolean;
    metalStand?: boolean;
  };
  highlights: string[];
}

export const TV_CATEGORIES: { type: TvSpec["tier"]; label: string; icon: string; gradient: [string, string] }[] = [
  { type: "flagship", label: "Flagship",       icon: "👑", gradient: ["#B45309", "#F59E0B"] },
  { type: "premium",  label: "Premium",        icon: "⭐", gradient: ["#1D4ED8", "#60A5FA"] },
  { type: "mid",      label: "Mid-Range",      icon: "📺", gradient: ["#0369A1", "#38BDF8"] },
  { type: "entry",    label: "Entry Series",   icon: "🎯", gradient: ["#374151", "#9CA3AF"] },
];

export const ALL_TV_PRODUCTS: TvSpec[] = [
  {
    id: "ur9",
    name: "UR9 RGB MiniLED",
    series: "UR9",
    sizes: '100" · 116"',
    tier: "flagship",
    display: {
      panel: "RGB MiniLED (3,456–3,584 RGB dimming zones)",
      brightness: "Up to 8,000 nits peak",
      refreshRate: "165Hz Game Mode Ultra",
      highRefreshRate: "288 High Refresh Rate",
      resolution: "4K UHD",
    },
    picture: {
      engine: "Hi-View AI Engine X",
      hdr: ["Dolby Vision IQ", "HDR10+ Adaptive", "Total HDR Solution", "IMAX Enhanced", "Filmmaker Mode"],
      aiFeatures: ["3D Colour Master PRO", "AI HDR Upscaler", "AI 4K Upscaler", "AI Chroma Light Sensor", "AI Depth PRO", "AI Sports Mode", "AI Smooth Motion"],
      antiReflection: true,
      pantoneValidated: true,
    },
    audio: {
      system: "6.2.2 CineStage X Surround",
      watts: "110W",
      dolbyAtmos: true,
      wisaSoundSend: true,
      devialet: true,
      eARC: true,
      dtsVirtualX: true,
    },
    gaming: {
      gameMode: "165Hz Game Mode Ultra",
      amdFreesync: "Premium Pro",
      gamingInDolby: true,
      gameBar: false,
      vrr: true,
    },
    smart: {
      os: "VIDAA U9",
      handsFreVoice: true,
      alexa: true,
      smartHome: true,
    },
    connectivity: {
      hdmi: "3× Full HDMI 2.1",
      usb: "1× USB 2.0 + 1× USB 3.0",
      wifi: "Wi-Fi 6E",
      bluetooth: "BT 5.3",
      usbC: true,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: false,
      metalStand: true,
    },
    highlights: [
      "RGB MiniLED with up to 8,000 nits — unmatched brightness",
      "Tuned by Devialet · 110W 6.2.2 CineStage X Surround",
      "165Hz Game Mode Ultra + AMD FreeSync Premium Pro",
      "VIDAA U9 OS with Hands-Free Voice Control",
      "Wi-Fi 6E · 3× Full HDMI 2.1 · Multi-Functional USB-C",
    ],
  },
  {
    id: "u8q",
    name: "U8Q Mini-LED PRO",
    series: "U8Q",
    sizes: '55" · 65" · 75" · 85" · 100"',
    tier: "flagship",
    display: {
      panel: "Mini-LED PRO · QLED",
      brightness: "Up to 5,000 nits peak",
      refreshRate: "165Hz Game Mode Ultra",
      highRefreshRate: "288 High Refresh Rate",
      resolution: "4K UHD",
    },
    picture: {
      engine: "Hi-View AI Engine PRO",
      hdr: ["Dolby Vision IQ", "HDR10+ Adaptive", "Total HDR Solution", "IMAX Enhanced", "Filmmaker Mode"],
      aiFeatures: ["AI HDR Upscaler", "AI 4K Upscaler", "AI Chroma Light Sensor", "AI Depth", "AI Sports Mode", "AI Smooth Motion"],
      antiReflection: true,
      pantoneValidated: true,
    },
    audio: {
      system: "4.1.2 Multi-Channel Surround",
      watts: "90W",
      dolbyAtmos: true,
      wisaSoundSend: true,
      devialet: true,
      eARC: true,
      dtsVirtualX: false,
    },
    gaming: {
      gameMode: "165Hz Game Mode Ultra",
      amdFreesync: "Premium Pro",
      gamingInDolby: true,
      gameBar: true,
      vrr: true,
    },
    smart: {
      os: "VIDAA U9",
      handsFreVoice: true,
      alexa: false,
      smartHome: true,
    },
    connectivity: {
      hdmi: "3× Full HDMI 2.1",
      usb: "1× USB 2.0 + 1× USB 3.0",
      wifi: "Wi-Fi 6E",
      bluetooth: "BT 5.3",
      usbC: true,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: true,
      metalStand: false,
    },
    highlights: [
      "Mini-LED PRO with up to 5,000 nits peak brightness",
      "Tuned by Devialet · 90W 4.1.2 Multi-Channel Surround",
      "165Hz Game Mode Ultra + AMD FreeSync Premium Pro",
      "VIDAA U9 with Hands-Free Voice Control",
      "Wi-Fi 6E · 3× Full HDMI 2.1",
    ],
  },
  {
    id: "u7q-pro",
    name: "U7Q PRO Mini-LED PRO",
    series: "U7Q PRO",
    sizes: '55" · 65" · 75" · 85" · 100"',
    tier: "premium",
    display: {
      panel: "Mini-LED PRO · QLED",
      brightness: "Up to 2,000 nits peak",
      refreshRate: "165Hz Game Mode Ultra",
      highRefreshRate: "288 High Refresh Rate",
      resolution: "4K UHD",
    },
    picture: {
      engine: "Hi-View AI Engine PRO",
      hdr: ["Dolby Vision IQ", "HDR10+ Adaptive", "Total HDR Solution", "IMAX Enhanced", "Filmmaker Mode"],
      aiFeatures: ["AI HDR Upscaler", "AI 4K Upscaler", "AI Chroma Light Sensor", "AI Depth", "AI Sports Mode", "AI Smooth Motion"],
      antiReflection: false,
      pantoneValidated: true,
    },
    audio: {
      system: "2.1.2 Multi-Channel Surround",
      watts: "70W",
      dolbyAtmos: true,
      wisaSoundSend: true,
      devialet: false,
      eARC: true,
      dtsVirtualX: false,
    },
    gaming: {
      gameMode: "165Hz Game Mode Ultra",
      amdFreesync: "Premium Pro",
      gamingInDolby: true,
      gameBar: true,
      vrr: true,
    },
    smart: {
      os: "VIDAA U9",
      handsFreVoice: true,
      alexa: false,
      smartHome: true,
    },
    connectivity: {
      hdmi: "4× Full HDMI 2.1",
      usb: "1× USB 2.0 + 1× USB 3.0",
      wifi: "Wi-Fi 5",
      bluetooth: "BT 5.3",
      usbC: false,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: false,
      metalStand: false,
    },
    highlights: [
      "Mini-LED PRO with up to 2,000 nits peak brightness",
      "70W 2.1.2 Multi-Channel Surround · Dolby Atmos",
      "165Hz Game Mode Ultra + AMD FreeSync Premium Pro",
      "4× Full HDMI 2.1 ports",
      "VIDAA U9 OS · Pantone Validated display",
    ],
  },
  {
    id: "u7q",
    name: "U7Q Mini-LED",
    series: "U7Q",
    sizes: '50" · 55" · 65" · 75" · 85" · 100"',
    tier: "premium",
    display: {
      panel: "Mini-LED · QLED",
      brightness: "Up to 1,000 nits peak",
      refreshRate: "144Hz Game Mode PRO (100\": 165Hz)",
      highRefreshRate: "240 High Refresh Rate (100\": 288)",
      resolution: "4K UHD",
    },
    picture: {
      engine: "Hi-View AI Engine",
      hdr: ["Dolby Vision IQ", "HDR10+ Adaptive", "Total HDR Solution", "Filmmaker Mode"],
      aiFeatures: ["AI HDR Upscaler", "AI 4K Upscaler", "AI Chroma Light Sensor", "Depth Enhancer", "AI Sports Mode", "AI Smooth Motion"],
      antiReflection: false,
      pantoneValidated: false,
    },
    audio: {
      system: "2.1 Sound System with Built-in Subwoofer",
      watts: "N/A",
      dolbyAtmos: true,
      wisaSoundSend: true,
      devialet: false,
      eARC: true,
      dtsVirtualX: true,
    },
    gaming: {
      gameMode: "144Hz Game Mode PRO",
      amdFreesync: "Premium",
      gamingInDolby: true,
      gameBar: true,
      vrr: true,
    },
    smart: {
      os: "VIDAA U8.5",
      handsFreVoice: true,
      alexa: true,
      smartHome: true,
    },
    connectivity: {
      hdmi: "2× HDMI 2.1 + 2× Full HDMI 2.1",
      usb: "1× USB 2.0 + 1× USB 3.0",
      wifi: "Wi-Fi 5",
      bluetooth: "BT 5.0",
      usbC: false,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: true,
      metalStand: false,
    },
    highlights: [
      "Mini-LED QLED with Dolby Vision IQ & HDR10+ Adaptive",
      "144Hz Game Mode PRO · AMD FreeSync Premium",
      "2.1 Built-in Subwoofer · Dolby Atmos",
      "Available up to 100\" — 6 size options",
      "VIDAA U8.5 · Alexa Built-in · Hands-Free Voice",
    ],
  },
  {
    id: "u6q-pro",
    name: "U6Q PRO Mini-LED",
    series: "U6Q PRO",
    sizes: '55" · 65"',
    tier: "mid",
    display: {
      panel: "Mini-LED · QLED",
      brightness: "Up to 800 nits peak",
      refreshRate: "Game Mode Plus",
      highRefreshRate: "120 High Refresh Rate",
      resolution: "4K UHD",
    },
    picture: {
      engine: "Hi-View AI Engine",
      hdr: ["Total HDR Solution", "HDR Upscaler", "Filmmaker Mode"],
      aiFeatures: ["AI 4K Upscaler", "AI Light Sensor", "Depth Enhancer", "AI Sports Mode", "AI Smooth Motion"],
      antiReflection: false,
      pantoneValidated: false,
    },
    audio: {
      system: "2.1 Sound System with Built-in Subwoofer",
      watts: "N/A",
      dolbyAtmos: true,
      wisaSoundSend: false,
      devialet: false,
      eARC: true,
      dtsVirtualX: true,
    },
    gaming: {
      gameMode: "Game Mode Plus",
      amdFreesync: undefined,
      gamingInDolby: true,
      gameBar: true,
      vrr: false,
    },
    smart: {
      os: "VIDAA U8.5",
      handsFreVoice: true,
      alexa: false,
      smartHome: true,
    },
    connectivity: {
      hdmi: "3× HDMI 2.0",
      usb: "2× USB 2.0",
      wifi: "Wi-Fi 5",
      bluetooth: "BT 5.0",
      usbC: false,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: false,
      metalStand: true,
    },
    highlights: [
      "Mini-LED QLED at accessible 55\" & 65\" sizes",
      "Up to 800 nits peak · Dolby Atmos",
      "2.1 Built-in Subwoofer system",
      "AI 4K Upscaler · VIDAA U8.5",
      "Pure Metal Stand · Bezelless Design",
    ],
  },
  {
    id: "q7q",
    name: "Q7Q Direct Full Array QLED",
    series: "Q7Q",
    sizes: '55" · 65" · 75" · 85" · 100"',
    tier: "mid",
    display: {
      panel: "Direct Full Array · QLED",
      brightness: "N/A",
      refreshRate: "144Hz Game Mode PRO",
      highRefreshRate: "240 High Refresh Rate",
      resolution: "4K UHD",
    },
    picture: {
      engine: "N/A",
      hdr: ["Dolby Vision", "Dolby Vision IQ", "HDR10+ Adaptive", "Filmmaker Mode"],
      aiFeatures: ["AI HDR Upscaler", "AI 4K Upscaler", "AI Light Sensor", "Depth Enhancer", "AI Sports Mode", "AI Smooth Motion"],
      antiReflection: false,
      pantoneValidated: false,
    },
    audio: {
      system: "Hi-Power Speaker · Hi-Concerto",
      watts: "N/A",
      dolbyAtmos: true,
      wisaSoundSend: true,
      devialet: false,
      eARC: false,
      dtsVirtualX: false,
    },
    gaming: {
      gameMode: "144Hz Game Mode PRO",
      amdFreesync: "Premium",
      gamingInDolby: true,
      gameBar: true,
      vrr: true,
    },
    smart: {
      os: "VIDAA U8.5",
      handsFreVoice: true,
      alexa: false,
      smartHome: true,
    },
    connectivity: {
      hdmi: "2× Full HDMI 2.1 + 2× HDMI 2.1 (ALLM)",
      usb: "1× USB 2.0 + 1× USB 3.0",
      wifi: "Wi-Fi 5",
      bluetooth: "BT 5.0",
      usbC: false,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: true,
      metalStand: false,
    },
    highlights: [
      "Direct Full Array QLED · Dolby Vision IQ",
      "144Hz Game Mode PRO · AMD FreeSync Premium",
      "WiSA SoundSend · Dolby Atmos",
      "HDR10+ Gaming · Game Bar",
      "Available up to 100\"",
    ],
  },
  {
    id: "q6q",
    name: "Q6Q QLED Full Array",
    series: "Q6Q",
    sizes: '43" · 50" · 55" · 65" · 75" · 85" · 98"',
    tier: "mid",
    display: {
      panel: "Direct Full Array · QLED",
      brightness: "N/A",
      refreshRate: "144Hz Game Mode PRO (98\") · Game Mode Plus (others)",
      highRefreshRate: "240 High Refresh Rate (98\")",
      resolution: "4K UHD",
    },
    picture: {
      engine: "N/A",
      hdr: ["Dolby Vision", "HDR10+ (except 43\")", "Total HDR Solution", "Filmmaker Mode"],
      aiFeatures: ["AI 4K Upscaler", "AI Sports Mode", "AI Smooth Motion", "Depth Enhancer"],
      antiReflection: false,
      pantoneValidated: false,
    },
    audio: {
      system: "2.0CH Sound System",
      watts: "N/A",
      dolbyAtmos: true,
      wisaSoundSend: false,
      devialet: false,
      eARC: true,
      dtsVirtualX: true,
    },
    gaming: {
      gameMode: "144Hz Game Mode PRO (98\")",
      amdFreesync: undefined,
      gamingInDolby: true,
      gameBar: true,
      vrr: true,
    },
    smart: {
      os: "VIDAA U8.5",
      handsFreVoice: true,
      alexa: true,
      smartHome: true,
    },
    connectivity: {
      hdmi: "3× HDMI 2.0 (ALLM, VRR, eARC)",
      usb: "2× USB 2.0",
      wifi: "Wi-Fi 5",
      bluetooth: "BT 5.0",
      usbC: false,
    },
    design: {
      bezelless: true,
      cableSolution: true,
      infinityVision: true,
      metalStand: false,
    },
    highlights: [
      "QLED Direct Full Array — 7 sizes up to 98\"",
      "Dolby Vision · Dolby Atmos · DTS Virtual: X",
      "144Hz + AMD FreeSync on 98\" model",
      "HDR10+ Gaming · eARC",
      "VIDAA U8.5 · Alexa Built-in",
    ],
  },
  {
    id: "a6q",
    name: "A6Q Direct Full Array",
    series: "A6Q",
    sizes: '43" · 50" · 55" · 58" · 65" · 70" · 75" · 85" · 98"',
    tier: "entry",
    display: {
      panel: "Direct Full Array",
      brightness: "N/A",
      refreshRate: "60Hz Native (98\": 144Hz)",
      highRefreshRate: "120 Smooth Motion (98\": 240)",
      resolution: "4K UHD",
    },
    picture: {
      engine: "N/A",
      hdr: ["Dolby Vision HDR", "HDR10", "HLG", "HDR10+ Decoding"],
      aiFeatures: ["4K AI Upscaler", "Precision Colour", "Dynamic Tone Mapping", "AI Sports Mode", "Smooth Motion with MEMC"],
      antiReflection: false,
      pantoneValidated: false,
    },
    audio: {
      system: "2.0 Sound System",
      watts: "N/A",
      dolbyAtmos: false,
      wisaSoundSend: false,
      devialet: false,
      eARC: true,
      dtsVirtualX: true,
    },
    gaming: {
      gameMode: "Game Mode PLUS",
      amdFreesync: undefined,
      gamingInDolby: false,
      gameBar: true,
      vrr: true,
    },
    smart: {
      os: "VIDAA U8.5",
      handsFreVoice: false,
      alexa: true,
      smartHome: true,
    },
    connectivity: {
      hdmi: "3× HDMI 2.0 (eARC, ALLM, VRR)",
      usb: "2× USB 2.0",
      wifi: "Dual Band Wi-Fi",
      bluetooth: "N/A",
      usbC: false,
    },
    design: {
      bezelless: true,
      cableSolution: false,
      infinityVision: false,
      metalStand: false,
    },
    highlights: [
      "Direct Full Array — widest range, 9 sizes up to 98\"",
      "4K AI Upscaler · Precision Colour",
      "Dolby Vision HDR · DTS Virtual: X · eARC",
      "Game Mode PLUS · Game Bar",
      "VIDAA U8.5 · Alexa Built-in",
    ],
  },
];
