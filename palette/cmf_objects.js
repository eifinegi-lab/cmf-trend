// Physical Automotive CMF Object & Typography Engine
// Replaces cheap circular photo stickers with 8 studio-lit physical CMF specimen forms:
//   1. Sculpted 3D Paint Speedform (汽车漆面蛙形色板 with metallic flop & Fresnel highlight)
//   2. Chamfered Anodized Metal Spec Plate (倒角金属铭牌 with laser-etched code)
//   3. Translucent Backlit Glass / Mica Lens (半透光学导光片 with caustic glow)
//   4. Stitched & Perforated Interior Trim Swatch (车缝线/声学微孔皮料织物)
//   5. Raw Fractured Mineral Stone Veneer (天然断口青石/火山岩切片)
//   6. Perforated Lab Color Strip (实验室打孔 70/20/10 色票卡)
//   7. Tailor's Pinking-Shear Woven Textile Swatch (织物锯齿样片)
//   8. Board-Specific Bespoke Chinese + Latin Display Typography

const CMFObjects = (() => {
  const { hexToRgb, mulberry32 } = CMFPaper;
  const imgCache = new Map();
  const fontLoaded = new Set();

  // Distinct Chinese + Latin Typography Personality per Board (ZERO generic Songti SC repetition!)
  const BOARD_TYPE = {
    horizon: {
      cn: 'CN-Condensed', en: 'EN-SpaceGrotesk', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.08,
      trayBg: '#e4e5e7', trayDark: false, trayStock: 'brushed', trayName: '冷调阳极拉丝铝选材盘'
    },
    soil: {
      cn: 'CN-Qingchun', en: 'EN-Fraunces', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.04,
      trayBg: '#ece5d9', trayDark: false, trayStock: 'linen', trayName: '暖调原麻洞石手作茶案'
    },
    moss: {
      cn: 'CN-Thin', en: 'EN-Cormorant', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'italic', tracking: 0.14,
      trayBg: '#e0e4dc', trayDark: false, trayStock: 'mineral', trayName: '雨后微湿青灰石板台面'
    },
    celadon: {
      cn: 'CN-Thin', en: 'EN-Bodoni', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'italic', tracking: 0.14,
      trayBg: '#e6efed', trayDark: false, trayStock: 'satin', trayName: '影青素瓷哑光展陈台'
    },
    swan: {
      cn: 'CN-Condensed', en: 'EN-Bodoni', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.12,
      trayBg: '#f6f3eb', trayDark: false, trayStock: 'xuan', trayName: '透光宣纸柔光灯箱台面'
    },
    noir: {
      cn: 'CN-Shuhei', en: 'EN-Syne', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.05,
      trayBg: '#1c1e22', trayDark: true, trayStock: 'mineral', trayName: '深玄武岩哑黑机加工选材盘'
    },
    lapis: {
      cn: 'CN-Heavy', en: 'EN-Cormorant', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.05,
      trayBg: '#171b26', trayDark: true, trayStock: 'satin', trayName: '暗石青丝绒夜间画廊展台'
    },

    // ================= 2026 (6 Boards) =================
    cloud: {
      cn: 'CN-Thin', en: 'EN-Bodoni', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'italic', tracking: 0.14,
      trayBg: '#f6f4ee', trayDark: false, trayStock: 'xuan', trayName: '无重月白宣纸漫射灯箱台'
    },
    teal: {
      cn: 'CN-Condensed', en: 'EN-Syne', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.08,
      trayBg: '#152427', trayDark: true, trayStock: 'satin', trayName: '深海青釉暗室光学展陈台'
    },
    safari: {
      cn: 'CN-Qingchun', en: 'EN-Fraunces', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.05,
      trayBg: '#eae5d8', trayDark: false, trayStock: 'linen', trayName: '植物原麻亚麻手作编织台'
    },
    glacial: {
      cn: 'CN-Thin', en: 'EN-SpaceGrotesk', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'normal', tracking: 0.12,
      trayBg: '#e7edf0', trayDark: false, trayStock: 'brushed', trayName: '雾凇酸蚀冷铝精密检视盘'
    },
    bronze: {
      cn: 'CN-Heavy', en: 'EN-Cormorant', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.05,
      trayBg: '#1f1a15', trayDark: true, trayStock: 'mineral', trayName: '深铜黑曜建筑直棂选材盘'
    },
    sanctuary: {
      cn: 'CN-Qingchun', en: 'EN-Cormorant', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.06,
      trayBg: '#ebe6dd', trayDark: false, trayStock: 'xuan', trayName: '东方书房温润茶石器物案'
    },

    // ================= 2025 (6 Boards) =================
    magnetar: {
      cn: 'CN-Condensed', en: 'EN-SpaceGrotesk', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.08,
      trayBg: '#e2e5e2', trayDark: false, trayStock: 'brushed', trayName: '微绿阳极铝声学静灰台面'
    },
    mocha: {
      cn: 'CN-Qingchun', en: 'EN-Fraunces', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.04,
      trayBg: '#eae0d4', trayDark: false, trayStock: 'linen', trayName: '摩卡胡桃开孔木香氛茶案'
    },
    dusk: {
      cn: 'CN-Heavy', en: 'EN-Bodoni', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.06,
      trayBg: '#1c1823', trayDark: true, trayStock: 'satin', trayName: '未来暮紫丝绒夜色陈列台'
    },
    evergreen: {
      cn: 'CN-Shuhei', en: 'EN-Cormorant', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.05,
      trayBg: '#131f18', trayDark: true, trayStock: 'mineral', trayName: '深林竞速绿墨石机加工台'
    },
    biofuse: {
      cn: 'CN-Thin', en: 'EN-Fraunces', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'normal', tracking: 0.10,
      trayBg: '#e8e2d5', trayDark: false, trayStock: 'linen', trayName: '生物基茶竹原生肌理实验台'
    },
    brutalism: {
      cn: 'CN-Shuhei', en: 'EN-Syne', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.05,
      trayBg: '#dfddd7', trayDark: false, trayStock: 'mineral', trayName: '粗粝火山青石建筑清水台'
    },

    // ================= 2024 (5 Boards) =================
    neutrality: {
      cn: 'CN-Thin', en: 'EN-Cormorant', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'italic', tracking: 0.12,
      trayBg: '#f2ece1', trayDark: false, trayStock: 'xuan', trayName: '洞石羊绒暖蜜静奢选材案'
    },
    liquid: {
      cn: 'CN-Condensed', en: 'EN-Syne', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.07,
      trayBg: '#e6e8ec', trayDark: false, trayStock: 'brushed', trayName: '智驾液态银镜面金属台面'
    },
    starry: {
      cn: 'CN-Shuhei', en: 'EN-SpaceGrotesk', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'normal', tracking: 0.06,
      trayBg: '#12151e', trayDark: true, trayStock: 'satin', trayName: '星夜蓝黑云母漆面暗室台'
    },
    apricot: {
      cn: 'CN-Qingchun', en: 'EN-Fraunces', mono: 'EN-DMMono',
      cnWeight: 400, enStyle: 'italic', tracking: 0.05,
      trayBg: '#efe3d9', trayDark: false, trayStock: 'linen', trayName: '素烧暖陶赭石矿土手作案'
    },
    rawweave: {
      cn: 'CN-Thin', en: 'EN-Bodoni', mono: 'EN-DMMono',
      cnWeight: 300, enStyle: 'normal', tracking: 0.10,
      trayBg: '#ece8df', trayDark: false, trayStock: 'linen', trayName: '本色原麻羊毛声学织造台'
    }
  };

  function getProfile(boardId) {
    return BOARD_TYPE[boardId] || BOARD_TYPE.horizon;
  }

  async function ensureFonts() {
    if (fontLoaded.has('all')) return;
    const defs = [
      ['CN-Condensed', 'palette/fonts/cn-condensed.ttf'],
      ['CN-Soukou', 'palette/fonts/cn-soukou.ttf'],
      ['CN-Shuhei', 'palette/fonts/cn-shuhei.ttf'],
      ['CN-Heavy', 'palette/fonts/cn-heavy.otf'],
      ['CN-Thin', 'palette/fonts/cn-thin.otf'],
      ['CN-Qingchun', 'palette/fonts/cn-qingchun.ttf'],
      ['EN-Porscha', 'palette/fonts/en-porscha.ttf'],
      ['EN-SpaceGrotesk', 'palette/fonts/space-grotesk.woff2'],
      ['EN-Bodoni', 'palette/fonts/bodoni-moda.woff2'],
      ['EN-Cormorant', 'palette/fonts/cormorant-garamond.woff2'],
      ['EN-Syne', 'palette/fonts/syne.woff2'],
      ['EN-Fraunces', 'palette/fonts/fraunces.woff2'],
      ['EN-DMMono', 'palette/fonts/dm-mono.woff2']
    ];
    await Promise.all(defs.map(async ([name, url]) => {
      try {
        const f = new FontFace(name, `url("${url}")`);
        await f.load();
        document.fonts.add(f);
      } catch {}
    }));
    fontLoaded.add('all');
  }

  function loadImage(src) {
    if (!src) return Promise.resolve(null);
    if (imgCache.has(src)) return imgCache.get(src);
    const p = new Promise(resolve => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = (window.CMF_MEDIA_BUNDLE && window.CMF_MEDIA_BUNDLE[src]) || src;
    });
    imgCache.set(src, p);
    return p;
  }

  function newCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.round(w); c.height = Math.round(h || w);
    return c;
  }

  function mixHex(h1, h2, t) {
    const a = hexToRgb(h1), b = hexToRgb(h2);
    return `rgb(${Math.round(a[0]*(1-t)+b[0]*t)},${Math.round(a[1]*(1-t)+b[1]*t)},${Math.round(a[2]*(1-t)+b[2]*t)})`;
  }

  function drawCover(ctx, img, x, y, w, h) {
    if (!img || !img.width) return;
    const s = Math.max(w / img.width, h / img.height);
    const dw = img.width * s, dh = img.height * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  // 1. Sculpted 3D Automotive Paint Speedform ("3D 实拍级漆面蛙形色板")
  // Loads pre-rendered 1200x640 physically-based clearcoat speedform (with vector fallback!)
  async function renderSpeedform(palette, w = 880, h = 460, boardId = '') {
    const cv = newCanvas(w, h);
    const ctx = cv.getContext('2d');
    if (boardId) {
      const sfImg = await loadImage(`assets/speedforms/sf_${boardId}.png`);
      if (sfImg) {
        const s = Math.min(w / sfImg.width, h / sfImg.height);
        const dw = sfImg.width * s, dh = sfImg.height * s;
        ctx.drawImage(sfImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
        return cv;
      }
    }
    const cLight = '#' + (palette[0] || 'EDEBE6').replace('#', '');
    const cMid   = '#' + (palette[2] || '8E9398').replace('#', '');
    const cDeep  = '#' + (palette[4] || '1E2024').replace('#', '');
    ctx.save();
    ctx.scale(w / 440, h / 230);
    const body = new Path2D('M36 146 C44 102 92 66 168 54 C244 42 324 58 378 96 C404 114 412 138 398 158 C382 178 332 184 236 184 C128 184 56 176 38 158 Z');
    ctx.save();
    ctx.clip(body);
    const gBase = ctx.createLinearGradient(40, 185, 360, 42);
    gBase.addColorStop(0, cDeep);
    gBase.addColorStop(0.38, cMid);
    gBase.addColorStop(0.68, mixHex(cMid, cLight, 0.55));
    gBase.addColorStop(1, cDeep);
    ctx.fillStyle = gBase;
    ctx.fillRect(0, 0, 440, 230);
    ctx.restore();
    ctx.restore();
    return cv;
  }

  // 2. Chamfered Anodized Metal Spec Plate (True 2x HiDPI!)
  async function renderMetalPlate(src, code = 'M2-11', spec = '5 GU · PVD', w = 360, h = 230) {
    const img = await loadImage(src);
    const cv = newCanvas(w * 2, h * 2);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    const pad = 16, rw = w - pad * 2, rh = h - pad * 2;

    ctx.save();
    // Rounded chamfered metal plate
    const r = 10;
    const p = new Path2D();
    p.moveTo(pad + r, pad);
    p.arcTo(pad + rw, pad, pad + rw, pad + rh, r);
    p.arcTo(pad + rw, pad + rh, pad, pad + rh, r);
    p.arcTo(pad, pad + rh, pad, pad, r);
    p.arcTo(pad, pad, pad + rw, pad, r);
    p.closePath();

    ctx.save();
    ctx.clip(p);
    if (img) drawCover(ctx, img, pad, pad, rw, rh);
    else { ctx.fillStyle = '#7e8286'; ctx.fillRect(pad, pad, rw, rh); }

    // Brushed metallic directional specular sheen
    const sheen = ctx.createLinearGradient(pad, pad, pad + rw, pad + rh);
    sheen.addColorStop(0, 'rgba(255,255,255,0.26)');
    sheen.addColorStop(0.35, 'rgba(255,255,255,0.03)');
    sheen.addColorStop(0.68, 'rgba(0,0,0,0.12)');
    sheen.addColorStop(1, 'rgba(255,255,255,0.16)');
    ctx.fillStyle = sheen;
    ctx.fillRect(pad, pad, rw, rh);

    // 45-degree machined inner bevel highlight
    ctx.strokeStyle = 'rgba(255,255,255,0.52)';
    ctx.lineWidth = 2.4;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(pad + 3.5, pad + 3.5, rw - 7, rh - 7);

    // Corner precision machined eyelet hole
    ctx.beginPath();
    ctx.arc(pad + rw - 24, pad + 24, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(18,18,16,0.58)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Laser-etched monospace spec annotation
    ctx.fillStyle = 'rgba(255,255,255,0.74)';
    ctx.font = '400 13px "EN-DMMono", ui-monospace, monospace';
    ctx.fillText(`${code}  //  ${spec}`, pad + 18, pad + rh - 18);
    ctx.restore();
    ctx.restore();
    return cv;
  }

  // 3. Translucent Backlit Glass / Frosted Celadon / Mica Optical Lens (True 2x HiDPI!)
  function renderGlassLens(hex, accentHex, label = 'OPTICAL DIFFUSER', w = 320, h = 220) {
    const cv = newCanvas(w * 2, h * 2);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    const pad = 28, rw = w - pad * 2, rh = h - pad * 2;
    const c1 = '#' + hex.replace('#', '');
    const c2 = '#' + (accentHex || hex).replace('#', '');

    // Soft elliptical caustic glow strictly contained within canvas bounds (zero rectangular clip!)
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(w * 0.48, h * 0.48);
    const glow = ctx.createRadialGradient(0, 0, 0.12, 0, 0, 0.98);
    glow.addColorStop(0, mixHex(c1, '#ffffff', 0.32));
    glow.addColorStop(0.55, c2);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const p = new Path2D();
    const r = 16;
    p.moveTo(pad + r, pad);
    p.arcTo(pad + rw, pad, pad + rw, pad + rh, r);
    p.arcTo(pad + rw, pad + rh, pad, pad + rh, r);
    p.arcTo(pad, pad + rh, pad, pad, r);
    p.arcTo(pad, pad, pad + rw, pad, r);
    p.closePath();

    ctx.save();
    ctx.clip(p);
    // Frosted translucent optical body
    const g = ctx.createLinearGradient(pad, pad, pad + rw, pad + rh);
    g.addColorStop(0, 'rgba(255,255,255,0.82)');
    g.addColorStop(0.45, c1);
    g.addColorStop(1, c2);
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = g;
    ctx.fillRect(pad, pad, rw, rh);

    // Internal warm backlit core radiance (hidden-until-lit light-as-material!)
    const core = ctx.createRadialGradient(w * 0.46, h * 0.48, 8, w * 0.5, h * 0.5, rw * 0.48);
    core.addColorStop(0, 'rgba(255,250,238,0.88)');
    core.addColorStop(0.55, 'rgba(255,248,232,0.22)');
    core.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = core;
    ctx.fillRect(pad, pad, rw, rh);

    // Acid-etched frost micro-grain
    const rnd = mulberry32(911);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(20,24,26,0.06)';
      ctx.fillRect(pad + rnd() * rw, pad + rnd() * rh, 1.5, 1.5);
    }

    // Thick glass refraction perimeter edge
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 4;
    ctx.stroke(p);
    ctx.strokeStyle = 'rgba(0,0,0,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke(p);

    ctx.fillStyle = 'rgba(28,28,26,0.52)';
    ctx.font = '400 11px "EN-DMMono", ui-monospace, monospace';
    ctx.fillText(label, pad + 16, pad + rh - 15);
    ctx.restore();
    return cv;
  }

  // 4. Stitched & Perforated Interior Trim Swatch (True 2x HiDPI!)
  async function renderStitchedTrim(src, stitchHex = '#e6dfd5', mode = 'stitched', w = 330, h = 290) {
    const img = await loadImage(src);
    const cv = newCanvas(w * 2, h * 2);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    const pad = 14, rw = w - pad * 2, rh = h - pad * 2;
    const p = new Path2D();
    const r = 12;
    p.moveTo(pad + r, pad);
    p.arcTo(pad + rw, pad, pad + rw, pad + rh, r);
    p.arcTo(pad + rw, pad + rh, pad, pad + rh, r);
    p.arcTo(pad, pad + rh, pad, pad, r);
    p.arcTo(pad, pad, pad + rw, pad, r);
    p.closePath();

    ctx.save();
    ctx.clip(p);
    if (img) drawCover(ctx, img, pad, pad, rw, rh);
    else { ctx.fillStyle = '#5a493c'; ctx.fillRect(pad, pad, rw, rh); }

    // Soft supple leather / textile edge falloff shading
    const vig = ctx.createRadialGradient(w / 2, h / 2, rw * 0.25, w / 2, h / 2, rw * 0.72);
    vig.addColorStop(0, 'rgba(255,255,255,0.06)');
    vig.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = vig;
    ctx.fillRect(pad, pad, rw, rh);

    if (mode === 'perforated') {
      // Precision acoustic micro-perforation array
      for (let y = pad + 34; y < pad + rh - 30; y += 14) {
        for (let x = pad + 34; x < pad + rw - 30; x += 14) {
          const offset = ((y / 14) | 0) % 2 === 0 ? 0 : 7;
          ctx.beginPath();
          ctx.arc(x + offset, y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(12,11,10,0.68)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(x + offset + 0.6, y + 0.8, 1.4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.16)';
          ctx.fill();
        }
      }
    } else {
      // Real twin-needle French automotive saddle stitching seam!
      const sx = pad + rw * 0.68;
      // Seam crease shadow
      ctx.strokeStyle = 'rgba(0,0,0,0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx, pad); ctx.lineTo(sx, pad + rh); ctx.stroke();
      // Parallel stitched thread dashes
      [-9, 9].forEach(dx => {
        ctx.save();
        ctx.strokeStyle = 'rgba(0,0,0,0.45)';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([7, 6]);
        ctx.beginPath(); ctx.moveTo(sx + dx + 1, pad + 8); ctx.lineTo(sx + dx + 1, pad + rh - 8); ctx.stroke();
        ctx.strokeStyle = stitchHex;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(sx + dx, pad + 8); ctx.lineTo(sx + dx, pad + rh - 8); ctx.stroke();
        ctx.restore();
      });
    }
    ctx.restore();
    return cv;
  }

  // 5. Raw Fractured Mineral Stone Veneer (True 2x HiDPI!)
  async function renderFracturedStone(src, seed = 23, w = 320, h = 280) {
    const img = await loadImage(src);
    const cv = newCanvas(w * 2, h * 2);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    const rnd = mulberry32(seed);

    // Organic geological cleavage polygon
    const pts = [
      [34, 24], [118, 16], [238, 28], [292, 62],
      [298, 168], [268, 244], [176, 260], [66, 248],
      [24, 198], [18, 92]
    ].map(([x, y]) => [x + (rnd() - 0.5) * 16, y + (rnd() - 0.5) * 14]);

    const makePoly = (ox, oy) => {
      const p = new Path2D();
      pts.forEach(([x, y], i) => i === 0 ? p.moveTo(x + ox, y + oy) : p.lineTo(x + ox, y + oy));
      p.closePath();
      return p;
    };

    // 3D raw cleaved mineral edge thickness (4px dark side bevel!)
    ctx.fillStyle = '#242628';
    ctx.fill(makePoly(4, 5));

    const topP = makePoly(0, 0);
    ctx.save();
    ctx.clip(topP);
    if (img) drawCover(ctx, img, 0, 0, w, h);
    else { ctx.fillStyle = '#4a4f4d'; ctx.fillRect(0, 0, w, h); }
    // Subtle raking architectural grazing light across stone cleavage
    const g = ctx.createLinearGradient(20, 20, 290, 250);
    g.addColorStop(0, 'rgba(255,255,255,0.18)');
    g.addColorStop(0.5, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1.4;
    ctx.stroke(topP);
    ctx.restore();
    return cv;
  }

  // 6. Perforated Lab Color Card (True 2x HiDPI!)
  function renderLabStrip(palette, ncsZone = 'Dull Pale', w = 420, h = 152) {
    const cv = newCanvas(w * 2, h * 2);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    const pad = 10, rw = w - pad * 2, rh = h - pad * 2;

    // Crisp museum paper card with punched binder hole
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(pad, pad, rw, rh);
    ctx.strokeStyle = '#e2e0d9';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 0.5, pad + 0.5, rw - 1, rh - 1);

    // 5 color blocks with calibrated 70/20/10 visual emphasis
    const weights = [0.24, 0.28, 0.20, 0.16, 0.12];
    let cx = pad + 14;
    const swTotal = rw - 52;
    const sh = rh - 44;
    (palette || []).slice(0, 5).forEach((hex, i) => {
      const sw = swTotal * (weights[i] || 0.2);
      ctx.fillStyle = '#' + hex.replace('#', '');
      ctx.fillRect(cx, pad + 12, sw - 2, sh);
      ctx.fillStyle = '#73736e';
      ctx.font = '400 10px "EN-DMMono", ui-monospace, monospace';
      ctx.fillText('#' + hex.toUpperCase().slice(0, 6), cx, pad + sh + 28);
      cx += sw;
    });

    // Punched round physical lab binding hole on right margin
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pad + rw - 18, h / 2, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(pad + rw - 18, h / 2, 7.5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.16)';
    ctx.lineWidth = 1;
    ctx.stroke();

    return cv;
  }

  // 7. Tailor's Pinking-Shear Woven Textile Swatch (True 2x HiDPI!)
  async function renderWovenSwatch(src, seed = 19, n = 320) {
    const img = await loadImage(src);
    const cv = newCanvas(n * 2, n * 2);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    if (!img) return cv;
    const rnd = mulberry32(seed);
    ctx.save();
    ctx.beginPath();
    for (let side = 0; side < 4; side++) {
      const m = 62;
      for (let k = 0; k < m; k++) {
        ctx.lineTo(14 + ((n - 28) * k) / m, 12 + 8 * (k % 2) + rnd() * 1.4);
      }
      ctx.translate(n, 0);
      ctx.rotate(Math.PI / 2);
    }
    ctx.closePath();
    ctx.clip();
    drawCover(ctx, img, 0, 0, n, n);
    ctx.restore();
    return cv;
  }

  // 8. Board-Specific Bespoke Typography Specimen (zero white box, distinct per board!)
  async function renderTypeSpecimen(board, kind = 'cn', isDark = false) {
    await ensureFonts();
    const prof = getProfile(board.id);
    const ink = isDark ? '#f2efe8' : '#1c1c1a';
    const muted = isDark ? 'rgba(242,239,232,0.58)' : 'rgba(28,28,26,0.54)';

    if (kind === 'vertical') {
      const cv = newCanvas(220, 840);
      const ctx = cv.getContext('2d');
      ctx.scale(2, 2);
      ctx.fillStyle = ink;
      ctx.font = `${prof.cnWeight} 46px "${prof.cn}", "Songti SC", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const chars = [...board.title_zh];
      chars.forEach((ch, idx) => ctx.fillText(ch, 55, 58 + idx * 66));
      return cv;
    }
    const cv = newCanvas(1040, 280);
    const ctx = cv.getContext('2d');
    ctx.scale(2, 2);
    ctx.textBaseline = 'middle';
    if (kind === 'cn') {
      ctx.fillStyle = ink;
      let sz = 68;
      ctx.font = `${prof.cnWeight} ${sz}px "${prof.cn}", "PingFang SC", sans-serif`;
      const tw = ctx.measureText(board.title_zh).width;
      if (tw > 496) { sz = Math.floor(sz * (496 / tw)); ctx.font = `${prof.cnWeight} ${sz}px "${prof.cn}", "PingFang SC", sans-serif`; }
      ctx.fillText(board.title_zh, 8, 62);
      ctx.fillStyle = muted;
      ctx.font = `400 13px "${prof.mono}", monospace`;
      ctx.fillText(`${board.section || '2027'} · ${board.ncs_zone.toUpperCase()} · 70 / 20 / 10`, 10, 116);
    } else {
      ctx.fillStyle = ink;
      let sz = 50;
      ctx.font = `${prof.enStyle} 400 ${sz}px "${prof.en}", Georgia, serif`;
      const tw = ctx.measureText(board.title_en).width;
      if (tw > 496) { sz = Math.floor(sz * (496 / tw)); ctx.font = `${prof.enStyle} 400 ${sz}px "${prof.en}", Georgia, serif`; }
      ctx.fillText(board.title_en, 8, 56);
      ctx.fillStyle = muted;
      ctx.font = `400 15px "${prof.cn}", sans-serif`;
      ctx.fillText((board.tones || []).join('  /  '), 10, 108);
    }
    return cv;
  }

  return {
    getProfile, ensureFonts, loadImage, mixHex, drawCover,
    renderSpeedform, renderMetalPlate, renderGlassLens,
    renderStitchedTrim, renderFracturedStone, renderLabStrip,
    renderWovenSwatch, renderTypeSpecimen
  };
})();
