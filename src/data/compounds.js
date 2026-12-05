// 64 Essential Junior & Senior High School Chemical Formulas (Elements & Compounds)
// Used for 化學式測驗 and 知識王 PK 模式
export const COMMON_FORMULAS = [
  // 常見元素分子與單質
  { formula: 'H2', nameZh: '氫氣', category: '元素單質' },
  { formula: 'O2', nameZh: '氧氣', category: '元素單質' },
  { formula: 'O3', nameZh: '臭氧', category: '元素單質' },
  { formula: 'N2', nameZh: '氮氣', category: '元素單質' },
  { formula: 'Cl2', nameZh: '氯氣', category: '元素單質' },
  { formula: 'Br2', nameZh: '溴', category: '元素單質' },
  { formula: 'I2', nameZh: '碘', category: '元素單質' },
  { formula: 'He', nameZh: '氦氣', category: '元素單質' },
  { formula: 'Ne', nameZh: '氖氣', category: '元素單質' },
  { formula: 'Ar', nameZh: '氬氣', category: '元素單質' },
  { formula: 'S8', nameZh: '斜方硫', category: '元素單質' },
  { formula: 'P4', nameZh: '白磷', category: '元素單質' },

  // 氧化物與水
  { formula: 'H2O', nameZh: '水', category: '氧化物' },
  { formula: 'H2O2', nameZh: '雙氧水（過氧化氫）', category: '氧化物' },
  { formula: 'CO2', nameZh: '二氧化碳', category: '氧化物' },
  { formula: 'CO', nameZh: '一氧化碳', category: '氧化物' },
  { formula: 'SO2', nameZh: '二氧化硫', category: '氧化物' },
  { formula: 'SO3', nameZh: '三氧化硫', category: '氧化物' },
  { formula: 'NO', nameZh: '一氧化氮', category: '氧化物' },
  { formula: 'NO2', nameZh: '二氧化氮', category: '氧化物' },
  { formula: 'SiO2', nameZh: '二氧化矽（石英）', category: '氧化物' },
  { formula: 'CaO', nameZh: '氧化鈣（生石灰）', category: '氧化物' },
  { formula: 'MgO', nameZh: '氧化鎂', category: '氧化物' },
  { formula: 'CuO', nameZh: '氧化銅', category: '氧化物' },
  { formula: 'Fe2O3', nameZh: '氧化鐵（鐵鏽）', category: '氧化物' },
  { formula: 'Fe3O4', nameZh: '四氧化三鐵', category: '氧化物' },
  { formula: 'Al2O3', nameZh: '氧化鋁', category: '氧化物' },
  { formula: 'MnO2', nameZh: '二氧化錳', category: '氧化物' },
  { formula: 'ZnO', nameZh: '氧化鋅', category: '氧化物' },

  // 常見酸類
  { formula: 'HCl', nameZh: '鹽酸（氯化氫）', category: '酸類' },
  { formula: 'H2SO4', nameZh: '硫酸', category: '酸類' },
  { formula: 'HNO3', nameZh: '硝酸', category: '酸類' },
  { formula: 'H2CO3', nameZh: '碳酸', category: '酸類' },
  { formula: 'H3PO4', nameZh: '磷酸', category: '酸類' },
  { formula: 'CH3COOH', nameZh: '醋酸（乙酸）', category: '酸類' },

  // 常見鹼類
  { formula: 'NaOH', nameZh: '氫氧化鈉（燒鹼）', category: '鹼類' },
  { formula: 'KOH', nameZh: '氫氧化鉀', category: '鹼類' },
  { formula: 'Ca(OH)2', nameZh: '氫氧化鈣（熟石灰）', category: '鹼類' },
  { formula: 'Mg(OH)2', nameZh: '氫氧化鎂', category: '鹼類' },
  { formula: 'Ba(OH)2', nameZh: '氫氧化鋇', category: '鹼類' },
  { formula: 'NH3', nameZh: '氨氣', category: '鹼類' },
  { formula: 'NH4OH', nameZh: '氨水（氫氧化銨）', category: '鹼類' },

  // 常見鹽類
  { formula: 'NaCl', nameZh: '氯化鈉（食鹽）', category: '鹽類' },
  { formula: 'KCl', nameZh: '氯化鉀', category: '鹽類' },
  { formula: 'CaCl2', nameZh: '氯化鈣', category: '鹽類' },
  { formula: 'MgCl2', nameZh: '氯化鎂', category: '鹽類' },
  { formula: 'AgCl', nameZh: '氯化銀', category: '鹽類' },
  { formula: 'CaCO3', nameZh: '碳酸鈣（大理石）', category: '鹽類' },
  { formula: 'Na2CO3', nameZh: '碳酸鈉（蘇打）', category: '鹽類' },
  { formula: 'NaHCO3', nameZh: '碳酸氫鈉（小蘇打）', category: '鹽類' },
  { formula: 'CuSO4', nameZh: '硫酸銅', category: '鹽類' },
  { formula: 'BaSO4', nameZh: '硫酸鋇', category: '鹽類' },
  { formula: 'CaSO4', nameZh: '硫酸鈣（石膏）', category: '鹽類' },
  { formula: 'AgNO3', nameZh: '硝酸銀', category: '鹽類' },
  { formula: 'KNO3', nameZh: '硝酸鉀', category: '鹽類' },
  { formula: 'KClO3', nameZh: '氯酸鉀', category: '鹽類' },
  { formula: 'KMnO4', nameZh: '過錳酸鉀', category: '鹽類' },
  { formula: 'NaClO', nameZh: '次氯酸鈉（漂白水）', category: '鹽類' },
  { formula: 'PbI2', nameZh: '碘化鉛', category: '鹽類' },
  { formula: 'NH4Cl', nameZh: '氯化銨', category: '鹽類' },

  // 常見有機化合物
  { formula: 'CH4', nameZh: '甲烷（天然氣）', category: '有機物' },
  { formula: 'C3H8', nameZh: '丙烷（液化石油氣）', category: '有機物' },
  { formula: 'C2H5OH', nameZh: '乙醇（酒精）', category: '有機物' },
  { formula: 'C6H12O6', nameZh: '葡萄糖', category: '有機物' },
];
