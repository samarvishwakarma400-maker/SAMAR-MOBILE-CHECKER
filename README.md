# SAMAR Mobile Choice Portal 📱✨
> **Smart Automated Mobile Advisor & Recommender**

An interactive, modern web portal designed to help anyone find the absolute best smartphone tailored to their exact **Budget**, preferred **RAM**, and required **Storage**, complete with expert scoring, Antutu benchmarks, camera ratings, and side-by-side comparison.

---

## 🌟 Key Features

1. **Smart Budget & Specs Input**:
   - **Dynamic Budget Slider & Direct Input**: Easily adjust your budget from sub-₹7,000 up to ₹1,50,000+ (or $85 to $1500+).
   - **Quick Price Brackets**: 1-click jump to `< ₹15K`, `₹15K–₹25K`, `₹25K–₹45K`, `₹45K–₹75K`, or `Flagship ₹75K+`.
   - **RAM Selector**: Filter for Any, 4 GB, 6 GB, 8 GB, 12 GB, or 16 GB RAM.
   - **Storage Selector**: Filter for Any, 64 GB, 128 GB, 256 GB, 512 GB, or 1 TB Storage.
   - **Primary Focus Dropdown**:
     - 🏆 Balanced All-Rounder
     - 🎮 Heavy Gaming & Performance
     - 📸 Best Camera & 4K Video
     - 🔋 Monster Battery & Fast Charge
     - ⚡ Clean OS & Long Updates

2. **Samar Match Scoring Engine**:
   - Scores every eligible phone from 0 to 100% based on:
     - **Budget Efficiency**: Value-for-money utilization without overspending.
     - **RAM & Storage Match**: Precision match with upgrade bonuses.
     - **Processor Tier**: Chipset architecture & Antutu benchmark ratings.
     - **Camera Quality**: Sensor size, OIS optical stabilization, and expert ratings.
     - **Battery & Charging**: Capacity (mAh) and charging wattage (W).
     - **Priority Focus Bonus**: Tailored boosts for your exact usage preference.

3. **Special Badges & Highlights**:
   - 🏆 **SAMAR'S #1 BEST PICK**: The overall top-scoring phone for your inputs.
   - ⚡ **GAMING BEAST**: Extreme performance champions.
   - 📸 **CAMERA MASTER**: Industry-leading photography & video sensors.
   - 🔋 **BATTERY CHAMP**: 5500mAh+ endurance powerhouses.
   - 🔥 **TOP VALUE PICK**: Maximum specs per dollar/rupee spent.

4. **"Why Samar Recommends This" Analysis**:
   - Every phone card contains a dynamic AI-like breakdown explaining *why* it's the right choice for your selected budget, RAM, and storage.

5. **Samar's Budget Stretch Advisor**:
   - Discovers when a slight budget stretch (e.g. ₹2,000–₹5,000 / $30–$60) unlocks a massive generational upgrade (e.g., jump from 60Hz to 120Hz AMOLED or flagship 8 Gen 2/3 chip).

6. **Side-by-Side Comparison Matrix**:
   - Compare up to 3 smartphones head-to-head.
   - Floating comparison drawer with live slot counters.
   - Comprehensive matrix covering Processor, Antutu, RAM/Storage, Display, Cameras, Battery/Charging, and OS Update policies.

7. **Detailed Specs Modal**:
   - Click "View Full Specs" on any card to view full technical breakdown, Antutu benchmarks, and structured **Top Advantages** vs. **Things to Keep in Mind**.

8. **Dual Currency & Themes**:
   - Instant toggle between **₹ INR** and **$ USD**.
   - **Dark Mode** & **Light Mode** support with local storage persistence.

---

## 🚀 How to Run the Portal

### Option 1: Double-click or Open in Browser
Simply open [`index.html`](file:///C:/Users/HP/.gemini/antigravity/scratch/samar-mobile-portal/index.html) in any modern web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run via Python Server
From the project directory:
```bash
python server.py
```
Then visit: `http://localhost:8000`

---

## 📂 Project Structure

```
samar-mobile-portal/
├── index.html        # Main portal HTML structure with hero, filters, grid & modals
├── styles.css        # Modern glassmorphism responsive styling (Dark/Light themes)
├── phones-data.js    # Smartphone database with 35+ models, prices & specs
├── app.js            # Samar Match algorithm, filter engine, comparison & modal handlers
├── server.py         # Lightweight Python HTTP server
├── test_portal.py    # Automated test validation script
└── README.md         # Project documentation
```

---

## 📱 Supported Smartphone Brands
- **Apple** (iPhone 16 Pro Max, iPhone 16, iPhone 15)
- **Samsung** (Galaxy S24 Ultra, S24+, S24, S24 FE, S23, A55, M35, F15)
- **OnePlus** (OnePlus 12, 12R, Nord 4, Nord CE 4)
- **Xiaomi & POCO** (Xiaomi 14 Ultra, Redmi Note 13 Pro, POCO F6, POCO X6 Pro, POCO M6 Plus, Redmi 13C)
- **Vivo & iQOO** (Vivo X100 Pro, Vivo V40 Pro, Vivo T3, iQOO 12, iQOO Neo 9 Pro, iQOO Z9, iQOO Z9x)
- **Realme** (Realme GT 6, Realme 12 Pro+, Realme Narzo 70 Pro, Narzo 70x)
- **Google Pixel** (Pixel 9 Pro XL, Pixel 8a)
- **Nothing** (Nothing Phone (2), Nothing Phone (2a) Plus, CMF Phone 1)
- **Motorola** (Edge 50 Pro, Edge 50 Fusion, Moto G85, Moto G04s)
