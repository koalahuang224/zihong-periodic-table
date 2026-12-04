# DESIGN.md: Zperiod Clone (互動元素週期表)

## Source
- URL: https://zperiod.app/?lang=zh-Hant
- Capture date: 2026-12-04
- Evidence: Firecrawl scrape (`branding`, `images`, `markdown`, `links`) + live interactive browser inspection across Light Mode, Dark Mode, Heatmap Mode, Element 3D Modal (`結構`/`軌域`/`檔案`/`光譜`), Ions 3D Modal, Chemistry Tools, Worksheet Studio, Card Customizer, and Settings.

## Design Summary
Zperiod combines a **warm, tactile, educational-minimalist aesthetic** with a **high-precision 3D WebGL scientific laboratory**. In Light Mode, the canvas is a warm cream (`#FAF8F4` / `#FDFBF7`) paired with pastel, high-saturation rounded element tiles (`border-radius: 20%`, crisp tinted `1.8px` borders) and soft floating white glass/pill surfaces. In Dark Mode, the canvas shifts to deep obsidian (`#0E0E12`) with jewel-toned dark category cards and glowing accents. The Element Detail experience uses a large centered split-pane modal (`border-radius: 24px`) pairing a swipeable 4-card data deck on the left with a full-bleed interactive 3D WebGL canvas (Bohr model, quantum electron cloud/orbitals, emission spectrum) on the right.

---

## Design Tokens

### Colors — Surface & Neutral
| Role | Light Mode | Dark Mode |
| --- | --- | --- |
| Page Canvas | `#FAF8F4` | `#0E0E12` |
| Elevated Surface / Cards / Navbar | `#FFFFFF` | `#16171E` |
| Subtle Surface / Pill Track | `#F2F0EC` | `#1F212B` |
| Input Background | `#F5EFE6` | `#1E2028` |
| Border Subtle | `#E8E5DF` | `#2A2D3A` |
| Text Primary | `#1F2329` | `#F3F4F6` |
| Text Secondary | `#5C6370` | `#9CA3AF` |
| Primary Brand Accent | `#6366F1` (Indigo) | `#818CF8` |
| Secondary Accent | `#5865F2` | `#A78BFA` |

### Colors — 10 Element Categories (Pastel Light / Jewel Dark)
| Category (`zh-Hant`) | Light BG | Light Border | Light Text | Dark BG | Dark Border | Dark Text |
| --- | --- | --- | --- | --- | --- | --- |
| 鹼金屬 (`alkali-metal`) | `#FFD1D4` | `#F5A6AC` | `#5A2428` | `#5B1F2E` | `#8F344A` | `#FFD8DF` |
| 鹼土金屬 (`alkaline-earth-metal`) | `#FFE2BC` | `#F2C083` | `#593C1A` | `#5C3B16` | `#8F5E24` | `#FFE7C7` |
| 過渡金屬 (`transition-metal`) | `#FFF3B8` | `#EBD778` | `#524614` | `#524B12` | `#827820` | `#FFF6C4` |
| 後過渡金屬 (`post-transition-metal`) | `#D4E7FF` | `#9EC5FA` | `#1E3A5F` | `#1F396B` | `#345EA8` | `#D9EAFF` |
| 類金屬 (`metalloid`) | `#CBEFE2` | `#8CD4BC` | `#184B3C` | `#145243` | `#23826A` | `#CCF5E8` |
| 其他非金屬 (`other-nonmetal`) | `#D6F3CB` | `#9CD988` | `#234B1A` | `#274E1C` | `#407E2F` | `#DAF7D0` |
| 鹵素 (`halogen`) | `#F4F8B4` | `#D7DF72` | `#464C12` | `#4B5414` | `#7A8824` | `#F5F9C0` |
| 惰性氣體 (`noble-gas`) | `#E6D4FF` | `#C3A3F5` | `#3F2466` | `#44236E` | `#6E3CAD` | `#EAD9FF` |
| 鑭系 (`lanthanide`) | `#FFE1CC` | `#F2BC97` | `#5E331A` | `#693414` | `#A15323` | `#FFE4D1` |
| 錒系 (`actinide`) | `#FFD9DF` | `#F2AAB7` | `#5E2330` | `#632140` | `#993664` | `#FFDCE5` |
| 未知 (`unknown`) | `#E5E7EB` | `#CBD5E1` | `#475569` | `#2A2E3A` | `#454C5E` | `#CBD5E1` |

### Typography
- **Font Stack**: `'Inter', 'Noto Sans TC', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang TC', 'Microsoft JhengHei', sans-serif`
- **Element Tile**: Atomic number `11px` (`600`), Chinese Name `22px` (`700`), Latin Symbol `12px` (`600`) — scales fluidly with viewport via `clamp()` / container sizing.
- **Modal Header**: Mass/Atomic numbers `18px` (`700`), Symbol `44px` (`800`), Chinese Name `28px` (`700`).
- **Nav & Pills**: `14px` (`600`).

### Spacing & Radii
- **Base Unit**: `4px`
- **Element Tile Radius**: `20%` (default, customizable `0%`–`35%`), Grid Gap: `5px`
- **Card / Modal Radius**: `20px`–`24px`
- **Pills & Buttons**: `999px`
- **Shadows**: Soft ambient elevation `0 4px 20px rgba(0, 0, 0, 0.05)` (cards), `0 24px 64px rgba(0, 0, 0, 0.22)` (modals).

---

## Core Architecture & Features to Implement
1. **Sticky Top Navigation Bar**:
   - Brand mark (geometric gradient "Z" + `Zperiod`)
   - 5-tab pill switcher: `週期表`, `離子`, `工具`, `學習實驗場`, `設定`
   - Right utility controls: Fullscreen toggle, Light/Dark theme toggle, Live instant search (`搜尋...` by Chinese name, English name, symbol, or atomic number)
2. **Interactive 118-Element Periodic Table**:
   - Standard 18×7 grid + Lanthanide (`57–71`) and Actinide (`89–103`) detached rows + Group (`1–18`) & Period (`1–7`) indices
   - Interactive Category Legend Card (hover/click to filter & highlight)
   - **Element Info Switcher (`類別 ▾`)** in Period 1, Col 2:
     - Classifications: `類別`, `區` (s/p/d/f), `金屬類型`, `狀態` (氣體/液體/固體/未知)
     - Numeric Heatmaps with **dual-handle range slider** & `重設`: `熔點`, `沸點`, `密度`, `電負度`, `第一游離能`, `電子親和力`, `原子半徑`, `比熱`
   - **Bottom-left Floating Dock**: `自訂版面` (Card Layout Customizer with `經典`/`極簡`/`資料` presets, live toggles for atomic number, electron shells, symbol, content type, border radius, opacity, saturation) + `火焰工作室 Beta` quick shortcut
3. **Split-Pane Element Detail Modal (`118 Elements`)**:
   - `‹` / `›` Prev/Next element navigation + keyboard `ArrowLeft`/`ArrowRight`/`Escape`
   - Left pane: Header (`Mass/Z`, `Symbol`, `Chinese Name`) + **4-Card Interactive Deck** with pagination dots (`1–4`) & lock toggle:
     1. 分類與常見離子 (`類型`, `族/週期`, `STP 相態`, `電子區塊`, `常見離子`)
     2. 原子結構與同位素 (`平均原子量`, `電子組態`, `價電子`, `p⁺ / n⁰ / e⁻` counters, `主要同位素`)
     3. 物理與化學性質 (`氧化態`, 8 property tiles respecting Global Units!)
     4. 歷史與應用 (`發現年份`, `發現者`, `常見用途`, `STSE 背景`, `危害`)
   - Right pane: 4-mode floating dock `[⏸/▶]` + `結構 | 軌域 | 檔案 | 光譜`:
     - **`結構`**: Real-time **Three.js 3D Bohr Atomic Model** (packed 3D red protons + grey neutrons nucleus, tilted concentric orbital rings, glowing blue orbiting electrons with trails, drag-to-rotate, scroll-to-zoom, play/pause, speed control)
     - **`軌域`**: Dark WebGL **Three.js 3D Quantum Visualization** with 3 sub-modes (`電子雲` glowing 3D particle cloud, `軌域` s/p/d/f 3D wavefunction lobes, `電子層` translucent/solid concentric shell cutaways) + left-pane `K–Q` shell selector & electron occupancy progress bars
     - **`檔案`**: Visual element dossier (discovery, natural occurrence, uses, safety & trivia cards)
     - **`光譜`**: Interactive **Atomic Emission Spectrum** (`400–750 nm`) with `全部 | I | II` ionization filters and clickable spectral wavelength markers
4. **Ions Tab (`離子`) + 3D Ion Modal**:
   - 4 grouped grids (`基本單原子離子`, `核心多原子離子`, `過渡金屬`, `特殊與有機`) — 44 essential ions
   - Clicking opens split-pane modal with properties & **Three.js 3D Molecular/Ion Model** (`球棍` / `比例` space-filling toggle, drag-to-rotate, bond angle display)
5. **Chemistry Tools Tab (`工具`)**:
   - Full working implementations of all 7 tools:
     1. **方程式平衡工具** (real linear-algebra Gaussian elimination chemical equation balancer!)
     2. **莫耳質量計算器** (full chemical formula parser supporting parentheses like `Ca(OH)2`, `Al2(SO4)3`, hydrates, and percentage mass breakdown!)
     3. **溶解度表** (interactive cation × anion solubility matrix + rules)
     4. **虛擬實驗室** (interactive pH & indicator color-change beaker simulator with particle animation)
     5. **SPDF 軌域圖譜** (interactive 3D Three.js viewer for all 16 `s, p, d, f` atomic orbitals!)
     6. **分子構型 VSEPR** (interactive 3D VSEPR geometry builder: Linear, Trigonal Planar, Bent, Tetrahedral, Trigonal Pyramidal, Trigonal Bipyramidal, Octahedral with lone pairs & bond angles!)
     7. **火焰工作室 Beta** (dark-room metal flame test simulator with animated colored flame + emission spectrum!)
6. **Learning Lab (`學習實驗場` — 工作紙工作室 / 複習測驗)**:
   - **工作紙工作室 (Worksheet Studio)**: Generate printable chemistry worksheets (`配平` / `判斷類型` / `綜合`, 5–50 questions, 5 reaction types, 3 difficulties, toggle `練習` / `解答`, `列印`)
   - **元素閃卡複習 (Review Quiz)**: Interactive quiz testing symbols, categories, atomic numbers, and properties
7. **Settings Tab (`設定`)**:
   - 3-column Bento layout: Animation settings (`預設檢視`, `播放`, `速度 0.2×–2.0×`, `質量顯示`), Global Units (`溫度 °C/°F/K`, `密度 g/cm³/kg/m³`, `能量 kJ/mol / eV`), and Changelog / About.
