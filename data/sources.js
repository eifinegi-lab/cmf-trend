// 2024–2027 真实核验趋势信源矩阵（四大维度 · 15+ 权威机构）
const CMF_SOURCES = {
  basf27: {
    name: 'BASF / Surventis Automotive Color Trends 2026–2027 (NEXISTENTIAL / Horizon Flux)',
    short: 'BASF / Surventis 26–27',
    category: '汽车涂料',
    url: 'https://www.basf.com/global/en/media/news-releases/2025/09/p-25-190'
  },
  basf26: {
    name: 'BASF Coatings 2025–2026 (DRIVING THE PROXY / Phygital Magnetar)',
    short: 'BASF 25–26',
    category: '汽车涂料',
    url: 'https://www.basf.com/global/en/media/news-releases/2024/09/p-24-273'
  },
  basf25: {
    name: 'BASF Coatings 2024–2025 (ROUTING / Scintillation)',
    short: 'BASF 24–25',
    category: '汽车涂料',
    url: 'https://www.basf.com/global/en/media/news-releases/2023/09/p-23-295'
  },
  axalta27: {
    name: 'Axalta Global Automotive Color of the Year 2027 (Redefined) & Color & Beyond',
    short: 'Axalta 2027',
    category: '汽车涂料',
    url: 'https://www.axalta.com/corporate/en_US/newsroom/news-releases.html'
  },
  ppg27: {
    name: 'PPG Color Trends 2026–2027 (Country Soil / Secret Safari)',
    short: 'PPG 2027',
    category: '汽车涂料',
    url: 'https://www.ppg.com/en-US/color-of-the-year'
  },
  nippon27: {
    name: 'Nippon Paint Asia Colour Trend 2026–2027 (Resonate / Awaken)',
    short: '立邦亚洲 26–27',
    category: '汽车涂料',
    url: 'https://www.nipponpaint.com.sg/colour-trends/'
  },
  ncs27: {
    name: 'NCS Colour Trends — Colours Beyond 2026+ / 2027+ (Pale · Dull Pale · Dark)',
    short: 'NCS 2027+',
    category: '全球色彩标准',
    url: 'https://ncscolour.com/collections/ncs-colour-trends'
  },
  wgsn27: {
    name: 'WGSN × Coloro Colour of the Year 2027 (Luminous Blue 125-28-38)',
    short: 'WGSN × Coloro',
    category: '全球色彩标准',
    url: 'https://www.coloro.com/key-colors'
  },
  pantone27: {
    name: 'Pantone Color of the Year 2024–2027 (Peach Fuzz · Mocha Mousse · Cloud Dancer · Aqua Splash)',
    short: 'Pantone',
    category: '全球色彩标准',
    url: 'https://www.pantone.com/color-of-the-year'
  },
  cdn26: {
    name: 'Car Design News CMF Trends & Ultrafabrics Automotive Interior Survey',
    short: 'Car Design News CMF',
    category: '汽车材料与表面',
    url: 'https://www.cardesignnews.com/cmf'
  },
  forvia26: {
    name: 'Forvia MATERI’ACT (NAFILean Vision / Light Tile) & Bcomp ampliTex',
    short: 'Forvia / Bcomp',
    category: '汽车材料与表面',
    url: 'https://www.forvia.com/en/newsroom'
  },
  md26: {
    name: 'MaterialDistrict Bio-Based & Circular Architectural Matter (2025–2027)',
    short: 'MaterialDistrict',
    category: '汽车材料与表面',
    url: 'https://materialdistrict.com/'
  },
  pin27: {
    name: 'Pinterest Predicts & Heuritech Macro Aesthetics (Moss Boss · Swan Affair · Cyber Grunge)',
    short: 'Pinterest / Heuritech',
    category: '人群与跨界审美',
    url: 'https://business.pinterest.com/pinterest-predicts/'
  },
  salone26: {
    name: 'Salone del Mobile Milano & Contemporary Architectural Space Directions',
    short: '米兰设计周',
    category: '人群与跨界审美',
    url: 'https://www.salonemilano.it/en'
  },
  chinaev: {
    name: '中国高端旗舰实车样本（蔚来第三代 ES8/ET9 · 尊界 S800 · 阿维塔 · 极氪 · 理想 · 小米）',
    short: '中国旗舰实车',
    category: '人群与跨界审美',
    url: 'https://www.nio.cn/'
  }
};

const CRITICAL_JUDGMENTS = [
  {
    num: '01',
    title: '打破“全盘降饱和”教条：外饰情绪张力 × 内饰感官降噪',
    en: 'Exterior Emotional Flop × Interior Sensory Noise-Reduction',
    body: '把海外高彩度年度色简单“一刀切降成性冷淡灰”违背真实汽车消费心理。外饰应借助微粒随角异色与景深清漆塑造“弱光含蓄、日光流光”的双面性格；内饰面对多屏视觉负荷，则坚守低彩度微偏色灰调，靠哑光、缎光、微绒与开孔木的反射率落差拉出层次。'
  },
  {
    num: '02',
    title: '走出北欧素简与顶壕堆料：85% 建筑留白 × 15% 高密度触点锚点',
    en: '85% Architectural Quietude × 15% High-Density Tactile Anchors',
    body: '高净值人群既厌倦亮镀铬与满屏水晶的老派堆砌，也拒绝缺乏价值感的北欧素布。座舱 85% 大面做克制的建筑级留白，把全部工艺密度精准压在 15% 高频人机触点——等静压氧化锆温玉旋钮、0.35mm 宋式直棂滚花、机加工哑光古铜网罩与整料炭化竹贯通饰梁。'
  },
  {
    num: '03',
    title: '超越环保道德说教：物理感官碾压 + 东方风土稀缺性',
    en: 'Sensory Superiority & Terroir Over Moral Sustainability',
    body: '绝不把本土新材包装成“回收废料”。氧化锆陶瓷的核心价值是莫氏硬度 8.5 永不刮花与极低导热率（冬不冰手）；川渝苎麻与安吉炭化竹是微孔透气、吸音调湿与清韵触感。低碳环保是顶级品位的自然副产品，而非牺牲质感的借口。'
  },
  {
    num: '04',
    title: '从隐形科技（Shy Tech）升维至“借光造境（Light-as-Material）”',
    en: 'Beyond Hidden-Until-Lit to Atmospheric Light-as-Material',
    body: '东方空间美学从不是把表面照亮，而是借光显物、留影造境。以长纤维宣纸透光板、超薄云母切片柔化生硬光源；用微弱掠射光扫过青石纹理与开孔竹木导管；以“墨分五色”中性灰阶校准电致变色天幕，让车外天光成为座舱最奢侈的动态材质。'
  },
  {
    num: '05',
    title: '锚定目标人群跨界生活迁徙，而非单一涂料商年报',
    en: 'Anchored in Cross-Domain Lifestyle Migration',
    body: '买车的人在车外住怎样的空间、用什么器物，决定了他们对座舱的直觉好感。从 2024 安缦 / The Row / Aesop 的静奢启蒙，经 2025 观夏 / Leica / Lemaire 的情绪安顿，到 2026–2027 B&O / 松赞 / 失物招领 / 当代中国独立建筑的松弛长期主义，趋势永远是跨界共振的结果。'
  }
];
