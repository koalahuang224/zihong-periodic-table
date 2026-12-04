// Complete 118-Element Dataset (IUPAC + Taiwan Traditional Chinese Standard)
// Compact rows: [z, sym, zh, en, mass, cat, grp, per, phase, mp(°C), bp(°C), dens(g/cm3), eneg, ie(kJ/mol), ea(kJ/mol), rad(pm), sh(J/g°C), year, discoverer, shells, config, oxCommon, oxPoss]

export const CATEGORIES = [
  { id: 'alkali-metal', zh: '鹼金屬', en: 'Alkali Metal', metalType: '金屬' },
  { id: 'alkaline-earth-metal', zh: '鹼土金屬', en: 'Alkaline Earth Metal', metalType: '金屬' },
  { id: 'transition-metal', zh: '過渡金屬', en: 'Transition Metal', metalType: '金屬' },
  { id: 'metalloid', zh: '類金屬', en: 'Metalloid', metalType: '類金屬' },
  { id: 'halogen', zh: '鹵素', en: 'Halogen', metalType: '非金屬' },
  { id: 'noble-gas', zh: '惰性氣體', en: 'Noble Gas', metalType: '非金屬' },
  { id: 'lanthanide', zh: '鑭系', en: 'Lanthanide', metalType: '金屬' },
  { id: 'actinide', zh: '錒系', en: 'Actinide', metalType: '金屬' },
  { id: 'other-nonmetal', zh: '其他非金屬', en: 'Other Nonmetal', metalType: '非金屬' },
  { id: 'post-transition-metal', zh: '後過渡金屬', en: 'Post-Transition Metal', metalType: '金屬' },
];

export const CATEGORY_MAP = {
  ...Object.fromEntries(CATEGORIES.map((c) => [c.id, c])),
  unknown: { id: 'unknown', zh: '未知性質', en: 'Unknown', metalType: '未知' },
};

export const PHASE_ZH = {
  Gas: '氣體',
  Liquid: '液體',
  Solid: '固體',
  Unknown: '未知',
};

const RAW_ELEMENTS = [
  [1,'H','氫','Hydrogen',1.008,'other-nonmetal',1,1,'Gas',-259.16,-252.87,0.0000899,2.20,1312,72.8,53,14.304,'1766','Henry Cavendish',[1],'1s¹',[1,-1],[]],
  [2,'He','氦','Helium',4.0026,'noble-gas',18,1,'Gas',null,-268.93,0.0001785,null,2372,0,31,5.193,'1868','Pierre Janssen',[2],'1s²',[0],[]],
  [3,'Li','鋰','Lithium',6.94,'alkali-metal',1,2,'Solid',180.5,1342,0.534,0.98,520,59.6,167,3.582,'1817','Johan August Arfwedson',[2,1],'[He] 2s¹',[1],[]],
  [4,'Be','鈹','Beryllium',9.0122,'alkaline-earth-metal',2,2,'Solid',1287,2469,1.85,1.57,900,0,112,1.825,'1798','Louis Nicolas Vauquelin',[2,2],'[He] 2s²',[2],[1]],
  [5,'B','硼','Boron',10.81,'metalloid',13,2,'Solid',2076,3927,2.34,2.04,801,26.7,87,1.026,'1808','Joseph Louis Gay-Lussac',[2,3],'[He] 2s² 2p¹',[3],[1,2]],
  [6,'C','碳','Carbon',12.011,'other-nonmetal',14,2,'Solid',3550,4027,2.267,2.55,1086,153.9,67,0.709,'史前時期','古代文明',[2,4],'[He] 2s² 2p²',[4,-4],[2,3,1,-1,-2,-3]],
  [7,'N','氮','Nitrogen',14.007,'other-nonmetal',15,2,'Gas',-210.0,-195.79,0.001251,3.04,1402,0,56,1.04,'1772','Daniel Rutherford',[2,5],'[He] 2s² 2p³',[-3,3,5],[1,2,4,-1,-2]],
  [8,'O','氧','Oxygen',15.999,'other-nonmetal',16,2,'Gas',-218.79,-182.96,0.001429,3.44,1314,141.0,48,0.918,'1774','Joseph Priestley',[2,6],'[He] 2s² 2p⁴',[-2],[-1,1,2]],
  [9,'F','氟','Fluorine',18.998,'halogen',17,2,'Gas',-219.67,-188.11,0.001696,3.98,1681,328.0,42,0.824,'1886','Henri Moissan',[2,7],'[He] 2s² 2p⁵',[-1],[]],
  [10,'Ne','氖','Neon',20.180,'noble-gas',18,2,'Gas',-248.59,-246.05,0.000900,null,2081,0,38,1.03,'1898','William Ramsay',[2,8],'[He] 2s² 2p⁶',[0],[]],
  [11,'Na','鈉','Sodium',22.990,'alkali-metal',1,3,'Solid',97.79,882.9,0.968,0.93,496,52.8,190,1.228,'1807','Humphry Davy',[2,8,1],'[Ne] 3s¹',[1],[-1]],
  [12,'Mg','鎂','Magnesium',24.305,'alkaline-earth-metal',2,3,'Solid',650,1091,1.738,1.31,738,0,145,1.023,'1755','Joseph Black',[2,8,2],'[Ne] 3s²',[2],[1]],
  [13,'Al','鋁','Aluminium',26.982,'post-transition-metal',13,3,'Solid',660.32,2470,2.70,1.61,578,42.5,118,0.897,'1825','Hans Christian Ørsted',[2,8,3],'[Ne] 3s² 3p¹',[3],[1,2]],
  [14,'Si','矽','Silicon',28.085,'metalloid',14,3,'Solid',1414,3265,2.329,1.90,787,133.6,111,0.705,'1824','Jöns Jacob Berzelius',[2,8,4],'[Ne] 3s² 3p²',[4,-4],[2,3,1,-1,-2,-3]],
  [15,'P','磷','Phosphorus',30.974,'other-nonmetal',15,3,'Solid',44.15,280.5,1.823,2.19,1012,72.0,98,0.769,'1669','Hennig Brand',[2,8,5],'[Ne] 3s² 3p³',[-3,3,5],[1,2,4,-1,-2]],
  [16,'S','硫','Sulfur',32.06,'other-nonmetal',16,3,'Solid',115.21,444.6,2.07,2.58,1000,200.4,88,0.71,'史前時期','古代文明',[2,8,6],'[Ne] 3s² 3p⁴',[-2,4,6],[2,1,3,5,-1]],
  [17,'Cl','氯','Chlorine',35.45,'halogen',17,3,'Gas',-101.5,-34.04,0.003214,3.16,1251,349.0,79,0.479,'1774','Carl Wilhelm Scheele',[2,8,7],'[Ne] 3s² 3p⁵',[-1,1,3,5,7],[2,4,6]],
  [18,'Ar','氬','Argon',39.948,'noble-gas',18,3,'Gas',-189.34,-185.85,0.001784,null,1521,0,71,0.52,'1894','Lord Rayleigh & W. Ramsay',[2,8,8],'[Ne] 3s² 3p⁶',[0],[]],
  [19,'K','鉀','Potassium',39.098,'alkali-metal',1,4,'Solid',63.5,759,0.89,0.82,419,48.4,243,0.757,'1807','Humphry Davy',[2,8,8,1],'[Ar] 4s¹',[1],[-1]],
  [20,'Ca','鈣','Calcium',40.078,'alkaline-earth-metal',2,4,'Solid',842,1484,1.55,1.00,590,2.37,194,0.647,'1808','Humphry Davy',[2,8,8,2],'[Ar] 4s²',[2],[1]],
  [21,'Sc','鈧','Scandium',44.956,'transition-metal',3,4,'Solid',1541,2836,2.985,1.36,633,18.1,184,0.568,'1879','Lars Fredrik Nilson',[2,8,9,2],'[Ar] 3d¹ 4s²',[3],[1,2]],
  [22,'Ti','鈦','Titanium',47.867,'transition-metal',4,4,'Solid',1668,3287,4.506,1.54,659,7.6,176,0.523,'1791','William Gregor',[2,8,10,2],'[Ar] 3d² 4s²',[4],[2,3,-1]],
  [23,'V','釩','Vanadium',50.942,'transition-metal',5,4,'Solid',1910,3407,6.11,1.63,651,50.6,171,0.489,'1801','Andrés Manuel del Río',[2,8,11,2],'[Ar] 3d³ 4s²',[5,4,3,2],[1,-1]],
  [24,'Cr','鉻','Chromium',51.996,'transition-metal',6,4,'Solid',1907,2671,7.19,1.66,653,64.3,166,0.449,'1797','Louis Nicolas Vauquelin',[2,8,13,1],'[Ar] 3d⁵ 4s¹',[3,6,2],[1,4,5,-1,-2]],
  [25,'Mn','錳','Manganese',54.938,'transition-metal',7,4,'Solid',1246,2061,7.21,1.55,717,0,161,0.479,'1774','Johan Gottlieb Gahn',[2,8,13,2],'[Ar] 3d⁵ 4s²',[2,4,7],[3,6,1,5,-1,-2,-3]],
  [26,'Fe','鐵','Iron',55.845,'transition-metal',8,4,'Solid',1538,2862,7.874,1.83,763,15.7,156,0.449,'史前時期','古代文明',[2,8,14,2],'[Ar] 3d⁶ 4s²',[2,3],[4,6,1,-2]],
  [27,'Co','鈷','Cobalt',58.933,'transition-metal',9,4,'Solid',1495,2927,8.90,1.88,760,63.7,152,0.421,'1735','Georg Brandt',[2,8,15,2],'[Ar] 3d⁷ 4s²',[2,3],[1,4,5,-1]],
  [28,'Ni','鎳','Nickel',58.693,'transition-metal',10,4,'Solid',1455,2730,8.908,1.91,737,112,149,0.444,'1751','Axel Fredrik Cronstedt',[2,8,16,2],'[Ar] 3d⁸ 4s²',[2],[3,4,1,-1]],
  [29,'Cu','銅','Copper',63.546,'transition-metal',11,4,'Solid',1084.62,2562,8.96,1.90,746,118.4,145,0.385,'史前時期','古代文明',[2,8,18,1],'[Ar] 3d¹⁰ 4s¹',[2,1],[3,4]],
  [30,'Zn','鋅','Zinc',65.38,'transition-metal',12,4,'Solid',419.53,907,7.14,1.65,906,0,142,0.388,'1746','Andreas Sigismund Marggraf',[2,8,18,2],'[Ar] 3d¹⁰ 4s²',[2],[1]],
  [31,'Ga','鎵','Gallium',69.723,'post-transition-metal',13,4,'Solid',29.76,2400,5.91,1.81,579,28.9,136,0.371,'1875','Lecoq de Boisbaudran',[2,8,18,3],'[Ar] 3d¹⁰ 4s² 4p¹',[3],[1,2]],
  [32,'Ge','鍺','Germanium',72.630,'metalloid',14,4,'Solid',938.25,2833,5.323,2.01,762,119,125,0.32,'1886','Clemens Winkler',[2,8,18,4],'[Ar] 3d¹⁰ 4s² 4p²',[4,2],[-4,1,3]],
  [33,'As','砷','Arsenic',74.922,'metalloid',15,4,'Solid',817,614,5.727,2.18,947,78,114,0.329,'約 1250','Albertus Magnus',[2,8,18,5],'[Ar] 3d¹⁰ 4s² 4p³',[-3,3,5],[2,1]],
  [34,'Se','硒','Selenium',78.971,'other-nonmetal',16,4,'Solid',221,685,4.81,2.55,941,195.0,103,0.321,'1817','Jöns Jacob Berzelius',[2,8,18,6],'[Ar] 3d¹⁰ 4s² 4p⁴',[-2,4,6],[2,1]],
  [35,'Br','溴','Bromine',79.904,'halogen',17,4,'Liquid',-7.2,58.8,3.1028,2.96,1140,324.6,94,0.474,'1826','Antoine Jérôme Balard',[2,8,18,7],'[Ar] 3d¹⁰ 4s² 4p⁵',[-1,1,3,5],[4,7]],
  [36,'Kr','氪','Krypton',83.798,'noble-gas',18,4,'Gas',-157.37,-153.415,0.003749,3.00,1351,0,88,0.248,'1898','William Ramsay',[2,8,18,8],'[Ar] 3d¹⁰ 4s² 4p⁶',[0],[2]],
  [37,'Rb','銣','Rubidium',85.468,'alkali-metal',1,5,'Solid',39.3,688,1.532,0.82,403,46.9,265,0.363,'1861','Robert Bunsen',[2,8,18,8,1],'[Kr] 5s¹',[1],[-1]],
  [38,'Sr','鍶','Strontium',87.62,'alkaline-earth-metal',2,5,'Solid',777,1377,2.64,0.95,550,5.03,219,0.301,'1790','Adair Crawford',[2,8,18,8,2],'[Kr] 5s²',[2],[1]],
  [39,'Y','釔','Yttrium',88.906,'transition-metal',3,5,'Solid',1526,2930,4.472,1.22,600,29.6,212,0.298,'1794','Johan Gadolin',[2,8,18,9,2],'[Kr] 4d¹ 5s²',[3],[1,2]],
  [40,'Zr','鋯','Zirconium',91.224,'transition-metal',4,5,'Solid',1855,4377,6.52,1.33,640,41.1,206,0.278,'1789','Martin Heinrich Klaproth',[2,8,18,10,2],'[Kr] 4d² 5s²',[4],[1,2,3]],
  [41,'Nb','鈮','Niobium',92.906,'transition-metal',5,5,'Solid',2477,4744,8.57,1.60,652,86.1,198,0.265,'1801','Charles Hatchett',[2,8,18,12,1],'[Kr] 4d⁴ 5s¹',[5],[3,4,2,-1]],
  [42,'Mo','鉬','Molybdenum',95.95,'transition-metal',6,5,'Solid',2623,4639,10.28,2.16,684,71.9,190,0.251,'1778','Carl Wilhelm Scheele',[2,8,18,13,1],'[Kr] 4d⁵ 5s¹',[6,4],[2,3,5,-2]],
  [43,'Tc','鎝','Technetium',98,'transition-metal',7,5,'Solid',2157,4265,11.0,1.90,702,53,183,null,'1937','Carlo Perrier & Emilio Segrè',[2,8,18,13,2],'[Kr] 4d⁵ 5s²',[7,4],[2,3,5,6]],
  [44,'Ru','釕','Ruthenium',101.07,'transition-metal',8,5,'Solid',2334,4150,12.45,2.20,710,101.3,178,0.238,'1844','Karl Ernst Claus',[2,8,18,15,1],'[Kr] 4d⁷ 5s¹',[3,4],[2,6,8,-2]],
  [45,'Rh','銠','Rhodium',102.91,'transition-metal',9,5,'Solid',1964,3695,12.41,2.28,720,109.7,173,0.243,'1803','William Hyde Wollaston',[2,8,18,16,1],'[Kr] 4d⁸ 5s¹',[3],[1,2,4,6]],
  [46,'Pd','鈀','Palladium',106.42,'transition-metal',10,5,'Solid',1554.9,2963,12.023,2.20,804,53.7,169,0.244,'1803','William Hyde Wollaston',[2,8,18,18],'[Kr] 4d¹⁰',[2,4],[0,1]],
  [47,'Ag','銀','Silver',107.87,'transition-metal',11,5,'Solid',961.78,2162,10.49,1.93,731,125.6,165,0.235,'史前時期','古代文明',[2,8,18,18,1],'[Kr] 4d¹⁰ 5s¹',[1],[2,3]],
  [48,'Cd','鎘','Cadmium',112.41,'transition-metal',12,5,'Solid',321.07,767,8.65,1.69,868,0,161,0.232,'1817','Friedrich Stromeyer',[2,8,18,18,2],'[Kr] 4d¹⁰ 5s²',[2],[1]],
  [49,'In','銦','Indium',114.82,'post-transition-metal',13,5,'Solid',156.60,2072,7.31,1.78,558,28.9,156,0.233,'1863','Ferdinand Reich',[2,8,18,18,3],'[Kr] 4d¹⁰ 5s² 5p¹',[3],[1,2]],
  [50,'Sn','錫','Tin',118.71,'post-transition-metal',14,5,'Solid',231.93,2602,7.365,1.96,709,107.3,145,0.228,'史前時期','古代文明',[2,8,18,18,4],'[Kr] 4d¹⁰ 5s² 5p²',[4,2],[-4]],
  [51,'Sb','銻','Antimony',121.76,'metalloid',15,5,'Solid',630.63,1635,6.697,2.05,834,103.2,133,0.207,'史前時期','古代文明',[2,8,18,18,5],'[Kr] 4d¹⁰ 5s² 5p³',[-3,3,5],[1]],
  [52,'Te','碲','Tellurium',127.60,'metalloid',16,5,'Solid',449.51,988,6.24,2.10,869,190.2,123,0.202,'1782','Franz-Joseph Müller',[2,8,18,18,6],'[Kr] 4d¹⁰ 5s² 5p⁴',[-2,4,6],[2]],
  [53,'I','碘','Iodine',126.90,'halogen',17,5,'Solid',113.7,184.3,4.933,2.66,1008,295.2,115,0.214,'1811','Bernard Courtois',[2,8,18,18,7],'[Kr] 4d¹⁰ 5s² 5p⁵',[-1,1,5,7],[3,4]],
  [54,'Xe','氙','Xenon',131.29,'noble-gas',18,5,'Gas',-111.75,-108.1,0.005894,2.60,1170,0,108,0.158,'1898','William Ramsay',[2,8,18,18,8],'[Kr] 4d¹⁰ 5s² 5p⁶',[0],[2,4,6,8]],
  [55,'Cs','銫','Caesium',132.91,'alkali-metal',1,6,'Solid',28.44,671,1.93,0.79,376,45.5,298,0.242,'1860','Robert Bunsen',[2,8,18,18,8,1],'[Xe] 6s¹',[1],[-1]],
  [56,'Ba','鋇','Barium',137.33,'alkaline-earth-metal',2,6,'Solid',727,1845,3.51,0.89,503,13.95,253,0.204,'1808','Humphry Davy',[2,8,18,18,8,2],'[Xe] 6s²',[2],[1]],
  [57,'La','鑭','Lanthanum',138.91,'lanthanide',3,6,'Solid',920,3464,6.162,1.10,538,48,195,0.195,'1839','Carl Gustaf Mosander',[2,8,18,18,9,2],'[Xe] 5d¹ 6s²',[3],[2]],
  [58,'Ce','鈰','Cerium',140.12,'lanthanide',4,6,'Solid',795,3443,6.77,1.12,534,50,185,0.192,'1803','Jöns Jacob Berzelius',[2,8,18,19,9,2],'[Xe] 4f¹ 5d¹ 6s²',[3,4],[2]],
  [59,'Pr','鐠','Praseodymium',140.91,'lanthanide',5,6,'Solid',935,3520,6.77,1.13,527,50,247,0.193,'1885','Carl Auer von Welsbach',[2,8,18,21,8,2],'[Xe] 4f³ 6s²',[3],[2,4]],
  [60,'Nd','釹','Neodymium',144.24,'lanthanide',6,6,'Solid',1024,3074,7.01,1.14,533,50,206,0.19,'1885','Carl Auer von Welsbach',[2,8,18,22,8,2],'[Xe] 4f⁴ 6s²',[3],[2,4]],
  [61,'Pm','鉕','Promethium',145,'lanthanide',7,6,'Solid',1042,3000,7.26,1.13,540,50,205,null,'1945','Jacob A. Marinsky',[2,8,18,23,8,2],'[Xe] 4f⁵ 6s²',[3],[2]],
  [62,'Sm','釤','Samarium',150.36,'lanthanide',8,6,'Solid',1072,1900,7.52,1.17,545,50,238,0.197,'1879','Lecoq de Boisbaudran',[2,8,18,24,8,2],'[Xe] 4f⁶ 6s²',[3],[2]],
  [63,'Eu','銪','Europium',151.96,'lanthanide',9,6,'Solid',826,1529,5.244,1.20,547,50,231,0.182,'1901','Eugène-Anatole Demarçay',[2,8,18,25,8,2],'[Xe] 4f⁷ 6s²',[3,2],[]],
  [64,'Gd','釓','Gadolinium',157.25,'lanthanide',10,6,'Solid',1312,3273,7.90,1.20,593,50,233,0.236,'1880','Jean Charles Galissard de Marignac',[2,8,18,25,9,2],'[Xe] 4f⁷ 5d¹ 6s²',[3],[1,2]],
  [65,'Tb','鋱','Terbium',158.93,'lanthanide',11,6,'Solid',1356,3123,8.23,1.20,566,50,225,0.182,'1843','Carl Gustaf Mosander',[2,8,18,27,8,2],'[Xe] 4f⁹ 6s²',[3],[1,2,4]],
  [66,'Dy','鏑','Dysprosium',162.50,'lanthanide',12,6,'Solid',1407,2562,8.54,1.22,573,50,228,0.17,'1886','Lecoq de Boisbaudran',[2,8,18,28,8,2],'[Xe] 4f¹⁰ 6s²',[3],[2,4]],
  [67,'Ho','鈥','Holmium',164.93,'lanthanide',13,6,'Solid',1461,2600,8.79,1.23,581,50,226,0.165,'1878','Marc Delafontaine',[2,8,18,29,8,2],'[Xe] 4f¹¹ 6s²',[3],[2]],
  [68,'Er','鉺','Erbium',167.26,'lanthanide',14,6,'Solid',1529,2868,9.066,1.24,589,50,226,0.168,'1843','Carl Gustaf Mosander',[2,8,18,30,8,2],'[Xe] 4f¹² 6s²',[3],[2]],
  [69,'Tm','銩','Thulium',168.93,'lanthanide',15,6,'Solid',1545,1950,9.32,1.25,597,50,222,0.16,'1879','Per Teodor Cleve',[2,8,18,31,8,2],'[Xe] 4f¹³ 6s²',[3],[2]],
  [70,'Yb','鐿','Ytterbium',173.05,'lanthanide',16,6,'Solid',824,1196,6.90,1.10,603,50,222,0.155,'1878','Jean Charles Galissard de Marignac',[2,8,18,32,8,2],'[Xe] 4f¹⁴ 6s²',[3,2],[]],
  [71,'Lu','鎦','Lutetium',174.97,'lanthanide',17,6,'Solid',1652,3402,9.841,1.27,524,50,217,0.154,'1907','Georges Urbain',[2,8,18,32,9,2],'[Xe] 4f¹⁴ 5d¹ 6s²',[3],[]],
  [72,'Hf','鉿','Hafnium',178.49,'transition-metal',4,6,'Solid',2233,4603,13.31,1.30,659,0,208,0.144,'1923','Dirk Coster & George de Hevesy',[2,8,18,32,10,2],'[Xe] 4f¹⁴ 5d² 6s²',[4],[2,3]],
  [73,'Ta','鉭','Tantalum',180.95,'transition-metal',5,6,'Solid',3017,5458,16.69,1.50,761,31,200,0.14,'1802','Anders Gustaf Ekeberg',[2,8,18,32,11,2],'[Xe] 4f¹⁴ 5d³ 6s²',[5],[3,4]],
  [74,'W','鎢','Tungsten',183.84,'transition-metal',6,6,'Solid',3422,5555,19.25,2.36,770,78.6,193,0.132,'1783','Juan José & Fausto Elhuyar',[2,8,18,32,12,2],'[Xe] 4f¹⁴ 5d⁴ 6s²',[6,4],[2,3,5,-2]],
  [75,'Re','錸','Rhenium',186.21,'transition-metal',7,6,'Solid',3186,5596,21.02,1.90,760,14.5,188,0.137,'1925','Walter Noddack & Ida Tacke',[2,8,18,32,13,2],'[Xe] 4f¹⁴ 5d⁵ 6s²',[7,4],[2,3,5,6,-1]],
  [76,'Os','鋨','Osmium',190.23,'transition-metal',8,6,'Solid',3033,5012,22.59,2.20,840,106.1,185,0.13,'1803','Smithson Tennant',[2,8,18,32,14,2],'[Xe] 4f¹⁴ 5d⁶ 6s²',[4,8],[2,3,6,-2]],
  [77,'Ir','銥','Iridium',192.22,'transition-metal',9,6,'Solid',2446,4428,22.56,2.20,880,151.0,180,0.131,'1803','Smithson Tennant',[2,8,18,32,15,2],'[Xe] 4f¹⁴ 5d⁷ 6s²',[3,4],[1,2,6,-1]],
  [78,'Pt','鉑','Platinum',195.08,'transition-metal',10,6,'Solid',1768.3,3825,21.45,2.28,870,205.3,177,0.133,'1735','Antonio de Ulloa',[2,8,18,32,17,1],'[Xe] 4f¹⁴ 5d⁹ 6s¹',[2,4],[0,5,6]],
  [79,'Au','金','Gold',196.97,'transition-metal',11,6,'Solid',1064.18,2856,19.30,2.54,890,222.8,174,0.129,'史前時期','古代文明',[2,8,18,32,18,1],'[Xe] 4f¹⁴ 5d¹⁰ 6s¹',[3,1],[-1,2,5]],
  [80,'Hg','汞','Mercury',200.59,'transition-metal',12,6,'Liquid',-38.83,356.73,13.534,2.00,1007,0,171,0.14,'史前時期','古代文明',[2,8,18,32,18,2],'[Xe] 4f¹⁴ 5d¹⁰ 6s²',[2,1],[]],
  [81,'Tl','鉈','Thallium',204.38,'post-transition-metal',13,6,'Solid',304,1473,11.85,1.62,589,19.2,156,0.129,'1861','William Crookes',[2,8,18,32,18,3],'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹',[1,3],[]],
  [82,'Pb','鉛','Lead',207.2,'post-transition-metal',14,6,'Solid',327.46,1749,11.34,2.33,716,35.1,154,0.129,'史前時期','古代文明',[2,8,18,32,18,4],'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²',[2,4],[-4]],
  [83,'Bi','鉍','Bismuth',208.98,'post-transition-metal',15,6,'Solid',271.5,1564,9.78,2.02,703,91.2,143,0.122,'1753','Claude François Geoffroy',[2,8,18,32,18,5],'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³',[3,5],[-3]],
  [84,'Po','釙','Polonium',209,'post-transition-metal',16,6,'Solid',254,962,9.196,2.00,812,183.3,135,null,'1898','Marie & Pierre Curie',[2,8,18,32,18,6],'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴',[2,4],[-2,6]],
  [85,'At','砈','Astatine',210,'halogen',17,6,'Solid',302,337,6.35,2.20,899,270.1,127,null,'1940','Dale R. Corson',[2,8,18,32,18,7],'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵',[-1,1],[3,5,7]],
  [86,'Rn','氡','Radon',222,'noble-gas',18,6,'Gas',-71,-61.7,0.00973,2.20,1037,0,120,0.094,'1900','Friedrich Ernst Dorn',[2,8,18,32,18,8],'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶',[0],[2]],
  [87,'Fr','鍅','Francium',223,'alkali-metal',1,7,'Solid',27,677,1.87,0.70,380,44.0,348,null,'1939','Marguerite Perey',[2,8,18,32,18,8,1],'[Rn] 7s¹',[1],[]],
  [88,'Ra','鐳','Radium',226,'alkaline-earth-metal',2,7,'Solid',700,1737,5.50,0.90,509,9.65,283,0.094,'1898','Marie & Pierre Curie',[2,8,18,32,18,8,2],'[Rn] 7s²',[2],[]],
  [89,'Ac','錒','Actinium',227,'actinide',3,7,'Solid',1050,3198,10.07,1.10,499,33.8,195,0.12,'1899','André-Louis Debierne',[2,8,18,32,18,9,2],'[Rn] 6d¹ 7s²',[3],[]],
  [90,'Th','釷','Thorium',232.04,'actinide',4,7,'Solid',1750,4788,11.72,1.30,587,null,180,0.113,'1829','Jöns Jacob Berzelius',[2,8,18,32,18,10,2],'[Rn] 6d² 7s²',[4],[2,3]],
  [91,'Pa','鏷','Protactinium',231.04,'actinide',5,7,'Solid',1568,4027,15.37,1.50,568,null,180,null,'1913','Kasimir Fajans',[2,8,18,32,20,9,2],'[Rn] 5f² 6d¹ 7s²',[5,4],[3]],
  [92,'U','鈾','Uranium',238.03,'actinide',6,7,'Solid',1132.2,4131,19.1,1.38,598,null,175,0.116,'1789','Martin Heinrich Klaproth',[2,8,18,32,21,9,2],'[Rn] 5f³ 6d¹ 7s²',[6,4],[3,5]],
  [93,'Np','錼','Neptunium',237,'actinide',7,7,'Solid',644,3902,20.45,1.36,605,null,175,null,'1940','Edwin McMillan',[2,8,18,32,22,9,2],'[Rn] 5f⁴ 6d¹ 7s²',[5,4],[3,6,7]],
  [94,'Pu','鈽','Plutonium',244,'actinide',8,7,'Solid',639.4,3228,19.816,1.28,585,null,175,null,'1940','Glenn T. Seaborg',[2,8,18,32,24,8,2],'[Rn] 5f⁶ 7s²',[4,3],[5,6,7]],
  [95,'Am','鋂','Americium',243,'actinide',9,7,'Solid',1176,2607,12.0,1.30,578,null,175,null,'1944','Glenn T. Seaborg',[2,8,18,32,25,8,2],'[Rn] 5f⁷ 7s²',[3],[2,4,5,6]],
  [96,'Cm','鋦','Curium',247,'actinide',10,7,'Solid',1340,3110,13.51,1.30,581,null,176,null,'1944','Glenn T. Seaborg',[2,8,18,32,25,9,2],'[Rn] 5f⁷ 6d¹ 7s²',[3],[4]],
  [97,'Bk','鉳','Berkelium',247,'actinide',11,7,'Solid',986,2627,14.78,1.30,601,null,176,null,'1949','Lawrence Berkeley Lab',[2,8,18,32,27,8,2],'[Rn] 5f⁹ 7s²',[3,4],[]],
  [98,'Cf','鉲','Californium',251,'actinide',12,7,'Solid',900,1470,15.1,1.30,608,null,176,null,'1950','Lawrence Berkeley Lab',[2,8,18,32,28,8,2],'[Rn] 5f¹⁰ 7s²',[3],[2,4]],
  [99,'Es','鑀','Einsteinium',252,'actinide',13,7,'Solid',860,996,8.84,1.30,619,null,176,null,'1952','Albert Ghiorso',[2,8,18,32,29,8,2],'[Rn] 5f¹¹ 7s²',[3],[2]],
  [100,'Fm','鐨','Fermium',257,'actinide',14,7,'Solid',1527,null,9.7,1.30,627,null,null,null,'1952','Albert Ghiorso',[2,8,18,32,30,8,2],'[Rn] 5f¹² 7s²',[3],[2]],
  [101,'Md','鍆','Mendelevium',258,'actinide',15,7,'Solid',827,null,10.3,1.30,635,null,null,null,'1955','Lawrence Berkeley Lab',[2,8,18,32,31,8,2],'[Rn] 5f¹³ 7s²',[3,2],[]],
  [102,'No','鍩','Nobelium',259,'actinide',16,7,'Solid',827,null,9.9,1.30,642,null,null,null,'1958','JINR Dubna',[2,8,18,32,32,8,2],'[Rn] 5f¹⁴ 7s²',[2,3],[]],
  [103,'Lr','鐒','Lawrencium',266,'actinide',17,7,'Solid',1627,null,15.6,1.30,470,null,null,null,'1961','Lawrence Berkeley Lab',[2,8,18,32,32,8,3],'[Rn] 5f¹⁴ 7s² 7p¹',[3],[]],
  [104,'Rf','鑪','Rutherfordium',267,'transition-metal',4,7,'Unknown',2100,5500,23.2,null,580,null,null,null,'1964','JINR Dubna',[2,8,18,32,32,10,2],'[Rn] 5f¹⁴ 6d² 7s²',[4],[]],
  [105,'Db','𨧀','Dubnium',268,'transition-metal',5,7,'Unknown',null,null,29.3,null,665,null,null,null,'1967','JINR Dubna',[2,8,18,32,32,11,2],'[Rn] 5f¹⁴ 6d³ 7s²',[5],[]],
  [106,'Sg','𨭎','Seaborgium',269,'transition-metal',6,7,'Unknown',null,null,35.0,null,757,null,null,null,'1974','Lawrence Berkeley Lab',[2,8,18,32,32,12,2],'[Rn] 5f¹⁴ 6d⁴ 7s²',[6],[]],
  [107,'Bh','𨨏','Bohrium',270,'transition-metal',7,7,'Unknown',null,null,37.1,null,740,null,null,null,'1981','GSI Darmstadt',[2,8,18,32,32,13,2],'[Rn] 5f¹⁴ 6d⁵ 7s²',[7],[]],
  [108,'Hs','𨭆','Hassium',277,'transition-metal',8,7,'Unknown',null,null,40.7,null,730,null,null,null,'1984','GSI Darmstadt',[2,8,18,32,32,14,2],'[Rn] 5f¹⁴ 6d⁶ 7s²',[8],[]],
  [109,'Mt','䥑','Meitnerium',278,'unknown',9,7,'Unknown',null,null,37.4,null,800,null,null,null,'1982','GSI Darmstadt',[2,8,18,32,32,15,2],'[Rn] 5f¹⁴ 6d⁷ 7s²',[3],[1,6]],
  [110,'Ds','鐽','Darmstadtium',281,'unknown',10,7,'Unknown',null,null,34.8,null,960,null,null,null,'1994','GSI Darmstadt',[2,8,18,32,32,17,1],'[Rn] 5f¹⁴ 6d⁹ 7s¹',[2],[4,6]],
  [111,'Rg','錀','Roentgenium',282,'unknown',11,7,'Unknown',null,null,28.7,null,1020,null,null,null,'1994','GSI Darmstadt',[2,8,18,32,32,18,1],'[Rn] 5f¹⁴ 6d¹⁰ 7s¹',[3],[1,5]],
  [112,'Cn','鎶','Copernicium',285,'transition-metal',12,7,'Unknown',null,null,14.0,null,1155,null,null,null,'1996','GSI Darmstadt',[2,8,18,32,32,18,2],'[Rn] 5f¹⁴ 6d¹⁰ 7s²',[2],[4]],
  [113,'Nh','鉨','Nihonium',286,'post-transition-metal',13,7,'Unknown',430,1130,16.0,null,705,null,null,null,'2004','RIKEN Japan',[2,8,18,32,32,18,3],'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹',[1],[3]],
  [114,'Fl','鈇','Flerovium',289,'post-transition-metal',14,7,'Unknown',-73,107,11.4,null,824,null,null,null,'1999','JINR Dubna',[2,8,18,32,32,18,4],'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²',[2],[4]],
  [115,'Mc','鏌','Moscovium',290,'unknown',15,7,'Unknown',400,1100,13.5,null,538,null,null,null,'2003','JINR Dubna',[2,8,18,32,32,18,5],'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³',[1,3],[]],
  [116,'Lv','鉝','Livermorium',293,'unknown',16,7,'Unknown',435,812,12.9,null,664,null,null,null,'2000','JINR Dubna',[2,8,18,32,32,18,6],'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴',[2],[4]],
  [117,'Ts','鿬','Tennessine',294,'unknown',17,7,'Unknown',450,610,7.2,null,743,null,null,null,'2010','JINR & ORNL',[2,8,18,32,32,18,7],'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵',[-1,1],[3,5]],
  [118,'Og','鿫','Oganesson',294,'unknown',18,7,'Unknown',52,177,7.2,null,860,null,null,null,'2002','JINR Dubna',[2,8,18,32,32,18,8],'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶',[0],[2,4]],
];

// Curated highlights for key elements (uses, STSE, hazards, common ions, characteristic emission lines)
const CURATED_EXTRAS = {
  1: {
    commonIons: [{ formula: 'H⁺', name: '氫離子 (Hydron)' }, { formula: 'H⁻', name: '氫負離子 (Hydride)' }],
    uses: '合成氨 (哈伯法)、氫燃料電池、油脂氫化、火箭推進劑',
    stse: '綠氫能源轉型 • 燃料電池電動車 • 重水 (D₂O) 核反應爐',
    hazards: '高度易燃氣體，與空氣混合具爆炸風險',
    spectrum: [{ wl: 410.2, stage: 'I', intensity: 0.45 }, { wl: 434.0, stage: 'I', intensity: 0.7 }, { wl: 486.1, stage: 'I', intensity: 0.85 }, { wl: 656.3, stage: 'I', intensity: 1.0 }],
  },
  2: {
    commonIons: [],
    uses: 'MRI 超導磁體冷卻劑、飛艇與氣球填充、潛水呼吸混合氣、半導體保護氣',
    stse: '低溫超導醫療影像 • 不可再生地球資源保育',
    hazards: '無毒但高濃度會造成缺氧窒息',
    spectrum: [{ wl: 447.1, stage: 'I', intensity: 0.8 }, { wl: 471.3, stage: 'I', intensity: 0.5 }, { wl: 501.6, stage: 'I', intensity: 0.75 }, { wl: 587.6, stage: 'I', intensity: 1.0 }, { wl: 667.8, stage: 'I', intensity: 0.8 }, { wl: 706.5, stage: 'I', intensity: 0.6 }],
  },
  3: {
    commonIons: [{ formula: 'Li⁺', name: '鋰離子' }],
    uses: '電動車與手機鋰離子電池、航空鋁鋰合金、精神醫學情緒穩定劑',
    stse: '全球電動車供應鏈核心 • 鹽湖提鋰與環境水資源平衡',
    hazards: '遇水劇烈反應產生氫氣與熱，具腐蝕性與易燃性',
    spectrum: [{ wl: 460.3, stage: 'I', intensity: 0.5 }, { wl: 610.4, stage: 'I', intensity: 0.7 }, { wl: 670.8, stage: 'I', intensity: 1.0 }],
  },
  6: {
    commonIons: [{ formula: 'CO₃²⁻', name: '碳酸根' }, { formula: 'HCO₃⁻', name: '碳酸氫根' }],
    uses: '有機生命骨架、石墨烯與碳纖維材料、鑽石工業切削、活性碳濾水',
    stse: '碳循環與氣候變遷 • 淨零碳排技術 • 放射性碳-14 定年法',
    hazards: '元素碳無毒，但一氧化碳 (CO) 劇毒、二氧化碳過量導致溫室效應',
    spectrum: [{ wl: 426.7, stage: 'II', intensity: 0.85 }, { wl: 477.2, stage: 'I', intensity: 0.55 }, { wl: 505.2, stage: 'I', intensity: 0.65 }, { wl: 658.8, stage: 'II', intensity: 0.8 }],
  },
  7: {
    commonIons: [{ formula: 'N³⁻', name: '氮離子' }, { formula: 'NO₃⁻', name: '硝酸根' }, { formula: 'NH₄⁺', name: '銨根' }],
    uses: '氮肥製造、液態氮超低溫冷凍、食品充氮保鮮、電子業惰性保護氣',
    stse: '哈伯法養活全球半數人口 • 氮肥流失造成水體優養化',
    hazards: '液態氮會導致嚴重凍傷；密閉空間高濃度氮氣具窒息風險',
    spectrum: [{ wl: 410.0, stage: 'I', intensity: 0.5 }, { wl: 500.5, stage: 'II', intensity: 0.9 }, { wl: 567.9, stage: 'II', intensity: 0.75 }, { wl: 648.2, stage: 'I', intensity: 0.65 }, { wl: 746.8, stage: 'I', intensity: 0.85 }],
  },
  8: {
    commonIons: [{ formula: 'O²⁻', name: '氧離子' }, { formula: 'OH⁻', name: '氫氧根' }],
    uses: '醫療供氧、鋼鐵煉製、火箭氧化劑、臭氧水消毒與殺菌',
    stse: '地球大氣臭氧層保護 • 光合作用與細胞呼吸的核心',
    hazards: '強助燃劑，純氧環境下極易引發劇烈燃燒',
    spectrum: [{ wl: 436.8, stage: 'I', intensity: 0.55 }, { wl: 533.0, stage: 'I', intensity: 0.6 }, { wl: 615.8, stage: 'I', intensity: 0.8 }, { wl: 700.2, stage: 'I', intensity: 0.7 }],
  },
  11: {
    commonIons: [{ formula: 'Na⁺', name: '鈉離子' }],
    uses: '高壓鈉氣路燈、食鹽 (NaCl) 與化工原料、液態鈉快中子反應爐冷卻劑',
    stse: '神經衝動電位傳導關鍵離子 • 新世代鈉離子儲能電池',
    hazards: '遇水劇烈爆炸反應並釋放氫氣，必須保存在礦物油中',
    spectrum: [{ wl: 568.8, stage: 'I', intensity: 0.4 }, { wl: 589.0, stage: 'I', intensity: 1.0 }, { wl: 589.6, stage: 'I', intensity: 0.95 }, { wl: 615.4, stage: 'I', intensity: 0.35 }],
  },
  17: {
    commonIons: [{ formula: 'Cl⁻', name: '氯離子' }, { formula: 'ClO⁻', name: '次氯酸根' }],
    uses: '自來水殺菌消毒、PVC 塑膠製造、漂白劑與鹽酸工業合成',
    stse: '公共衛生飲水淨化革命 • 氟氯碳化物對臭氧層的影響',
    hazards: '黃綠色劇毒刺激性氣體，吸入會嚴重損傷呼吸道',
    spectrum: [{ wl: 479.5, stage: 'II', intensity: 0.85 }, { wl: 481.0, stage: 'II', intensity: 0.8 }, { wl: 521.8, stage: 'II', intensity: 0.75 }, { wl: 542.3, stage: 'II', intensity: 0.7 }],
  },
  26: {
    commonIons: [{ formula: 'Fe²⁺', name: '亞鐵離子 Iron(II)' }, { formula: 'Fe³⁺', name: '鐵離子 Iron(III)' }],
    uses: '建築鋼筋與不鏽鋼合金、馬達磁性核心、人體血紅素氧氣運輸',
    stse: '人類文明鐵器時代基石 • 鋼鐵業低碳氫能冶煉轉型',
    hazards: '金屬鐵安全；細鐵粉可燃，過量鐵劑攝取具毒性',
    spectrum: [{ wl: 404.6, stage: 'I', intensity: 0.8 }, { wl: 438.4, stage: 'I', intensity: 0.95 }, { wl: 495.8, stage: 'I', intensity: 0.75 }, { wl: 527.0, stage: 'I', intensity: 0.85 }, { wl: 532.8, stage: 'I', intensity: 0.8 }],
  },
  29: {
    commonIons: [{ formula: 'Cu⁺', name: '亞銅離子' }, { formula: 'Cu²⁺', name: '銅離子' }],
    uses: '電線電纜與晶片導線、熱交換散熱片、青銅與黃銅合金、抗菌表面',
    stse: '全球電氣化與再生能源電網不可或缺的關鍵金屬',
    hazards: '低毒性，但過量銅離子對水生生物具毒性',
    spectrum: [{ wl: 465.1, stage: 'I', intensity: 0.6 }, { wl: 510.6, stage: 'I', intensity: 0.9 }, { wl: 515.3, stage: 'I', intensity: 0.85 }, { wl: 521.8, stage: 'I', intensity: 1.0 }, { wl: 578.2, stage: 'I', intensity: 0.7 }],
  },
  79: {
    commonIons: [],
    uses: '貨幣與珠寶、高精密電子無腐蝕接點、航太紅外線輻射屏蔽、奈米醫學',
    stse: '經濟學（金本位制歷史） • 半導體封裝金線鍵合',
    hazards: '金屬金完全無毒（金箔可食用）；部分金化合物具刺激性或毒性',
    spectrum: [{ wl: 406.5, stage: 'I', intensity: 0.45 }, { wl: 460.7, stage: 'I', intensity: 0.72 }, { wl: 479.3, stage: 'I', intensity: 0.85 }, { wl: 583.7, stage: 'I', intensity: 0.6 }, { wl: 627.8, stage: 'I', intensity: 0.95 }],
  },
  80: {
    commonIons: [{ formula: 'Hg₂²⁺', name: '亞汞離子' }, { formula: 'Hg²⁺', name: '汞離子' }],
    uses: '歷史上用於溫度計與氣壓計、螢光燈管蒸汽、牙科銀粉合金',
    stse: '水俣公約全球減汞行動 • 生物累積與海洋生態保護',
    hazards: '劇毒重金屬，蒸氣與有機汞（甲基汞）嚴重損害中樞神經系統',
    spectrum: [{ wl: 404.7, stage: 'I', intensity: 0.8 }, { wl: 435.8, stage: 'I', intensity: 1.0 }, { wl: 546.1, stage: 'I', intensity: 1.0 }, { wl: 577.0, stage: 'I', intensity: 0.85 }, { wl: 579.1, stage: 'I', intensity: 0.85 }],
  },
  82: {
    commonIons: [{ formula: 'Pb²⁺', name: '鉛離子' }, { formula: 'Pb⁴⁺', name: '鉛(IV)離子' }],
    uses: '汽車鉛酸蓄電池、X 光與核輻射屏蔽層、配重塊',
    stse: '無鉛汽油與無鉛焊錫環保法規 • 電池循環回收體系',
    hazards: '神經毒素，具生物累積性，會損害大腦、腎臟與造血系統',
    spectrum: [{ wl: 405.8, stage: 'I', intensity: 1.0 }, { wl: 500.5, stage: 'II', intensity: 0.6 }, { wl: 560.9, stage: 'II', intensity: 0.75 }, { wl: 666.0, stage: 'II', intensity: 0.65 }],
  },
};

function getBlock(z, grp, cat) {
  if (cat === 'lanthanide' || cat === 'actinide') return 'f';
  if (z === 2) return 's';
  if (grp <= 2) return 's';
  if (grp >= 13) return 'p';
  return 'd';
}

function generateSpectrum(z) {
  // Deterministic realistic-looking visible emission lines (400-740nm) for elements without curated overrides
  const lines = [];
  const count = 4 + (z % 5);
  let seed = z * 2654435761;
  for (let i = 0; i < count; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const wl = Number((402 + (seed % 3280) / 10).toFixed(1));
    const stage = i % 3 === 0 ? 'II' : 'I';
    const intensity = Number((0.45 + ((seed >> 8) % 55) / 100).toFixed(2));
    lines.push({ wl, stage, intensity });
  }
  return lines.sort((a, b) => a.wl - b.wl);
}

function defaultUses(cat, zh) {
  switch (cat) {
    case 'alkali-metal': return `特種電池材料、光電陰極、有機合成還原劑與 ${zh} 化合物製備`;
    case 'alkaline-earth-metal': return `輕量結構合金、煙火焰色劑、耐火陶瓷與工業脫氧劑`;
    case 'transition-metal': return `高強度特種合金、工業化學催化劑、電子零件與航太材料`;
    case 'post-transition-metal': return `低熔點焊料合金、半導體摻雜材料、電子封裝與塗層`;
    case 'metalloid': return `半導體晶片基材、光纖通訊玻璃、太陽能電池與阻燃劑`;
    case 'other-nonmetal': return `基礎化學工業原料、生物體構成元素與特種材料合成`;
    case 'halogen': return `殺菌消毒、鹵素燈光源、醫藥中間體與含鹵高分子材料`;
    case 'noble-gas': return `霓虹放電光源、高純度焊接保護氣體與雷射工作介質`;
    case 'lanthanide': return `稀土強力永磁體、雷射晶體、螢幕螢光粉與催化轉換器`;
    case 'actinide': return `核能發電燃料、放射性同位素熱電機與高能物理研究`;
    default: return `超重元素核物理前沿研究（僅於粒子加速器中合成極微量）`;
  }
}

function defaultHazards(cat, z) {
  if (z >= 84) return '具強放射性，需嚴格輻射防護與專業實驗室隔離操作';
  switch (cat) {
    case 'alkali-metal': return '化學活性極高，遇水或潮濕空氣劇烈反應放熱並釋放氫氣';
    case 'halogen': return '具強氧化性與腐蝕性，蒸汽刺激呼吸道與黏膜';
    case 'noble-gas': return '化學性質極穩定無毒，但高濃度密閉空間可能導致缺氧';
    case 'actinide': return '具放射性與重金屬毒性，需嚴格控管';
    default: return '一般固態金屬/元素較穩定，但細粉或特定可溶性化合物需注意吸入與接觸防護';
  }
}

export const ELEMENTS = RAW_ELEMENTS.map((row) => {
  const [
    z, symbol, nameZh, nameEn, mass, category, group, period, phase,
    meltingPoint, boilingPoint, density, electronegativity, ionizationEnergy,
    electronAffinity, atomicRadius, specificHeat, year, discoverer, shells, config,
    oxCommon, oxPossible,
  ] = row;

  const massNumber = Math.round(mass);
  const neutrons = Math.max(0, massNumber - z);
  const block = getBlock(z, group, category);
  const curated = CURATED_EXTRAS[z] || {};
  const valence = shells[shells.length - 1];

  const isLanthanide = category === 'lanthanide';
  const isActinide = category === 'actinide';
  const gridRow = isLanthanide ? 9 : isActinide ? 10 : period;
  const gridCol = isLanthanide ? (z - 57) + 4 : isActinide ? (z - 89) + 4 : group;

  return {
    z,
    symbol,
    nameZh,
    nameEn,
    mass,
    massNumber,
    protons: z,
    neutrons,
    electrons: z,
    category,
    categoryZh: CATEGORY_MAP[category]?.zh || '未知',
    metalType: CATEGORY_MAP[category]?.metalType || '未知',
    group,
    period,
    gridRow,
    gridCol,
    block,
    phase,
    phaseZh: PHASE_ZH[phase] || '未知',
    meltingPoint,
    boilingPoint,
    density,
    electronegativity,
    ionizationEnergy,
    electronAffinity,
    atomicRadius,
    specificHeat,
    year,
    discoverer,
    shells,
    config,
    valence,
    oxidationStates: { common: oxCommon, possible: oxPossible },
    commonIons: curated.commonIons ?? [],
    isotopes: [
      { massNumber, neutrons, stable: z <= 83 && z !== 43 && z !== 61 },
      ...(z <= 83 ? [{ massNumber: massNumber + 1, neutrons: neutrons + 1, stable: z % 2 === 0 }] : []),
    ],
    uses: curated.uses || defaultUses(category, nameZh),
    stse: curated.stse || `${CATEGORY_MAP[category]?.zh || ''}在現代科技、能源與材料科學中的關鍵角色`,
    hazards: curated.hazards || defaultHazards(category, z),
    spectrum: curated.spectrum || generateSpectrum(z),
  };
});

export const ELEMENT_BY_Z = Object.fromEntries(ELEMENTS.map((el) => [el.z, el]));
export const ELEMENT_BY_SYMBOL = Object.fromEntries(ELEMENTS.map((el) => [el.symbol, el]));

// Unit formatting helpers
export function formatTemp(valC, unit = '°C') {
  if (valC === null || valC === undefined) return 'N/A';
  if (unit === 'K') return `${(valC + 273.15).toFixed(1)} K`;
  if (unit === '°F') return `${((valC * 9) / 5 + 32).toFixed(1)} °F`;
  return `${valC.toFixed(1)} °C`;
}

export function formatDensity(valGcm3, unit = 'g/cm³') {
  if (valGcm3 === null || valGcm3 === undefined) return 'N/A';
  if (unit === 'kg/m³') return `${(valGcm3 * 1000).toFixed(valGcm3 < 0.01 ? 2 : 0)} kg/m³`;
  if (unit === 'lb/ft³') return `${(valGcm3 * 62.428).toFixed(2)} lb/ft³`;
  if (valGcm3 < 0.02) return `${(valGcm3 * 1000).toFixed(3)} g/L`;
  return `${valGcm3.toFixed(valGcm3 < 1 ? 3 : 2)} g/cm³`;
}

export function formatEnergy(valKj, unit = 'kJ/mol') {
  if (valKj === null || valKj === undefined) return 'N/A';
  if (unit === 'eV') return `${(valKj / 96.485).toFixed(2)} eV`;
  return `${valKj} kJ/mol`;
}

export function formatMass(mass, mode = '3dec') {
  if (mode === 'full') return String(mass);
  return Number(mass).toFixed(mass >= 100 && Number.isInteger(mass) ? 0 : 3);
}

// Convert visible light wavelength (380-750 nm) to hex RGB color
export function wavelengthToColor(wl) {
  let r = 0, g = 0, b = 0;
  if (wl >= 380 && wl < 440) {
    r = -(wl - 440) / (440 - 380);
    g = 0;
    b = 1;
  } else if (wl >= 440 && wl < 490) {
    r = 0;
    g = (wl - 440) / (490 - 440);
    b = 1;
  } else if (wl >= 490 && wl < 510) {
    r = 0;
    g = 1;
    b = -(wl - 510) / (510 - 490);
  } else if (wl >= 510 && wl < 580) {
    r = (wl - 510) / (580 - 510);
    g = 1;
    b = 0;
  } else if (wl >= 580 && wl < 645) {
    r = 1;
    g = -(wl - 645) / (645 - 580);
    b = 0;
  } else if (wl >= 645 && wl <= 750) {
    r = 1;
    g = 0;
    b = 0;
  }
  const factor = wl > 700 ? 0.3 + (0.7 * (750 - wl)) / 50 : wl < 420 ? 0.3 + (0.7 * (wl - 380)) / 40 : 1;
  const toHex = (c) => Math.round(Math.pow(c * factor, 0.8) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
