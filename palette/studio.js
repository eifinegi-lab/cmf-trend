// CMF Mood Index V3 · 物理样板托盘（Swatch Tray）与极简白底 Spec Card 导出引擎
// 彻底去海报化：零车影抠图、零大字拼贴、零网格蓝图，专注客观、克制的汽车 CMF 物理样板编排与 4K 无损导出
const CMFStudio = (() => {
  const TRAY_KEY = 'cmf_mood_v3_tray';
  const PREF_KEY = 'cmf_mood_v3_pref';

  const FONT_EN = '"Century Gothic", "Futura", "EN-SpaceGrotesk", -apple-system, sans-serif';
  const FONT_CN = '"Century Gothic", "Futura", "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", sans-serif';

  const SUBSTRATES = {
    white: {
      id: 'white', label: '极简纯白', hex: '#FFFFFF',
      bg: '#FFFFFF', panel: '#F7F6F3', card: '#FFFFFF',
      hairline: '#E6E5E0', subtleLine: '#EFECE6',
      ink: '#1A1A18', subInk: '#6A6A64', muted: '#989891',
      tagBg: '#F4F3EF', tagInk: '#55554F', tagLine: '#E2E1DC',
      shadow: 'rgba(18,18,16,0.12)'
    },
    warm: {
      id: 'warm', label: '暖灰展台', hex: '#F4F3EF',
      bg: '#F4F3EF', panel: '#EBE9E2', card: '#FBFBF9',
      hairline: '#DDDAD1', subtleLine: '#E5E2D9',
      ink: '#1A1A18', subInk: '#626059', muted: '#8E8B82',
      tagBg: '#E7E4DC', tagInk: '#4F4D47', tagLine: '#D6D3C9',
      shadow: 'rgba(24,20,14,0.13)'
    },
    dark: {
      id: 'dark', label: '暗室展台', hex: '#18191B',
      bg: '#18191B', panel: '#212327', card: '#1F2125',
      hairline: '#2F3238', subtleLine: '#282A30',
      ink: '#F3F2ED', subInk: '#A7A9AF', muted: '#757880',
      tagBg: '#27292F', tagInk: '#C4C6CC', tagLine: '#383B42',
      shadow: 'rgba(0,0,0,0.45)'
    }
  };

  const RATIOS = {
    '16:9': { id: '16:9', label: '16:9', note: 'PPT 标准', w: 1920, h: 1080 },
    '4:3':  { id: '4:3',  label: '4:3',  note: '评审规格', w: 1600, h: 1200 }
  };

  const IS_FILE = location.protocol === 'file:';
  let offlineBundlePromise = null;
  const imgCache = new Map();

  function upgradePath(src) {
    if (!src) return '';
    return String(src)
      .replace(/^(assets\/m2\/.+)\.jpg$/i, '$1.webp')
      .replace(/^(assets\/(?:hardware|speedforms)\/.+)\.png$/i, '$1.webp');
  }

  function ensureOfflineBundle() {
    if (!IS_FILE || window.CMF_MEDIA_BUNDLE) return Promise.resolve();
    if (offlineBundlePromise) return offlineBundlePromise;
    offlineBundlePromise = new Promise(resolve => {
      const sc = document.createElement('script');
      sc.src = 'data/media_bundle.js?v=20';
      sc.onload = () => resolve();
      sc.onerror = () => resolve();
      document.head.appendChild(sc);
    });
    return offlineBundlePromise;
  }

  async function loadImage(rawSrc) {
    const src = upgradePath(rawSrc);
    if (!src) return null;
    if (IS_FILE) await ensureOfflineBundle();
    const resolved = (IS_FILE && window.CMF_MEDIA_BUNDLE && window.CMF_MEDIA_BUNDLE[src]) || src;
    if (imgCache.has(resolved)) return imgCache.get(resolved);
    const p = new Promise(resolve => {
      const im = new Image();
      im.decoding = 'async';
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = resolved;
    });
    imgCache.set(resolved, p);
    return p;
  }

  let tray = loadJSON(TRAY_KEY, []).map(it => it && it.src ? { ...it, src: upgradePath(it.src) } : it);
  let prefs = Object.assign({ ratio: '16:9', substrate: 'white', customTitle: '' }, loadJSON(PREF_KEY, {}));
  let currentBoard = null;
  let dockEl = null;
  let dialogEl = null;
  let renderSeq = 0;

  function loadJSON(k, fb) { try { return JSON.parse(localStorage.getItem(k) || 'null') || fb; } catch { return fb; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  const ic = {
    plus: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 3v10M3 8h10"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3.2 8.4 6.5 11.7 12.8 4.8"/></svg>',
    x: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4l8 8M12 4l-8 8"/></svg>',
    grip: '<svg width="10" height="16" viewBox="0 0 10 16" fill="currentColor"><circle cx="3" cy="3" r="1.15"/><circle cx="7" cy="3" r="1.15"/><circle cx="3" cy="8" r="1.15"/><circle cx="7" cy="8" r="1.15"/><circle cx="3" cy="13" r="1.15"/><circle cx="7" cy="13" r="1.15"/></svg>',
    dl: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5M4 19h16"/></svg>',
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    tray: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 10h18M10 10v10"/></svg>',
    out: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19 19 5M7 5h12v12"/></svg>'
  };

  function getAtlas() { return (typeof CMF_ATLAS !== 'undefined' ? CMF_ATLAS : window.CMF_ATLAS) || { materials: [], hardware: [], finishes: [], colorSystems: [] }; }
  function getAllBoards() { return window.CMF_BOARDS || []; }
  function findBoard(id) { return getAllBoards().find(b => b.id === id) || getAllBoards()[0]; }
  function findMat(code) { const a = getAtlas(); return (a.materials || []).find(m => m.id === code) || a.materials?.[0]; }
  function findHw(hid) { const a = getAtlas(); return (a.hardware || []).find(h => h.id === hid) || a.hardware?.[0]; }
  function findFinish(fid) { const a = getAtlas(); return (a.finishes || []).find(f => f.id === fid); }

  function hasItem(id) { return tray.some(x => x.id === id); }

  function toggleItem(item) {
    const idx = tray.findIndex(x => x.id === item.id);
    if (idx >= 0) tray.splice(idx, 1);
    else tray.push(item);
    saveJSON(TRAY_KEY, tray);
    updateDock();
    syncPressed();
    if (dialogEl?.open) {
      renderSideItems();
      renderPreview();
    }
    if (window.showNotice) {
      window.showNotice(idx >= 0 ? `已移出样板托盘：${item.label}` : `已收入样板托盘：${item.label}`);
    }
    return idx < 0;
  }

  function addBatch(items, boardMeta) {
    let added = 0;
    items.forEach(it => {
      if (!hasItem(it.id)) {
        tray.push(it);
        added++;
      }
    });
    saveJSON(TRAY_KEY, tray);
    if (boardMeta) currentBoard = boardMeta;
    updateDock();
    syncPressed();
    if (dialogEl?.open) {
      renderSideItems();
      renderPreview();
    }
    if (window.showNotice) {
      window.showNotice(added ? `已将本组 ${added} 项色材收入样板托盘` : '本组推荐样板均已在托盘中');
    }
  }

  function syncPressed() {
    document.querySelectorAll('[data-sample-id]').forEach(el => {
      const on = hasItem(el.getAttribute('data-sample-id'));
      el.setAttribute('aria-pressed', String(on));
      if (el.classList.contains('st-add-btn')) {
        el.innerHTML = on ? ic.check : ic.plus;
      }
    });
  }

  function getBoardDefaults(board) {
    const b = board || findBoard('horizon');
    const mats = (b.materials || []).filter(c => c.startsWith('M2-')).map(findMat).filter(Boolean).slice(0, 3);
    const hws = (b.hardware || []).map(findHw).filter(Boolean).slice(0, 3);
    return {
      board: b,
      speedform: {
        id: `ext:${b.id}`,
        kind: 'speedform',
        boardId: b.id,
        src: `assets/speedforms/sf_${b.id}.webp`,
        palette: b.palette,
        label: `${b.title_zh} · 外饰色板`
      },
      paletteItem: {
        id: `pal:${b.id}`,
        kind: 'palette',
        boardId: b.id,
        palette: b.palette,
        label: `${b.title_zh} · 5 阶色标`
      },
      materials: mats.map(m => ({
        id: `atlas:m2:${m.id}`,
        kind: 'texture',
        code: m.id,
        src: m.img,
        label: m.name_zh
      })),
      hardware: hws.map(h => ({
        id: `hw:${h.id}`,
        kind: 'hardware',
        code: h.id,
        src: h.file,
        label: h.name_zh
      }))
    };
  }

  // =========================================================================
  // 1. EMBEDDED BOARD SPECIMEN STRIP (mountKit) — Pure Minimalist White Grid
  // =========================================================================
  function mountKit(host, board) {
    if (!host || !board) return;
    currentBoard = board;
    const def = getBoardDefaults(board);
    const sfSrc = def.speedform.src;
    const palWeights = [28, 23, 19, 16, 14];
    const palRoles = ['70% 主基调', '过渡色', '结构灰', '深阶影', '10% 点睛'];

    host.innerHTML = `
      <section class="st-kit" id="swatch-kit">
        <div class="st-kit-head">
          <div>
            <h2>本组推荐色材样板</h2>
            <p class="st-kit-sub">RECOMMENDED CMF SWATCHES · ${esc(board.section || '2027')} ${esc((board.ncs_zone || '').toUpperCase())}</p>
          </div>
          <div class="st-kit-actions">
            <button type="button" class="st-btn" data-kit-add-all>${ic.plus} 一键收入全部样板</button>
            <button type="button" class="st-btn st-btn-dark" data-kit-open>打开样板托盘 ${ic.arrow}</button>
          </div>
        </div>

        <div class="st-top-row">
          <article class="st-card st-card-sf">
            <div class="st-card-label">
              <span>01 · EXTERIOR SPEEDFORM</span>
              <button type="button" class="st-add-btn" data-sample-id="${def.speedform.id}" data-pick-sf aria-pressed="${hasItem(def.speedform.id)}" title="加入样板托盘">${hasItem(def.speedform.id) ? ic.check : ic.plus}</button>
            </div>
            <div class="st-sf-stage">
              <img src="${sfSrc}" alt="${esc(board.title_zh)} 外饰漆面蛙板" loading="lazy" decoding="async">
            </div>
            <div class="st-card-foot">
              <div>
                <strong>${esc(board.title_zh)} · 外饰漆面色板</strong>
                <small>${esc(board.title_en)} · 随角异色微粒清漆</small>
              </div>
              <span class="st-mono-chip">${esc(board.ncs_zone)}</span>
            </div>
          </article>

          <article class="st-card st-card-pal">
            <div class="st-card-label">
              <span>02 · 5-STEP COLOR PALETTE</span>
              <button type="button" class="st-add-btn" data-sample-id="${def.paletteItem.id}" data-pick-pal aria-pressed="${hasItem(def.paletteItem.id)}" title="加入样板托盘">${hasItem(def.paletteItem.id) ? ic.check : ic.plus}</button>
            </div>
            <div class="st-pal-bars">
              ${(board.palette || []).slice(0, 5).map((hex, i) => `
                <button type="button" class="st-pal-col" style="flex:${palWeights[i] || 20}" data-copy="#${hex.toUpperCase()}" title="点击复制 #${hex.toUpperCase()}">
                  <span class="st-pal-chip" style="background:#${hex}"></span>
                  <code class="st-pal-hex">#${hex.toUpperCase()}</code>
                  <small class="st-pal-role">${palRoles[i]}</small>
                </button>
              `).join('')}
            </div>
            <div class="st-card-foot">
              <div>
                <strong>70 / 20 / 10 建筑色彩比例</strong>
                <small>点按色块即刻复制 HEX 色值</small>
              </div>
              <span class="st-mono-chip">5 STEPS</span>
            </div>
          </article>
        </div>

        <div class="st-bottom-grid">
          ${def.materials.map(item => {
            const m = findMat(item.code);
            const on = hasItem(item.id);
            const imgSrc = m.img;
            return `
              <article class="st-card st-card-mat">
                <div class="st-mat-media">
                  <img src="${imgSrc}" alt="${esc(m.name_zh)}" loading="lazy" decoding="async">
                  <span class="st-code-pill">${esc(m.id)}</span>
                  <button type="button" class="st-add-btn" data-sample-id="${item.id}" data-pick-m2="${m.id}" aria-pressed="${on}" title="加入样板托盘">${on ? ic.check : ic.plus}</button>
                </div>
                <div class="st-mat-meta">
                  <h3>${esc(m.name_zh)}</h3>
                  <small>${esc(m.origin)} · ${esc(m.gloss || '车规哑光')}</small>
                </div>
              </article>
            `;
          }).join('')}

          ${def.hardware.map(item => {
            const h = findHw(item.code);
            const on = hasItem(item.id);
            const hwSrc = h.file;
            return `
              <article class="st-card st-card-hw">
                <div class="st-hw-media">
                  <img src="${hwSrc}" alt="${esc(h.name_zh)}" loading="lazy" decoding="async">
                  <span class="st-code-pill st-pill-light">${esc(h.group || '15% 触点')}</span>
                  <button type="button" class="st-add-btn" data-sample-id="${item.id}" data-pick-hw="${h.id}" aria-pressed="${on}" title="加入样板托盘">${on ? ic.check : ic.plus}</button>
                </div>
                <div class="st-mat-meta">
                  <h3>${esc(h.name_zh)}</h3>
                  <small>${esc(h.spec || h.name_en)}</small>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;

    host.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.copy).catch(() => {});
        if (window.showNotice) window.showNotice(`${btn.dataset.copy} 已复制`);
      });
    });

    host.querySelector('[data-pick-sf]')?.addEventListener('click', () => toggleItem(def.speedform));
    host.querySelector('[data-pick-pal]')?.addEventListener('click', () => toggleItem(def.paletteItem));

    host.querySelectorAll('[data-pick-m2]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = findMat(btn.dataset.pickM2);
        if (m) toggleItem({ id: `atlas:m2:${m.id}`, kind: 'texture', code: m.id, src: m.img, label: m.name_zh });
      });
    });

    host.querySelectorAll('[data-pick-hw]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = findHw(btn.dataset.pickHw);
        if (h) toggleItem({ id: `hw:${h.id}`, kind: 'hardware', code: h.id, src: h.file, label: h.name_zh });
      });
    });

    host.querySelector('[data-kit-add-all]')?.addEventListener('click', () => {
      addBatch([def.speedform, def.paletteItem, ...def.materials, ...def.hardware], board);
    });

    host.querySelector('[data-kit-open]')?.addEventListener('click', () => {
      openStudio(board);
    });
  }

  // =========================================================================
  // 2. FLOATING DRAGGABLE SWATCH TRAY DOCK
  // =========================================================================
  function createDock() {
    if (dockEl) return dockEl;
    const el = document.createElement('aside');
    el.className = 'st-dock';
    el.hidden = true;
    el.setAttribute('aria-label', '样板托盘');
    el.innerHTML = `
      <div class="st-dock-head">
        <span class="st-grip" title="拖动位置" aria-hidden="true">${ic.grip}</span>
        <button type="button" class="st-dock-title" data-dock-open>
          ${ic.tray}
          <span>样板托盘</span>
          <small data-dock-count>0</small>
        </button>
        <button type="button" class="st-dock-jump" data-dock-open>打开样板单 ${ic.out}</button>
      </div>
      <div class="st-dock-strip" data-dock-strip></div>
    `;
    document.body.appendChild(el);

    el.querySelectorAll('[data-dock-open]').forEach(b => {
      b.addEventListener('click', () => openStudio(currentBoard || findBoard('horizon')));
    });

    // Smooth pointer dragging
    const grip = el.querySelector('.st-grip');
    let drag = null;
    grip.addEventListener('pointerdown', e => {
      const r = el.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, w: r.width, h: r.height };
      grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', e => {
      if (!drag) return;
      const x = Math.max(12, Math.min(window.innerWidth - drag.w - 12, e.clientX - drag.dx));
      const y = Math.max(12, Math.min(window.innerHeight - drag.h - 12, e.clientY - drag.dy));
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.right = 'auto';
      el.style.bottom = 'auto';
    });
    grip.addEventListener('pointerup', () => { drag = null; });

    dockEl = el;
    return el;
  }

  function updateDock() {
    const el = createDock();
    el.hidden = tray.length === 0;
    el.querySelector('[data-dock-count]').textContent = String(tray.length);
    const strip = el.querySelector('[data-dock-strip]');
    strip.innerHTML = '';

    tray.slice(-10).forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `st-thumb st-thumb-${item.kind}`;
      btn.title = `移出：${item.label}`;
      if (item.kind === 'palette' && item.palette) {
        btn.innerHTML = `<span class="st-thumb-pal">${item.palette.slice(0, 5).map(c => `<i style="background:#${c}"></i>`).join('')}</span>${ic.x}`;
      } else {
        const src = upgradePath(item.src);
        btn.innerHTML = `<img src="${src}" alt="" decoding="async">${ic.x}`;
      }
      btn.addEventListener('click', () => toggleItem(item));
      strip.appendChild(btn);
    });
  }

  // =========================================================================
  // 3. SPEC CARD DATA RESOLVER (User Tray + Graceful Board Fallback)
  // =========================================================================
  function resolveSpecData() {
    const board = currentBoard || findBoard('horizon');
    const def = getBoardDefaults(board);

    // Exterior speedform & palette
    const traySf = [...tray].reverse().find(x => x.kind === 'speedform');
    const trayPal = [...tray].reverse().find(x => x.kind === 'palette');
    const extBoard = traySf ? findBoard(traySf.boardId) : (trayPal ? findBoard(trayPal.boardId) : board);
    const exterior = {
      board: extBoard,
      src: `assets/speedforms/sf_${extBoard.id}.webp`,
      palette: (trayPal && trayPal.palette) || extBoard.palette || board.palette,
      title_zh: extBoard.title_zh,
      title_en: extBoard.title_en,
      ncs_zone: extBoard.ncs_zone || 'Dull Pale',
      signal: extBoard.signal || ''
    };

    // Interior Base M2 materials (prefer tray picks, up to 3–4; fallback to board defaults)
    const trayMatItems = tray.filter(x => x.kind === 'texture' || (x.id && x.id.startsWith('atlas:m2:')));
    const resolvedMatCodes = [];
    trayMatItems.forEach(it => {
      const code = it.code || (it.id || '').replace('atlas:m2:', '');
      if (code && !resolvedMatCodes.includes(code)) resolvedMatCodes.push(code);
    });
    if (!resolvedMatCodes.length) {
      def.materials.forEach(m => { if (!resolvedMatCodes.includes(m.code)) resolvedMatCodes.push(m.code); });
    }
    const materials = resolvedMatCodes.slice(0, 4).map(findMat).filter(Boolean);

    // Tactile Hardware (prefer tray picks, up to 3; fallback to board defaults)
    const trayHwItems = tray.filter(x => x.kind === 'hardware' || (x.id && x.id.startsWith('hw:')));
    const resolvedHwIds = [];
    trayHwItems.forEach(it => {
      const hid = it.code || (it.id || '').replace('hw:', '');
      if (hid && !resolvedHwIds.includes(hid)) resolvedHwIds.push(hid);
    });
    if (!resolvedHwIds.length) {
      def.hardware.forEach(h => { if (!resolvedHwIds.includes(h.code)) resolvedHwIds.push(h.code); });
    }
    const hardware = resolvedHwIds.slice(0, 3).map(findHw).filter(Boolean);

    // Auto-compiled Surface & Optical Finishes (F-XX)
    const finishIds = [];
    materials.forEach(m => (m.finishes || []).forEach(fid => { if (!finishIds.includes(fid)) finishIds.push(fid); }));
    hardware.forEach(h => { if (h.finish && !finishIds.includes(h.finish)) finishIds.push(h.finish); });
    if (!finishIds.includes('F-07')) finishIds.push('F-07'); // Exterior Flop Clearcoat
    const finishes = finishIds.slice(0, 4).map(findFinish).filter(Boolean);

    // Optional Heritage Pairing tags (from active board or exterior board)
    const heritage = (board.heritage_tags && board.heritage_tags.length)
      ? board.heritage_tags
      : ((extBoard.heritage_tags && extBoard.heritage_tags.length) ? extBoard.heritage_tags : []);

    return { board, exterior, materials, hardware, finishes, heritage };
  }

  // =========================================================================
  // 4. MUSEUM-GRADE ARCHITECTURAL CMF SPEC CARD CANVAS RENDERER
  // =========================================================================
  function roundRectPath(ctx, x, y, w, h, r) {
    const p = new Path2D();
    const rr = Math.min(r, w / 2, h / 2);
    p.moveTo(x + rr, y);
    p.arcTo(x + w, y, x + w, y + h, rr);
    p.arcTo(x + w, y + h, x, y + h, rr);
    p.arcTo(x, y + h, x, y, rr);
    p.arcTo(x, y, x + w, y, rr);
    p.closePath();
    return p;
  }

  function fitText(ctx, text, maxW) {
    const s = String(text || '');
    if (ctx.measureText(s).width <= maxW) return s;
    let out = s;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) out = out.slice(0, -1);
    return out + '…';
  }

  function drawCoverImg(ctx, img, x, y, w, h) {
    if (!img || !img.width) return;
    const s = Math.max(w / img.width, h / img.height);
    const dw = img.width * s, dh = img.height * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function drawContainImg(ctx, img, x, y, w, h) {
    if (!img || !img.width) return;
    const s = Math.min(w / img.width, h / img.height);
    const dw = img.width * s, dh = img.height * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  }

  function drawZoneHeader(ctx, x, y, w, num, title, rightTag, theme) {
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.muted;
    ctx.font = `600 12px ${FONT_EN}`;
    ctx.fillText(num, x, y);

    ctx.fillStyle = theme.ink;
    ctx.font = `600 13px ${FONT_CN}`;
    ctx.fillText(title, x + 28, y);

    if (rightTag) {
      ctx.textAlign = 'right';
      ctx.fillStyle = theme.muted;
      ctx.font = `400 11px ${FONT_EN}`;
      ctx.fillText(rightTag, x + w, y);
      ctx.textAlign = 'left';
    }
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.lineTo(x + w, y + 10);
    ctx.stroke();
  }

  async function renderSpecCardToCanvas(canvas, scale = 1) {
    const ratio = RATIOS[prefs.ratio] || RATIOS['16:9'];
    const theme = SUBSTRATES[prefs.substrate] || SUBSTRATES.white;
    const spec = resolveSpecData();
    const W = ratio.w, H = ratio.h;

    // Preload all needed physical images (lazy-loads media_bundle only on local file://)
    const [sfImg, matImgs, hwImgs] = await Promise.all([
      loadImage(spec.exterior.src),
      Promise.all(spec.materials.map(m => loadImage(m.img))),
      Promise.all(spec.hardware.map(h => loadImage(h.file)))
    ]);

    canvas.width = Math.round(W * scale);
    canvas.height = Math.round(H * scale);
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(scale, scale);
    ctx.imageSmoothingQuality = 'high';

    // 1. Pure Architectural Substrate Background
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    const isWide = ratio.id === '16:9';
    const M = isWide ? 64 : 58;
    const innerW = W - M * 2;

    // 2. Crisp Minimalist Header Band
    const headerY = isWide ? 54 : 50;
    const schemeTitle = (prefs.customTitle || '').trim() || `CMF SPEC BOARD · ${spec.board.section || '2027'}`;

    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = theme.ink;
    ctx.font = `600 ${isWide ? 28 : 26}px ${FONT_CN}`;
    ctx.fillText(fitText(ctx, schemeTitle, innerW * 0.62), M, headerY);

    ctx.fillStyle = theme.subInk;
    ctx.font = `400 14px ${FONT_CN}`;
    const subLine = `${spec.exterior.title_zh}  ·  ${spec.exterior.title_en}   /   NCS ${spec.exterior.ncs_zone.toUpperCase()}`;
    ctx.fillText(fitText(ctx, subLine, innerW * 0.64), M, headerY + (isWide ? 38 : 35));

    // Right Header Spec Metadata + Mini Color Bar
    ctx.textAlign = 'right';
    ctx.fillStyle = theme.muted;
    ctx.font = `400 11.5px ${FONT_EN}`;
    ctx.fillText('70 / 20 / 10 ARCHITECTURE  ·  PHYSICAL SWATCH SPEC', W - M, headerY + 4);

    const pal = (spec.exterior.palette || []).slice(0, 5);
    const dotSize = 14, dotGap = 4;
    const barW = pal.length * dotSize + (pal.length - 1) * dotGap;
    pal.forEach((hex, i) => {
      const bx = W - M - barW + i * (dotSize + dotGap);
      ctx.fillStyle = '#' + hex.replace('#', '');
      ctx.fillRect(bx, headerY + 26, dotSize, dotSize);
      ctx.strokeStyle = theme.hairline;
      ctx.lineWidth = 0.75;
      ctx.strokeRect(bx + 0.35, headerY + 26.35, dotSize - 0.7, dotSize - 0.7);
    });

    ctx.fillStyle = theme.subInk;
    ctx.font = `400 12px ${FONT_EN}`;
    ctx.fillText(`${spec.materials.length} MATERIALS  ·  ${spec.hardware.length} TACTILE  ·  ${spec.finishes.length} SPECS`, W - M - barW - 16, headerY + 27);
    ctx.textAlign = 'left';

    const headerRuleY = headerY + (isWide ? 68 : 64);
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, headerRuleY);
    ctx.lineTo(W - M, headerRuleY);
    ctx.stroke();

    // Helper: Draw Zone 1 — Exterior Speedform & 5-Step Palette
    const drawExteriorZone = (zx, zy, zw, zh) => {
      drawZoneHeader(ctx, zx, zy + 14, zw, '01', 'EXTERIOR · 外饰色板', 'CLEARCOAT SPEEDFORM', theme);
      const bodyY = zy + 36;
      const palH = 114;
      const gap = 16;
      const sfH = zh - 36 - palH - gap;

      // Speedform Plinth
      const sfPath = roundRectPath(ctx, zx, bodyY, zw, sfH, 8);
      ctx.fillStyle = theme.panel;
      ctx.fill(sfPath);
      ctx.strokeStyle = theme.hairline;
      ctx.lineWidth = 1;
      ctx.stroke(sfPath);

      if (sfImg) {
        ctx.save();
        ctx.shadowColor = theme.shadow;
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 12;
        drawContainImg(ctx, sfImg, zx + 28, bodyY + 18, zw - 56, sfH - 58);
        ctx.restore();
      }

      // Speedform Caption Inside Plinth
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = theme.ink;
      ctx.font = `500 13.5px ${FONT_CN}`;
      ctx.fillText(`${spec.exterior.title_zh} · 外饰随角漆面`, zx + 18, bodyY + sfH - 16);
      ctx.textAlign = 'right';
      ctx.fillStyle = theme.muted;
      ctx.font = `400 11px ${FONT_EN}`;
      ctx.fillText('MINERAL FLOP CLEARCOAT', zx + zw - 18, bodyY + sfH - 16);
      ctx.textAlign = 'left';

      // 5-Step Proportional Palette Strip
      const py = bodyY + sfH + gap;
      const weights = [0.27, 0.22, 0.19, 0.17, 0.15];
      const roleLabels = ['70% BASE', 'TRANSITION', 'MID TONE', 'SHADOW', '10% ACCENT'];
      const chipGap = 8;
      const availW = zw - chipGap * (pal.length - 1);
      let cx = zx;

      pal.forEach((hex, i) => {
        const cw = availW * (weights[i] || 0.2);
        const swatchH = 68;
        const p = roundRectPath(ctx, cx, py, cw, swatchH, 5);
        ctx.fillStyle = '#' + hex.replace('#', '');
        ctx.fill(p);
        ctx.strokeStyle = theme.hairline;
        ctx.lineWidth = 0.85;
        ctx.stroke(p);

        ctx.textBaseline = 'top';
        ctx.fillStyle = theme.ink;
        ctx.font = `600 12px ${FONT_EN}`;
        ctx.fillText('#' + hex.toUpperCase(), cx + 1, py + swatchH + 9);

        ctx.fillStyle = theme.muted;
        ctx.font = `400 10px ${FONT_EN}`;
        ctx.fillText(fitText(ctx, roleLabels[i] || '', cw - 2), cx + 1, py + swatchH + 26);

        cx += cw + chipGap;
      });
    };

    // Helper: Draw Zone 2 — Interior Base M2 Materials
    const drawInteriorZone = (zx, zy, zw, zh) => {
      drawZoneHeader(ctx, zx, zy + 14, zw, '02', 'INTERIOR BASE · 内饰大面材', '85% ARCHITECTURAL QUIETUDE', theme);
      const bodyY = zy + 36;
      const bodyH = zh - 36;
      const count = Math.max(1, spec.materials.length);
      const cardGap = 16;
      const cardW = (zw - cardGap * (count - 1)) / count;

      spec.materials.forEach((m, i) => {
        const cx = zx + i * (cardW + cardGap);
        const cardPath = roundRectPath(ctx, cx, bodyY, cardW, bodyH, 8);
        ctx.fillStyle = theme.card;
        ctx.fill(cardPath);
        ctx.strokeStyle = theme.hairline;
        ctx.lineWidth = 1;
        ctx.stroke(cardPath);

        const imgH = Math.round(bodyH * (count >= 4 ? 0.56 : 0.62));
        ctx.save();
        const imgClip = roundRectPath(ctx, cx + 1, bodyY + 1, cardW - 2, imgH, 7);
        ctx.clip(imgClip);
        const im = matImgs[i];
        if (im) drawCoverImg(ctx, im, cx + 1, bodyY + 1, cardW - 2, imgH);
        else { ctx.fillStyle = m.hex || '#888'; ctx.fillRect(cx + 1, bodyY + 1, cardW - 2, imgH); }
        ctx.restore();

        // Crisp hairline divider between macro texture & spec footer
        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, bodyY + imgH + 1);
        ctx.lineTo(cx + cardW, bodyY + imgH + 1);
        ctx.stroke();

        // Metadata Footer
        const ty = bodyY + imgH + 16;
        const padX = 14;
        ctx.textBaseline = 'top';
        ctx.fillStyle = theme.muted;
        ctx.font = `600 11px ${FONT_EN}`;
        ctx.fillText(m.id, cx + padX, ty);

        ctx.textAlign = 'right';
        ctx.font = `400 11px ${FONT_CN}`;
        ctx.fillText(fitText(ctx, m.origin || '', cardW - padX * 2 - 48), cx + cardW - padX, ty);
        ctx.textAlign = 'left';

        ctx.fillStyle = theme.ink;
        ctx.font = `600 ${count >= 4 ? 13.5 : 15}px ${FONT_CN}`;
        ctx.fillText(fitText(ctx, m.name_zh, cardW - padX * 2), cx + padX, ty + 20);

        ctx.fillStyle = theme.subInk;
        ctx.font = `400 11.5px ${FONT_CN}`;
        ctx.fillText(fitText(ctx, m.gloss || '车规哑光', cardW - padX * 2), cx + padX, ty + 45);

        if (bodyH - imgH > 96) {
          ctx.fillStyle = theme.muted;
          ctx.font = `400 11px ${FONT_CN}`;
          ctx.fillText(fitText(ctx, m.app || '', cardW - padX * 2), cx + padX, ty + 66);
        }
      });
    };

    // Helper: Draw Zone 3 — Tactile Accents Hardware
    const drawHardwareZone = (zx, zy, zw, zh) => {
      drawZoneHeader(ctx, zx, zy + 14, zw, '03', 'TACTILE ACCENTS · 精密触点件', '15% TACTILE ANCHOR', theme);
      const bodyY = zy + 36;
      const bodyH = zh - 36;
      const count = Math.max(1, spec.hardware.length);
      const cardGap = 16;
      const cardW = (zw - cardGap * (count - 1)) / count;

      spec.hardware.forEach((h, i) => {
        const cx = zx + i * (cardW + cardGap);
        const cardPath = roundRectPath(ctx, cx, bodyY, cardW, bodyH, 8);
        ctx.fillStyle = theme.panel;
        ctx.fill(cardPath);
        ctx.strokeStyle = theme.hairline;
        ctx.lineWidth = 1;
        ctx.stroke(cardPath);

        const imgBoxH = bodyH - 72;
        const im = hwImgs[i];
        if (im) {
          ctx.save();
          ctx.shadowColor = theme.shadow;
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 8;
          drawContainImg(ctx, im, cx + 22, bodyY + 14, cardW - 44, imgBoxH - 16);
          ctx.restore();
        }

        // Caption Strip
        const footY = bodyY + bodyH - 64;
        ctx.strokeStyle = theme.subtleLine;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx + 14, footY);
        ctx.lineTo(cx + cardW - 14, footY);
        ctx.stroke();

        ctx.textBaseline = 'top';
        ctx.fillStyle = theme.ink;
        ctx.font = `600 14px ${FONT_CN}`;
        ctx.fillText(fitText(ctx, h.name_zh, cardW - 28), cx + 14, footY + 12);

        ctx.fillStyle = theme.subInk;
        ctx.font = `400 11.5px ${FONT_CN}`;
        ctx.fillText(fitText(ctx, h.spec || h.name_en, cardW - 28), cx + 14, footY + 34);
      });
    };

    // Helper: Draw Zone 4 — Surface & Automotive Specs + Optional Heritage Pairing
    const drawSpecsZone = (zx, zy, zw, zh) => {
      drawZoneHeader(ctx, zx, zy + 14, zw, '04', 'SURFACE & SPECS · 表面与车规参数', 'AUTOMOTIVE GRADE', theme);
      const hasHeritage = spec.heritage && spec.heritage.length > 0;
      const bodyY = zy + 36;
      const heritageH = hasHeritage ? 46 : 0;
      const tableH = zh - 36 - heritageH;
      const rows = spec.finishes.slice(0, isWide ? 4 : 4);
      const rowH = Math.min(54, Math.floor(tableH / Math.max(1, rows.length)));

      rows.forEach((f, i) => {
        const ry = bodyY + i * rowH;
        // Code Pill
        const pillPath = roundRectPath(ctx, zx, ry + 8, 44, 22, 4);
        ctx.fillStyle = theme.tagBg;
        ctx.fill(pillPath);
        ctx.strokeStyle = theme.tagLine;
        ctx.lineWidth = 0.85;
        ctx.stroke(pillPath);

        ctx.textBaseline = 'middle';
        ctx.textAlign = 'center';
        ctx.fillStyle = theme.ink;
        ctx.font = `600 11px ${FONT_EN}`;
        ctx.fillText(f.id, zx + 22, ry + 19.5);

        ctx.textAlign = 'left';
        ctx.fillStyle = theme.ink;
        ctx.font = `500 13px ${FONT_CN}`;
        const nameMax = zw * 0.48;
        ctx.fillText(fitText(ctx, f.name_zh, nameMax), zx + 56, ry + 19);

        ctx.textAlign = 'right';
        ctx.fillStyle = theme.subInk;
        ctx.font = `400 11.5px ${FONT_CN}`;
        ctx.fillText(fitText(ctx, f.spec, zw * 0.42), zx + zw, ry + 19);
        ctx.textAlign = 'left';

        if (i < rows.length - 1) {
          ctx.strokeStyle = theme.subtleLine;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(zx, ry + rowH - 3);
          ctx.lineTo(zx + zw, ry + rowH - 3);
          ctx.stroke();
        }
      });

      if (hasHeritage) {
        const hy = zy + zh - 34;
        ctx.strokeStyle = theme.hairline;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(zx, hy - 10);
        ctx.lineTo(zx + zw, hy - 10);
        ctx.stroke();

        ctx.textBaseline = 'middle';
        ctx.fillStyle = theme.muted;
        ctx.font = `500 11px ${FONT_CN}`;
        ctx.fillText('适配非遗参考', zx, hy + 11);

        let tx = zx + 80;
        ctx.font = `400 11px ${FONT_CN}`;
        spec.heritage.forEach(tag => {
          const tw = ctx.measureText(tag).width + 20;
          if (tx + tw > zx + zw) return;
          const tp = roundRectPath(ctx, tx, hy, tw, 22, 11);
          ctx.fillStyle = theme.tagBg;
          ctx.fill(tp);
          ctx.strokeStyle = theme.tagLine;
          ctx.lineWidth = 0.85;
          ctx.stroke(tp);
          ctx.fillStyle = theme.tagInk;
          ctx.fillText(tag, tx + 10, hy + 11.5);
          tx += tw + 8;
        });
      }
    };

    // 3. Layout the 4 Architectural Zones Cleanly for 16:9 and 4:3
    const contentTop = headerRuleY + (isWide ? 24 : 22);
    const footerY = H - (isWide ? 48 : 46);
    const contentH = footerY - 18 - contentTop;

    if (isWide) {
      // 16:9 (1920 x 1080): Left 42% (Exterior + Specs) | Right 58% (Interior Base + Tactile Hardware)
      const colGap = 36;
      const leftW = Math.round(innerW * 0.425);
      const rightW = innerW - leftW - colGap;
      const leftX = M;
      const rightX = M + leftW + colGap;

      const leftRowGap = 24;
      const extH = Math.round(contentH * 0.635);
      const specH = contentH - extH - leftRowGap;

      const rightRowGap = 24;
      const intH = Math.round(contentH * 0.57);
      const hwH = contentH - intH - rightRowGap;

      drawExteriorZone(leftX, contentTop, leftW, extH);
      drawSpecsZone(leftX, contentTop + extH + leftRowGap, leftW, specH);
      drawInteriorZone(rightX, contentTop, rightW, intH);
      drawHardwareZone(rightX, contentTop + intH + rightRowGap, rightW, hwH);
    } else {
      // 4:3 (1600 x 1200): 2x2 Balanced Architectural Spec Grid
      const colGap = 32;
      const rowGap = 28;
      const topH = Math.round(contentH * 0.54);
      const botH = contentH - topH - rowGap;
      const leftW = Math.round(innerW * 0.47);
      const rightW = innerW - leftW - colGap;

      drawExteriorZone(M, contentTop, leftW, topH);
      drawInteriorZone(M + leftW + colGap, contentTop, rightW, topH);
      drawHardwareZone(M, contentTop + topH + rowGap, rightW, botH);
      drawSpecsZone(M + rightW + colGap, contentTop + topH + rowGap, leftW, botH);
    }

    // 4. Crisp Minimalist Footer
    ctx.strokeStyle = theme.hairline;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(M, footerY - 12);
    ctx.lineTo(W - M, footerY - 12);
    ctx.stroke();

    ctx.textBaseline = 'top';
    ctx.fillStyle = theme.muted;
    ctx.font = `400 11px ${FONT_EN}`;
    ctx.fillText('CMF MOOD INDEX  ·  2024–2027 CONTEMPORARY CHINESE AUTOMOTIVE ARCHIVE', M, footerY);

    ctx.textAlign = 'right';
    ctx.font = `400 11px ${FONT_CN}`;
    ctx.fillText('PHYSICAL SPEC CARD · 仅供 CMF 方案评审与打样参考', W - M, footerY);
    ctx.textAlign = 'left';

    ctx.restore();
    return { w: W, h: H, scale };
  }

  // =========================================================================
  // 5. SWATCH TRAY & SPEC CARD MODAL UI
  // =========================================================================
  function createDialog() {
    if (dialogEl) return dialogEl;
    const dlg = document.createElement('dialog');
    dlg.className = 'st-modal';
    dlg.setAttribute('aria-label', 'CMF 物理样板托盘');
    dlg.innerHTML = `
      <div class="st-modal-bar">
        <div class="st-modal-bar-l">
          <h2>CMF 物理样板托盘 · Spec Card</h2>
          <span class="st-board-chip" data-st-board-chip></span>
        </div>
        <div class="st-modal-bar-r">
          <button type="button" class="st-btn st-btn-ghost" data-st-clear>清空托盘</button>
          <button type="button" class="st-icon-close" data-st-close aria-label="关闭">${ic.x}</button>
        </div>
      </div>

      <div class="st-modal-body">
        <div class="st-stage" data-st-stage>
          <div class="st-canvas-wrap" data-st-wrap>
            <canvas data-st-canvas></canvas>
          </div>
          <p class="st-stage-meta" data-st-meta>16:9 · 3840 × 2160 PX (4K PPT READY)</p>
        </div>

        <aside class="st-side">
          <div class="st-side-scroll">
            <section class="st-ctrl-group">
              <div class="st-ctrl-head"><span>01</span><h3>方案抬头（可选）</h3></div>
              <input type="text" class="st-input" data-st-title placeholder="可选：输入项目/方案名称，如 YIJING X9 · 方案 A" maxlength="44">
              <small class="st-hint">留空则默认显示 CMF SPEC BOARD · 年份，不绑定特定品牌。</small>
            </section>

            <section class="st-ctrl-group">
              <div class="st-ctrl-head"><span>02</span><h3>画幅与展台底板</h3></div>
              <div class="st-seg" data-st-ratios>
                <button type="button" data-ratio="16:9" aria-pressed="true">16:9 汇报标准</button>
                <button type="button" data-ratio="4:3" aria-pressed="false">4:3 评审规格</button>
              </div>
              <div class="st-substrates" data-st-substrates>
                ${Object.values(SUBSTRATES).map(s => `
                  <button type="button" class="st-sub-btn" data-sub="${s.id}" aria-pressed="false">
                    <i style="background:${s.hex}"></i>
                    <span>${s.label}</span>
                  </button>
                `).join('')}
              </div>
            </section>

            <section class="st-ctrl-group">
              <div class="st-ctrl-head"><span>03</span><h3>基准风格与样板编排</h3></div>
              <select class="st-select" data-st-board-select aria-label="切换基准情绪板"></select>
              <div class="st-tray-sections" data-st-items></div>
            </section>
          </div>

          <div class="st-side-foot">
            <button type="button" class="st-btn st-btn-dark st-export-btn" data-st-export>${ic.dl} 导出高清 Spec Card PNG</button>
          </div>
        </aside>
      </div>
    `;
    document.body.appendChild(dlg);

    dlg.querySelector('[data-st-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

    const titleInp = dlg.querySelector('[data-st-title]');
    titleInp.value = prefs.customTitle || '';
    titleInp.addEventListener('input', () => {
      prefs.customTitle = titleInp.value;
      saveJSON(PREF_KEY, prefs);
      renderPreview();
    });

    dlg.querySelectorAll('[data-ratio]').forEach(btn => {
      btn.addEventListener('click', () => {
        prefs.ratio = btn.dataset.ratio;
        saveJSON(PREF_KEY, prefs);
        syncModalControls();
        renderPreview();
      });
    });

    dlg.querySelectorAll('[data-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        prefs.substrate = btn.dataset.sub;
        saveJSON(PREF_KEY, prefs);
        syncModalControls();
        renderPreview();
      });
    });

    const boardSel = dlg.querySelector('[data-st-board-select]');
    boardSel.addEventListener('change', () => {
      currentBoard = findBoard(boardSel.value);
      syncModalControls();
      renderSideItems();
      renderPreview();
    });

    dlg.querySelector('[data-st-clear]').addEventListener('click', () => {
      tray = [];
      saveJSON(TRAY_KEY, tray);
      updateDock();
      syncPressed();
      renderSideItems();
      renderPreview();
      if (window.showNotice) window.showNotice('已清空样板托盘，当前展示基准板默认配置');
    });

    dlg.querySelector('[data-st-export]').addEventListener('click', exportPNG);

    dialogEl = dlg;
    return dlg;
  }

  function populateBoardSelect() {
    if (!dialogEl) return;
    const sel = dialogEl.querySelector('[data-st-board-select]');
    const boards = getAllBoards();
    sel.innerHTML = boards.map(b => `<option value="${b.id}">${b.section} · ${esc(b.title_zh)} (${esc(b.title_en)})</option>`).join('');
    if (currentBoard) sel.value = currentBoard.id;
  }

  function syncModalControls() {
    if (!dialogEl) return;
    const b = currentBoard || findBoard('horizon');
    dialogEl.querySelector('[data-st-board-chip]').textContent = `${b.section || '2027'} · ${b.title_zh}`;
    dialogEl.querySelector('[data-st-title]').value = prefs.customTitle || '';
    dialogEl.querySelectorAll('[data-ratio]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.ratio === prefs.ratio)));
    dialogEl.querySelectorAll('[data-sub]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.sub === prefs.substrate)));
    const stage = dialogEl.querySelector('[data-st-stage]');
    stage.classList.toggle('is-43', prefs.ratio === '4:3');
    const r = RATIOS[prefs.ratio] || RATIOS['16:9'];
    dialogEl.querySelector('[data-st-meta]').textContent =
      `${r.id} · ${r.w * 2} × ${r.h * 2} PX (2× 4K 无损导出) · 4 ZONES PHYSICAL SPEC CARD`;
    const clr = dialogEl.querySelector('[data-st-clear]');
    clr.disabled = tray.length === 0;
  }

  function renderSideItems() {
    if (!dialogEl) return;
    const host = dialogEl.querySelector('[data-st-items]');
    const spec = resolveSpecData();
    const def = getBoardDefaults(spec.board);

    const activeMatIds = new Set(spec.materials.map(m => m.id));
    const activeHwIds = new Set(spec.hardware.map(h => h.id));
    const usingFallback = tray.length === 0;

    // Combine current board defaults + any extra tray items for easy 1-click toggling
    const matPool = [...def.materials];
    tray.filter(x => x.kind === 'texture' || (x.id || '').startsWith('atlas:m2:')).forEach(it => {
      const code = it.code || (it.id || '').replace('atlas:m2:', '');
      if (!matPool.some(x => x.code === code)) {
        const m = findMat(code);
        if (m) matPool.push({ id: `atlas:m2:${m.id}`, kind: 'texture', code: m.id, src: m.img, label: m.name_zh });
      }
    });

    const hwPool = [...def.hardware];
    tray.filter(x => x.kind === 'hardware' || (x.id || '').startsWith('hw:')).forEach(it => {
      const code = it.code || (it.id || '').replace('hw:', '');
      if (!hwPool.some(x => x.code === code)) {
        const h = findHw(code);
        if (h) hwPool.push({ id: `hw:${h.id}`, kind: 'hardware', code: h.id, src: h.file, label: h.name_zh });
      }
    });

    const wasOpen = Boolean(host.querySelector('.st-catalog-drawer')?.open);
    const atlas = getAtlas();
    const allMats = atlas.materials || [];
    const allHws = atlas.hardware || [];

    host.innerHTML = `
      <p class="st-tray-status">${usingFallback ? '当前使用基准风格板默认组合；点击下方样板可加入托盘跨板混搭。' : `托盘已选 ${tray.length} 项样板 · 点击可增减调整`}</p>

      <div class="st-sub-label">内饰大面材 · INTERIOR (${spec.materials.length}/4)</div>
      <div class="st-chip-list">
        ${matPool.map(it => {
          const picked = hasItem(it.id);
          const active = activeMatIds.has(it.code);
          const thumbSrc = upgradePath(it.src);
          return `
            <button type="button" class="st-item-chip ${active ? 'is-active' : ''}" data-side-m2="${it.code}" aria-pressed="${picked}">
              <img src="${thumbSrc}" alt="" loading="lazy" decoding="async">
              <span><b>${esc(it.code)}</b> ${esc(it.label)}</span>
              <i>${picked ? ic.check : ic.plus}</i>
            </button>
          `;
        }).join('')}
      </div>

      <div class="st-sub-label">精密触点件 · TACTILE (${spec.hardware.length}/3)</div>
      <div class="st-chip-list">
        ${hwPool.map(it => {
          const picked = hasItem(it.id);
          const active = activeHwIds.has(it.code);
          const thumbSrc = upgradePath(it.src);
          return `
            <button type="button" class="st-item-chip ${active ? 'is-active' : ''}" data-side-hw="${it.code}" aria-pressed="${picked}">
              <img class="is-contain" src="${thumbSrc}" alt="" loading="lazy" decoding="async">
              <span>${esc(it.label)}</span>
              <i>${picked ? ic.check : ic.plus}</i>
            </button>
          `;
        }).join('')}
      </div>

      <details class="st-catalog-drawer" ${wasOpen ? 'open' : ''}>
        <summary>跨库选配其他变体（${allMats.length} 材 / ${allHws.length} 微件）</summary>
        <div class="st-drawer-body">
          <div class="st-sub-label">切换或增选微件变体 · 24 VARIANTS</div>
          <div class="st-mini-grid">
            ${allHws.map(h => {
              const picked = hasItem(`hw:${h.id}`);
              const thumbSrc = h.file;
              return `
                <button type="button" class="st-mini-tile" data-side-hw="${h.id}" aria-pressed="${picked}" title="${esc(h.name_zh)} · ${esc(h.spec || '')}">
                  <img class="is-contain" src="${thumbSrc}" alt="" loading="lazy" decoding="async">
                  <span>${esc(h.name_zh)}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="st-sub-label">增选本土现代材质 · 20 MATERIALS</div>
          <div class="st-mini-grid">
            ${allMats.map(m => {
              const picked = hasItem(`atlas:m2:${m.id}`);
              const thumbSrc = m.img;
              return `
                <button type="button" class="st-mini-tile" data-side-m2="${m.id}" aria-pressed="${picked}" title="${esc(m.id)} · ${esc(m.name_zh)}">
                  <img src="${thumbSrc}" alt="" loading="lazy" decoding="async">
                  <span>${esc(m.id)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </details>
    `;

    host.querySelectorAll('[data-side-m2]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = findMat(btn.dataset.sideM2);
        if (m) toggleItem({ id: `atlas:m2:${m.id}`, kind: 'texture', code: m.id, src: m.img, label: m.name_zh });
      });
    });

    host.querySelectorAll('[data-side-hw]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = findHw(btn.dataset.sideHw);
        if (h) toggleItem({ id: `hw:${h.id}`, kind: 'hardware', code: h.id, src: h.file, label: h.name_zh });
      });
    });
  }

  async function renderPreview() {
    if (!dialogEl) return;
    const seq = ++renderSeq;
    const cv = dialogEl.querySelector('[data-st-canvas]');
    await renderSpecCardToCanvas(cv, 1);
    if (seq !== renderSeq) return;
  }

  async function exportCurrentDataURL(scale = 2) {
    const off = document.createElement('canvas');
    await renderSpecCardToCanvas(off, scale);
    return off.toDataURL('image/png');
  }

  async function exportPNG() {
    const btn = dialogEl?.querySelector('[data-st-export]');
    if (btn) { btn.disabled = true; btn.textContent = '正在渲染 4K 无损 PNG…'; }
    try {
      const dataUrl = await exportCurrentDataURL(2);
      const b = currentBoard || findBoard('horizon');
      const custom = (prefs.customTitle || '').trim().replace(/[^\w\u4e00-\u9fa5-]+/g, '_');
      const slug = custom || `CMF_SpecCard_${b.section || '2027'}_${b.id}`;
      const rTag = (prefs.ratio || '16:9').replace(':', 'x');
      const a = document.createElement('a');
      a.download = `${slug}_${rTag}.png`;
      a.href = dataUrl;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (window.showNotice) window.showNotice(`已导出高清 Spec Card (${prefs.ratio} · 2× PNG)`);
    } catch (err) {
      console.error('Spec Card export failed:', err);
      if (window.showNotice) window.showNotice('导出失败，请重试');
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = `${ic.dl} 导出高清 Spec Card PNG`; }
    }
  }

  function openStudio(board, opts = {}) {
    currentBoard = board || currentBoard || findBoard('horizon');
    if (opts.ratio && RATIOS[opts.ratio]) prefs.ratio = opts.ratio;
    if (opts.substrate && SUBSTRATES[opts.substrate]) prefs.substrate = opts.substrate;
    if (typeof opts.customTitle === 'string') prefs.customTitle = opts.customTitle;

    const dlg = createDialog();
    populateBoardSelect();
    syncModalControls();
    renderSideItems();
    if (!dlg.open) dlg.showModal();
    renderPreview();
  }

  function init() {
    createDock();
    updateDock();
  }

  return {
    init,
    mountKit,
    toggleItem,
    hasItem,
    addBatch,
    openStudio,
    updateDock,
    syncPressed,
    exportCurrentDataURL
  };
})();
