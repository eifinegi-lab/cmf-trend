// Upgraded procedural tactile paper & mineral plate engine (ported & elevated from mood-index-main)
// Supports 5 CMF grounds: xuan (宣纸长纤维), linen (川渝原麻), satin (丝缎柔光), brushed (烟熏拉丝金属), mineral (微孔青石/火山岩)
// Supports both 1:1 (1000x1000) and 16:9 (1600x900) studio canvases with cached procedural grain.
const CMFPaper = (() => {
  const cache = new Map();

  function mulberry32(a) {
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    const h = String(hex || '#f7f5ef').replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  function newCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h || w;
    return c;
  }

  function generate(kind, paperHex, seed, aspectW, aspectH, groundImg) {
    const w = aspectW > aspectH ? 1280 : 1000;
    const h = Math.round(w * (aspectH / aspectW));
    const rnd = mulberry32((seed ^ 731) >>> 0);
    const cv = newCanvas(w, h);
    const ctx = cv.getContext('2d', { willReadFrequently: true });

    if (groundImg && groundImg.width) {
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.rotate(Math.floor(rnd() * 4) * Math.PI / 2);
      const span = Math.max(w, h) * (1.06 + rnd() * 0.28);
      ctx.drawImage(groundImg, -span / 2, -span / 2, span, span);
      ctx.restore();
    } else {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, w, h);
    }

    const imgData = ctx.getImageData(0, 0, w, h);
    const p = imgData.data;
    let sum = 0, sq = 0;
    const total = w * h;
    for (let j = 0; j < p.length; j += 4) {
      const v = (p[j] + p[j + 1] * 2 + p[j + 2]) * 0.25;
      sum += v;
      sq += v * v;
      p[j] = v;
    }
    const avg = sum / total;
    const dev = Math.max(19, Math.sqrt(Math.max(0, sq / total - avg * avg)));

    const makeNoise = (nw, nh) => {
      const t = newCanvas(nw, nh).getContext('2d');
      const d = t.createImageData(nw, nh);
      for (let j = 0; j < d.data.length; j += 4) {
        d.data[j] = rnd() * 255;
        d.data[j + 3] = 255;
      }
      t.putImageData(d, 0, 0);
      const tmp = newCanvas(w, h).getContext('2d');
      tmp.drawImage(t.canvas, 0, 0, w, h);
      return tmp.getImageData(0, 0, w, h).data;
    };

    const clouds = makeNoise(7, 7);
    const tooth = makeNoise(72, 68);
    const fine = makeNoise(kind === 'brushed' ? 11 : 440, kind === 'brushed' ? 520 : 480);

    const [r, g, b] = hexToRgb(paperHex);
    const lum = 0.26 * r + 0.62 * g + 0.12 * b;
    const isDark = lum < 72;
    const depth = kind === 'satin' ? 8 : kind === 'brushed' ? 9 : kind === 'mineral' ? 6 : 6;
    const grain = kind === 'satin' ? 10 : kind === 'mineral' ? 16 : 16;
    const shine = rnd() - 0.5;
    const offset = rnd() * 2;
    const scaleLum = isDark ? 0.85 : 1.0;

    const warp = Array.from({ length: Math.max(w, h) }, (_, i) =>
      Math.sin(i * 0.019 + offset) * 0.36 + Math.sin(i * 0.003) * 0.81
    );
    const cycle = Array.from({ length: 1024 }, (_, i) => Math.sin((i * Math.PI) / 512));

    for (let y = 0, j = 0; y < h; y++) {
      const slope = y / h - 0.5;
      for (let x = 0; x < w; x++, j += 4) {
        const relief = clamp((p[j] - avg) / dev, -2.2, 2.2);
        const u = x / w - 0.5;
        const drift = (clouds[j] - 128) * 0.044 + (tooth[j] - 128) * 0.032;
        const fleck = (fine[j] - 128) * (kind === 'brushed' ? 0.115 : 0.055);
        let tone = drift + fleck + relief * depth + (rnd() + rnd() - 1) * grain * 0.65;

        if (kind === 'linen') {
          const a = cycle[((x + warp[y]) * 168) & 1023];
          const d = cycle[((y + warp[x]) * 168) & 1023];
          tone += 6.5 * (a + d) + 3.5 * a * d;
        } else if (kind === 'satin' || kind === 'brushed') {
          const band = u + (0.72 + shine) * slope + offset + drift * 0.002;
          tone += cycle[(band * 820) & 1023] * 7.5 + cycle[(band * 1420) & 1023] * 2.8;
        } else if (kind === 'mineral') {
          tone += (tooth[j] - 128) * 0.065;
        }

        // Subtle architectural top-left to bottom-right light gradient
        tone = (tone - 4.5 * u - 5.5 * slope) * scaleLum;
        p[j] = clamp(r + tone, 0, 255);
        p[j + 1] = clamp(g + tone, 0, 255);
        p[j + 2] = clamp(b + tone, 0, 255);
        p[j + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);

    // Subtle Xuan-paper long botanical fibers or mineral micro-specks
    if (kind === 'xuan' || kind === 'linen') {
      const count = kind === 'xuan' ? 3200 : 1400;
      for (let i = 0; i < count; i++) {
        const x = rnd() * w;
        const y = rnd() * h;
        const angle = rnd() * Math.PI * 2;
        const len = i % 3 === 0 ? rnd() * 2.2 : 2.5 + Math.pow(rnd(), 3) * 20;
        ctx.strokeStyle = rnd() < 0.52 ? (isDark ? '#b8b2a5' : '#fffaf0') : (isDark ? '#090908' : '#262018');
        ctx.lineWidth = 0.35 + rnd() * 1.15;
        ctx.globalAlpha = isDark ? (0.025 + rnd() * 0.08) : (0.035 + rnd() * 0.14);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(
          x + len * Math.cos(angle) * 0.58,
          y + len * Math.sin(angle) * 0.36,
          x + len * Math.cos(angle + 0.24),
          y + len * Math.sin(angle + 0.24)
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    return cv;
  }

  function draw(ctx, w, h, { kind = 'xuan', paper = '#f7f5ef', seed = 101, groundImg = null, groundId = '' }) {
    const key = [kind, paper, seed, w, h, groundId].join('|');
    if (!cache.has(key)) {
      if (cache.size >= 4) cache.delete(cache.keys().next().value);
      cache.set(key, generate(kind, paper, seed, w, h, groundImg));
    }
    ctx.save();
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(cache.get(key), 0, 0, w, h);
    ctx.restore();
  }

  return { draw, hexToRgb, mulberry32 };
})();
