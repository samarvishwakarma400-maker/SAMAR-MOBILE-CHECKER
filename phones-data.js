/**
 * SAMAR MOBILE CHOICE PORTAL - EXTENSIVE SMARTPHONE DATABASE
 * Features 55+ current-generation smartphones across all price categories from ₹6,000 to ₹1,75,000+
 * Brands: Apple, Samsung, OnePlus, Xiaomi, POCO, Vivo, iQOO, Realme, Google Pixel, Nothing, Motorola, Honor, Infinix, Tecno
 */

const PHONES_DATABASE = [
  // =========================================================================
  // 1. APPLE IPHONE 17 NEXT-GEN FLAGSHIP LINEUP
  // =========================================================================
  {
    id: "apple-iphone-17-pro-max",
    name: "Apple iPhone 17 Pro Max",
    brand: "Apple",
    tagline: "A19 Pro 2nm Chip, Triple 48MP Pro Fusion Cameras & 12GB RAM",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    priceINR: 159900,
    priceUSD: 1299,
    ram: [12],
    storage: [256, 512, 1024, 2048],
    primaryTag: "camera",
    specialBadges: ["A19 Pro (2nm)", "Triple 48MP Pro Lenses", "12GB RAM for Apple AI"],
    processor: "Apple A19 Pro (2nm Next-Gen with Neural Engine V2)",
    antutuScore: 2350000,
    display: {
      size: "6.9 inch",
      type: "Super Retina XDR OLED ProMotion (Anti-Reflective)",
      refreshRate: "120Hz",
      resolution: "2868 x 1320",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "48MP Fusion Pro (Sensor-Shift OIS) + 48MP 5x Tetraprism Periscope (OIS) + 48MP Ultrawide",
      front: "24MP Center Stage 6P Lens AF",
      features: "8K Apple ProRes, Spatial Video 2.0, Camera Control Touch & Force, GenAI Photo Studio",
      rating: 10.0
    },
    battery: {
      capacity: 5000,
      chargingWatt: 35,
      wirelessCharging: true
    },
    os: "iOS 19 with Next-Gen Apple Intelligence (7+ Years Updates)",
    pros: ["All three rear camera sensors upgraded to 48MP high-resolution", "First iPhone with 12GB RAM for on-device advanced LLMs", "Blazing fast 2nm A19 Pro processor", "Anti-reflective ultra-scratch resistant display glass"],
    cons: ["Premium top-tier pricing"]
  },
  {
    id: "apple-iphone-17-pro",
    name: "Apple iPhone 17 Pro",
    brand: "Apple",
    tagline: "Compact 6.3\" Powerhouse with A19 Pro, 12GB RAM & All-48MP Triple Cameras",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    priceINR: 129900,
    priceUSD: 1099,
    ram: [12],
    storage: [128, 256, 512, 1024],
    primaryTag: "camera",
    specialBadges: ["A19 Pro", "12GB RAM", "Triple 48MP Cameras"],
    processor: "Apple A19 Pro (2nm)",
    antutuScore: 2350000,
    display: {
      size: "6.3 inch",
      type: "Super Retina XDR OLED ProMotion",
      refreshRate: "120Hz",
      resolution: "2622 x 1206",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "48MP Fusion Pro (OIS) + 48MP 5x Tetraprism Telephoto (OIS) + 48MP Ultrawide",
      front: "24MP Center Stage 6P AF",
      features: "4K 120fps Dolby Vision, ProRes 8K Log, Camera Control 2.0",
      rating: 9.9
    },
    battery: {
      capacity: 3900,
      chargingWatt: 35,
      wirelessCharging: true
    },
    os: "iOS 19 with Apple Intelligence (7+ Years Updates)",
    pros: ["Full 12GB RAM and 48MP telephoto in compact 6.3\" size", "Class-leading 2nm A19 Pro processing & ray tracing", "New 24MP front camera with optical stabilization", "Thinner titanium chassis bezels"],
    cons: ["Base model starts at 128GB"]
  },
  {
    id: "apple-iphone-17-air",
    name: "Apple iPhone 17 Air / Slim",
    brand: "Apple",
    tagline: "Ultra-Thin 5.5mm Titanium Marvel with 6.6\" 120Hz ProMotion & A19",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    priceINR: 99900,
    priceUSD: 899,
    ram: [8],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Ultra-Thin 5.5mm", "120Hz ProMotion", "A19 Chip 2nm"],
    processor: "Apple A19 (2nm)",
    antutuScore: 1950000,
    display: {
      size: "6.6 inch",
      type: "Super Retina XDR ProMotion OLED",
      refreshRate: "120Hz",
      resolution: "2740 x 1260",
      peakBrightness: "2500 nits"
    },
    camera: {
      rear: "48MP Fusion 2-in-1 Dual Pixel (Sensor-Shift OIS, 2x Lossless)",
      front: "24MP Center Stage AF",
      features: "Spatial Video recording, Action Button, Camera Control, 4K 60fps Dolby Vision",
      rating: 9.5
    },
    battery: {
      capacity: 3600,
      chargingWatt: 30,
      wirelessCharging: true
    },
    os: "iOS 19 with Apple Intelligence (6+ Years Updates)",
    pros: ["Thinnest and most comfortable iPhone ever built (5.5mm)", "120Hz ProMotion on a lightweight body", "Next-gen 24MP front selfie camera", "Sleek aerospace grade titanium finish"],
    cons: ["Single rear camera module to achieve ultra-slim profile"]
  },
  {
    id: "apple-iphone-17",
    name: "Apple iPhone 17",
    brand: "Apple",
    tagline: "120Hz ProMotion Finally on Standard iPhone with A19 & Dual 48MP",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    priceINR: 84900,
    priceUSD: 799,
    ram: [8],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["120Hz ProMotion", "Dual 48MP Fusion", "A19 Chip (2nm)"],
    processor: "Apple A19 (2nm)",
    antutuScore: 1950000,
    display: {
      size: "6.3 inch",
      type: "Super Retina XDR OLED ProMotion (LTPO 1-120Hz)",
      refreshRate: "120Hz",
      resolution: "2622 x 1206",
      peakBrightness: "2500 nits"
    },
    camera: {
      rear: "48MP Fusion (Sensor-shift OIS) + 48MP Ultrawide with Macro",
      front: "24MP Center Stage AF",
      features: "Spatial Photos, 4K Dolby Vision, Audio Mix Studio 2.0",
      rating: 9.5
    },
    battery: {
      capacity: 3800,
      chargingWatt: 30,
      wirelessCharging: true
    },
    os: "iOS 19 with Apple Intelligence (6+ Years Updates)",
    pros: ["First standard base iPhone with smooth 120Hz ProMotion display", "Dual 48MP rear camera system with 48MP ultrawide", "Upgraded 24MP front selfie camera", "Powerful A19 2nm architecture"],
    cons: ["No dedicated 5x telephoto periscope zoom"]
  },

  // =========================================================================
  // 2. ULTRA FLAGSHIP & FOLDABLES (₹1,00,000+ / $1200+)
  // =========================================================================
  {
    id: "samsung-galaxy-z-fold-special-edition",
    name: "Samsung Galaxy Z Fold Special Edition 5G",
    brand: "Samsung",
    tagline: "Thinnest Samsung Foldable (10.6mm) with 200MP Camera & 16GB RAM",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 189999,
    priceUSD: 1999,
    ram: [16],
    storage: [512],
    primaryTag: "all-rounder",
    specialBadges: ["200MP Camera Foldable", "Ultra-Thin 10.6mm", "16GB RAM Standard"],
    processor: "Snapdragon 8 Gen 3 for Galaxy (4nm)",
    antutuScore: 2080000,
    display: {
      size: "8.0\" Inner / 6.5\" Outer",
      type: "Dynamic LTPO AMOLED 2X 120Hz",
      refreshRate: "120Hz",
      resolution: "2184 x 1968",
      peakBrightness: "2600 nits"
    },
    camera: {
      rear: "200MP ISOCELL HP2 (OIS) + 10MP 3x Telephoto (OIS) + 12MP Ultrawide AF",
      front: "10MP Cover + 4MP UDC",
      features: "Galaxy AI Generative Edit, 8K video, 100x Space Zoom, S-Pen support",
      rating: 9.9
    },
    battery: {
      capacity: 4400,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 14 / 15, One UI 6.1.1 (7 Years OS Updates)",
    pros: ["Thinnest and largest Samsung foldable with 8.0-inch main screen", "Flagship 200MP primary sensor on a folding phone", "16GB RAM standard for intense multitasking & Galaxy AI", "Wider 6.5-inch aspect ratio cover display"],
    cons: ["Premium price tag", "25W charging rate"]
  },
  {
    id: "samsung-galaxy-s25-ultra",
    name: "Samsung Galaxy S25 Ultra 5G",
    brand: "Samsung",
    tagline: "Snapdragon 8 Elite, All-50MP/200MP Quad Cameras & Rounded Titanium Armor",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 134999,
    priceUSD: 1299,
    ram: [12, 16],
    storage: [256, 512, 1024],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 8 Elite (3nm)", "Quad 50MP/200MP Lenses", "7 Yrs OS Updates"],
    processor: "Qualcomm Snapdragon 8 Elite for Galaxy (3nm Oryon CPU)",
    antutuScore: 2850000,
    display: {
      size: "6.86 inch",
      type: "Dynamic LTPO AMOLED 2X (Anti-Reflective Armor 2)",
      refreshRate: "120Hz",
      resolution: "QHD+ (3120 x 1440)",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "200MP ISOCELL HP2 (OIS) + 50MP 5x Periscope (OIS) + 50MP 3x Telephoto (OIS) + 50MP Ultrawide",
      front: "12MP Dual Pixel AF",
      features: "Galaxy AI 2.0 Real-time Video Object Eraser, 8K 60fps, 100x Space Zoom, S-Pen Stylus",
      rating: 10.0
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: true
    },
    os: "Android 15, One UI 7.0 (7 Years OS & Security Updates)",
    pros: ["Monster Snapdragon 8 Elite benchmark (2.85M Antutu)", "All rear secondary cameras upgraded to 50MP sensors", "More comfortable rounded corner ergonomics with Titanium frame", "Anti-reflective Gorilla Armor 2 glass & integrated S-Pen"],
    cons: ["45W charging remains unchanged"]
  },
  {
    id: "samsung-galaxy-s25-plus",
    name: "Samsung Galaxy S25+ 5G",
    brand: "Samsung",
    tagline: "Snapdragon 8 Elite with 6.7\" QHD+ Dynamic AMOLED & 4900mAh Battery",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 104999,
    priceUSD: 999,
    ram: [12],
    storage: [256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 8 Elite", "QHD+ 120Hz LTPO", "7 Yrs OS Support"],
    processor: "Qualcomm Snapdragon 8 Elite (3nm)",
    antutuScore: 2750000,
    display: {
      size: "6.7 inch",
      type: "Dynamic LTPO AMOLED 2X",
      refreshRate: "120Hz",
      resolution: "QHD+ (3120 x 1440)",
      peakBrightness: "2800 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 12MP Ultrawide + 10MP 3x Telephoto (OIS)",
      front: "12MP Dual Pixel AF",
      features: "Galaxy AI 2.0 Circle to Search, Live Translate, 8K 30fps video",
      rating: 9.6
    },
    battery: {
      capacity: 4900,
      chargingWatt: 45,
      wirelessCharging: true
    },
    os: "Android 15, One UI 7.0 (7 Years OS Updates)",
    pros: ["Snapdragon 8 Elite top-of-the-line processing speed", "Vibrant QHD+ 2800 nits LTPO display", "7 full years of Android OS and Security upgrades", "45W fast wired charging"],
    cons: ["Telephoto remains 10MP 3x optical"]
  },
  {
    id: "samsung-galaxy-s25",
    name: "Samsung Galaxy S25 5G",
    brand: "Samsung",
    tagline: "Ultra-Compact Snapdragon 8 Elite Flagship with 12GB RAM Standard",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 74999,
    priceUSD: 799,
    ram: [12],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 8 Elite", "12GB RAM Standard", "Compact 162g"],
    processor: "Qualcomm Snapdragon 8 Elite (3nm)",
    antutuScore: 2700000,
    display: {
      size: "6.2 inch",
      type: "Dynamic LTPO AMOLED 2X",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "2800 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 12MP Ultrawide + 10MP 3x Telephoto (OIS)",
      front: "12MP Dual Pixel AF",
      features: "Galaxy AI 2.0, Nightography, 8K video, Audio Eraser",
      rating: 9.4
    },
    battery: {
      capacity: 4000,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 15, One UI 7.0 (7 Years OS Updates)",
    pros: ["12GB RAM is now standard on base model for advanced AI", "Snapdragon 8 Elite powerhouse in lightweight 162g body", "7 years of full software updates", "Bright 2800 nits LTPO 120Hz screen"],
    cons: ["25W charging speed"]
  },
  {
    id: "google-pixel-9-pro-fold",
    name: "Google Pixel 9 Pro Fold",
    brand: "Google Pixel",
    tagline: "Thinnest Foldable with Super Actua Flex & Gemini Nano AI",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 172999,
    priceUSD: 1799,
    ram: [16],
    storage: [256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Foldable AI", "8.0\" Super Actua Flex", "7 Yrs Drops"],
    processor: "Google Tensor G4 (4nm with Titan M2)",
    antutuScore: 1380000,
    display: {
      size: "8.0\" Inner / 6.3\" Outer",
      type: "LTPO OLED 120Hz 2700nits",
      refreshRate: "120Hz",
      resolution: "2076 x 2152",
      peakBrightness: "2700 nits"
    },
    camera: {
      rear: "48MP Quad PD (OIS) + 10.5MP Ultrawide + 10.8MP 5x Telephoto (OIS)",
      front: "10MP Inner & Outer Dual PD",
      features: "Add Me, Magic Editor, 4K 60fps, Super Res Zoom 20x",
      rating: 9.7
    },
    battery: {
      capacity: 4650,
      chargingWatt: 30,
      wirelessCharging: true
    },
    os: "Stock Android 14 (7 Years OS Updates)",
    pros: ["Thinnest foldable profile with zero-gap hinge", "Massive 8-inch bright display", "Pure Google software with 7 years support", "Split-screen multitasking prowess"],
    cons: ["Premium price tag", "30W charging speed"]
  },
  {
    id: "samsung-galaxy-z-fold-6",
    name: "Samsung Galaxy Z Fold 6 5G",
    brand: "Samsung",
    tagline: "Next-Gen AI Foldable with S-Pen & Armor Aluminum 2",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 164999,
    priceUSD: 1899,
    ram: [12],
    storage: [256, 512, 1024],
    primaryTag: "all-rounder",
    specialBadges: ["Galaxy AI Fold", "S-Pen Support", "IP48 Water Resistance"],
    processor: "Snapdragon 8 Gen 3 for Galaxy (4nm)",
    antutuScore: 2050000,
    display: {
      size: "7.6\" Inner / 6.3\" Outer",
      type: "Dynamic LTPO AMOLED 2X 120Hz",
      refreshRate: "120Hz",
      resolution: "2160 x 1856",
      peakBrightness: "2600 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 10MP 3x Telephoto (OIS) + 12MP Ultrawide",
      front: "10MP Cover + 4MP UDC",
      features: "Galaxy AI Portrait Studio, Sketch to Image, 8K 30fps",
      rating: 9.6
    },
    battery: {
      capacity: 4400,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1.1 (7 Years OS Updates)",
    pros: ["Class-leading durability with Armor Aluminum", "Superb Snapdragon 8 Gen 3 multi-tasking performance", "7 years of One UI OS updates", "Flatter, wider cover screen"],
    cons: ["25W charging rate", "S-Pen must be stored in special case"]
  },
  {
    id: "apple-iphone-16-pro-max",
    name: "Apple iPhone 16 Pro Max",
    brand: "Apple",
    tagline: "Peak Apple Performance, Camera Control & Massive Battery",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    priceINR: 144900,
    priceUSD: 1199,
    ram: [8],
    storage: [256, 512, 1024],
    primaryTag: "camera",
    specialBadges: ["Camera Control Button", "A18 Pro Bionic", "Titanium Grade 5"],
    processor: "Apple A18 Pro (3nm, 6-core GPU with Ray Tracing)",
    antutuScore: 2050000,
    display: {
      size: "6.9 inch",
      type: "Super Retina XDR OLED ProMotion",
      refreshRate: "120Hz",
      resolution: "2868 x 1320",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP Fusion (Sensor-Shift OIS) + 48MP Ultrawide + 12MP (5x Tetraprism Telephoto)",
      front: "12MP TrueDepth AF",
      features: "4K 120fps Dolby Vision, Spatial Audio, Camera Control Button",
      rating: 9.9
    },
    battery: {
      capacity: 4685,
      chargingWatt: 30,
      wirelessCharging: true
    },
    os: "iOS 18 with Apple Intelligence (6+ Years Updates)",
    pros: ["Unmatched 4K 120fps video recording", "Insane battery endurance (up to 33h video)", "Blazing fast A18 Pro chip", "Slimmest bezels on any smartphone"],
    cons: ["Slower wired charging speeds", "Very premium price tag"]
  },
  {
    id: "oneplus-open",
    name: "OnePlus Open 5G",
    brand: "OnePlus",
    tagline: "Dual 2K ProXDR Displays with Hasselblad Foldable System",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    priceINR: 139999,
    priceUSD: 1499,
    ram: [16],
    storage: [512],
    primaryTag: "all-rounder",
    specialBadges: ["Hasselblad Triple", "Open Canvas Multitasking", "67W SUPERVOOC"],
    processor: "Snapdragon 8 Gen 2 (4nm)",
    antutuScore: 1600000,
    display: {
      size: "7.82\" Inner / 6.31\" Outer",
      type: "Dual LTPO3 AMOLED 120Hz 2800nits",
      refreshRate: "120Hz",
      resolution: "2440 x 2268",
      peakBrightness: "2800 nits"
    },
    camera: {
      rear: "48MP LYT-T808 Pixel Stacked (OIS) + 64MP 3x Periscope (OIS) + 48MP Ultrawide",
      front: "20MP Inner + 32MP Outer",
      features: "Hasselblad Portrait, 4K 60fps Dolby Vision, 6x In-sensor zoom",
      rating: 9.6
    },
    battery: {
      capacity: 4805,
      chargingWatt: 67,
      wirelessCharging: false
    },
    os: "OxygenOS 14 (4 Years OS + 5 Years Security)",
    pros: ["Virtually invisible display crease", "Best multitasking system (Open Canvas)", "Outstanding Hasselblad camera sensors", "Lightweight 239g design"],
    cons: ["No wireless charging", "Snapdragon 8 Gen 2 instead of Gen 3"]
  },
  {
    id: "apple-iphone-15-pro-max",
    name: "Apple iPhone 15 Pro Max",
    brand: "Apple",
    tagline: "Grade 5 Titanium, A17 Pro Console Gaming & 5x Optical Telephoto",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    priceINR: 134900,
    priceUSD: 1099,
    ram: [8],
    storage: [256, 512, 1024],
    primaryTag: "camera",
    specialBadges: ["A17 Pro 3nm", "5x Tetraprism", "Action Button"],
    processor: "Apple A17 Pro (3nm)",
    antutuScore: 1850000,
    display: {
      size: "6.7 inch",
      type: "Super Retina XDR OLED ProMotion",
      refreshRate: "120Hz",
      resolution: "2796 x 1290",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP Main (Sensor-Shift OIS) + 12MP 5x Telephoto + 12MP Ultrawide",
      front: "12MP TrueDepth",
      features: "Apple ProRes 4K 60fps, Log video, Action Button shortcut",
      rating: 9.7
    },
    battery: {
      capacity: 4422,
      chargingWatt: 27,
      wirelessCharging: true
    },
    os: "iOS 18 with Apple Intelligence (5+ Years Updates)",
    pros: ["Console games like Resident Evil & Death Stranding playable natively", "5x optical tetraprism telephoto lens", "Lightweight Titanium frame with USB-C 3.0", "Massive battery life"],
    cons: ["27W charging speed", "High initial cost"]
  },
  {
    id: "samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    tagline: "Ultimate AI Flagship with S-Pen & Titanium Build",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 129999,
    priceUSD: 1299,
    ram: [12],
    storage: [256, 512, 1024],
    primaryTag: "all-rounder",
    specialBadges: ["AI Flagship", "S-Pen Stylus", "7 Yrs OS Updates"],
    processor: "Snapdragon 8 Gen 3 for Galaxy (4nm)",
    antutuScore: 1980000,
    display: {
      size: "6.8 inch",
      type: "Dynamic LTPO AMOLED 2X",
      refreshRate: "120Hz",
      resolution: "QHD+ (3120 x 1440)",
      peakBrightness: "2600 nits"
    },
    camera: {
      rear: "200MP (OIS) + 50MP (5x Periscope OIS) + 10MP (3x Telephoto OIS) + 12MP (Ultrawide)",
      front: "12MP Dual Pixel AF",
      features: "8K 30fps video, 100x Space Zoom, Galaxy AI Photo Assist",
      rating: 9.8
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1 (7 Years OS & Security Updates)",
    pros: ["Best-in-class 200MP camera & 5x optical zoom", "Flat anti-reflective Gorilla Armor glass", "Industry-leading 7 years of OS updates", "Integrated S-Pen stylus"],
    cons: ["Heavy and boxy ergonomics (232g)", "45W charging is slower than Chinese flagships"]
  },
  {
    id: "google-pixel-9-pro",
    name: "Google Pixel 9 Pro XL",
    brand: "Google Pixel",
    tagline: "Pure Android, Gemini Nano AI & Super Res Zoom Pro",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 124999,
    priceUSD: 1099,
    ram: [16],
    storage: [128, 256, 512],
    primaryTag: "clean-ui",
    specialBadges: ["Gemini Advanced", "7 Yrs Pixel Drops", "Super Res Zoom 30x"],
    processor: "Google Tensor G4 (4nm with Titan M2)",
    antutuScore: 1350000,
    display: {
      size: "6.8 inch",
      type: "Super Actua LTPO OLED",
      refreshRate: "120Hz",
      resolution: "QHD+ (2992 x 1344)",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "50MP Main (OIS) + 48MP Ultrawide + 48MP Telephoto (5x Optical OIS)",
      front: "42MP Dual PD Selfie",
      features: "Video Boost 8K, Best Take, Add Me, Magic Editor",
      rating: 9.7
    },
    battery: {
      capacity: 5060,
      chargingWatt: 37,
      wirelessCharging: true
    },
    os: "Stock Android 14 (7 Years OS & Feature Drop Updates)",
    pros: ["Cleanest Android experience with zero bloatware", "Outstanding computational photography & Add Me feature", "7 years of direct Google software support", "Brilliant 3000 nits Super Actua screen"],
    cons: ["Tensor G4 peak gaming benchmark lower than Snapdragon 8 Gen 3", "Premium pricing"]
  },
  {
    id: "apple-iphone-16-pro",
    name: "Apple iPhone 16 Pro",
    brand: "Apple",
    tagline: "Compact Pro Power with 5x Tetraprism Telephoto & A18 Pro",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    priceINR: 119900,
    priceUSD: 999,
    ram: [8],
    storage: [128, 256, 512, 1024],
    primaryTag: "camera",
    specialBadges: ["A18 Pro", "5x Telephoto in 6.3\"", "Camera Control"],
    processor: "Apple A18 Pro (3nm)",
    antutuScore: 2050000,
    display: {
      size: "6.3 inch",
      type: "Super Retina XDR OLED ProMotion",
      refreshRate: "120Hz",
      resolution: "2622 x 1206",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP Fusion (OIS) + 48MP Ultrawide + 12MP 5x Telephoto",
      front: "12MP TrueDepth",
      features: "4K 120fps Dolby Vision, Spatial Video, Camera Control",
      rating: 9.8
    },
    battery: {
      capacity: 3582,
      chargingWatt: 27,
      wirelessCharging: true
    },
    os: "iOS 18 with Apple Intelligence (6+ Years Updates)",
    pros: ["Now includes 5x optical zoom in compact 6.3\" form factor", "A18 Pro ray tracing graphics performance", "Camera Control capacitive button", "4K 120fps recording"],
    cons: ["Base model starts at 128GB", "Slower wired charging"]
  },
  {
    id: "samsung-galaxy-z-flip-6",
    name: "Samsung Galaxy Z Flip 6 5G",
    brand: "Samsung",
    tagline: "Compact AI Flip with 50MP Camera & 4000mAh Battery",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 109999,
    priceUSD: 1099,
    ram: [12],
    storage: [256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Galaxy AI Flip", "50MP Main OIS", "Vapor Chamber in Flip"],
    processor: "Snapdragon 8 Gen 3 for Galaxy (4nm)",
    antutuScore: 1850000,
    display: {
      size: "6.7\" Inner / 3.4\" Flex Window",
      type: "Dynamic LTPO AMOLED 2X 120Hz",
      refreshRate: "120Hz",
      resolution: "2640 x 1080",
      peakBrightness: "2600 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 12MP Ultrawide",
      front: "10MP Selfie",
      features: "Auto Zoom FlexCam, Live Translate on Cover Screen, 4K 60fps",
      rating: 9.3
    },
    battery: {
      capacity: 4000,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1.1 (7 Years OS Updates)",
    pros: ["First Flip with Vapor Chamber cooling and 12GB RAM standard", "Upgraded 50MP flagship primary camera sensor", "7 years of full OS updates", "IP48 water resistance"],
    cons: ["25W charging speed", "No dedicated telephoto lens"]
  },

  // =========================================================================
  // 2. FLAGSHIP & PREMIUM TIER (₹60,000 - ₹1,00,000 / $700 - $1200)
  // =========================================================================
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra 5G",
    brand: "Xiaomi",
    tagline: "Leica Quad 50MP Cameras with Stepless Variable Aperture",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 99999,
    priceUSD: 1150,
    ram: [16],
    storage: [512],
    primaryTag: "camera",
    specialBadges: ["Leica Summilux", "1-inch LYT-900", "90W HyperCharge"],
    processor: "Snapdragon 8 Gen 3 (4nm)",
    antutuScore: 2020000,
    display: {
      size: "6.73 inch",
      type: "LTPO AMOLED WQHD+",
      refreshRate: "120Hz",
      resolution: "3200 x 1440",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "50MP 1-inch LYT-900 (f/1.63-f/4.0 OIS) + 50MP 3.2x Tele + 50MP 5x Periscope + 50MP Ultrawide",
      front: "32MP",
      features: "Leica Authentic/Vibrant styles, 8K recording on all rear lenses",
      rating: 9.9
    },
    battery: {
      capacity: 5000,
      chargingWatt: 90,
      wirelessCharging: true
    },
    os: "Xiaomi HyperOS based on Android 14 (4 Years OS updates)",
    pros: ["Versatile Quad 50MP Leica camera system", "Stepless variable aperture for DSLR-like depth", "Gorgeous WQHD+ LTPO screen", "90W wired & 80W wireless charging"],
    cons: ["Very large circular camera bump", "HyperOS still has occasional duplicate apps"]
  },
  {
    id: "samsung-galaxy-s24-plus",
    name: "Samsung Galaxy S24+ 5G",
    brand: "Samsung",
    tagline: "QHD+ Dynamic LTPO AMOLED with Galaxy AI & 4900mAh Battery",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 99999,
    priceUSD: 999,
    ram: [12],
    storage: [256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["QHD+ LTPO", "Galaxy AI", "7 Yrs OS Updates"],
    processor: "Exynos 2400 (4nm 10-core)",
    antutuScore: 1720000,
    display: {
      size: "6.7 inch",
      type: "Dynamic LTPO AMOLED 2X",
      refreshRate: "120Hz",
      resolution: "QHD+ (3120 x 1440)",
      peakBrightness: "2600 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 10MP 3x Telephoto (OIS) + 12MP Ultrawide",
      front: "12MP Dual Pixel AF",
      features: "Galaxy AI Live Translate, Circle to Search, 8K video",
      rating: 9.4
    },
    battery: {
      capacity: 4900,
      chargingWatt: 45,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1 (7 Years OS Updates)",
    pros: ["Stunning QHD+ display with 2600 nits brightness", "Full 12GB RAM standard", "7 years of OS upgrades", "45W fast charging support"],
    cons: ["No dedicated 5x periscope lens like S24 Ultra"]
  },
  {
    id: "vivo-x100-pro",
    name: "Vivo X100 Pro 5G",
    brand: "Vivo",
    tagline: "ZEISS APO Floating Telephoto & Sony 1-inch Sensor King",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80",
    priceINR: 89999,
    priceUSD: 999,
    ram: [16],
    storage: [512],
    primaryTag: "camera",
    specialBadges: ["ZEISS 1-Inch Sensor", "100W FlashCharge", "V3 Imaging Chip"],
    processor: "MediaTek Dimensity 9300 (4nm, All Big-Core)",
    antutuScore: 2120000,
    display: {
      size: "6.78 inch",
      type: "8T LTPO AMOLED",
      refreshRate: "120Hz",
      resolution: "1.5K (2800 x 1260)",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "50MP Sony IMX989 (1-inch, OIS) + 50MP ZEISS APO Telephoto (OIS, 4.3x) + 50MP Ultrawide",
      front: "32MP",
      features: "ZEISS Multifocal Portrait, 4K Cinematic Portrait Video, V3 Chip",
      rating: 9.9
    },
    battery: {
      capacity: 5400,
      chargingWatt: 100,
      wirelessCharging: true
    },
    os: "Funtouch OS 14 based on Android 14 (3 Major OS updates)",
    pros: ["Best low-light and portrait camera setup in the industry", "Superb Dimensity 9300 benchmark performance", "Fast 100W charging + 50W wireless", "Massive 5400mAh battery"],
    cons: ["Curved screen edge accidental touches for some users", "Bloatware in initial setup"]
  },
  {
    id: "apple-iphone-16-plus",
    name: "Apple iPhone 16 Plus",
    brand: "Apple",
    tagline: "Massive 6.7\" Display with Apple Intelligence & Battery Champ",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    priceINR: 89900,
    priceUSD: 899,
    ram: [8],
    storage: [128, 256, 512],
    primaryTag: "battery",
    specialBadges: ["Apple Intelligence", "Giant Battery Life", "A18 Chip"],
    processor: "Apple A18 (3nm)",
    antutuScore: 1750000,
    display: {
      size: "6.7 inch",
      type: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      resolution: "2796 x 1290",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP Fusion (Sensor-shift OIS) + 12MP Ultrawide",
      front: "12MP TrueDepth",
      features: "Spatial Photos, 4K Dolby Vision, Audio Mix Studio",
      rating: 9.4
    },
    battery: {
      capacity: 4674,
      chargingWatt: 27,
      wirelessCharging: true
    },
    os: "iOS 18 (6+ Years Updates)",
    pros: ["Class-leading battery life in any smartphone", "A18 chip with 8GB RAM for Apple Intelligence", "Action Button & Camera Control button", "Large vibrant 6.7\" display"],
    cons: ["60Hz refresh rate"]
  },
  {
    id: "apple-iphone-16",
    name: "Apple iPhone 16",
    brand: "Apple",
    tagline: "Apple Intelligence Ready with Action Button & Dual 48MP Fusion",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    priceINR: 79900,
    priceUSD: 799,
    ram: [8],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Apple Intelligence", "A18 Chip", "Camera Control"],
    processor: "Apple A18 (3nm)",
    antutuScore: 1750000,
    display: {
      size: "6.1 inch",
      type: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      resolution: "2556 x 1179",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP Fusion (Sensor-shift OIS) + 12MP Ultrawide with Macro",
      front: "12MP TrueDepth",
      features: "Spatial Photos, 4K Dolby Vision, Audio Mix Studio",
      rating: 9.3
    },
    battery: {
      capacity: 3561,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "iOS 18 (6+ Years Updates)",
    pros: ["A18 chip with 8GB RAM for Apple Intelligence", "Action Button & Camera Control button", "Compact and lightweight design", "Exceptional video quality"],
    cons: ["Standard 60Hz refresh rate in this price segment"]
  },
  {
    id: "samsung-galaxy-s23-ultra",
    name: "Samsung Galaxy S23 Ultra 5G",
    brand: "Samsung",
    tagline: "200MP Quad Camera Monster & 10x Optical Zoom Flagship Hero",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 79999,
    priceUSD: 899,
    ram: [12],
    storage: [256, 512],
    primaryTag: "camera",
    specialBadges: ["200MP + 10x Optical Zoom", "S-Pen Stylus", "Galaxy AI Update"],
    processor: "Snapdragon 8 Gen 2 for Galaxy (4nm)",
    antutuScore: 1550000,
    display: {
      size: "6.8 inch",
      type: "Dynamic AMOLED 2X 120Hz",
      refreshRate: "120Hz",
      resolution: "QHD+ (3088 x 1440)",
      peakBrightness: "1750 nits"
    },
    camera: {
      rear: "200MP (OIS) + 10MP (10x Optical Periscope OIS) + 10MP (3x Telephoto) + 12MP Ultrawide",
      front: "12MP Dual Pixel",
      features: "100x Space Zoom, 10x True Optical Zoom, Expert RAW",
      rating: 9.7
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1 (4 Years OS Updates)",
    pros: ["True 10x optical zoom lens (unmatched range)", "Integrated S-Pen stylus with air actions", "Galaxy AI suite fully rolled out", "Strong battery longevity"],
    cons: ["Older generation chipset compared to S24 Ultra"]
  },
  {
    id: "samsung-galaxy-s24",
    name: "Samsung Galaxy S24 5G",
    brand: "Samsung",
    tagline: "Compact AI Powerhouse with 1-120Hz Dynamic LTPO AMOLED",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 69999,
    priceUSD: 749,
    ram: [8],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Galaxy AI", "7 Yrs OS Updates", "Compact 167g"],
    processor: "Exynos 2400 (4nm 10-core)",
    antutuScore: 1680000,
    display: {
      size: "6.2 inch",
      type: "Dynamic LTPO AMOLED 2X",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "2600 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 10MP 3x Telephoto (OIS) + 12MP Ultrawide",
      front: "12MP Dual Pixel AF",
      features: "Galaxy AI Circle to Search, 8K video, Nightography",
      rating: 9.3
    },
    battery: {
      capacity: 4000,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1 (7 Years OS Updates)",
    pros: ["Perfect pocketable size (6.2-inch, 167g)", "Brilliant 2600 nits LTPO AMOLED screen", "7 years of software and OS updates", "Full Galaxy AI capabilities"],
    cons: ["25W charging is average", "4000mAh battery for power users"]
  },
  {
    id: "apple-iphone-15-plus",
    name: "Apple iPhone 15 Plus",
    brand: "Apple",
    tagline: "Dynamic Island, 48MP Camera & Two-Day Battery Life with USB-C",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 68999,
    priceUSD: 799,
    ram: [6],
    storage: [128, 256, 512],
    primaryTag: "battery",
    specialBadges: ["Dynamic Island", "Epic Battery", "USB-C"],
    processor: "Apple A16 Bionic (4nm)",
    antutuScore: 1460000,
    display: {
      size: "6.7 inch",
      type: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      resolution: "2796 x 1290",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP (Sensor-Shift OIS) + 12MP Ultrawide",
      front: "12MP TrueDepth",
      features: "2x lossless crop, Smart HDR 5, 4K Cinematic video",
      rating: 9.3
    },
    battery: {
      capacity: 4383,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "iOS 18 (5+ Years Updates)",
    pros: ["Huge battery endurance lasting well past a day", "Dynamic Island multitasking interface", "48MP detailed sensor", "USB-C port convenience"],
    cons: ["60Hz display refresh rate"]
  },
  {
    id: "oneplus-12",
    name: "OnePlus 12 5G",
    brand: "OnePlus",
    tagline: "Snapdragon 8 Gen 3, Hasselblad Triple Camera & 100W SUPERVOOC",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    priceINR: 64999,
    priceUSD: 799,
    ram: [12, 16],
    storage: [256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Hasselblad 4th Gen", "100W SUPERVOOC", "4500 nits Brightness"],
    processor: "Snapdragon 8 Gen 3 (4nm)",
    antutuScore: 2110000,
    display: {
      size: "6.82 inch",
      type: "2K ProXDR LTPO AMOLED",
      refreshRate: "120Hz",
      resolution: "3168 x 1440",
      peakBrightness: "4500 nits"
    },
    camera: {
      rear: "50MP Sony LYT-808 (OIS) + 64MP 3x Periscope (OIS) + 48MP Ultrawide",
      front: "32MP",
      features: "Hasselblad Natural Color Calibration, 8K video, 4K Dolby Vision",
      rating: 9.4
    },
    battery: {
      capacity: 5400,
      chargingWatt: 100,
      wirelessCharging: true
    },
    os: "OxygenOS 14 based on Android 14 (4 Years OS + 5 Years Security)",
    pros: ["Flagship performance at competitive pricing", "Incredible 5400mAh battery with 100W inbox charger", "Extremely bright 4500 nits display", "Smooth OxygenOS 14"],
    cons: ["IP65 splash resistance instead of full IP68", "Curved screen not preferred by everyone"]
  },
  {
    id: "samsung-galaxy-s24-fe",
    name: "Samsung Galaxy S24 FE 5G",
    brand: "Samsung",
    tagline: "Galaxy AI, Flagship Cameras & 7 Years OS Updates at Mid-Flagship Price",
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&auto=format&fit=crop&q=80",
    priceINR: 59999,
    priceUSD: 649,
    ram: [8],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["Galaxy AI", "7 Yrs Updates", "IP68 Water Resistant"],
    processor: "Exynos 2400e (4nm 10-core)",
    antutuScore: 1600000,
    display: {
      size: "6.7 inch",
      type: "Dynamic AMOLED 2X",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1900 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 8MP 3x Telephoto (OIS) + 12MP Ultrawide",
      front: "10MP",
      features: "Circle to Search, Live Translate, Generative Edit",
      rating: 9.2
    },
    battery: {
      capacity: 4700,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1 (7 Years OS Updates)",
    pros: ["7 years of OS upgrades matching S24 Ultra", "Flagship Galaxy AI suite included", "True 3x optical zoom telephoto lens", "IP68 water and dust resistance"],
    cons: ["25W charging speed (charger not in box)", "Slightly heavier frame (213g)"]
  },
  {
    id: "apple-iphone-15",
    name: "Apple iPhone 15",
    brand: "Apple",
    tagline: "Dynamic Island, 48MP Main Camera & USB-C Port",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 58999,
    priceUSD: 699,
    ram: [6],
    storage: [128, 256, 512],
    primaryTag: "camera",
    specialBadges: ["Dynamic Island", "48MP Sensor Shift", "USB-C Port"],
    processor: "Apple A16 Bionic (4nm)",
    antutuScore: 1450000,
    display: {
      size: "6.1 inch",
      type: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      resolution: "2556 x 1179",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "48MP Main (Sensor-shift OIS, 2x lossless zoom) + 12MP Ultrawide",
      front: "12MP TrueDepth",
      features: "Next-gen portraits, Smart HDR 5, 4K Cinematic mode",
      rating: 9.2
    },
    battery: {
      capacity: 3349,
      chargingWatt: 20,
      wirelessCharging: true
    },
    os: "iOS 18 (5+ Years Updates)",
    pros: ["Dynamic Island and frosted matte glass back", "USB-C convenience", "Great 48MP sensor with 2x lossless crop", "Superb video stabilization"],
    cons: ["60Hz display refresh rate", "No telephoto optical lens"]
  },
  {
    id: "honor-200-pro",
    name: "Honor 200 Pro 5G",
    brand: "Honor",
    tagline: "Studio Harcourt Portrait Master with Snapdragon 8s Gen 3 & 100W Wireless",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 57999,
    priceUSD: 699,
    ram: [12],
    storage: [512],
    primaryTag: "camera",
    specialBadges: ["Harcourt Portrait", "100W Wired & 66W Wireless", "Eye Comfort 3840Hz"],
    processor: "Snapdragon 8s Gen 3 (4nm)",
    antutuScore: 1620000,
    display: {
      size: "6.78 inch",
      type: "Quad-Curved AMOLED 120Hz",
      refreshRate: "120Hz",
      resolution: "1.5K (2700 x 1224)",
      peakBrightness: "4000 nits"
    },
    camera: {
      rear: "50MP OmniVision H9000 (1/1.3\" OIS) + 50MP Sony IMX856 Telephoto (OIS) + 12MP Ultrawide",
      front: "50MP Dual Portrait Selfie",
      features: "Studio Harcourt Paris AI engine, 4K 60fps, 2.5x optical telephoto",
      rating: 9.4
    },
    battery: {
      capacity: 5200,
      chargingWatt: 100,
      wirelessCharging: true
    },
    os: "MagicOS 8.0 on Android 14 (3 Years OS Updates)",
    pros: ["Professional Harcourt portrait lighting modes", "Eye comfort display with 3840Hz PWM dimming", "100W wired and 66W wireless charging", "512GB standard internal storage"],
    cons: ["MagicOS takes time to get used to", "Curved screen edge"]
  },
  {
    id: "motorola-edge-50-ultra",
    name: "Motorola Edge 50 Ultra 5G",
    brand: "Motorola",
    tagline: "Real Wood Back Finish, Snapdragon 8s Gen 3 & 125W TurboPower",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 54999,
    priceUSD: 660,
    ram: [12],
    storage: [512],
    primaryTag: "camera",
    specialBadges: ["Real Wood / Vegan Leather", "100x SuperZoom", "125W + 50W Wireless"],
    processor: "Snapdragon 8s Gen 3 (4nm)",
    antutuScore: 1640000,
    display: {
      size: "6.7 inch",
      type: "Super HD (1.5K) 144Hz pOLED",
      refreshRate: "144Hz",
      resolution: "2712 x 1220",
      peakBrightness: "2800 nits"
    },
    camera: {
      rear: "50MP (1/1.3\" OIS) + 64MP 3x Periscope (OIS) + 50MP Ultrawide",
      front: "50MP AF with 4K recording",
      features: "Pantone Validated colors & skin tones, Moto AI Photo Engine",
      rating: 9.5
    },
    battery: {
      capacity: 4500,
      chargingWatt: 125,
      wirelessCharging: true
    },
    os: "Hello UI on Android 14 (3 Years OS Updates)",
    pros: ["Unique Nordic Wood real timber finish option", "Full Triple 50MP/64MP high-resolution camera setup", "125W fast charging + 50W wireless", "Clean Hello UI software"],
    cons: ["4500mAh battery capacity is moderate", "Curved glass edge"]
  },
  {
    id: "iqoo-12",
    name: "iQOO 12 5G",
    brand: "iQOO",
    tagline: "Gaming Monster with Q1 eSports Chip & 144Hz AMOLED",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 52999,
    priceUSD: 650,
    ram: [12, 16],
    storage: [256, 512],
    primaryTag: "gaming",
    specialBadges: ["Q1 Supercomputing Chip", "144Hz LTPO Display", "120W FlashCharge"],
    processor: "Snapdragon 8 Gen 3 (4nm)",
    antutuScore: 2150000,
    display: {
      size: "6.78 inch",
      type: "1.5K LTPO AMOLED",
      refreshRate: "144Hz",
      resolution: "2800 x 1260",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "50MP OmniVision 1/1.3-inch (OIS) + 64MP 3x Periscope (OIS) + 50MP Ultrawide",
      front: "16MP",
      features: "Game Frame Interpolation, 100x Digital Zoom, 8K video",
      rating: 9.2
    },
    battery: {
      capacity: 5000,
      chargingWatt: 120,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 based on Android 14 (3 Years OS Updates)",
    pros: ["Best gaming performance in its price class", "Super fast 120W charger in box (0-100% in 27 mins)", "144Hz high refresh rate screen", "Surprisingly capable 64MP telephoto camera"],
    cons: ["No wireless charging", "Plastic middle frame trim"]
  },
  {
    id: "apple-iphone-14",
    name: "Apple iPhone 14",
    brand: "Apple",
    tagline: "Photonic Engine, Crash Detection & Reliable All-Day Performance",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    priceINR: 49999,
    priceUSD: 599,
    ram: [6],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Photonic Engine", "Cinematic 4K", "Crash Detection"],
    processor: "Apple A15 Bionic (5-core GPU)",
    antutuScore: 1250000,
    display: {
      size: "6.1 inch",
      type: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      resolution: "2532 x 1170",
      peakBrightness: "1200 nits"
    },
    camera: {
      rear: "12MP Main (Sensor-Shift OIS) + 12MP Ultrawide",
      front: "12MP TrueDepth with AF",
      features: "Action Mode stabilization, Photonic Engine, 4K Cinematic",
      rating: 8.9
    },
    battery: {
      capacity: 3279,
      chargingWatt: 20,
      wirelessCharging: true
    },
    os: "iOS 18 (4+ Years Updates)",
    pros: ["Solid iPhone experience under ₹50,000", "Top notch video recording & Action mode", "Compact ergonomic build with IP68", "Smooth iOS 18 performance"],
    cons: ["Lightning port instead of USB-C", "60Hz display refresh rate"]
  },
  {
    id: "vivo-v40-pro",
    name: "Vivo V40 Pro 5G",
    brand: "Vivo",
    tagline: "ZEISS Multifocal Portrait Master with 5500mAh Slim Body",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 49999,
    priceUSD: 599,
    ram: [8, 12],
    storage: [256, 512],
    primaryTag: "camera",
    specialBadges: ["ZEISS Triple 50MP", "Dimensity 9200+", "IP68 Water Resistant"],
    processor: "MediaTek Dimensity 9200+ (4nm Flagship)",
    antutuScore: 1580000,
    display: {
      size: "6.78 inch",
      type: "1.5K 3D Curved AMOLED",
      refreshRate: "120Hz",
      resolution: "2800 x 1260",
      peakBrightness: "4500 nits"
    },
    camera: {
      rear: "50MP Sony IMX921 (OIS) + 50MP Sony IMX816 Telephoto (OIS 2x) + 50MP Ultrawide",
      front: "50MP ZEISS Group Selfie with AF",
      features: "ZEISS Style Portraits (Biotar, Sonnar, Planar, Cine-flare), Smart Aura Light",
      rating: 9.6
    },
    battery: {
      capacity: 5500,
      chargingWatt: 80,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (3 Years OS Updates)",
    pros: ["Exceptional portrait photography with dedicated 50MP ZEISS telephoto", "Impressive 5500mAh battery inside a super slim 7.58mm body", "IP68 water and dust protection", "High flagship Dimensity 9200+ performance"],
    cons: ["Single speaker setup on a 50k phone", "Pre-installed apps during initial setup"]
  },

  // =========================================================================
  // 3. MID-RANGE FLAGSHIP KILLERS (₹30,000 - ₹50,000 / $360 - $600)
  // =========================================================================
  {
    id: "google-pixel-8a",
    name: "Google Pixel 8a",
    brand: "Google Pixel",
    tagline: "Flagship Pixel AI, Tensor G3 & 7 Years of Updates Under ₹50k",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80",
    priceINR: 47999,
    priceUSD: 499,
    ram: [8],
    storage: [128, 256],
    primaryTag: "clean-ui",
    specialBadges: ["7 Yrs Support", "Best Take AI", "IP67 Water Resistant"],
    processor: "Google Tensor G3 (4nm with Titan M2)",
    antutuScore: 1100000,
    display: {
      size: "6.1 inch",
      type: "Actua OLED Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "64MP Quad PD Main (OIS) + 13MP Ultrawide",
      front: "13MP Ultrawide",
      features: "Magic Audio Eraser, Real Tone, Night Sight, Astrophotography",
      rating: 9.5
    },
    battery: {
      capacity: 4492,
      chargingWatt: 18,
      wirelessCharging: true
    },
    os: "Stock Android 14 (7 Years OS Updates)",
    pros: ["Unbeatable still photo quality in sub-50k category", "7 full years of Android OS and Security upgrades", "Compact 6.1-inch form factor with IP67 rating", "120Hz smooth Actua screen"],
    cons: ["Slower 18W charging and warm charging temperature", "Thicker bezels than competitors"]
  },
  {
    id: "samsung-galaxy-s23",
    name: "Samsung Galaxy S23 5G",
    brand: "Samsung",
    tagline: "Snapdragon 8 Gen 2 Flagship Hero at Discounted Sweet Spot",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 44999,
    priceUSD: 499,
    ram: [8],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 8 Gen 2", "Flagship Triple Camera", "IP68 & Wireless"],
    processor: "Snapdragon 8 Gen 2 for Galaxy (4nm)",
    antutuScore: 1480000,
    display: {
      size: "6.1 inch",
      type: "Dynamic AMOLED 2X 120Hz",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1750 nits"
    },
    camera: {
      rear: "50MP Dual Pixel (OIS) + 10MP 3x Telephoto (OIS) + 12MP Ultrawide",
      front: "12MP Dual Pixel AF",
      features: "Nightography, 8K 30fps video, Galaxy AI features update",
      rating: 9.1
    },
    battery: {
      capacity: 3900,
      chargingWatt: 25,
      wirelessCharging: true
    },
    os: "Android 14, One UI 6.1 (4 Years OS Updates)",
    pros: ["Exceptional value flagship with Snapdragon 8 Gen 2", "True 3x optical zoom telephoto camera", "Compact and premium build with IP68", "One UI smoothness and Galaxy AI support"],
    cons: ["3900mAh battery needs top-up for heavy gamers", "25W charging rate"]
  },
  {
    id: "apple-iphone-13",
    name: "Apple iPhone 13",
    brand: "Apple",
    tagline: "The Benchmark Value iPhone with A15 Bionic & Cinematic Mode",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 42999,
    priceUSD: 499,
    ram: [4],
    storage: [128, 256],
    primaryTag: "camera",
    specialBadges: ["A15 Bionic", "Cinematic Video", "Ceramic Shield"],
    processor: "Apple A15 Bionic (4nm)",
    antutuScore: 1180000,
    display: {
      size: "6.1 inch",
      type: "Super Retina XDR OLED",
      refreshRate: "60Hz",
      resolution: "2532 x 1170",
      peakBrightness: "1200 nits"
    },
    camera: {
      rear: "12MP (Sensor-Shift OIS) + 12MP Ultrawide",
      front: "12MP TrueDepth",
      features: "Cinematic Mode 1080p, Smart HDR 4, Night mode on all cameras",
      rating: 8.8
    },
    battery: {
      capacity: 3227,
      chargingWatt: 20,
      wirelessCharging: true
    },
    os: "iOS 18 (3+ Years Updates)",
    pros: ["Most affordable entry into modern Apple ecosystem", "Great camera reliability and 4K 60fps video", "Ceramic shield durability with IP68", "All-day battery optimization"],
    cons: ["60Hz screen", "Lightning port"]
  },
  {
    id: "realme-gt-6",
    name: "Realme GT 6 5G",
    brand: "Realme",
    tagline: "Snapdragon 8s Gen 3 with 6000 Nits Ultra Bright Screen",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 40999,
    priceUSD: 499,
    ram: [8, 12, 16],
    storage: [256, 512],
    primaryTag: "gaming",
    specialBadges: ["6000 Nits Peak Brightness", "120W Ultra Charge", "Sony LYT-808 OIS"],
    processor: "Snapdragon 8s Gen 3 (4nm)",
    antutuScore: 1620000,
    display: {
      size: "6.78 inch",
      type: "8T LTPO AMOLED",
      refreshRate: "120Hz",
      resolution: "1.5K (2780 x 1264)",
      peakBrightness: "6000 nits"
    },
    camera: {
      rear: "50MP Sony LYT-808 (OIS) + 50MP Telephoto (2x) + 8MP Ultrawide",
      front: "32MP Sony IMX615",
      features: "AI Smart Loop, AI Night Vision Mode, 4K 60fps",
      rating: 9.0
    },
    battery: {
      capacity: 5500,
      chargingWatt: 120,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (3 Years OS updates)",
    pros: ["Record-breaking 6000 nits peak brightness", "Large 5500mAh battery with 120W charging", "Solid flagship-grade Sony LYT-808 sensor", "Top-notch cooling for heavy gaming"],
    cons: ["Telephoto is only 2x optical", "Glossy back attracts fingerprints"]
  },
  {
    id: "xiaomi-14-civi",
    name: "Xiaomi 14 Civi 5G",
    brand: "Xiaomi",
    tagline: "Dual 32MP Leica Selfie Cameras with Quad Curved Cinematic Display",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 39999,
    priceUSD: 480,
    ram: [8, 12],
    storage: [256, 512],
    primaryTag: "camera",
    specialBadges: ["Dual 32MP Leica Selfie", "Snapdragon 8s Gen 3", "Floating Quad Curved"],
    processor: "Snapdragon 8s Gen 3 (4nm)",
    antutuScore: 1540000,
    display: {
      size: "6.55 inch",
      type: "1.5K 120Hz Floating AMOLED",
      refreshRate: "120Hz",
      resolution: "2750 x 1236",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "50MP Leica Light Fusion 800 (OIS) + 50MP 2x Telephoto + 12MP Ultrawide",
      front: "32MP Main + 32MP Ultrawide Dual Selfie",
      features: "Leica authentic & vibrant styles, 4K video all sensors, Vlog teleprompter",
      rating: 9.3
    },
    battery: {
      capacity: 4700,
      chargingWatt: 67,
      wirelessCharging: false
    },
    os: "Xiaomi HyperOS on Android 14 (3 Years OS Updates)",
    pros: ["Best selfie & vlogging smartphone in sub-40k category", "Flagship Leica rear optics with dedicated telephoto", "Ultra-slim 7.4mm body with quad-curved glass", "Snapdragon 8s Gen 3 speed"],
    cons: ["4700mAh battery", "No IP68 rating"]
  },
  {
    id: "samsung-galaxy-a56",
    name: "Samsung Galaxy A56 5G",
    brand: "Samsung",
    tagline: "Exynos 1580 (RDNA3 GPU), 45W Fast Charging & 6 Years OS Updates",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 41999,
    priceUSD: 450,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Exynos 1580 4nm", "45W Fast Charge", "6 Yrs OS Updates"],
    processor: "Exynos 1580 (4nm with AMD RDNA3 Architecture)",
    antutuScore: 860000,
    display: {
      size: "6.6 inch",
      type: "Super AMOLED 120Hz Vision Booster",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1200 nits"
    },
    camera: {
      rear: "50MP Big Pixel (OIS) + 12MP Ultrawide + 5MP Macro",
      front: "12MP Upgraded Selfie",
      features: "Nightography Pro, 4K 60fps video, Knox Vault, IP67 rating",
      rating: 9.0
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Android 15, One UI 7.0 (6 Years OS & Security Updates)",
    pros: ["First A-series phone supporting fast 45W charging", "New Exynos 1580 with AMD RDNA3 gaming performance", "Exceptional 6 years of guaranteed OS upgrades", "IP67 dust and water resistance with metal & glass frame"],
    cons: ["Charger not bundled in box"]
  },
  {
    id: "samsung-galaxy-a55",
    name: "Samsung Galaxy A55 5G",
    brand: "Samsung",
    tagline: "Premium Metal & Glass Design with Knox Vault & IP67 Durability",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 39999,
    priceUSD: 440,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Samsung Knox Vault", "IP67 Rating", "4 Yrs OS Updates"],
    processor: "Exynos 1480 (4nm with AMD Xclipse 530 GPU)",
    antutuScore: 730000,
    display: {
      size: "6.6 inch",
      type: "Super AMOLED Vision Booster",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP Big Pixel (OIS) + 12MP Ultrawide + 5MP Macro",
      front: "32MP High-Res Selfie",
      features: "Nightography, 4K video with VDIS, Knox Security",
      rating: 8.8
    },
    battery: {
      capacity: 5000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security)",
    pros: ["Flagship-grade metal frame and Gorilla Glass Victus+ back", "Industry leading software update policy (4 OS updates)", "IP67 water/dust resistance", "Great battery efficiency"],
    cons: ["25W charging is slow, no charger in box", "Bezels are thicker than rivals"]
  },
  {
    id: "oneplus-12r",
    name: "OnePlus 12R 5G",
    brand: "OnePlus",
    tagline: "Flagship Snapdragon 8 Gen 2 with Giant 5500mAh & 100W SUPERVOOC",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 37999,
    priceUSD: 499,
    ram: [8, 16],
    storage: [128, 256],
    primaryTag: "performance",
    specialBadges: ["Snapdragon 8 Gen 2", "5500mAh Largest Battery", "100W Charging"],
    processor: "Snapdragon 8 Gen 2 (4nm)",
    antutuScore: 1520000,
    display: {
      size: "6.78 inch",
      type: "1.5K 4th Gen LTPO AMOLED",
      refreshRate: "120Hz",
      resolution: "2780 x 1264",
      peakBrightness: "4500 nits"
    },
    camera: {
      rear: "50MP Sony IMX890 (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "16MP",
      features: "4K 60fps, Ultra Steady video, Pro mode",
      rating: 8.8
    },
    battery: {
      capacity: 5500,
      chargingWatt: 100,
      wirelessCharging: false
    },
    os: "OxygenOS 14 on Android 14 (3 Years OS Updates)",
    pros: ["Flagship Snapdragon 8 Gen 2 tier performance under ₹40k", "Huge 5500mAh battery with exceptional battery life", "Premium aluminum frame & matte glass back", "100W fast charger bundled"],
    cons: ["Secondary 8MP ultrawide and 2MP macro cameras are modest", "No IP68 rating"]
  },
  {
    id: "nothing-phone-2",
    name: "Nothing Phone (2)",
    brand: "Nothing",
    tagline: "Iconic Glyph Matrix, Snapdragon 8+ Gen 1 & Clean Nothing OS 2.5",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 36999,
    priceUSD: 449,
    ram: [12],
    storage: [256, 512],
    primaryTag: "clean-ui",
    specialBadges: ["Glyph Interface 2.0", "Snapdragon 8+ Gen 1", "Wireless Charging"],
    processor: "Snapdragon 8+ Gen 1 (4nm)",
    antutuScore: 1150000,
    display: {
      size: "6.7 inch",
      type: "LTPO OLED 1-120Hz",
      refreshRate: "120Hz",
      resolution: "FHD+ (2412 x 1080)",
      peakBrightness: "1600 nits"
    },
    camera: {
      rear: "50MP Sony IMX890 (OIS) + 50MP Samsung JN1 Ultrawide",
      front: "32MP Sony IMX615",
      features: "Glyph Progress Bar, Essential Glyph notifications, 4K 60fps",
      rating: 8.9
    },
    battery: {
      capacity: 4700,
      chargingWatt: 45,
      wirelessCharging: true
    },
    os: "Nothing OS 2.5 on Android 14 (3 Years OS + 4 Years Security)",
    pros: ["Unique transparent design with functional Glyph interface", "Clean, customizable Nothing OS with no bloatware", "Supports 15W wireless charging & 5W reverse wireless", "Smooth LTPO 120Hz display"],
    cons: ["No charger in the box", "IP54 splash rating only"]
  },
  {
    id: "iqoo-neo-9-pro",
    name: "iQOO Neo 9 Pro 5G",
    brand: "iQOO",
    tagline: "Snapdragon 8 Gen 2 Gaming Flagship with Dual Tone Leather Design",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 35999,
    priceUSD: 450,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "gaming",
    specialBadges: ["Snapdragon 8 Gen 2", "144Hz LTPO", "120W FlashCharge"],
    processor: "Snapdragon 8 Gen 2 (4nm)",
    antutuScore: 1650000,
    display: {
      size: "6.78 inch",
      type: "1.5K 144Hz LTPO AMOLED",
      refreshRate: "144Hz",
      resolution: "2800 x 1260",
      peakBrightness: "3000 nits"
    },
    camera: {
      rear: "50MP Sony IMX920 (OIS, Flagship Sensor) + 8MP Ultrawide",
      front: "16MP",
      features: "4K 60fps, 6043mm² Dual-Drive Vapor Chamber cooling",
      rating: 8.9
    },
    battery: {
      capacity: 5160,
      chargingWatt: 120,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 based on Android 14 (3 Years OS Updates)",
    pros: ["Flagship 8 Gen 2 processor delivering 1.65M Antutu", "Dual-tone red-and-white vegan leather option", "120W fast charging (100% in ~28 min)", "Great primary Sony IMX920 sensor"],
    cons: ["Ultrawide is only 8MP", "No 3.5mm jack or expandable storage"]
  },
  {
    id: "vivo-v40",
    name: "Vivo V40 5G",
    brand: "Vivo",
    tagline: "Ultra Slim 7.58mm Body with 5500mAh Battery & Dual 50MP ZEISS Cameras",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 34999,
    priceUSD: 420,
    ram: [8, 12],
    storage: [128, 256, 512],
    primaryTag: "camera",
    specialBadges: ["ZEISS Dual 50MP", "5500mAh in 7.58mm", "IP68 Waterproof"],
    processor: "Snapdragon 7 Gen 3 (4nm)",
    antutuScore: 840000,
    display: {
      size: "6.78 inch",
      type: "1.5K 3D Curved AMOLED",
      refreshRate: "120Hz",
      resolution: "2800 x 1260",
      peakBrightness: "4500 nits"
    },
    camera: {
      rear: "50MP ZEISS Main (OIS) + 50MP ZEISS Ultrawide (119°)",
      front: "50MP ZEISS Group Selfie AF",
      features: "ZEISS Multifocal portraits, Smart Aura Light, 4K video",
      rating: 9.3
    },
    battery: {
      capacity: 5500,
      chargingWatt: 80,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (3 Years OS Updates)",
    pros: ["IP68 waterproof and dust resistance in sub-35k tier", "Incredible 5500mAh battery in a super-thin profile", "All 3 cameras are 50MP ZEISS lenses", "Bright 4500 nits curved display"],
    cons: ["No telephoto zoom lens", "Single speaker audio"]
  },
  {
    id: "realme-13-pro-plus",
    name: "Realme 13 Pro+ 5G",
    brand: "Realme",
    tagline: "Monet Inspired Glass with Dual Sony 50MP OIS (LYT-701 & LYT-600 Periscope)",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 32999,
    priceUSD: 399,
    ram: [8, 12],
    storage: [256, 512],
    primaryTag: "camera",
    specialBadges: ["Sony LYT-701 OIS", "3x Periscope Telephoto", "Monet Glass Art"],
    processor: "Snapdragon 7s Gen 2 (4nm)",
    antutuScore: 610000,
    display: {
      size: "6.7 inch",
      type: "120Hz Curved Vision AMOLED",
      refreshRate: "120Hz",
      resolution: "FHD+ (2412 x 1080)",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "50MP Sony LYT-701 (1/1.56\" OIS) + 50MP Sony LYT-600 3x Periscope (OIS) + 8MP Ultrawide",
      front: "32MP Sony Selfie",
      features: "HYPERIMAGE+ AI camera engine, 120x SuperZoom, Monet Gold finish",
      rating: 9.4
    },
    battery: {
      capacity: 5200,
      chargingWatt: 80,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (2 Years OS Updates)",
    pros: ["World-first Sony LYT-701 + LYT-600 periscope combination", "Stunning Monet Claude inspired brushed glass finish", "80W fast charging with 5200mAh battery", "Flagship zoom clarity"],
    cons: ["Processor is tuned for photography rather than extreme gaming"]
  },
  {
    id: "vivo-t3-ultra",
    name: "Vivo T3 Ultra 5G",
    brand: "Vivo",
    tagline: "Flagship Dimensity 9200+ Processor with 1.6M Antutu & 3D Curved AMOLED",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80",
    priceINR: 31999,
    priceUSD: 385,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "gaming",
    specialBadges: ["Dimensity 9200+ (1.6M)", "IP68 Rating", "Sony IMX921 OIS"],
    processor: "MediaTek Dimensity 9200+ (4nm Flagship)",
    antutuScore: 1600000,
    display: {
      size: "6.78 inch",
      type: "1.5K 3D Curved AMOLED",
      refreshRate: "120Hz",
      resolution: "2800 x 1260",
      peakBrightness: "4500 nits"
    },
    camera: {
      rear: "50MP Sony IMX921 (OIS) + 8MP Ultrawide",
      front: "50MP AF Group Selfie",
      features: "Smart Aura Light, 4K 60fps video with hybrid OIS+EIS",
      rating: 9.0
    },
    battery: {
      capacity: 5500,
      chargingWatt: 80,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (2 Years OS Updates)",
    pros: ["Flagship Dimensity 9200+ benchmark power under ₹32k", "Full IP68 waterproof underwater rating", "Massive 5500mAh battery inside 7.58mm body", "Sony IMX921 primary camera"],
    cons: ["No telephoto zoom camera", "Secondary rear lens is 8MP"]
  },
  {
    id: "motorola-edge-50-pro",
    name: "Motorola Edge 50 Pro 5G",
    brand: "Motorola",
    tagline: "Pantone Validated Colors, 125W TurboPower & IP68 Vegan Leather",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 31999,
    priceUSD: 410,
    ram: [8, 12],
    storage: [256],
    primaryTag: "all-rounder",
    specialBadges: ["125W TurboPower", "Pantone Validated", "IP68 & Wireless 50W"],
    processor: "Snapdragon 7 Gen 3 (4nm)",
    antutuScore: 860000,
    display: {
      size: "6.7 inch",
      type: "1.5K pOLED 3D Curved",
      refreshRate: "144Hz",
      resolution: "2712 x 1220",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "50MP (OIS, f/1.4 wide) + 10MP 3x Telephoto (OIS) + 13MP Ultrawide Macro",
      front: "50MP AF with 4K recording",
      features: "Pantone True Color, AI Photo Enhancement Engine, 3x Optical Zoom",
      rating: 9.1
    },
    battery: {
      capacity: 4500,
      chargingWatt: 125,
      wirelessCharging: true
    },
    os: "Hello UI on Android 14 (3 Years OS Updates)",
    pros: ["Includes 3x optical zoom and 50W wireless charging under ₹35k", "Ultra-fast 125W wired charging (100% in 18 min)", "Gorgeous vegan leather and lightweight curved build", "Clean Hello UI experience"],
    cons: ["4500mAh battery is average for heavy gamers", "Processor is tuned for efficiency rather than extreme benchmarks"]
  },
  {
    id: "realme-gt-6t",
    name: "Realme GT 6T 5G",
    brand: "Realme",
    tagline: "India's First Snapdragon 7+ Gen 3 with 120W SUPERVOOC & 5500mAh",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 30999,
    priceUSD: 375,
    ram: [8, 12],
    storage: [128, 256, 512],
    primaryTag: "gaming",
    specialBadges: ["SD 7+ Gen 3 (1.5M)", "6000 Nits LTPO", "120W SUPERVOOC"],
    processor: "Snapdragon 7+ Gen 3 (4nm)",
    antutuScore: 1480000,
    display: {
      size: "6.78 inch",
      type: "8T LTPO 1.5K AMOLED",
      refreshRate: "120Hz",
      resolution: "2780 x 1264",
      peakBrightness: "6000 nits"
    },
    camera: {
      rear: "50MP Sony LYT-600 (OIS) + 8MP Ultrawide",
      front: "32MP Sony IMX615",
      features: "Iceberg 9-layer vapor cooling, 4K 60fps video",
      rating: 8.8
    },
    battery: {
      capacity: 5500,
      chargingWatt: 120,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (3 Years OS Updates)",
    pros: ["Flagship performance at 1.48M Antutu", "Record 6000 nits display brightness", "120W charging fills 5500mAh in 28 mins", "Superb sustained gaming frame rates"],
    cons: ["No telephoto zoom lens", "Glossy mirror nano-strip on back attracts smudges"]
  },
  {
    id: "oneplus-nord-4",
    name: "OnePlus Nord 4 5G",
    brand: "OnePlus",
    tagline: "First 5G All-Metal Unibody with Snapdragon 7+ Gen 3 & 5500mAh",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    priceINR: 29999,
    priceUSD: 380,
    ram: [8, 12, 16],
    storage: [128, 256, 512],
    primaryTag: "all-rounder",
    specialBadges: ["All-Metal Unibody", "4 Yrs OS + 6 Yrs Security", "100W SUPERVOOC"],
    processor: "Snapdragon 7+ Gen 3 (4nm)",
    antutuScore: 1400000,
    display: {
      size: "6.74 inch",
      type: "1.5K Ultra Clear AMOLED",
      refreshRate: "120Hz",
      resolution: "2772 x 1240",
      peakBrightness: "2150 nits"
    },
    camera: {
      rear: "50MP Sony LYT-600 (OIS) + 8MP Ultrawide",
      front: "16MP",
      features: "AI Eraser 2.0, AI Best Face, 4K 60fps recording",
      rating: 8.8
    },
    battery: {
      capacity: 5500,
      chargingWatt: 100,
      wirelessCharging: false
    },
    os: "OxygenOS 14.1 on Android 14 (4 Years OS + 6 Years Security)",
    pros: ["Stunning retro full metal unibody build", "Longest software commitment in Nord series (4 yrs OS / 6 yrs Sec)", "Massive 5500mAh battery with 100W fast charge", "Smooth 1.5K display with thin bezels"],
    cons: ["Metal body gets warm under extreme gaming in hot weather", "No 3.5mm jack"]
  },
  {
    id: "poco-f6-5g",
    name: "POCO F6 5G",
    brand: "Xiaomi",
    tagline: "Snapdragon 8s Gen 3 Performance Beast with 90W TurboCharge",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 29999,
    priceUSD: 379,
    ram: [8, 12],
    storage: [256, 512],
    primaryTag: "gaming",
    specialBadges: ["SD 8s Gen 3", "LiquidCool 4.0", "90W TurboCharge"],
    processor: "Snapdragon 8s Gen 3 (4nm Flagship Tier)",
    antutuScore: 1550000,
    display: {
      size: "6.67 inch",
      type: "1.5K Flow AMOLED Dolby Vision",
      refreshRate: "120Hz",
      resolution: "2712 x 1220",
      peakBrightness: "2400 nits"
    },
    camera: {
      rear: "50MP Sony IMX882 (OIS) + 8MP Ultrawide",
      front: "20MP",
      features: "4K 60fps video, WildBoost 3.0 gaming engine, AON gestures",
      rating: 8.7
    },
    battery: {
      capacity: 5000,
      chargingWatt: 90,
      wirelessCharging: false
    },
    os: "Xiaomi HyperOS on Android 14 (3 Years OS Updates)",
    pros: ["Highest raw benchmark performance under ₹30,000", "Crisp 1.5K Dolby Vision AMOLED display", "90W fast charging (charger in box)", "Lightweight 179g body"],
    cons: ["Plastic frame and back build", "Average low-light camera performance"]
  },
  {
    id: "realme-12-pro-plus",
    name: "Realme 12 Pro+ 5G",
    brand: "Realme",
    tagline: "Luxury Watch Design with 64MP Periscope Telephoto (3x/120x Zoom)",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 29999,
    priceUSD: 360,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "camera",
    specialBadges: ["64MP Periscope 3x", "Ollivier Savéo Luxury Design", "67W Charge"],
    processor: "Snapdragon 7s Gen 2 (4nm)",
    antutuScore: 600000,
    display: {
      size: "6.7 inch",
      type: "Curved Vision AMOLED",
      refreshRate: "120Hz",
      resolution: "FHD+ (2412 x 1080)",
      peakBrightness: "950 nits"
    },
    camera: {
      rear: "50MP Sony IMX890 (OIS) + 64MP OmniVision Periscope 3x (OIS) + 8MP Ultrawide",
      front: "32MP Sony Selfie",
      features: "Cinematic Portrait by Claudio Miranda, 120x SuperZoom",
      rating: 9.3
    },
    battery: {
      capacity: 5000,
      chargingWatt: 67,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (2 Years OS Updates)",
    pros: ["Only phone in its price tier with 64MP periscope telephoto lens", "Luxury watch fluted bezel aesthetic with vegan leather", "Outstanding portrait and zoom photography", "Solid 5000mAh battery"],
    cons: ["Chipset performance is moderate for high fps gaming", "Display brightness under harsh direct sun could be higher"]
  },
  {
    id: "samsung-galaxy-a36",
    name: "Samsung Galaxy A36 5G",
    brand: "Samsung",
    tagline: "Snapdragon Chipset, Slim Vertical Camera Island & 6 Years OS Updates",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 29999,
    priceUSD: 340,
    ram: [8],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 6 Gen 3", "IP67 Waterproof", "6 Yrs OS Updates"],
    processor: "Qualcomm Snapdragon 6 Gen 3 (4nm)",
    antutuScore: 650000,
    display: {
      size: "6.64 inch",
      type: "Super AMOLED 120Hz Infinity-O",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1200 nits"
    },
    camera: {
      rear: "50MP Main (OIS) + 8MP Ultrawide + 5MP Macro",
      front: "12MP Center Punch-Hole AF",
      features: "Nightography, 4K video, Knox Vault Security, IP67 rating",
      rating: 8.9
    },
    battery: {
      capacity: 5000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 15, One UI 7.0 (6 Years OS & Security Updates)",
    pros: ["6 full years of major OS updates in sub-30k segment", "Snapdragon 4nm architecture efficiency", "Full IP67 dust & water resistance", "Thinner, modern unified vertical camera island design"],
    cons: ["25W charging rate"]
  },
  {
    id: "samsung-galaxy-a35",
    name: "Samsung Galaxy A35 5G",
    brand: "Samsung",
    tagline: "Key Island Design with Super AMOLED 120Hz & Knox Vault Security",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 27999,
    priceUSD: 330,
    ram: [8],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["IP67 Water Resistant", "Knox Vault", "4 OS Upgrades"],
    processor: "Exynos 1380 (5nm)",
    antutuScore: 600000,
    display: {
      size: "6.6 inch",
      type: "Super AMOLED 120Hz",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP Main (OIS) + 8MP Ultrawide + 5MP Macro",
      front: "13MP",
      features: "Nightography, 4K 30fps with VDIS stabilization, IP67 rating",
      rating: 8.7
    },
    battery: {
      capacity: 5000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security)",
    pros: ["IP67 water and dust resistance", "Premium glass back with Key Island frame", "4 Years of Android OS upgrades", "Great Super AMOLED display"],
    cons: ["25W charging speed, no charger in box", "Slightly thicker bezels"]
  },

  // =========================================================================
  // 4. MID-RANGE SWEET SPOT (₹20,000 - ₹30,000 / $240 - $360)
  // =========================================================================
  {
    id: "nothing-phone-2a-plus",
    name: "Nothing Phone (2a) Plus",
    brand: "Nothing",
    tagline: "Iconic Glyph Interface, Clean Nothing OS & Dual 50MP Cameras",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 27999,
    priceUSD: 399,
    ram: [8, 12],
    storage: [256],
    primaryTag: "clean-ui",
    specialBadges: ["Glyph Matrix Interface", "Nothing OS 2.6", "Triple 50MP Cameras"],
    processor: "MediaTek Dimensity 7350 Pro 5G (4nm)",
    antutuScore: 805000,
    display: {
      size: "6.7 inch",
      type: "Flexible AMOLED 10-bit",
      refreshRate: "120Hz",
      resolution: "FHD+ (2412 x 1080)",
      peakBrightness: "1300 nits"
    },
    camera: {
      rear: "50MP Samsung GN9 (OIS) + 50MP Samsung JN1 Ultrawide",
      front: "50MP 4K Selfie Camera",
      features: "Glyph light timer, TrueLens Engine 2.0, 4K video all sensors",
      rating: 8.9
    },
    battery: {
      capacity: 5000,
      chargingWatt: 50,
      wirelessCharging: false
    },
    os: "Nothing OS 2.6 on Android 14 (3 Years OS + 4 Years Security)",
    pros: ["Zero bloatware, ultra-smooth Nothing OS aesthetic", "Unique transparent back with interactive Glyph lighting", "50MP selfie camera with 4K recording", "Balanced battery life with 5000mAh"],
    cons: ["No charger in the box", "Plastic back panel is prone to micro-scratches"]
  },
  {
    id: "oneplus-nord-ce-4",
    name: "OnePlus Nord CE 4 5G",
    brand: "OnePlus",
    tagline: "Snapdragon 7 Gen 3 with 100W SUPERVOOC & 5500mAh Endurance",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    priceINR: 24999,
    priceUSD: 299,
    ram: [8],
    storage: [128, 256],
    primaryTag: "battery",
    specialBadges: ["100W SUPERVOOC", "5500mAh Battery", "Snapdragon 7 Gen 3"],
    processor: "Snapdragon 7 Gen 3 (4nm)",
    antutuScore: 820000,
    display: {
      size: "6.7 inch",
      type: "Fluid AMOLED 10-bit",
      refreshRate: "120Hz",
      resolution: "FHD+ (2412 x 1080)",
      peakBrightness: "1100 nits"
    },
    camera: {
      rear: "50MP Sony LYT-600 (OIS) + 8MP Ultrawide",
      front: "16MP",
      features: "RAW HDR algorithm, Aqua Touch technology, 4K 30fps",
      rating: 8.6
    },
    battery: {
      capacity: 5500,
      chargingWatt: 100,
      wirelessCharging: false
    },
    os: "OxygenOS 14 on Android 14 (2 Years OS + 3 Years Security)",
    pros: ["100W charging fills massive 5500mAh battery in ~29 min", "Snapdragon 7 Gen 3 delivers very smooth daily & gaming experience", "MicroSD card slot supported (hybrid)", "Aqua Touch display works with wet hands"],
    cons: ["Only 2 years of OS updates", "No alert slider"]
  },
  {
    id: "infinix-gt-20-pro",
    name: "Infinix GT 20 Pro 5G",
    brand: "Infinix",
    tagline: "Dedicated Pixelworks Gaming Display Chip with 144Hz AMOLED & Mecha Design",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 24999,
    priceUSD: 300,
    ram: [8, 12],
    storage: [256],
    primaryTag: "gaming",
    specialBadges: ["Pixelworks X5 Turbo", "144Hz Frameless AMOLED", "Mecha RGB LED"],
    processor: "MediaTek Dimensity 8200 Ultimate (4nm)",
    antutuScore: 950000,
    display: {
      size: "6.78 inch",
      type: "144Hz Bezel-less AMOLED",
      refreshRate: "144Hz",
      resolution: "FHD+ (2436 x 1080)",
      peakBrightness: "1300 nits"
    },
    camera: {
      rear: "108MP Samsung HM6 (OIS) + 2MP Macro + 2MP Depth",
      front: "32MP with Dual Flash",
      features: "120FPS gaming support via MEMC, RGB Cyber Mecha Loop interface",
      rating: 8.4
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "XOS 14 for GT on Android 14 (Clean Gamer UI with 2 OS Updates)",
    pros: ["Dedicated gaming display processor supporting 120fps in BGMI/PUBG", "Interactive Mecha RGB lights on back", "144Hz borderless AMOLED screen", "Clean gaming OS with zero bloat"],
    cons: ["No ultrawide camera lens", "45W charging is moderate"]
  },
  {
    id: "iqoo-z9s-pro",
    name: "iQOO Z9s Pro 5G",
    brand: "iQOO",
    tagline: "Snapdragon 7 Gen 3 with 5500mAh Slim Body & 3D Curved 120Hz Screen",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 24999,
    priceUSD: 300,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 7 Gen 3", "4500 Nits Brightness", "Sony IMX882 OIS"],
    processor: "Snapdragon 7 Gen 3 (4nm)",
    antutuScore: 820000,
    display: {
      size: "6.77 inch",
      type: "3D Curved 120Hz AMOLED",
      refreshRate: "120Hz",
      resolution: "FHD+ (2392 x 1080)",
      peakBrightness: "4500 nits"
    },
    camera: {
      rear: "50MP Sony IMX882 (OIS) + 8MP Ultrawide",
      front: "16MP",
      features: "AI Photo Enhance, AI Erase, 4K video recording",
      rating: 8.7
    },
    battery: {
      capacity: 5500,
      chargingWatt: 80,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (2 Years OS Updates)",
    pros: ["Brilliant 4500 nits curved AMOLED screen", "Fast 80W FlashCharge filling 5500mAh quickly", "IP64 dust and splash resistant", "Very capable Sony IMX882 camera"],
    cons: ["Only 2 years of OS upgrades"]
  },
  {
    id: "poco-x6-pro",
    name: "POCO X6 Pro 5G",
    brand: "Xiaomi",
    tagline: "Dimensity 8300-Ultra Benchmark Crusher with 1.5K 120Hz AMOLED",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 23999,
    priceUSD: 289,
    ram: [8, 12],
    storage: [256, 512],
    primaryTag: "gaming",
    specialBadges: ["Dimensity 8300-Ultra (1.4M)", "1.5K Flow AMOLED", "67W Turbo Charge"],
    processor: "MediaTek Dimensity 8300-Ultra (4nm)",
    antutuScore: 1400000,
    display: {
      size: "6.67 inch",
      type: "1.5K Flow AMOLED 68B Colors",
      refreshRate: "120Hz",
      resolution: "2712 x 1220",
      peakBrightness: "1800 nits"
    },
    camera: {
      rear: "64MP (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "16MP",
      features: "4K 30fps with OIS/EIS, WildBoost 2.0 gaming optimization",
      rating: 8.5
    },
    battery: {
      capacity: 5000,
      chargingWatt: 67,
      wirelessCharging: false
    },
    os: "Xiaomi HyperOS on Android 14 (3 Years OS Updates)",
    pros: ["Insane 1.4 Million Antutu score for under ₹24,000", "Vivid 1.5K AMOLED with ultra-slim bezels", "67W fast charger in box", "UFS 4.0 fast storage"],
    cons: ["Glossy plastic back in non-yellow versions", "Cameras are good in daylight but standard in low light"]
  },
  {
    id: "redmi-note-13-pro",
    name: "Xiaomi Redmi Note 13 Pro 5G",
    brand: "Xiaomi",
    tagline: "200MP OIS Camera with 1.5K AMOLED & 67W Turbo Charge",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 23999,
    priceUSD: 290,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "camera",
    specialBadges: ["200MP OIS Camera", "1.5K CrystalRes Screen", "Gorilla Glass Victus"],
    processor: "Snapdragon 7s Gen 2 (4nm)",
    antutuScore: 615000,
    display: {
      size: "6.67 inch",
      type: "1.5K AMOLED 12-bit",
      refreshRate: "120Hz",
      resolution: "2712 x 1220",
      peakBrightness: "1800 nits"
    },
    camera: {
      rear: "200MP Samsung ISOCELL HP3 (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "16MP",
      features: "4x In-Sensor Lossless Zoom, FilmCamera filters, 4K recording",
      rating: 8.9
    },
    battery: {
      capacity: 5100,
      chargingWatt: 67,
      wirelessCharging: false
    },
    os: "Xiaomi HyperOS on Android 14 (3 Years OS Updates)",
    pros: ["Detailed 200MP photos with impressive 4x lossless crop", "Super sharp 1.5K AMOLED display with ultra-thin bezels", "Gorilla Glass Victus protection and IP54 splash resistance", "67W fast charger included in box"],
    cons: ["Secondary cameras (8MP + 2MP) are standard", "Heavy gaming at highest settings will warm up"]
  },
  {
    id: "nothing-phone-2a",
    name: "Nothing Phone (2a)",
    brand: "Nothing",
    tagline: "Dual 50MP Cameras, Iconic Glyph Design & Clean Nothing OS 2.5",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 23999,
    priceUSD: 289,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "clean-ui",
    specialBadges: ["Glyph Interface", "Nothing OS", "Dual 50MP"],
    processor: "MediaTek Dimensity 7200 Pro (4nm)",
    antutuScore: 710000,
    display: {
      size: "6.7 inch",
      type: "Flexible AMOLED 10-bit",
      refreshRate: "120Hz",
      resolution: "FHD+ (2412 x 1080)",
      peakBrightness: "1300 nits"
    },
    camera: {
      rear: "50MP Samsung GN9 (OIS) + 50MP Samsung JN1 Ultrawide",
      front: "32MP Selfie",
      features: "TrueLens Engine, Ultra XDR, 4K video recording",
      rating: 8.8
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Nothing OS 2.5 on Android 14 (3 Years OS + 4 Years Security)",
    pros: ["Cleanest bloat-free Android experience under ₹25k", "Dual 50MP rear cameras (both main and ultrawide)", "Symmetrical slim screen bezels (2.1mm)", "Distinctive transparent Glyph design"],
    cons: ["No charger in the box", "Plastic back prone to fine scratches"]
  },
  {
    id: "motorola-edge-50-fusion",
    name: "Motorola Edge 50 Fusion 5G",
    brand: "Motorola",
    tagline: "Sony LYT-700C OIS Camera, IP68 Waterproof & 144Hz 3D Curved Screen",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 22999,
    priceUSD: 285,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["IP68 Waterproof", "Sony LYT-700C", "144Hz Curved pOLED"],
    processor: "Snapdragon 7s Gen 2 (4nm)",
    antutuScore: 610000,
    display: {
      size: "6.7 inch",
      type: "Endless Edge pOLED",
      refreshRate: "144Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "1600 nits"
    },
    camera: {
      rear: "50MP Sony LYT-700C (OIS) + 13MP Ultrawide/Macro",
      front: "32MP Quad Pixel",
      features: "All-Pixel Focus OIS, 4K recording front & rear, Moto Gesture",
      rating: 8.9
    },
    battery: {
      capacity: 5000,
      chargingWatt: 68,
      wirelessCharging: false
    },
    os: "Hello UI on Android 14 (3 Years OS Updates)",
    pros: ["Full IP68 waterproof underwater rating under ₹25,000", "Top notch Sony LYT-700C primary camera with OIS", "Clean bloat-free Hello UI", "Fast 68W charger included"],
    cons: ["Snapdragon 7s Gen 2 is average for heavy esports gaming", "Curved glass screen protectors can be tricky to find"]
  },
  {
    id: "samsung-galaxy-a25",
    name: "Samsung Galaxy A25 5G",
    brand: "Samsung",
    tagline: "50MP OIS Camera with 120Hz Super AMOLED & Stereo Speakers",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 21999,
    priceUSD: 260,
    ram: [8],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["50MP OIS Camera", "120Hz Super AMOLED", "4 OS Upgrades"],
    processor: "Exynos 1280 (5nm 5G)",
    antutuScore: 480000,
    display: {
      size: "6.5 inch",
      type: "Super AMOLED 120Hz 1000nits",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP Main (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "13MP",
      features: "VDIS optical video stabilization, 4K recording, Stereo speakers",
      rating: 8.6
    },
    battery: {
      capacity: 5000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security)",
    pros: ["120Hz Super AMOLED display under ₹22k", "50MP camera with true Optical Image Stabilization", "Stereo speakers with Dolby Atmos", "Guaranteed 4 major OS updates"],
    cons: ["Waterdrop notch display design", "25W charging speed"]
  },
  {
    id: "samsung-galaxy-f55",
    name: "Samsung Galaxy F55 5G",
    brand: "Samsung",
    tagline: "Vegan Leather Saddle Stitched Design with 50MP OIS & 45W Fast Charging",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 20999,
    priceUSD: 250,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "camera",
    specialBadges: ["Vegan Leather Stitch", "50MP Front Selfie", "45W Fast Charge"],
    processor: "Qualcomm Snapdragon 7 Gen 1 (4nm)",
    antutuScore: 680000,
    display: {
      size: "6.7 inch",
      type: "Super AMOLED+ 120Hz",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "50MP High-Res Selfie",
      features: "Dual Recording, Nightography, 4K 30fps front & back, 4 OS upgrades",
      rating: 8.8
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security)",
    pros: ["Classiest vegan leather back with saddle stitching", "50MP high-res front camera for detailed selfies & 4K video", "Fast 45W charging in ultra-slim 7.8mm body", "Snapdragon 7 Gen 1 efficiency"],
    cons: ["No charger in the box", "Single speaker"]
  },
  {
    id: "samsung-galaxy-m55s",
    name: "Samsung Galaxy M55s 5G",
    brand: "Samsung",
    tagline: "Fusion Design with 50MP OIS, 50MP Selfie & 45W Charging at ₹19,999",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 19999,
    priceUSD: 240,
    ram: [8],
    storage: [128, 256],
    primaryTag: "camera",
    specialBadges: ["50MP Selfie Camera", "45W Fast Charge", "7.8mm Slim Super AMOLED+"],
    processor: "Qualcomm Snapdragon 7 Gen 1 (4nm)",
    antutuScore: 680000,
    display: {
      size: "6.7 inch",
      type: "Super AMOLED+ 120Hz",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "50MP 4K Selfie Camera",
      features: "Dual Recording, Super Steady OIS, Knox Security",
      rating: 8.7
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS Updates)",
    pros: ["50MP selfie camera + 50MP OIS rear camera under ₹20k", "Super AMOLED+ 120Hz large 6.7\" screen", "Fast 45W charging support in an ultra-slim 7.8mm chassis", "4 Major Android OS upgrades"],
    cons: ["No charger bundled in box"]
  },
  {
    id: "vivo-t3-5g",
    name: "Vivo T3 5G",
    brand: "Vivo",
    tagline: "Fast Dimensity 7200 Chip & Sony OIS Camera with 120Hz AMOLED",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80",
    priceINR: 19999,
    priceUSD: 240,
    ram: [8],
    storage: [128, 256],
    primaryTag: "gaming",
    specialBadges: ["Dimensity 7200", "Sony IMX882 OIS", "Dual Stereo Speakers"],
    processor: "MediaTek Dimensity 7200 (4nm)",
    antutuScore: 730000,
    display: {
      size: "6.67 inch",
      type: "120Hz AMOLED Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "1800 nits"
    },
    camera: {
      rear: "50MP Sony IMX882 (OIS) + 2MP Bokeh",
      front: "16MP",
      features: "4K 30fps video, Motion Deblur, Super Night Mode",
      rating: 8.5
    },
    battery: {
      capacity: 5000,
      chargingWatt: 44,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (2 Years OS Updates)",
    pros: ["Class-leading 730k Antutu gaming benchmark under ₹20k", "Optical image stabilization on Sony sensor", "Dual stereo speakers with Hi-Res audio", "Bright 1800 nits display"],
    cons: ["No ultrawide camera lens", "Some bloatware apps on first boot"]
  },
  {
    id: "iqoo-z9-5g",
    name: "iQOO Z9 5G",
    brand: "iQOO",
    tagline: "Dimensity 7200 Speed King with Sony OIS Camera under ₹20k",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 19999,
    priceUSD: 240,
    ram: [8],
    storage: [128, 256],
    primaryTag: "gaming",
    specialBadges: ["Dimensity 7200 (730K)", "Sony IMX882 OIS", "Dual Stereo Speakers"],
    processor: "MediaTek Dimensity 7200 (4nm)",
    antutuScore: 730000,
    display: {
      size: "6.67 inch",
      type: "120Hz AMOLED Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "1800 nits"
    },
    camera: {
      rear: "50MP Sony IMX882 (OIS) + 2MP Bokeh",
      front: "16MP",
      features: "4K 30fps video, Motion Deblur, Super Night Mode",
      rating: 8.5
    },
    battery: {
      capacity: 5000,
      chargingWatt: 44,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (2 Years OS Updates)",
    pros: ["Highest benchmark gaming performance in the sub-20k segment", "Solid Sony IMX882 primary camera with optical image stabilization", "Bright 1800 nits 120Hz AMOLED panel", "Dual stereo speakers with Hi-Res Audio"],
    cons: ["No ultrawide camera", "Preloaded apps need cleanup"]
  },

  // =========================================================================
  // 5. BUDGET HEROES (₹15,000 - ₹20,000 / $180 - $240)
  // =========================================================================
  {
    id: "realme-narzo-70-pro",
    name: "Realme Narzo 70 Pro 5G",
    brand: "Realme",
    tagline: "Flagship Sony IMX890 OIS Camera & Air Gestures under ₹19k",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 18999,
    priceUSD: 229,
    ram: [8],
    storage: [128, 256],
    primaryTag: "camera",
    specialBadges: ["Sony IMX890 Flagship OIS", "Air Gestures Control", "67W SUPERVOOC"],
    processor: "MediaTek Dimensity 7050 (6nm)",
    antutuScore: 580000,
    display: {
      size: "6.67 inch",
      type: "120Hz Ultra Smooth AMOLED",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "50MP Sony IMX890 (OIS, 1/1.56\") + 8MP Ultrawide + 2MP Macro",
      front: "16MP",
      features: "Air Gesture control, Mastershot algorithm, 4K 30fps",
      rating: 8.8
    },
    battery: {
      capacity: 5000,
      chargingWatt: 67,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (65% less bloatware)",
    pros: ["Largest sensor (Sony IMX890) in the sub-20k segment", "Super bright 2000 nits AMOLED panel", "Air gestures for touchless control", "Glass back premium finish"],
    cons: ["Dimensity 7050 is a rebrand of Dimensity 1080", "Secondary cameras are average"]
  },
  {
    id: "oneplus-nord-ce-4-lite",
    name: "OnePlus Nord CE 4 Lite 5G",
    brand: "OnePlus",
    tagline: "Sony LYT-600 OIS Camera with 5500mAh Battery & 80W Charging",
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    priceINR: 17999,
    priceUSD: 215,
    ram: [8],
    storage: [128, 256],
    primaryTag: "battery",
    specialBadges: ["5500mAh Battery", "Sony LYT-600 OIS", "80W SUPERVOOC"],
    processor: "Snapdragon 695 5G (6nm)",
    antutuScore: 460000,
    display: {
      size: "6.67 inch",
      type: "120Hz AMOLED 2100nits",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "2100 nits"
    },
    camera: {
      rear: "50MP Sony LYT-600 (OIS) + 2MP Depth",
      front: "16MP",
      features: "Aqua Touch display, Dual Stereo speakers (300% volume boost)",
      rating: 8.3
    },
    battery: {
      capacity: 5500,
      chargingWatt: 80,
      wirelessCharging: false
    },
    os: "OxygenOS 14 on Android 14 (2 Years OS + 3 Years Security)",
    pros: ["Super bright 2100 nits AMOLED display", "Large 5500mAh battery with fast 80W charging", "Sony LYT-600 sensor with OIS", "Clean OxygenOS 14 UI"],
    cons: ["Older Snapdragon 695 chipset", "No ultrawide camera"]
  },
  {
    id: "samsung-galaxy-m35",
    name: "Samsung Galaxy M35 5G",
    brand: "Samsung",
    tagline: "Monster 6000mAh Battery with Super AMOLED 120Hz & Vapor Cooling",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 17999,
    priceUSD: 215,
    ram: [6, 8],
    storage: [128, 256],
    primaryTag: "battery",
    specialBadges: ["6000mAh Battery", "Vapor Chamber Cooling", "4 Yrs OS Updates"],
    processor: "Exynos 1380 (5nm)",
    antutuScore: 590000,
    display: {
      size: "6.6 inch",
      type: "Super AMOLED 120Hz",
      refreshRate: "120Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP (OIS) + 8MP Ultrawide + 2MP Macro",
      front: "13MP",
      features: "Nightography, Monster Shot, 4K video recording",
      rating: 8.3
    },
    battery: {
      capacity: 6000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security)",
    pros: ["Massive 6000mAh battery lasts easily 2 full days", "4 Major Android OS upgrades promised", "Vapor chamber cooling added for sustained performance", "Vibrant Super AMOLED 120Hz panel"],
    cons: ["No charger bundled in box", "Slightly bulky 222g phone due to huge battery"]
  },
  {
    id: "motorola-g85",
    name: "Motorola G85 5G",
    brand: "Motorola",
    tagline: "Segment-First 3D Curved 120Hz pOLED with 50MP Sony LYT-600 OIS",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 17999,
    priceUSD: 220,
    ram: [8, 12],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["3D Curved pOLED", "Sony LYT-600 OIS", "Vegan Leather Finish"],
    processor: "Snapdragon 6s Gen 3 (6nm)",
    antutuScore: 480000,
    display: {
      size: "6.67 inch",
      type: "3D Curved 10-bit pOLED",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "1600 nits"
    },
    camera: {
      rear: "50MP Sony LYT-600 (OIS) + 8MP Ultrawide/Macro",
      front: "32MP Selfie",
      features: "Smart Connect, Moto Gestures, Dolby Atmos Stereo Speakers",
      rating: 8.5
    },
    battery: {
      capacity: 5000,
      chargingWatt: 33,
      wirelessCharging: false
    },
    os: "Hello UI on Android 14 (2 Years OS + 3 Years Security)",
    pros: ["Flagship-style 3D curved screen under ₹18k", "High-grade Sony LYT-600 sensor with OIS", "Very lightweight (173g) with vegan leather option", "Stereo speakers with Dolby Atmos"],
    cons: ["Snapdragon 6s Gen 3 is an incremental revision of SD 695", "33W charging is decent but not class-leading"]
  },
  {
    id: "realme-narzo-70-turbo",
    name: "Realme Narzo 70 Turbo 5G",
    brand: "Realme",
    tagline: "Motorsport Design with Dimensity 7300 Energy & 90FPS Gaming",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 16999,
    priceUSD: 205,
    ram: [6, 8, 12],
    storage: [128, 256],
    primaryTag: "gaming",
    specialBadges: ["Dimensity 7300 Energy", "90 FPS Gaming", "Motorsport Yellow"],
    processor: "MediaTek Dimensity 7300 Energy (4nm)",
    antutuScore: 750000,
    display: {
      size: "6.67 inch",
      type: "120Hz OLED Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "50MP AI Main + 2MP Portrait",
      front: "16MP",
      features: "Stainless Steel VC Cooling (6050mm²), 4K 30fps video",
      rating: 8.4
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (2 Years OS Updates)",
    pros: ["Highest benchmark (750k Antutu) in sub-17k segment", "90 FPS support in major battle royale games", "Striking GT motorsport racing aesthetic", "Vibrant 2000 nits OLED panel"],
    cons: ["No ultrawide camera lens"]
  },
  {
    id: "cmf-phone-1",
    name: "CMF Phone 1 by Nothing",
    brand: "Nothing",
    tagline: "Modular Design with Swappable Back Covers & Clean Nothing OS",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    priceINR: 15999,
    priceUSD: 199,
    ram: [6, 8],
    storage: [128],
    primaryTag: "clean-ui",
    specialBadges: ["Modular Back Cover", "Dimensity 7300", "Zero Bloatware OS"],
    processor: "MediaTek Dimensity 7300 5G (4nm)",
    antutuScore: 660000,
    display: {
      size: "6.67 inch",
      type: "Super AMOLED LTPS",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "50MP Sony Custom Sensor + 2MP Portrait",
      front: "16MP",
      features: "TrueLens Engine 2.0, Ultra XDR, 4K 30fps video",
      rating: 8.4
    },
    battery: {
      capacity: 5000,
      chargingWatt: 33,
      wirelessCharging: false
    },
    os: "Nothing OS 2.6 on Android 14 (2 Years OS + 3 Years Security)",
    pros: ["Best software experience under ₹16,000 with zero spam ads", "Swappable colorful back cases and accessory ecosystem (stand, lanyard)", "Super bright 2000 nits 120Hz AMOLED panel", "Powerful Dimensity 7300 4nm chip"],
    cons: ["No ultrawide camera lens", "No charger in the box", "Single speaker"]
  },
  {
    id: "realme-p1-5g",
    name: "Realme P1 5G",
    brand: "Realme",
    tagline: "Dimensity 7050 5G with 120Hz AMOLED & 45W Fast Charging",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 14999,
    priceUSD: 180,
    ram: [6, 8],
    storage: [128, 256],
    primaryTag: "all-rounder",
    specialBadges: ["Dimensity 7050", "120Hz AMOLED", "45W Fast Charge"],
    processor: "MediaTek Dimensity 7050 (6nm)",
    antutuScore: 600000,
    display: {
      size: "6.67 inch",
      type: "120Hz AMOLED Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "2000 nits"
    },
    camera: {
      rear: "50MP AI Main + 2MP B&W",
      front: "16MP",
      features: "Rainwater Smart Touch, 4K video recording, Dual Stereo Speakers",
      rating: 8.3
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (2 Years OS Updates)",
    pros: ["120Hz AMOLED display under ₹15,000", "Capable 600k Antutu processor for casual gaming", "45W fast charger in the box", "Dual stereo speakers with Hi-Res audio"],
    cons: ["No ultrawide camera", "Preloaded apps"]
  },

  {
    id: "samsung-galaxy-a16",
    name: "Samsung Galaxy A16 5G",
    brand: "Samsung",
    tagline: "Unprecedented 6 Years of OS Updates in Budget Segment with 90Hz Super AMOLED",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 15499,
    priceUSD: 185,
    ram: [6, 8],
    storage: [128, 256],
    primaryTag: "clean-ui",
    specialBadges: ["6 Yrs OS Updates", "6.7\" Super AMOLED", "IP54 Dust & Splash"],
    processor: "MediaTek Dimensity 6300 (6nm)",
    antutuScore: 430000,
    display: {
      size: "6.7 inch",
      type: "Super AMOLED 90Hz",
      refreshRate: "90Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "800 nits"
    },
    camera: {
      rear: "50MP Main + 5MP Ultrawide + 2MP Macro",
      front: "13MP",
      features: "Knox Vault, IP54 dust and splash resistant, 4K video playback",
      rating: 8.4
    },
    battery: {
      capacity: 5000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (Guaranteed 6 Years OS & Security Updates)",
    pros: ["First budget smartphone ever to offer 6 full years of Android OS updates", "Large 6.7\" Super AMOLED display", "IP54 splash protection", "Dedicated ultrawide lens in budget bracket"],
    cons: ["Waterdrop notch camera design", "No charger in the box"]
  },

  // =========================================================================
  // 6. ENTRY 5G & ULTRA BUDGET (₹6,000 - ₹15,000 / $80 - $180)
  // =========================================================================
  {
    id: "vivo-t3x-5g",
    name: "Vivo T3x 5G",
    brand: "Vivo",
    tagline: "6000mAh Monster Battery with Snapdragon 6 Gen 1 & Dual Speakers",
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=600&auto=format&fit=crop&q=80",
    priceINR: 13499,
    priceUSD: 165,
    ram: [4, 6, 8],
    storage: [128],
    primaryTag: "battery",
    specialBadges: ["6000mAh Battery", "Snapdragon 6 Gen 1 (560K)", "44W FlashCharge"],
    processor: "Snapdragon 6 Gen 1 (4nm)",
    antutuScore: 560000,
    display: {
      size: "6.72 inch",
      type: "120Hz FHD+ Ultra Bright Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2408 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP AI Main + 2MP Bokeh",
      front: "8MP",
      features: "4K video recording, 300% Audio volume booster, Super Night Mode",
      rating: 8.2
    },
    battery: {
      capacity: 6000,
      chargingWatt: 44,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (2 Years OS Updates)",
    pros: ["Massive 6000mAh battery with 44W fast charging in box", "4nm Snapdragon 6 Gen 1 efficiency", "300% audio volume stereo speakers", "4K video recording capability"],
    cons: ["IPS LCD panel instead of AMOLED", "Waterdrop notch selfie"]
  },
  {
    id: "iqoo-z9x-5g",
    name: "iQOO Z9x 5G",
    brand: "iQOO",
    tagline: "6000mAh Battery & Snapdragon 6 Gen 1 with 44W FlashCharge",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&auto=format&fit=crop&q=80",
    priceINR: 12999,
    priceUSD: 155,
    ram: [4, 6, 8],
    storage: [128],
    primaryTag: "battery",
    specialBadges: ["6000mAh Battery", "Snapdragon 6 Gen 1", "44W FlashCharge"],
    processor: "Snapdragon 6 Gen 1 (4nm)",
    antutuScore: 560000,
    display: {
      size: "6.72 inch",
      type: "120Hz Ultra Bright FHD+ LCD",
      refreshRate: "120Hz",
      resolution: "FHD+ (2408 x 1080)",
      peakBrightness: "1000 nits"
    },
    camera: {
      rear: "50MP AI Main + 2MP Bokeh",
      front: "8MP",
      features: "4K video recording, Super Night Mode, 300% Audio Booster",
      rating: 8.2
    },
    battery: {
      capacity: 6000,
      chargingWatt: 44,
      wirelessCharging: false
    },
    os: "Funtouch OS 14 on Android 14 (2 Years OS Updates)",
    pros: ["Highest performance Snapdragon 6 Gen 1 under ₹13k", "Large 6000mAh battery with fast 44W charger in box", "4K video recording supported", "Stereo speakers with 300% audio boost"],
    cons: ["LCD screen rather than AMOLED", "No ultrawide camera"]
  },
  {
    id: "poco-m6-plus-5g",
    name: "POCO M6 Plus 5G",
    brand: "Xiaomi",
    tagline: "108MP Dual Camera with Snapdragon 4 Gen 2 AE & Dual Glass Body",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 12999,
    priceUSD: 155,
    ram: [6, 8],
    storage: [128],
    primaryTag: "performance",
    specialBadges: ["108MP 3x In-Sensor Zoom", "Dual Glass Back", "Snapdragon 4 Gen 2 AE"],
    processor: "Snapdragon 4 Gen 2 Accelerated Edition (4nm)",
    antutuScore: 450000,
    display: {
      size: "6.79 inch",
      type: "FHD+ 120Hz AdaptiveSync",
      refreshRate: "120Hz",
      resolution: "FHD+ (2460 x 1080)",
      peakBrightness: "550 nits"
    },
    camera: {
      rear: "108MP Samsung ISOCELL HM6 (3x Zoom) + 2MP Macro",
      front: "13MP",
      features: "3x In-sensor lossless zoom, Night mode, 1080p 30fps",
      rating: 8.1
    },
    battery: {
      capacity: 5030,
      chargingWatt: 33,
      wirelessCharging: false
    },
    os: "Xiaomi HyperOS on Android 14 (2 Years OS Updates)",
    pros: ["Double-sided premium glass design under ₹13k", "High resolution 108MP camera with 3x sensor zoom", "Efficient 4nm Snapdragon 4 Gen 2 processor", "33W fast charger in the box"],
    cons: ["LCD display panel instead of AMOLED", "Single bottom firing speaker"]
  },
  {
    id: "samsung-galaxy-f15",
    name: "Samsung Galaxy F15 5G",
    brand: "Samsung",
    tagline: "6000mAh Jumbo Battery with Super AMOLED & 4 OS Upgrades",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 12499,
    priceUSD: 150,
    ram: [4, 6, 8],
    storage: [128],
    primaryTag: "battery",
    specialBadges: ["Super AMOLED 90Hz", "6000mAh Battery", "4 Gen OS Upgrades"],
    processor: "MediaTek Dimensity 6100+ (6nm)",
    antutuScore: 410000,
    display: {
      size: "6.5 inch",
      type: "Super AMOLED Infinity-U",
      refreshRate: "90Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "800 nits"
    },
    camera: {
      rear: "50MP Main + 5MP Ultrawide + 2MP Macro",
      front: "13MP",
      features: "Voice Focus, 10x digital zoom, FHD 30fps",
      rating: 8.0
    },
    battery: {
      capacity: 6000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security Updates)",
    pros: ["Super AMOLED display at just ₹12,499", "Enormous 6000mAh battery lasting up to 2.5 days", "Unrivaled 4 OS updates promise in budget tier", "Has an ultrawide camera (rare in this tier)"],
    cons: ["No charger in the retail box", "Waterdrop notch design with thicker chin"]
  },
  {
    id: "samsung-galaxy-m15",
    name: "Samsung Galaxy M15 5G",
    brand: "Samsung",
    tagline: "6000mAh Monster Battery with 90Hz Super AMOLED & Voice Focus",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 11999,
    priceUSD: 145,
    ram: [4, 6, 8],
    storage: [128],
    primaryTag: "battery",
    specialBadges: ["6000mAh Battery", "Super AMOLED 90Hz", "4 OS Upgrades"],
    processor: "MediaTek Dimensity 6100+ 5G (6nm)",
    antutuScore: 410000,
    display: {
      size: "6.5 inch",
      type: "Super AMOLED 90Hz",
      refreshRate: "90Hz",
      resolution: "FHD+ (2340 x 1080)",
      peakBrightness: "800 nits"
    },
    camera: {
      rear: "50MP Main + 5MP Ultrawide + 2MP Macro",
      front: "13MP",
      features: "Voice Focus noise cancellation, Knox Vault, 4 Major OS Upgrades",
      rating: 8.0
    },
    battery: {
      capacity: 6000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI 6.1 (4 Years OS + 5 Years Security)",
    pros: ["Super AMOLED display at under ₹12,000", "Huge 6000mAh battery lasting 2+ days", "4 Major Android OS upgrades guaranteed", "Knox security suite integrated"],
    cons: ["No charger inside the box", "Bezels are thicker with waterdrop notch"]
  },
  {
    id: "realme-narzo-70x",
    name: "Realme Narzo 70x 5G",
    brand: "Realme",
    tagline: "45W Fast Charge with 120Hz Display & Dimensity 6100+ 5G",
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    priceINR: 11999,
    priceUSD: 145,
    ram: [4, 6, 8],
    storage: [128],
    primaryTag: "battery",
    specialBadges: ["45W Fast Charging", "IP54 Dust & Water", "120Hz Ultra Smooth"],
    processor: "MediaTek Dimensity 6100+ (6nm)",
    antutuScore: 420000,
    display: {
      size: "6.72 inch",
      type: "FHD+ 120Hz Display",
      refreshRate: "120Hz",
      resolution: "FHD+ (2400 x 1080)",
      peakBrightness: "950 nits"
    },
    camera: {
      rear: "50MP AI Main + 2MP Depth",
      front: "8MP",
      features: "Street Photography Mode, Super Nightscape",
      rating: 7.9
    },
    battery: {
      capacity: 5000,
      chargingWatt: 45,
      wirelessCharging: false
    },
    os: "Realme UI 5.0 on Android 14 (2 Years OS Updates)",
    pros: ["Fastest 45W charging in the sub-12k bracket", "Smooth 120Hz FHD+ display", "IP54 water/dust resistance and Rainwater smart touch", "Dual stereo speakers"],
    cons: ["LCD panel instead of AMOLED", "Secondary camera is a basic depth sensor"]
  },
  {
    id: "motorola-g45-5g",
    name: "Motorola G45 5G",
    brand: "Motorola",
    tagline: "Snapdragon 6s Gen 3 5G with Vegan Leather & 120Hz Display under ₹11k",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 10999,
    priceUSD: 130,
    ram: [4, 8],
    storage: [128],
    primaryTag: "all-rounder",
    specialBadges: ["Snapdragon 6s Gen 3", "Vegan Leather Finish", "13 5G Bands"],
    processor: "Snapdragon 6s Gen 3 (6nm 5G)",
    antutuScore: 460000,
    display: {
      size: "6.5 inch",
      type: "120Hz IPS LCD with Gorilla Glass 3",
      refreshRate: "120Hz",
      resolution: "HD+ (1600 x 720)",
      peakBrightness: "500 nits"
    },
    camera: {
      rear: "50MP Quad Pixel AI + 2MP Macro",
      front: "16MP",
      features: "Dolby Atmos stereo speakers, Moto Gestures, Clean Hello UI",
      rating: 7.9
    },
    battery: {
      capacity: 5000,
      chargingWatt: 18,
      wirelessCharging: false
    },
    os: "Hello UI on Android 14 (Clean Bloat-free)",
    pros: ["Premium vegan leather design under ₹11k", "Powerful Snapdragon 6s Gen 3 5G chip", "Clean bloat-free Android 14 experience", "Stereo speakers with Dolby Atmos"],
    cons: ["HD+ display resolution"]
  },
  {
    id: "redmi-13c-5g",
    name: "Xiaomi Redmi 13C 5G",
    brand: "Xiaomi",
    tagline: "Most Affordable 5G Phone with Dimensity 6100+ & Star Trail Design",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 10499,
    priceUSD: 125,
    ram: [4, 6, 8],
    storage: [128, 256],
    primaryTag: "performance",
    specialBadges: ["5G For Everyone", "Dimensity 6100+", "Star Trail Design"],
    processor: "MediaTek Dimensity 6100+ 5G (6nm)",
    antutuScore: 415000,
    display: {
      size: "6.74 inch",
      type: "90Hz Dot Drop Display with Gorilla Glass",
      refreshRate: "90Hz",
      resolution: "HD+ (1600 x 720)",
      peakBrightness: "600 nits"
    },
    camera: {
      rear: "50MP AI Dual Camera",
      front: "5MP",
      features: "Film Camera Filters, HDR, Night Mode",
      rating: 7.8
    },
    battery: {
      capacity: 5000,
      chargingWatt: 18,
      wirelessCharging: false
    },
    os: "MIUI 14 on Android 13 (Upgradeable to HyperOS)",
    pros: ["Entry level 5G connectivity for under ₹11,000", "Large 6.74-inch 90Hz screen", "Good battery life with 5000mAh capacity", "Up to 256GB storage support with dedicated SD slot"],
    cons: ["HD+ screen resolution", "Teardrop notch front design"]
  },
  {
    id: "motorola-g24-power",
    name: "Motorola G24 Power",
    brand: "Motorola",
    tagline: "6000mAh Huge Battery with 33W Fast TurboPower Charger under ₹9k",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 8999,
    priceUSD: 108,
    ram: [4, 8],
    storage: [128],
    primaryTag: "battery",
    specialBadges: ["6000mAh Battery", "33W TurboPower Included", "Clean Android 14"],
    processor: "MediaTek Helio G85 (12nm)",
    antutuScore: 265000,
    display: {
      size: "6.56 inch",
      type: "90Hz IPS LCD with Punch-Hole",
      refreshRate: "90Hz",
      resolution: "HD+ (1612 x 720)",
      peakBrightness: "537 nits"
    },
    camera: {
      rear: "50MP Quad Pixel + 2MP Macro",
      front: "16MP",
      features: "Stereo speakers with Dolby Atmos, IP52 water-repellent",
      rating: 7.7
    },
    battery: {
      capacity: 6000,
      chargingWatt: 33,
      wirelessCharging: false
    },
    os: "My UX based on Android 14 (No bloatware)",
    pros: ["6000mAh monster battery + 33W charger in box under ₹9,000", "Punch-hole selfie design with clean Android 14", "Stereo speakers with Dolby Atmos", "Dedicated MicroSD slot"],
    cons: ["4G LTE only (no 5G)", "HD+ display resolution"]
  },
  {
    id: "samsung-galaxy-f05",
    name: "Samsung Galaxy F05",
    brand: "Samsung",
    tagline: "Leather Pattern Design with 50MP Camera & 2 OS Upgrades under ₹8k",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&auto=format&fit=crop&q=80",
    priceINR: 7999,
    priceUSD: 95,
    ram: [4],
    storage: [64],
    primaryTag: "all-rounder",
    specialBadges: ["Leather Pattern Back", "50MP Dual Camera", "2 OS Upgrades"],
    processor: "MediaTek Helio G85 (12nm)",
    antutuScore: 260000,
    display: {
      size: "6.7 inch",
      type: "PLS LCD HD+ Screen",
      refreshRate: "60Hz",
      resolution: "HD+ (1600 x 720)",
      peakBrightness: "500 nits"
    },
    camera: {
      rear: "50MP Main + 2MP Depth",
      front: "8MP",
      features: "Portrait mode, Full HD 60fps recording, Face unlock",
      rating: 7.5
    },
    battery: {
      capacity: 5000,
      chargingWatt: 25,
      wirelessCharging: false
    },
    os: "Android 14, One UI Core 6.0 (2 Years OS Updates)",
    pros: ["Stylish leather texture back finish", "50MP clear camera sensor", "Reliable Samsung One UI software support", "Large 6.7-inch screen"],
    cons: ["60Hz refresh rate", "No charger in the box"]
  },
  {
    id: "motorola-g04s",
    name: "Motorola G04s",
    brand: "Motorola",
    tagline: "Best Ultra-Budget Smartphone with 50MP AI Camera & 90Hz Punch-Hole",
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80",
    priceINR: 6999,
    priceUSD: 85,
    ram: [4],
    storage: [64],
    primaryTag: "all-rounder",
    specialBadges: ["Sub-₹7,000 Hero", "50MP AI Camera", "Dolby Atmos Audio"],
    processor: "Unisoc T606 (12nm Octa-core)",
    antutuScore: 250000,
    display: {
      size: "6.56 inch",
      type: "IPS LCD 90Hz with Punch-Hole",
      refreshRate: "90Hz",
      resolution: "HD+ (1612 x 720)",
      peakBrightness: "537 nits"
    },
    camera: {
      rear: "50MP Quad Pixel AI Camera",
      front: "5MP",
      features: "Night Vision, Portrait, HDR, Face Unlock",
      rating: 7.6
    },
    battery: {
      capacity: 5000,
      chargingWatt: 15,
      wirelessCharging: false
    },
    os: "My UX based on Android 14 (Clean OS)",
    pros: ["Extremely affordable price (₹6,999)", "Modern punch-hole display (no cheap teardrop notch)", "Clean Android 14 software with no adware", "Dolby Atmos sound support"],
    cons: ["HD+ resolution screen", "15W charging is moderate"]
  },
  {
    id: "infinix-smart-8-hd",
    name: "Infinix Smart 8 HD",
    brand: "Infinix",
    tagline: "Magic Ring Interactive Notch with 90Hz Punch-Hole & Timber Texture Back",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    priceINR: 6299,
    priceUSD: 78,
    ram: [3, 4],
    storage: [64],
    primaryTag: "all-rounder",
    specialBadges: ["Magic Ring Dynamic Island", "90Hz Punch-Hole", "Type-C Charging"],
    processor: "Unisoc T606 (12nm)",
    antutuScore: 245000,
    display: {
      size: "6.6 inch",
      type: "90Hz Sunlight Readable Display",
      refreshRate: "90Hz",
      resolution: "HD+ (1612 x 720)",
      peakBrightness: "500 nits"
    },
    camera: {
      rear: "13MP AI Dual Camera with Ring Flash",
      front: "8MP with Front LED Flash",
      features: "Magic Ring dynamic pill animation, Side fingerprint scanner",
      rating: 7.4
    },
    battery: {
      capacity: 5000,
      chargingWatt: 10,
      wirelessCharging: false
    },
    os: "XOS 13 on Android 13 Go Edition",
    pros: ["Lowest priced punch-hole phone with dynamic Magic Ring notch", "90Hz fluid refresh rate under ₹6,500", "Modern Type-C port and side fingerprint sensor", "Good battery backup"],
    cons: ["Android Go edition", "10W charging speed"]
];

// =========================================================================
// BGMI / PUBG GAMING FPS EVALUATION ENGINE
// =========================================================================
function evaluateBgmiFps(phone) {
  if (phone.bgmiFps) return phone.bgmiFps;
  const antutu = phone.antutuScore || 0;
  const proc = (phone.processor || "").toLowerCase();
  const name = (phone.name || "").toLowerCase();

  // 120 FPS Tier
  if (
    antutu >= 1800000 ||
    proc.includes("8 elite") ||
    proc.includes("8 gen 3") ||
    proc.includes("a19 pro") ||
    proc.includes("a18 pro") ||
    proc.includes("dimensity 9300") ||
    proc.includes("dimensity 9200+") ||
    proc.includes("pixelworks") ||
    name.includes("gt 20 pro") ||
    name.includes("iqoo 12") ||
    name.includes("f6") ||
    name.includes("gt 6")
  ) {
    return "120 FPS (Ultra Extreme)";
  }

  // 90 FPS Tier
  if (
    antutu >= 700000 ||
    proc.includes("8 gen 2") ||
    proc.includes("8+ gen 1") ||
    proc.includes("7+ gen 3") ||
    proc.includes("8s gen 3") ||
    proc.includes("dimensity 8300") ||
    proc.includes("dimensity 7300") ||
    proc.includes("dimensity 7350") ||
    proc.includes("a19") ||
    proc.includes("a18") ||
    proc.includes("a17 pro") ||
    proc.includes("a16 bionic") ||
    proc.includes("a15 bionic") ||
    proc.includes("dimensity 7200") ||
    name.includes("narzo 70 turbo")
  ) {
    return "90 FPS (Smooth + 90fps)";
  }

  // 60 FPS (Extreme) Tier
  if (
    antutu >= 450000 ||
    proc.includes("7s gen 2") ||
    proc.includes("7 gen 3") ||
    proc.includes("7 gen 1") ||
    proc.includes("exynos 1580") ||
    proc.includes("exynos 1480") ||
    proc.includes("exynos 1380") ||
    proc.includes("snapdragon 6 gen 1") ||
    proc.includes("dimensity 7050") ||
    proc.includes("6s gen 3") ||
    proc.includes("snapdragon 695") ||
    proc.includes("snapdragon 6 gen 3")
  ) {
    return "60 FPS (Smooth + Extreme)";
  }

  // 40 FPS (Ultra) Tier
  if (
    antutu >= 350000 ||
    proc.includes("dimensity 6100") ||
    proc.includes("dimensity 6300") ||
    proc.includes("4 gen 2")
  ) {
    return "40 FPS (Smooth + Ultra)";
  }

  // 30 FPS (High) Tier
  return "30 FPS (Smooth + High)";
}

// Enrich all phone records with calculated BGMI FPS and FPS numeric value
PHONES_DATABASE.forEach(phone => {
  phone.bgmiFps = evaluateBgmiFps(phone);
  phone.bgmiFpsNum = parseInt(phone.bgmiFps.split(' ')[0]) || 30;
});

// Attach to window object for web access
if (typeof window !== 'undefined') {
  window.PHONES_DATABASE = PHONES_DATABASE;
  window.evaluateBgmiFps = evaluateBgmiFps;
}
