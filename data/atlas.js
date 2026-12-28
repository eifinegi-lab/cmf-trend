// 第五栏「色材图谱」：纯非非遗当代中国化汽车 CMF 底库（V3.6 多变体雕塑微件扩充版）
// 包含：6 组 70/20/10 东方色彩比例体系 · 20 项本土特色现代材料 (M2) · 12 项东方表面与光学处理 (F) · 24 件车端雕塑微件变体 (6 大触点原型)
const CMF_ATLAS = {
  colorSystems: [
    {
      id: 'cs-horizon',
      board: 'horizon',
      name_zh: '天际流光灰 · 静水银秩序',
      name_en: 'Horizon Flux · 70 / 20 / 10 System',
      ncs: 'NCS 2027+ · Dull Pale',
      ratio: [70, 20, 10],
      roles: [
        { pct: '70%', role: '大面建筑基调', name: '晨雾暖灰', hex: '#C9C7C1', app: '顶棚 / 门板上段 / 软包主面' },
        { pct: '20%', role: '结构过渡材质', name: '静水铅银', hex: '#9EA3A6', app: '贯穿拉丝钛铝梁 / 座椅侧翼' },
        { pct: '10%', role: '触点价值锚点', name: '玄钛暗影', hex: '#2B2D2F', app: '直棂滚花旋钮 / 声学微孔饰件' }
      ],
      palette: ['EDEBE6', 'C9C7C1', '9EA3A6', '6C7073', '2B2D2F'],
      heritage_tags: ['银胎/错金银', '薄胎白瓷'],
      note: '外饰采用随角异色液态暖银；座舱以 70% 低反光浅暖灰消除屏幕压迫感，20% 细拉丝金属建构骨架，10% 深钛灰锁住视觉重心。'
    },
    {
      id: 'cs-soil',
      board: 'soil',
      name_zh: '大地栗棕 · 炭竹茶韵秩序',
      name_en: 'Country Soil · 70 / 20 / 10 System',
      ncs: 'NCS 2027+ · Dull Pale',
      ratio: [70, 20, 10],
      roles: [
        { pct: '70%', role: '大面建筑基调', name: '烘焙栗棕', hex: '#583F2E', app: '低反光绒面软包 / 中控包裹' },
        { pct: '20%', role: '结构过渡材质', name: '原麻沙米', hex: '#B99F88', app: '川渝苎麻门板 / 暖雾顶棚' },
        { pct: '10%', role: '触点价值锚点', name: '古铜炭影', hex: '#241A14', app: '安吉炭化竹梁 / 哑光古铜 PVD' }
      ],
      palette: ['E6DDD3', 'B99F88', '8A674C', '583F2E', '241A14'],
      heritage_tags: ['炭化竹艺', '大漆/犀皮漆'],
      note: '拒绝老气红木感：以 5 GU 超低光泽炭化竹与茶渣树脂建立温润茶室氛围，沙米苎麻提亮座舱呼吸感。'
    },
    {
      id: 'cs-moss',
      board: 'moss',
      name_zh: '湿地苔石 · 徽州青石秩序',
      name_en: 'Moss & Bluestone · 70 / 20 / 10 System',
      ncs: 'NCS 2027+ · Dull Pale',
      ratio: [70, 20, 10],
      roles: [
        { pct: '70%', role: '大面建筑基调', name: '雨后林绿', hex: '#3B4938', app: '低明度哑光植鞣 / 绒面软包' },
        { pct: '20%', role: '结构过渡材质', name: '晨露苔雾', hex: '#9EA98A', app: '再生羊毛织物 / 门板声学布' },
        { pct: '10%', role: '触点价值锚点', name: '暗湿青石', hex: '#1C231D', app: '超薄徽州青石饰条 / 微弧氧化镁' }
      ],
      palette: ['D8DDD1', '9EA98A', '667554', '3B4938', '1C231D'],
      heritage_tags: ['龙泉青瓷', '徽州石雕/青石'],
      note: '呼应亚太汽车市场绿调扩容：外饰用带细微矿物颗粒的深苔绿车漆，内饰收敛为深林绿与微湿青石的静谧层次。'
    },
    {
      id: 'cs-celadon',
      board: 'celadon',
      name_zh: '天青清澜 · 宋瓷雾釉秩序',
      name_en: 'Celadon & Aqua · 70 / 20 / 10 System',
      ncs: 'NCS 2027+ · Pale',
      ratio: [70, 20, 10],
      roles: [
        { pct: '70%', role: '大面建筑基调', name: '影青素白', hex: '#E8F0EE', app: '极简建筑留白顶棚 / 浅灰座椅' },
        { pct: '20%', role: '结构过渡材质', name: '天青雾绿', hex: '#8EB2B0', app: '雾面青瓷微晶玻璃 / 丝感饰面' },
        { pct: '10%', role: '触点价值锚点', name: '深潭黛青', hex: '#23383B', app: '阳极深青铝件 / 冰裂微蚀刻' }
      ],
      palette: ['E8F0EE', 'C3D8D6', '8EB2B0', '557C7E', '23383B'],
      heritage_tags: ['单色釉瓷艺', '汝窑/官窑冰裂'],
      note: '对 Pantone Aqua Splash 的高阶东方转译：剥离荧光泳池蓝，还原宋代影青釉在阴雨天光下的玉质半透微凉感。'
    },
    {
      id: 'cs-swan',
      board: 'swan',
      name_zh: '月白柔光 · 宣纸云母秩序',
      name_en: 'Swan White · 70 / 20 / 10 System',
      ncs: 'NCS 2027+ · Pale',
      ratio: [70, 20, 10],
      roles: [
        { pct: '70%', role: '大面建筑基调', name: '无重月白', hex: '#FAF8F3', app: '全舱浅暖白抗污表皮 / 建筑留白' },
        { pct: '20%', role: '结构过渡材质', name: '原色苎麻', hex: '#DAD4C8', app: '川渝苎麻织物 / 桑蚕菌丝绒' },
        { pct: '10%', role: '触点价值锚点', name: '烛影薄瓷', hex: '#B5AEA1', app: '背光超薄云母与薄瓷导光条' }
      ],
      palette: ['FAF8F3', 'EEEAE0', 'DAD4C8', 'B5AEA1', '4D4A45'],
      heritage_tags: ['苏绣工艺', '宋锦/薄瓷透光'],
      note: '全白座舱绝不能惨白刺眼：用 4 种不同明度与表面糙度的暖白材质叠出“同色异质”，借背光薄瓷营造纸窗月影。'
    },
    {
      id: 'cs-noir',
      board: 'noir',
      name_zh: '玄墨氧化锆 · 石青礼序点睛',
      name_en: 'Cyber Noir & Lapis · 70 / 20 / 10 System',
      ncs: 'NCS 2027+ · Dark',
      ratio: [70, 20, 10],
      roles: [
        { pct: '70%', role: '大面建筑基调', name: '长白玄墨', hex: '#181B22', app: '哑光防指纹暗灰 / 长白火山岩' },
        { pct: '20%', role: '结构过渡材质', name: '烟熏钛灰', hex: '#4B4E54', app: '烟熏拉丝钛铝 / 微弧氧化铸铁' },
        { pct: '10%', role: '触点价值锚点', name: '石青 / 朱磦', hex: '#3A4B6E', app: '氧化锆温玉旋钮 / 10% 礼序缝线与宝石微光' }
      ],
      palette: ['DCDAD4', '878A90', '3A4B6E', '6B232B', '111214'],
      heritage_tags: ['螺钿漆艺', '黑漆描金', '乌铜走银', '景泰蓝/矿物颜料'],
      note: '彻底告别指纹收集器钢琴黑：以深邃玄墨与烟熏金属构建冷静建筑基底，仅在核心触点与迎宾光影注入 10% 石青或暗朱磦。'
    }
  ],

  materials: [
    { id: 'M2-01', img: 'assets/m2/M2-01.webp', name_zh: '安吉高密度重组炭化竹', name_en: 'Anji Carbonized Engineered Bamboo', group: '植物与农副生物基', origin: '浙江 · 安吉', gloss: '≤ 5 GU · 开孔哑光', finishes: ['F-02', 'F-08'], app: 'IP 贯通主饰梁 / 副仪表台面板', hex: '#4A3628', sensory: '致密直纹、5 GU 超低哑光开孔触感，抗变形且保留东方竹木清韵，彻底替代老派亮光胡桃木。' },
    { id: 'M2-02', img: 'assets/m2/M2-02.webp', name_zh: '龙井/武夷茶渣生物树脂板', name_en: 'Tea-Leaf Bio-Resin Composite', group: '植物与农副生物基', origin: '浙江 · 福建', gloss: '6–8 GU · 温润哑光', finishes: ['F-02', 'F-10'], app: '门板局部嵌件 / 储物盖板 / 氛围基座', hex: '#6F5843', sensory: '肉眼可见的细碎深褐茶叶悬浮肌理，哑光温润手感如茶器，自带极高风土辨识度而非廉价回收塑料感。' },
    { id: 'M2-03', img: 'assets/m2/M2-03.webp', name_zh: '稻壳填料微肌理哑光板', name_en: 'Rice-Husk Matte Mineral Polymer', group: '植物与农副生物基', origin: '江淮流域', gloss: '< 4 GU · 抗刮漫射', finishes: ['F-10', 'F-06'], app: '门板下护板 / 中控立柱防刮饰面', hex: '#C7BFA9', sensory: '天然暖米色微颗粒漫反射表面，彻底消除传统注塑塑料的油光与廉价回音，耐刮抗指纹。' },
    { id: 'M2-04', img: 'assets/m2/M2-04.webp', name_zh: '川渝本色苎麻增强编织板', name_en: 'Sichuan Raw Ramie Structural Weave', group: '东方天然织物', origin: '四川 · 重庆', gloss: '无光 · 透气声学', finishes: ['F-10', 'F-01'], app: '门板声学饰面 / 仪表台软包过渡带', hex: '#CFC7B8', sensory: '极细挺括的经纬骨感与天然微孔透气性，兼具吸音调湿功能，比北欧粗麻更显文人清雅克制。' },
    { id: 'M2-05', img: 'assets/m2/M2-05.webp', name_zh: '桑蚕废丝 / 菌丝复合微绒', name_en: 'Mulberry Silk-Mycelium Micro-Felt', group: '东方天然织物', origin: '江浙蚕桑产区', gloss: '< 3 GU · 亲肤吸音', finishes: ['F-10', 'F-01'], app: '顶棚 / A-B-C 柱 / 无线充电槽内衬', hex: '#E5DFD3', sensory: '兼具丝绸柔光与麂皮微绒的亲肤阻尼感，柔和吸收座舱高频杂音与杂散眩光。' },
    { id: 'M2-06', img: 'assets/m2/M2-06.webp', name_zh: '徽州青石超薄柔性切片', name_en: 'Huizhou Bluestone Ultra-Thin Veneer', group: '本土矿物与陶瓷', origin: '皖南 · 徽州', gloss: '4–6 GU · 0.8mm 真石', finishes: ['F-08', 'F-05'], app: '迎宾踏板 / 门板暗光掠射饰条', hex: '#4B5350', sensory: '仅 0.8mm 厚的真石层压柔性切片，保留雨后青石的细腻层理，受微弱掠射光照射即生水墨阴翳。' },
    { id: 'M2-07', img: 'assets/m2/M2-07.webp', name_zh: '长白山玄武火山岩微孔石片', name_en: 'Changbai Volcanic Basalt Veneer', group: '本土矿物与陶瓷', origin: '吉林 · 长白山', gloss: '< 3 GU · 微孔吸光', finishes: ['F-08', 'F-06'], app: '后排扶手控制台 / 香氛底座 / 玄墨内饰', hex: '#26282A', sensory: '冷峻微孔火山岩肌理与极低反射率（<3 GU），赋予深色座舱雕塑级建筑重量感。' },
    { id: 'M2-08', img: 'assets/m2/M2-08.webp', name_zh: '景德镇/苏州等静压氧化锆陶瓷', name_en: 'Satin Ink Sintered Zirconia Ceramic', group: '本土矿物与陶瓷', origin: '江西 · 江苏', gloss: '12–18 GU · 莫氏 8.5 缎光', finishes: ['F-06', 'F-03'], app: '中控换挡旋钮 / 车窗拨键 / 钥匙外壳', hex: '#1B1D20', sensory: '莫氏硬度 8.5 永不刮花；导热率仅铝合金 1/70，寒冬触手温润如墨玉，是 15% 核心触点的终极锚点。' },
    { id: 'M2-09', img: 'assets/m2/M2-09.webp', name_zh: '超薄透光天然云母片', name_en: 'Backlit Translucent Natural Mica', group: '本土矿物与陶瓷', origin: '河北 · 灵寿', gloss: '透光 18% · 2700K 漫射', finishes: ['F-01', 'F-08'], app: '门板隐形光影带 / 顶棚柔光漫射板', hex: '#D8CFC0', sensory: '熄灯时如温润羊脂矿石，点亮时内部片层天然结晶将 LED 滤成温润烛光，实现“借光造境”。' },
    { id: 'M2-10', img: 'assets/m2/M2-10.webp', name_zh: '天青雾面微晶玻璃陶瓷', name_en: 'Frosted Celadon Glass-Ceramic', group: '本土矿物与陶瓷', origin: '龙泉 / 当代光学玻璃', gloss: '8–12 GU · 酸蚀零指纹', finishes: ['F-05', 'F-06'], app: '扶手触控面板 / 氛围灯漫射盖板', hex: '#A5C1BE', sensory: '微米级酸蚀雾面呈现宋瓷影青般的半透玉质纵深，触感丝滑如凝脂且零指纹残留。' },
    { id: 'M2-11', img: 'assets/m2/M2-11.webp', name_zh: '烟熏拉丝钛铝合金', name_en: 'Smoked Brushed Titanium-Aluminum', group: '精密东方金属', origin: '宝鸡钛谷 / 精密阳极', gloss: '14–20 GU · 单向发丝', finishes: ['F-09', 'F-03'], app: '贯穿出风口饰条 / 方向盘金属骨位', hex: '#7A7E82', sensory: '超细单向发丝纹叠加微暖烟熏色泽，比冷硬镜面镀铬更具 Leica / B&O 式精密器物长期主义感。' },
    { id: 'M2-12', img: 'assets/m2/M2-12.webp', name_zh: '微锤目哑光机加工铝', name_en: 'Micro-Hammered Matte Aluminum', group: '精密东方金属', origin: '精密 CNC 肌理加工', gloss: '10–15 GU · CNC 漫射', finishes: ['F-05', 'F-09'], app: '门把手内衬 / 仪表台端盖细节', hex: '#B9BBB8', sensory: '以精密数控微凹曲面重构手作锤目漫反射，在光线移动时产生柔和的波光而非刺眼高光。' },
    { id: 'M2-13', img: 'assets/m2/M2-13.webp', name_zh: '哑光古铜 PVD 气相沉积金属', name_en: 'Matte Antique Bronze PVD', group: '精密东方金属', origin: '真空离子镀膜工艺', gloss: '10–14 GU · 1.5μm PVD', finishes: ['F-09', 'F-03'], app: '宋式直棂出风拨杆 / 安全带扣 / 徽标', hex: '#7C654B', sensory: '彻底摒弃俗气亮金色，呈现如商周青铜经岁月氧化后的沉稳暖棕金属光，极搭炭化竹与玄墨座舱。' },
    { id: 'M2-14', img: 'assets/m2/M2-14.webp', name_zh: '微弧氧化铸铁感镁合金', name_en: 'MAO Cast-Iron Tactile Magnesium', group: '精密东方金属', origin: '轻量化微弧氧化', gloss: '< 5 GU · 微砂哑光', finishes: ['F-10', 'F-09'], app: '座椅骨架外露件 / 仪表台工业级基座', hex: '#37393B', sensory: '兼得超轻镁合金减重优势与传统铁壶般的致密微砂哑光触感，耐腐蚀且自带清冽静气。' },
    { id: 'M2-15', img: 'assets/m2/M2-15.webp', name_zh: '蚀刻微孔浅古铜声学金属网', name_en: 'Photo-Etched Pale Bronze Acoustic Mesh', group: '精密东方金属', origin: '光化学精密蚀刻', gloss: '12 GU · 宋式直棂蚀刻', finishes: ['F-03', 'F-09'], app: '头枕与门板音响扬声器罩', hex: '#998975', sensory: '以宋式冰裂或极细直棂几何排布声学开孔，高透声率同时将扬声器转化为座舱内的现代浮雕画。' },
    { id: 'M2-16', img: 'assets/m2/M2-16.webp', name_zh: '云南普洱/咖啡渣生物复合素板', name_en: 'Yunnan Pu\'er & Coffee-Husk Bio-Composite', group: '植物与农副生物基', origin: '云南 · 普洱', gloss: '≤ 6 GU · 暖褐微砂', finishes: ['F-02', 'F-10'], app: '门板扶手嵌件 / 储物盖板 / 香氛底座', hex: '#544339', sensory: '将茶渣与烘焙咖啡壳压制为沉稳深褐矿石感素板，近观呈细腻植物纤维悬浮肌理，自带沉静温润的器物气韵。' },
    { id: 'M2-17', img: 'assets/m2/M2-17.webp', name_zh: '江南精纺未漂生丝声学织面', name_en: 'Jiangnan Raw Mulberry Silk Acoustic Weave', group: '东方天然织物', origin: '苏杭丝绸产区', gloss: '哑光丝泽 · 高透声微槽', finishes: ['F-10', 'F-01'], app: '门板音响过渡带 / 座椅肩部包裹', hex: '#DCD5C7', sensory: '未漂白原色桑蚕生丝精纺成挺括竖向微槽肌理，在自然光下流露极克制的珍珠哑光，兼具优异声学穿透性。' },
    { id: 'M2-18', img: 'assets/m2/M2-18.webp', name_zh: '高原再生牦牛绒微粒呢', name_en: 'Recycled Tibetan Yak-Wool Bouclé', group: '东方天然织物', origin: '青藏 / 川西高原', gloss: '< 3 GU · 温润蓬松阻尼', finishes: ['F-10', 'F-02'], app: '座椅主面 / 后排礼遇扶手软包', hex: '#B8AFA2', sensory: '低毛高致密微圈编织保留天然杂色矿石暖灰，冬季落座即得羊绒级体温包裹感，零合成革闷热黏腻。' },
    { id: 'M2-19', img: 'assets/m2/M2-19.webp', name_zh: '德化素烧微孔透光白瓷片', name_en: 'Dehua Unglazed Translucent Biscuit Porcelain', group: '本土矿物与陶瓷', origin: '福建 · 德化', gloss: '≤ 6 GU · 暖月白半透', finishes: ['F-11', 'F-01'], app: '顶棚柔光漫射板 / 门板建筑立面微光条', hex: '#F1ECE2', sensory: '薄胎素烧白瓷熄灯时如哑光玉石浮雕，点亮后以 2700K 暖月光透过直棂浅棱，呈现宣纸般的温和漫射纵深。' },
    { id: 'M2-20', img: 'assets/m2/M2-20.webp', name_zh: '冷锻拉丝月白不锈钢', name_en: 'Cold-Forged Moon-Silver Satin Steel', group: '精密东方金属', origin: '精密冷锻阳极', gloss: '15–22 GU · 极细冷银丝纹', finishes: ['F-12', 'F-09'], app: '贯穿仪表台金属骨位 / 门板收边嵌条', hex: '#D2D4D6', sensory: '冷锻致密钢体经 0.32μm 单向拉丝处理，兼具清冽月白冷银质感与极高抗刮耐磨性，精准锚定现代建筑比例。' }
  ],

  finishes: [
    { id: 'F-01', img: 'assets/finishes/F-01.webp', host: 'Leibal', page: 'https://leibal.com/lighting/tian-den-sconce/', name_zh: '仿宣纸长纤维隐形透光', name_en: 'Xuan-Fiber Hidden-Until-Lit Optics', tag: '借光造境', spec: '透光率 18% · 2700K–3200K 暖月光', desc: '将低蓝光面光源隐藏于长纤维生物基透光膜之后，熄灭为素纸微纹，点亮如月光穿透纸窗，告别生硬灯带。' },
    { id: 'F-02', img: 'assets/finishes/F-02.webp', host: 'Leibal', page: 'https://leibal.com/furniture/shou-sugi-ban-collection/', name_zh: '5 GU 极低哑光开孔木竹封闭漆', name_en: '5 GU Ultra-Matte Open-Pore Seal', tag: '触感降噪', spec: '60° 光泽度 ≤ 5 GU · 保留 100% 导管微凹', desc: '超薄水性哑光涂层仅保护纤维内部而不填平导管，视觉零油光、指尖可清晰感知竹木真实肌理。' },
    { id: 'F-03', img: 'assets/finishes/F-03.webp', host: 'CMF Optical Lab', page: null, name_zh: '0.35mm 宋式建筑直棂精密滚花', name_en: '0.35mm Song-Lattice Micro-Knurling', tag: '15% 触点锚点', spec: '齿距 0.35mm · 倒角 R0.08 · 无毛刺阻尼', desc: '以宋代木构直棂窗的比例替代欧系菱形滚花，单向细密竖纹提供清晰机械阻尼与修长东方视觉秩序。' },
    { id: 'F-04', img: 'assets/finishes/F-04.webp', host: 'CMF Optical Lab', page: null, name_zh: '“墨分五色”中性灰电致变色天幕', name_en: 'Five-Ink Neutral Electrochromic Roof', tag: '借光造境', spec: '5 阶中性无偏色灰 · 透光 2%–68% 无级渐变', desc: '克服传统 EC 玻璃发蓝发紫痛点，精准校准焦、浓、重、淡、清五阶中性墨灰，将车外流动天光驯服为座舱材质。' },
    { id: 'F-05', img: 'assets/finishes/F-05.webp', host: 'Cleveland Museum', page: 'https://clevelandart.org/art/2022.223', name_zh: '微米级“冰裂”化学蚀刻肌理', name_en: 'Micro-Scale Ge-Ware Voronoi Etch', tag: '表面几何', spec: '蚀刻深度 12μm · 局部哑亮微对比', desc: '在阳极铝或雾面玻璃表面以微米级精雕抽象几何冰裂纹，远观纯净无纹，近触或侧光下浮现极克制肌理。' },
    { id: 'F-06', img: 'assets/finishes/F-06.webp', host: 'CMF Optical Lab', page: null, name_zh: '纳米疏油抗指纹缎面镀层', name_en: 'Anti-Fingerprint Satin Ceramic Coat', tag: '长续航耐看', spec: '水滴角 ≥ 112° · 光泽 12–18 GU', desc: '全面终结钢琴黑指纹与划痕灾难，应用于中控深色面板与氧化锆触件，保持五年如新的沉静缎光。' },
    { id: 'F-07', img: 'assets/finishes/F-07.webp', host: 'CMF Optical Lab', page: null, name_zh: '微粒随角异色景深车漆', name_en: 'Mineral Flop-Effect Depth Clearcoat', tag: '外饰双面性', spec: 'Flop Index 14–18 · 多层透明矿物珠光', desc: '实践“外饰情绪张力”判断：阴天与暗处沉稳如墨石/青釉，日光掠过折面时流淌宝石微光与液态银灰。' },
    { id: 'F-08', img: 'assets/finishes/F-08.webp', host: 'Leibal', page: 'https://leibal.com/interiors/raw-house-2/', name_zh: '微弱掠射光石木阴影雕塑', name_en: 'Grazing Micro-Light Relief Architecture', tag: '借光造境', spec: '入射角 8°–12° · 零直射眩光', desc: '以极窄隐形缝隙光沿 10° 切角贴面扫过青石、火山岩或炭化竹饰面，用材料自身起伏投射出呼吸感微影。' },
    { id: 'F-09', img: 'assets/finishes/F-09.webp', host: 'Leibal', page: 'https://leibal.com/lighting/the-standard-lamp-collection/', name_zh: '真空 PVD 哑光温润金属镀膜', name_en: 'Vacuum PVD Satin Warm Metallurgy', tag: '15% 触点锚点', spec: '膜厚 1.5μm · 无六价铬环保工艺', desc: '在不锈钢与铝基材上沉积深烟熏钛、浅古铜与月白银，色泽温润耐汗液腐蚀，告别冷刺高光镀铬。' },
    { id: 'F-10', img: 'assets/finishes/F-10.webp', host: 'Leibal', page: 'https://leibal.com/interiors/muhle-flagship-store/', name_zh: '低反光建筑级微绒声学涂层', name_en: 'Architectural Soft-Touch Acoustic Matte', tag: '触感降噪', spec: '光泽 < 4 GU · 吸音系数 +18%', desc: '将建筑灰泥的静谧感引入座舱硬质饰件，呈现细腻温润的矿粉触感，有效降低多屏环境下的杂散反光。' },
    { id: 'F-11', img: 'assets/finishes/F-11.webp', host: 'Leibal', page: 'https://leibal.com/interiors/room-1101/', name_zh: '微晶玉质双重漫射镀膜', name_en: 'Dual-Layer Jade Frosted Diffuser', tag: '借光造境', spec: '透光 24% · 雾度 88% · 零眩光', desc: '在薄胎白瓷与微晶玻璃双面施以亚微米酸蚀与内漫射层，让隐形光影如玉石微光般均匀舒展，彻底消除 LED 颗粒感。' },
    { id: 'F-12', img: 'assets/finishes/F-12.webp', host: 'Leibal', page: 'https://leibal.com/interiors/victoria-harbour-residence/', name_zh: '精密冷锻单向拉丝阳极', name_en: 'Precision Cold-Forged Satin Anodize', tag: '长续航耐看', spec: 'Ra 0.32μm · 光泽 16 GU · 耐盐雾 720h', desc: '以高精度冷锻压延与单向微丝抛光构建稳定各向异性光带，耐汗液与长期摩擦，历久弥新。' }
  ],

  hardware: [
    // 旋钮控制 · Dials (4 款材质与滚花变体)
    { id: 'hw_01', group: '旋钮控制', file: 'assets/hardware/hw_01_zirconia_dial.webp', name_zh: '氧化锆直棂旋钮', name_en: 'Zirconia Knurled Dial', spec: '0.35mm 宋式直棂 · 莫氏 8.5 墨黑氧化锆', finish: 'F-03', app: '中控驾驶模式与主交互旋钮', sensory: '等静压墨黑氧化锆圆盘配烟熏钛金 0.35mm 直棂滚花环，冬日触手温润、段落阻尼清脆如 Leica 镜头光圈环。', boards: ['noir', 'starry', 'brutalism'] },
    { id: 'hw_13', group: '旋钮控制', file: 'assets/hardware/hw_13_moon_dial.webp', name_zh: '月白微晶瓷直棂旋钮', name_en: 'Moon-White Porcelain & Silver Dial', spec: '德化哑光白瓷盘 · 冷锻月白银直棂环', finish: 'F-12', app: '浅色座舱主控旋钮 / 音量精密阻尼钮', sensory: '温润月白素烧瓷面镶入冷锻拉丝月白钛环，为浅色极简座舱提供零视觉重压的高精度机械触点。', boards: ['horizon', 'swan', 'cloud', 'liquid'] },
    { id: 'hw_14', group: '旋钮控制', file: 'assets/hardware/hw_14_bronze_dial.webp', name_zh: '古铜微锤目滚花旋钮', name_en: 'Antique Bronze Hammered Dial', spec: '炭化竹石芯 · 哑光古铜微锤目握环', finish: 'F-09', app: '大地色系中控旋钮 / 香氛模式切换钮', sensory: '深焙开孔炭化木石芯配以 CNC 微锤目哑光古铜外圈，指腹旋转可感知细腻温润的器物微凹阻力。', boards: ['soil', 'mocha', 'bronze', 'apricot'] },
    { id: 'hw_15', group: '旋钮控制', file: 'assets/hardware/hw_15_lapis_dial.webp', name_zh: '深石青矿釉旋钮', name_en: 'Deep Lapis Mineral-Glaze Dial', spec: '石青缎面矿釉 · 深烟熏钛直棂环', finish: 'F-06', app: '旗舰礼序主题中控主旋钮', sensory: '深邃石青矿物釉面随倾角微露宝石景深，嵌于深烟熏钛金直棂滚花座内，精准落实 10% 礼序点睛。', boards: ['lapis', 'dusk', 'teal', 'starry'] },

    // 声学网罩 · Acoustic Grilles (3 款形态与蚀刻变体)
    { id: 'hw_02', group: '声学网罩', file: 'assets/hardware/hw_02_bronze_grille.webp', name_zh: '古铜蚀刻圆形声学网', name_en: 'Bronze Radial Acoustic Grille', spec: '1.5μm 哑光古铜 PVD 渐变圆孔', finish: 'F-09', app: 'A 柱高音单元 / 门板圆形高音扬声器', sensory: '真空 PVD 浅古铜精密蚀刻渐变圆孔阵列，兼顾高透声率与器物浮雕感，替代传统冷硬亮铬网罩。', boards: ['soil', 'bronze', 'apricot', 'mocha'] },
    { id: 'hw_16', group: '声学网罩', file: 'assets/hardware/hw_16_titanium_grille.webp', name_zh: '烟熏钛金直棂长条音响网', name_en: 'Smoked Titanium Song-Lattice Grille', spec: 'CNC 烟熏钛铝 · 宋式竖向直棂微槽', finish: 'F-03', app: '门板中音长条扬声器 / 仪表台贯通声学区', sensory: '修长建筑矩形轮廓配以极细竖向宋式直棂声学微槽，为冷峻建筑座舱拉出精密横向秩序。', boards: ['horizon', 'noir', 'liquid', 'magnetar'] },
    { id: 'hw_17', group: '声学网罩', file: 'assets/hardware/hw_17_voronoi_grille.webp', name_zh: '月白银冰裂蚀刻声学网', name_en: 'Moon-Silver Ice-Crack Acoustic Grille', spec: '冷锻月白钢 · 12μm 冰裂几何微蚀刻', finish: 'F-05', app: '头枕与门板中高频声学浮雕网罩', sensory: '将宋瓷哥窑抽象冰裂几何转化为高透声光化学蚀刻金属网，在柔光下浮现极清雅的现代器物律动。', boards: ['celadon', 'glacial', 'swan', 'teal'] },

    // 饰梁与原石 · Trim Beams & Stone (4 款架构材质变体)
    { id: 'hw_03', group: '饰梁与原石', file: 'assets/hardware/hw_03_bamboo_blade.webp', name_zh: '安吉炭化竹饰梁', name_en: 'Carbonized Bamboo Trim Beam', spec: '≤ 5 GU 开孔炭化竹 · 烟熏钛端盖', finish: 'F-02', app: '门板扶手贯通饰条 / 副仪表台装饰梁', sensory: '高密度重组炭化竹整料铣削，保留开孔导管真实触感，两端以拉丝烟熏钛金收口，立住建筑骨架秩序。', boards: ['soil', 'mocha', 'sanctuary', 'biofuse'] },
    { id: 'hw_05', group: '饰梁与原石', file: 'assets/hardware/hw_05_basalt_shard.webp', name_zh: '长白火山岩原石嵌块', name_en: 'Volcanic Basalt Stone Inlay', spec: '< 3 GU 真石断口 · 阳极铝托座', finish: 'F-08', app: '后排礼遇中岛面板 / 迎宾掠射石饰块', sensory: '长白玄武岩保留一侧自然地质劈裂断面，背面复合 CNC 倒角深灰阳极铝基座，微光掠射即生山水阴翳。', boards: ['noir', 'brutalism', 'moss', 'starry'] },
    { id: 'hw_18', group: '饰梁与原石', file: 'assets/hardware/hw_18_bluestone_beam.webp', name_zh: '徽州青石微拱贯通饰梁', name_en: 'Huizhou Bluestone Arched Beam', spec: '0.8mm 徽州青石层理 · 黑镁铸铁端座', finish: 'F-08', app: '仪表台微拱主饰梁 / 门板自然肌理带', sensory: '微湿雨后青灰石理自然延展，两端以微弧氧化铸铁镁合金精密锁固，赋予湿地苔绿主题雕塑般建筑张力。', boards: ['moss', 'evergreen', 'brutalism', 'safari'] },
    { id: 'hw_19', group: '饰梁与原石', file: 'assets/hardware/hw_19_celadon_bar.webp', name_zh: '天青雾面微晶玻璃饰条', name_en: 'Celadon Frosted Glass-Ceramic Bar', spec: '8–12 GU 影青酸蚀雾面 · 月白钢端盖', finish: 'F-11', app: '中控悬浮装饰棱条 / 门板玉质过渡件', sensory: '酸蚀雾面宋瓷影青微晶玻璃呈现半透玉质纵深，以冷锻月白不锈钢双端包覆，兼具清凉触感与零指纹特性。', boards: ['celadon', 'glacial', 'teal', 'magnetar'] },

    // 拨键与拨杆 · Toggles & Vents (4 款精密机械变体)
    { id: 'hw_08', group: '拨键与拨杆', file: 'assets/hardware/hw_08_celadon_toggle.webp', name_zh: '天青瓷感拨键', name_en: 'Celadon Ceramic Toggle', spec: '12μm 雾面影青微晶瓷 · 拉丝钛框', finish: 'F-05', app: '中控空调温控与核心物理拨杆', sensory: '宋瓷影青半透雾面微晶陶瓷精雕人体工学拨片，镶嵌于倒角拉丝钛金基座内，指尖拨动温润微凉如抚玉石。', boards: ['celadon', 'glacial', 'teal', 'cloud'] },
    { id: 'hw_20', group: '拨键与拨杆', file: 'assets/hardware/hw_20_ruby_toggle.webp', name_zh: '朱磦赤陶陶瓷拨键', name_en: 'Cinnabar-Ruby Ceramic Toggle', spec: '低饱和朱磦哑光瓷 · 哑光古铜基座', finish: 'F-06', app: '10% 礼序点睛模式拨键 / 警示功能键', sensory: '摒弃刺目大红，以低饱和古建朱磦哑光瓷烧制雕塑拨片并嵌入深古铜倒角基座，一笔稳住深色座舱礼序重心。', boards: ['lapis', 'dusk', 'apricot', 'mocha'] },
    { id: 'hw_10', group: '拨键与拨杆', file: 'assets/hardware/hw_10_vent_lever.webp', name_zh: '宋式直棂空调拨杆', name_en: 'Song-Lattice Air Vent Lever', spec: '0.35mm 竖向细密滚花 · 浅古铜 PVD', finish: 'F-03', app: '贯穿式隐藏出风口风向调节件', sensory: '微缩宋式直棂窗比例的精雕阻尼拨头，以浅古铜 PVD 与烟熏钛双色金属咬合，每次轻推均有精密机械回馈。', boards: ['lapis', 'soil', 'bronze', 'sanctuary'] },
    { id: 'hw_24', group: '拨键与拨杆', file: 'assets/hardware/hw_24_mao_ventfin.webp', name_zh: '黑镁铸铁浮雕出风翼片', name_en: 'MAO Cast-Iron Magnesium Vent Fin', spec: '< 5 GU 微砂黑镁 · 古铜微线切边', finish: 'F-10', app: '暗调性能与建筑风格出风口叶片控制件', sensory: '微弧氧化轻量化黑镁合金呈铁壶般致密微砂哑光，前缘嵌入一道 0.8mm 哑光古铜细线，凌厉而克制。', boards: ['noir', 'bronze', 'brutalism', 'evergreen'] },

    // 拉手与软包 · Pulls & Soft Modules (5 款亲肤与握持变体)
    { id: 'hw_11', group: '拉手与软包', file: 'assets/hardware/hw_11_titanium_pull.webp', name_zh: '烟熏钛金门把手内衬', name_en: 'Smoked Titanium Door Pull', spec: 'CNC 实心烟熏钛铝 · 微锤目指凹', finish: 'F-12', app: '车门高频拉手与内衬握持区', sensory: '整块烟熏拉丝钛铝合金 CNC 雕琢成形，内侧指腹接触面隐藏细微锤目漫反射凹纹，强化每次开关门的实体重量感。', boards: ['horizon', 'liquid', 'magnetar', 'noir'] },
    { id: 'hw_22', group: '拉手与软包', file: 'assets/hardware/hw_22_silk_pull.webp', name_zh: '桑蚕微绒包覆月白拉手', name_en: 'Silk-Suede & Moon-Silver Door Pull', spec: '冷锻月白铝 · 桑蚕微绒亲肤内衬', finish: 'F-12', app: '浅色云白与静奢座舱门内拉手', sensory: '冷锻月白金属骨位内侧无缝镶嵌象牙白桑蚕菌丝微绒，让寒冷清晨的拉门动作变为温润亲肤的仪式。', boards: ['swan', 'cloud', 'neutrality', 'glacial'] },
    { id: 'hw_06', group: '拉手与软包', file: 'assets/hardware/hw_06_ramie_swatch.webp', name_zh: '川渝本色苎麻声学块', name_en: 'Raw Ramie Acoustic Panel', spec: '声学吸音 +18% · 古铜金属包边', finish: 'F-10', app: '门板上段声学软包模块', sensory: '高密度川渝本色苎麻细织面绷紧包覆于轻质吸音芯体，外缘以 1.2mm 哑光古铜细框精密收口。', boards: ['safari', 'rawweave', 'biofuse', 'sanctuary'] },
    { id: 'hw_21', group: '拉手与软包', file: 'assets/hardware/hw_21_yak_acoustic.webp', name_zh: '高原牦牛绒编织声学模块', name_en: 'Yak-Wool Bouclé Acoustic Module', spec: '< 3 GU 牦牛绒微粒呢 · 烟熏铝细框', finish: 'F-10', app: '东方书房与静奢主题门板织物软包件', sensory: '温暖燕麦灰再生牦牛绒微圈织物绷覆于吸音腔体，搭配精致织带提耳与烟熏铝薄框，营造客厅级声学宁静。', boards: ['sanctuary', 'neutrality', 'rawweave', 'cloud'] },
    { id: 'hw_23', group: '拉手与软包', file: 'assets/hardware/hw_23_moss_palmrest.webp', name_zh: '深苔植鞣鞍缝控制托腕', name_en: 'Moss Saddle-Stitched Palm Rest', spec: '哑光深苔植鞣 · 双针鞍缝 + 古铜底环', finish: 'F-02', app: '中控扶手前端人体工学手腕支撑座', sensory: '雨后深林绿哑光植鞣皮以暖沙色双针法式鞍缝收束，底座承托于哑光古铜基环，长途驾驶触感沉稳包覆。', boards: ['moss', 'evergreen', 'safari', 'biofuse'] },

    // 微光与铭牌 · Ambient & Ritual (4 款光学与器物变体)
    { id: 'hw_04', group: '微光与铭牌', file: 'assets/hardware/hw_04_porcelain_glow.webp', name_zh: '薄瓷背光漫射条', name_en: 'Translucent Porcelain Light Bar', spec: '2700K 德化透光白瓷 · 透光率 18%', finish: 'F-11', app: '门板隐形氛围光带 / 仪表台柔光边条', sensory: '哑光素烧薄瓷嵌于极窄烟熏钛槽内，熄灭呈温润白石，点亮渗出月色微光，实现“借光造境”。', boards: ['swan', 'cloud', 'celadon', 'horizon'] },
    { id: 'hw_12', group: '微光与铭牌', file: 'assets/hardware/hw_12_mica_ambient.webp', name_zh: '天然云母微光迎宾块', name_en: 'Backlit Mica Ambient Module', spec: '灵寿天然透光云母 · 微弧氧化镁框', finish: 'F-01', app: '副仪表台及后排扶手柔光氛围件', sensory: '精选灵寿天然层状云母片嵌入铸铁感微弧氧化镁框体，2700K 暖光穿透矿物晶层，化作每台车独一无二的自然光影。', boards: ['swan', 'neutrality', 'apricot', 'dusk'] },
    { id: 'hw_07', group: '微光与铭牌', file: 'assets/hardware/hw_07_raden_plaque.webp', name_zh: '玄墨微纹车规铭牌', name_en: 'Satin Ink Etched Plaque', spec: '12–18 GU 疏油氧化锆 · 建筑线刻', finish: 'F-06', app: '中控限量铭牌 / 门槛迎宾标识基座', sensory: '摒弃繁杂纹样，以墨黑氧化锆与烟熏钛框精雕宋式建筑直线微槽，零指纹残留，侧光下浮现极简几何韵律。', boards: ['noir', 'starry', 'liquid', 'dusk'] },
    { id: 'hw_09', group: '微光与铭牌', file: 'assets/hardware/hw_09_tea_puck.webp', name_zh: '茶渣生物基香氛模块', name_en: 'Tea-Resin Aroma Module', spec: '6 GU 哑光茶渣树脂 · 磁吸古铜环', finish: 'F-02', app: '中央扶手隐藏式香氛替芯座', sensory: '深焙茶渣生物树脂压铸为温润哑光圆饼，稳固吸附于精车哑光古铜底座环中，兼具东方茶器美学与实用仪式感。', boards: ['soil', 'biofuse', 'mocha', 'sanctuary'] }
  ]
};
window.CMF_ATLAS = CMF_ATLAS;
