// 44 Essential Ions organized identically to Zperiod's 4 groups
// Includes 3D molecular geometry data for interactive Three.js ion rendering

export const ION_GROUPS = [
  {
    id: 'basic-monatomic',
    title: '基本單原子離子',
    ions: [
      { id: 'H+', formula: 'H', sup: '+', nameZh: '氫', nameEn: 'Hydrogen ion', type: '陽離子 (Cation)', source: '單原子', charge: '+1', colorKey: 'alkali-metal', molarMass: 1.008, protons: 1, electrons: 0, inWater: '迅速與水結合形成水合氫離子 H₃O⁺', indicator: '藍色石蕊試紙變紅', reactivity: '與碳酸鹽反應產生 CO₂ 氣泡', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'H', pos: [0, 0, 0], color: '#ef4444', r: 0.65 }], bonds: [] },
      { id: 'Li+', formula: 'Li', sup: '+', nameZh: '鋰', nameEn: 'Lithium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+1', colorKey: 'alkali-metal', molarMass: 6.94, protons: 3, electrons: 2, inWater: '穩定水合無色溶液', indicator: '中性', reactivity: '焰色反應呈鮮豔洋紅色', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Li', pos: [0, 0, 0], color: '#ec4899', r: 0.78 }], bonds: [] },
      { id: 'Na+', formula: 'Na', sup: '+', nameZh: '鈉', nameEn: 'Sodium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+1', colorKey: 'alkali-metal', molarMass: 22.99, protons: 11, electrons: 10, inWater: '極易溶於水，幾乎不產生沉澱', indicator: '中性', reactivity: '焰色反應呈明亮金黃色 (589 nm)', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Na', pos: [0, 0, 0], color: '#8b5cf6', r: 0.9 }], bonds: [] },
      { id: 'K+', formula: 'K', sup: '+', nameZh: '鉀', nameEn: 'Potassium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+1', colorKey: 'alkali-metal', molarMass: 39.10, protons: 19, electrons: 18, inWater: '極易溶於水，無色透明', indicator: '中性', reactivity: '焰色反應呈淡紫色（透過鈷玻璃觀察）', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'K', pos: [0, 0, 0], color: '#a855f7', r: 1.0 }], bonds: [] },
      { id: 'Mg2+', formula: 'Mg', sup: '2+', nameZh: '鎂', nameEn: 'Magnesium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'alkaline-earth-metal', molarMass: 24.31, protons: 12, electrons: 10, inWater: '硬水主要成分之一', indicator: '中性', reactivity: '遇 OH⁻ 或 CO₃²⁻ 生成白色沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Mg', pos: [0, 0, 0], color: '#f59e0b', r: 0.82 }], bonds: [] },
      { id: 'Ca2+', formula: 'Ca', sup: '2+', nameZh: '鈣', nameEn: 'Calcium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'alkaline-earth-metal', molarMass: 40.08, protons: 20, electrons: 18, inWater: '硬水與骨骼主要離子', indicator: '中性', reactivity: '遇 CO₃²⁻ 生成 CaCO₃ 白色沉澱；焰色呈磚紅色', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Ca', pos: [0, 0, 0], color: '#f97316', r: 0.92 }], bonds: [] },
      { id: 'Ba2+', formula: 'Ba', sup: '2+', nameZh: '鋇', nameEn: 'Barium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'alkaline-earth-metal', molarMass: 137.33, protons: 56, electrons: 54, inWater: '可溶性鋇鹽具毒性', indicator: '中性', reactivity: '遇 SO₄²⁻ 生成極難溶的 BaSO₄ 白色沉澱；焰色呈黃綠色', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Ba', pos: [0, 0, 0], color: '#22c55e', r: 1.05 }], bonds: [] },
      { id: 'Al3+', formula: 'Al', sup: '3+', nameZh: '鋁', nameEn: 'Aluminium ion', type: '陽離子 (Cation)', source: '單原子', charge: '+3', colorKey: 'post-transition-metal', molarMass: 26.98, protons: 13, electrons: 10, inWater: '形成 [Al(H₂O)₆]³⁺ 呈微酸性', indicator: '略微偏酸', reactivity: '遇適量鹼生成兩性 Al(OH)₃ 白色膠狀沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Al', pos: [0, 0, 0], color: '#3b82f6', r: 0.78 }], bonds: [] },
      { id: 'F-', formula: 'F', sup: '-', nameZh: '氟離子', nameEn: 'Fluoride', type: '陰離子 (Anion)', source: '單原子', charge: '-1', colorKey: 'halogen', molarMass: 19.00, protons: 9, electrons: 10, inWater: '微弱水解呈弱鹼性', indicator: '微弱鹼性', reactivity: '與 Ca²⁺ 生成難溶 CaF₂；用於牙膏防蛀', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'F', pos: [0, 0, 0], color: '#84cc16', r: 0.75 }], bonds: [] },
      { id: 'Cl-', formula: 'Cl', sup: '-', nameZh: '氯離子', nameEn: 'Chloride', type: '陰離子 (Anion)', source: '單原子', charge: '-1', colorKey: 'halogen', molarMass: 35.45, protons: 17, electrons: 18, inWater: '無色穩定，生理食鹽水關鍵離子', indicator: '中性', reactivity: '遇 Ag⁺ 生成白色 AgCl 沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Cl', pos: [0, 0, 0], color: '#22c55e', r: 0.9 }], bonds: [] },
      { id: 'Br-', formula: 'Br', sup: '-', nameZh: '溴離子', nameEn: 'Bromide', type: '陰離子 (Anion)', source: '單原子', charge: '-1', colorKey: 'halogen', molarMass: 79.90, protons: 35, electrons: 36, inWater: '無色透明水溶液', indicator: '中性', reactivity: '遇 Ag⁺ 生成淡黃色 AgBr 沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Br', pos: [0, 0, 0], color: '#b45309', r: 0.96 }], bonds: [] },
      { id: 'I-', formula: 'I', sup: '-', nameZh: '碘離子', nameEn: 'Iodide', type: '陰離子 (Anion)', source: '單原子', charge: '-1', colorKey: 'halogen', molarMass: 126.90, protons: 53, electrons: 54, inWater: '無色透明，易被氧化為 I₂', indicator: '中性', reactivity: '遇 Pb²⁺ 生成鮮黃色 PbI₂ 結晶沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'I', pos: [0, 0, 0], color: '#7e22ce', r: 1.05 }], bonds: [] },
      { id: 'O2-', formula: 'O', sup: '2-', nameZh: '氧離子', nameEn: 'Oxide', type: '陰離子 (Anion)', source: '單原子', charge: '-2', colorKey: 'other-nonmetal', molarMass: 16.00, protons: 8, electrons: 10, inWater: '立即與水反應生成 OH⁻', indicator: '強鹼性', reactivity: '強鹼性離子，多存於金屬氧化物晶體中', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'O', pos: [0, 0, 0], color: '#ef4444', r: 0.85 }], bonds: [] },
      { id: 'S2-', formula: 'S', sup: '2-', nameZh: '硫離子', nameEn: 'Sulfide', type: '陰離子 (Anion)', source: '單原子', charge: '-2', colorKey: 'other-nonmetal', molarMass: 32.06, protons: 16, electrons: 18, inWater: '明顯水解呈鹼性', indicator: '紅色石蕊變藍', reactivity: '遇酸釋放具臭雞蛋味的 H₂S 氣體；與多數重金屬生成黑色沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'S', pos: [0, 0, 0], color: '#eab308', r: 0.96 }], bonds: [] },
      { id: 'N3-', formula: 'N', sup: '3-', nameZh: '氮離子', nameEn: 'Nitride', type: '陰離子 (Anion)', source: '單原子', charge: '-3', colorKey: 'other-nonmetal', molarMass: 14.01, protons: 7, electrons: 10, inWater: '劇烈水解產生 NH₃ 與 OH⁻', indicator: '強鹼性', reactivity: '存在於 Li₃N、Mg₃N₂ 等離子型氮化物中', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'N', pos: [0, 0, 0], color: '#3b82f6', r: 0.9 }], bonds: [] },
      { id: 'P3-', formula: 'P', sup: '3-', nameZh: '磷離子', nameEn: 'Phosphide', type: '陰離子 (Anion)', source: '單原子', charge: '-3', colorKey: 'other-nonmetal', molarMass: 30.97, protons: 15, electrons: 18, inWater: '遇水分解產生劇毒 PH₃ 氣體', indicator: '強鹼性', reactivity: '常見於半導體材料 GaP、InP', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'P', pos: [0, 0, 0], color: '#f97316', r: 0.98 }], bonds: [] },
    ],
  },
  {
    id: 'core-polyatomic',
    title: '核心多原子離子',
    ions: [
      {
        id: 'CO3^2-', formula: 'CO', sub: '3', sup: '2-', nameZh: '碳酸根', nameEn: 'Carbonate', type: '陰離子 (Anion)', source: '多原子', charge: '-2', colorKey: 'post-transition-metal', molarMass: 60.01, protons: 30, electrons: 32,
        inWater: '水解呈弱鹼性', indicator: '酚酞變粉紅，紅色石蕊變藍', reactivity: '遇強酸立即產生大量 CO₂ 氣泡', geometry: '平面三角形 (Trigonal Planar)', bondAngle: '120°',
        atoms: [{ el: 'C', pos: [0, 0, 0], color: '#334155', r: 0.52 }, { el: 'O', pos: [0, 1.45, 0], color: '#ef4444', r: 0.45 }, { el: 'O', pos: [1.26, -0.72, 0], color: '#ef4444', r: 0.45 }, { el: 'O', pos: [-1.26, -0.72, 0], color: '#ef4444', r: 0.45 }],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]],
      },
      {
        id: 'NO3-', formula: 'NO', sub: '3', sup: '-', nameZh: '硝酸根', nameEn: 'Nitrate', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'post-transition-metal', molarMass: 62.00, protons: 31, electrons: 32,
        inWater: '所有硝酸鹽幾乎皆完全溶於水', indicator: '中性', reactivity: '酸性條件下具強氧化性，為重要氮肥成分', geometry: '平面三角形 (Trigonal Planar)', bondAngle: '120°',
        atoms: [{ el: 'N', pos: [0, 0, 0], color: '#3b82f6', r: 0.5 }, { el: 'O', pos: [0, 1.4, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [1.21, -0.7, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1.21, -0.7, 0], color: '#ef4444', r: 0.44 }],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]],
      },
      {
        id: 'SO4^2-', formula: 'SO', sub: '4', sup: '2-', nameZh: '硫酸根', nameEn: 'Sulfate', type: '陰離子 (Anion)', source: '多原子', charge: '-2', colorKey: 'post-transition-metal', molarMass: 96.06, protons: 48, electrons: 50,
        inWater: '大多數硫酸鹽易溶於水', indicator: '中性', reactivity: '遇 Ba²⁺、Pb²⁺、Ca²⁺ 生成白色沉澱', geometry: '正四面體 (Tetrahedral)', bondAngle: '109.5°',
        atoms: [{ el: 'S', pos: [0, 0, 0], color: '#eab308', r: 0.58 }, { el: 'O', pos: [1, 1, 1], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [1, -1, -1], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1, 1, -1], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1, -1, 1], color: '#ef4444', r: 0.44 }],
        bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1]],
      },
      {
        id: 'PO4^3-', formula: 'PO', sub: '4', sup: '3-', nameZh: '磷酸根', nameEn: 'Phosphate', type: '陰離子 (Anion)', source: '多原子', charge: '-3', colorKey: 'post-transition-metal', molarMass: 94.97, protons: 47, electrons: 50,
        inWater: '水解呈明顯鹼性，構成生物緩衝系統', indicator: '鹼性', reactivity: 'DNA 與 ATP 能量分子的關鍵骨架', geometry: '正四面體 (Tetrahedral)', bondAngle: '109.5°',
        atoms: [{ el: 'P', pos: [0, 0, 0], color: '#f97316', r: 0.58 }, { el: 'O', pos: [1, 1, 1], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [1, -1, -1], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1, 1, -1], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1, -1, 1], color: '#ef4444', r: 0.44 }],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
      },
      {
        id: 'SO3^2-', formula: 'SO', sub: '3', sup: '2-', nameZh: '亞硫酸根', nameEn: 'Sulfite', type: '陰離子 (Anion)', source: '多原子', charge: '-2', colorKey: 'post-transition-metal', molarMass: 80.06, protons: 40, electrons: 42,
        inWater: '呈弱鹼性，具還原性', indicator: '弱鹼性', reactivity: '遇酸釋放刺激性 SO₂ 氣體', geometry: '三角錐形 (Trigonal Pyramidal)', bondAngle: '106°',
        atoms: [{ el: 'S', pos: [0, 0.35, 0], color: '#eab308', r: 0.56 }, { el: 'O', pos: [1.3, -0.35, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-0.65, -0.35, 1.12], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-0.65, -0.35, -1.12], color: '#ef4444', r: 0.44 }],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1]],
      },
      {
        id: 'NO2-', formula: 'NO', sub: '2', sup: '-', nameZh: '亞硝酸根', nameEn: 'Nitrite', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'post-transition-metal', molarMass: 46.01, protons: 23, electrons: 24,
        inWater: '可溶性亞硝酸鹽微弱水解', indicator: '微鹼性', reactivity: '具氧化與還原雙重性質；用於肉類保色防腐', geometry: '彎曲形 (Bent)', bondAngle: '115°',
        atoms: [{ el: 'N', pos: [0, 0.3, 0], color: '#3b82f6', r: 0.5 }, { el: 'O', pos: [1.2, -0.35, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1.2, -0.35, 0], color: '#ef4444', r: 0.44 }],
        bonds: [[0, 1, 2], [0, 2, 1]],
      },
      {
        id: 'ClO3-', formula: 'ClO', sub: '3', sup: '-', nameZh: '氯酸根', nameEn: 'Chlorate', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'halogen', molarMass: 83.45, protons: 41, electrons: 42,
        inWater: '易溶於水，強氧化劑', indicator: '中性', reactivity: '加熱分解釋放氧氣（如 KClO₃ 製氧）', geometry: '三角錐形 (Trigonal Pyramidal)', bondAngle: '107°',
        atoms: [{ el: 'Cl', pos: [0, 0.35, 0], color: '#22c55e', r: 0.56 }, { el: 'O', pos: [1.3, -0.35, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-0.65, -0.35, 1.12], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-0.65, -0.35, -1.12], color: '#ef4444', r: 0.44 }],
        bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 1]],
      },
      {
        id: 'ClO-', formula: 'ClO', sup: '-', nameZh: '次氯酸根', nameEn: 'Hypochlorite', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'halogen', molarMass: 51.45, protons: 25, electrons: 26,
        inWater: '漂白水有效成分，呈鹼性', indicator: '鹼性且會漂白試紙', reactivity: '強氧化漂白與消毒殺菌力；切勿與鹽酸混用', geometry: '直線形 (Linear)', bondAngle: '180°',
        atoms: [{ el: 'Cl', pos: [-0.7, 0, 0], color: '#22c55e', r: 0.56 }, { el: 'O', pos: [0.7, 0, 0], color: '#ef4444', r: 0.46 }],
        bonds: [[0, 1, 1]],
      },
      {
        id: 'ClO4-', formula: 'ClO', sub: '4', sup: '-', nameZh: '高氯酸根', nameEn: 'Perchlorate', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'halogen', molarMass: 99.45, protons: 49, electrons: 50,
        inWater: '幾乎所有高氯酸鹽均易溶', indicator: '中性', reactivity: '極強氧化劑，用於固態火箭推進劑', geometry: '正四面體 (Tetrahedral)', bondAngle: '109.5°',
        atoms: [{ el: 'Cl', pos: [0, 0, 0], color: '#22c55e', r: 0.56 }, { el: 'O', pos: [1, 1, 1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [1, -1, -1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [-1, 1, -1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [-1, -1, 1], color: '#ef4444', r: 0.43 }],
        bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 2], [0, 4, 1]],
      },
    ],
  },
  {
    id: 'transition-ions',
    title: '過渡金屬與含氧酸根',
    ions: [
      { id: 'Ag+', formula: 'Ag', sup: '+', nameZh: '銀', nameEn: 'Silver ion', type: '陽離子 (Cation)', source: '單原子', charge: '+1', colorKey: 'transition-metal', molarMass: 107.87, protons: 47, electrons: 46, inWater: '無色透明水溶液', indicator: '中性', reactivity: '遇 Cl⁻ 生成白色 AgCl 沉澱；具抑菌能力', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Ag', pos: [0, 0, 0], color: '#cbd5e1', r: 0.94 }], bonds: [] },
      { id: 'Zn2+', formula: 'Zn', sup: '2+', nameZh: '鋅', nameEn: 'Zinc ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'transition-metal', molarMass: 65.38, protons: 30, electrons: 28, inWater: '無色水溶液', indicator: '微弱酸性', reactivity: '遇 OH⁻ 生成兩性 Zn(OH)₂ 白色沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Zn', pos: [0, 0, 0], color: '#94a3b8', r: 0.86 }], bonds: [] },
      { id: 'Cu2+', formula: 'Cu', sup: '2+', nameZh: '銅(II)', nameEn: 'Copper(II) ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'transition-metal', molarMass: 63.55, protons: 29, electrons: 27, inWater: '形成天藍色 [Cu(H₂O)₆]²⁺ 錯離子', indicator: '微弱酸性', reactivity: '遇過量氨水生成深藍色銅氨錯離子；焰色呈藍綠色', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Cu', pos: [0, 0, 0], color: '#0ea5e9', r: 0.88 }], bonds: [] },
      { id: 'Fe2+', formula: 'Fe', sup: '2+', nameZh: '鐵(II)', nameEn: 'Iron(II) ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'transition-metal', molarMass: 55.85, protons: 26, electrons: 24, inWater: '呈淡綠色，空氣中易氧化成 Fe³⁺', indicator: '微弱酸性', reactivity: '具還原性，可使紫色過錳酸鉀褪色', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Fe', pos: [0, 0, 0], color: '#4ade80', r: 0.88 }], bonds: [] },
      { id: 'Fe3+', formula: 'Fe', sup: '3+', nameZh: '鐵(III)', nameEn: 'Iron(III) ion', type: '陽離子 (Cation)', source: '單原子', charge: '+3', colorKey: 'transition-metal', molarMass: 55.85, protons: 26, electrons: 23, inWater: '呈黃褐色，明顯水解', indicator: '偏酸性', reactivity: '遇 SCN⁻ 呈現極具特徵的血紅色錯合物', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Fe', pos: [0, 0, 0], color: '#d97706', r: 0.84 }], bonds: [] },
      { id: 'Pb2+', formula: 'Pb', sup: '2+', nameZh: '鉛(II)', nameEn: 'Lead(II) ion', type: '陽離子 (Cation)', source: '單原子', charge: '+2', colorKey: 'post-transition-metal', molarMass: 207.2, protons: 82, electrons: 80, inWater: '無色但具重金屬神經毒性', indicator: '微酸性', reactivity: '遇 I⁻ 生成鮮黃色 PbI₂ 沉澱', geometry: '單原子離子', bondAngle: '—', atoms: [{ el: 'Pb', pos: [0, 0, 0], color: '#64748b', r: 1.02 }], bonds: [] },
      {
        id: 'MnO4-', formula: 'MnO', sub: '4', sup: '-', nameZh: '過錳酸根', nameEn: 'Permanganate', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'transition-metal', molarMass: 118.94, protons: 57, electrons: 58,
        inWater: '極濃郁的紫紅色溶液', indicator: '深紫紅色', reactivity: '經典強氧化劑，氧化還原滴定自帶指示劑', geometry: '正四面體 (Tetrahedral)', bondAngle: '109.5°',
        atoms: [{ el: 'Mn', pos: [0, 0, 0], color: '#9333ea', r: 0.58 }, { el: 'O', pos: [1, 1, 1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [1, -1, -1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [-1, 1, -1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [-1, -1, 1], color: '#ef4444', r: 0.43 }],
        bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 2], [0, 4, 1]],
      },
      {
        id: 'CrO4^2-', formula: 'CrO', sub: '4', sup: '2-', nameZh: '鉻酸根', nameEn: 'Chromate', type: '陰離子 (Anion)', source: '多原子', charge: '-2', colorKey: 'transition-metal', molarMass: 115.99, protons: 56, electrons: 58,
        inWater: '鮮黃色水溶液（鹼性環境穩定）', indicator: '黃色', reactivity: '加酸後平衡轉化為橘紅色二鉻酸根 Cr₂O₇²⁻', geometry: '正四面體 (Tetrahedral)', bondAngle: '109.5°',
        atoms: [{ el: 'Cr', pos: [0, 0, 0], color: '#eab308', r: 0.58 }, { el: 'O', pos: [1, 1, 1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [1, -1, -1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [-1, 1, -1], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [-1, -1, 1], color: '#ef4444', r: 0.43 }],
        bonds: [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1]],
      },
    ],
  },
  {
    id: 'special-organic',
    title: '特殊與有機離子',
    ions: [
      {
        id: 'NH4+', formula: 'NH', sub: '4', sup: '+', nameZh: '銨根', nameEn: 'Ammonium', type: '陽離子 (Cation)', source: '多原子', charge: '+1', colorKey: 'alkaline-earth-metal', molarMass: 18.04, protons: 11, electrons: 10,
        inWater: '所有銨鹽皆易溶於水，微呈弱酸性', indicator: '微弱酸性', reactivity: '與強鹼共熱釋放具刺激性氨氣 NH₃', geometry: '正四面體 (Tetrahedral)', bondAngle: '109.5°',
        atoms: [{ el: 'N', pos: [0, 0, 0], color: '#3b82f6', r: 0.54 }, { el: 'H', pos: [0.85, 0.85, 0.85], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [0.85, -0.85, -0.85], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.85, 0.85, -0.85], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.85, -0.85, 0.85], color: '#e2e8f0', r: 0.34 }],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
      },
      {
        id: 'H3O+', formula: 'H', sub: '3', formula2: 'O', sup: '+', nameZh: '水合氫離子', nameEn: 'Hydronium', type: '陽離子 (Cation)', source: '多原子', charge: '+1', colorKey: 'alkaline-earth-metal', molarMass: 19.02, protons: 11, electrons: 10,
        inWater: '酸在水溶液中的真實存在形式', indicator: '使藍色石蕊試紙變紅', reactivity: '決定水溶液 pH 值的核心酸性物種', geometry: '三角錐形 (Trigonal Pyramidal)', bondAngle: '113°',
        atoms: [{ el: 'O', pos: [0, 0.3, 0], color: '#ef4444', r: 0.54 }, { el: 'H', pos: [1.05, -0.25, 0], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.52, -0.25, 0.91], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.52, -0.25, -0.91], color: '#e2e8f0', r: 0.34 }],
        bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
      },
      {
        id: 'OH-', formula: 'OH', sup: '-', nameZh: '氫氧根', nameEn: 'Hydroxide', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'post-transition-metal', molarMass: 17.01, protons: 9, electrons: 10,
        inWater: '鹼性水溶液的核心特徵離子', indicator: '酚酞變紅、紅色石蕊變藍', reactivity: '與 H⁺ 中和生成水並放出中和熱', geometry: '直線形 (Linear)', bondAngle: '180°',
        atoms: [{ el: 'O', pos: [-0.45, 0, 0], color: '#ef4444', r: 0.56 }, { el: 'H', pos: [0.65, 0, 0], color: '#e2e8f0', r: 0.34 }],
        bonds: [[0, 1, 1]],
      },
      {
        id: 'HCO3-', formula: 'HCO', sub: '3', sup: '-', nameZh: '碳酸氫根', nameEn: 'Bicarbonate', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'post-transition-metal', molarMass: 61.02, protons: 31, electrons: 32,
        inWater: '兩性離子，水溶液呈弱鹼性（小蘇打成分）', indicator: '弱鹼性', reactivity: '人體血液 pH 7.4 緩衝系統的核心', geometry: '平面三角形 (C中心)', bondAngle: '120°',
        atoms: [{ el: 'C', pos: [0, 0, 0], color: '#334155', r: 0.5 }, { el: 'O', pos: [0, 1.35, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [1.18, -0.68, 0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1.18, -0.68, 0], color: '#ef4444', r: 0.44 }, { el: 'H', pos: [-1.85, -0.1, 0], color: '#e2e8f0', r: 0.3 }],
        bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1]],
      },
      {
        id: 'CH3COO-', formula: 'CH₃COO', sup: '-', nameZh: '醋酸根', nameEn: 'Acetate', type: '陰離子 (Anion)', source: '多原子有機', charge: '-1', colorKey: 'post-transition-metal', molarMass: 59.04, protons: 31, electrons: 32,
        inWater: '幾乎所有醋酸鹽均易溶，水溶液呈弱鹼性', indicator: '弱鹼性', reactivity: '與醋酸組成經典緩衝溶液', geometry: '四面體 + 平面羧基', bondAngle: '120° / 109.5°',
        atoms: [{ el: 'C', pos: [-0.8, 0, 0], color: '#334155', r: 0.48 }, { el: 'C', pos: [0.65, 0, 0], color: '#334155', r: 0.48 }, { el: 'O', pos: [1.35, 1.05, 0], color: '#ef4444', r: 0.43 }, { el: 'O', pos: [1.35, -1.05, 0], color: '#ef4444', r: 0.43 }, { el: 'H', pos: [-1.2, 0.9, 0.4], color: '#e2e8f0', r: 0.28 }, { el: 'H', pos: [-1.2, -0.8, 0.5], color: '#e2e8f0', r: 0.28 }, { el: 'H', pos: [-1.2, -0.1, -0.95], color: '#e2e8f0', r: 0.28 }],
        bonds: [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]],
      },
      {
        id: 'CN-', formula: 'CN', sup: '-', nameZh: '氰離子', nameEn: 'Cyanide', type: '陰離子 (Anion)', source: '多原子', charge: '-1', colorKey: 'post-transition-metal', molarMass: 26.02, protons: 13, electrons: 14,
        inWater: '強配位基，與重金屬形成穩定錯離子', indicator: '鹼性', reactivity: '極劇毒，抑制細胞呼吸鏈色素氧化酶', geometry: '直線形 (Linear)', bondAngle: '180°',
        atoms: [{ el: 'C', pos: [-0.6, 0, 0], color: '#334155', r: 0.52 }, { el: 'N', pos: [0.6, 0, 0], color: '#3b82f6', r: 0.5 }],
        bonds: [[0, 1, 3]],
      },
    ],
  },
];
