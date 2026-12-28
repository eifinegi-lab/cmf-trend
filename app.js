// 2024–2027 中国化汽车 CMF 情绪索引 · V3 去海报化 · 物理样板托盘升级版
// 跨年演进总览 (#timeline) + 溯源画廊 (#2027–2024) + 色材图谱 (#atlas) + 物理样板托盘 (Swatch Tray)
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const SAVED_KEY = 'cmf_mood_v2_saved';
  const MODE_KEY = 'cmf_mood_v2_mode';
  const state = {
    viewMode: localStorage.getItem(MODE_KEY) || 'grid',
    tone: 'all',
    saved: new Set(JSON.parse(localStorage.getItem(SAVED_KEY) || '[]')),
    atlasGroup: 'all',
    hwGroup: 'all'
  };

  const TONES = [
    { id: 'all', label: '全部色域', chip: 'conic-gradient(#d8ddd1,#c3d8d6,#b99f88,#3a4b6e,#26282c)' },
    { id: 'Dull Pale', label: '哑灰大地', chip: '#9ea3a6' },
    { id: 'Pale', label: '澄明水白', chip: '#d8e6e4' },
    { id: 'Dark', label: '深邃点睛', chip: '#26282c' }
  ];

  const SECTIONS = { '2027': '2027 预测', '2026': '2026', '2025': '2025', '2024': '2024' };

  const TIMELINE_YEARS = [
    {
      year: '2024',
      theme: '静奢启蒙',
      theme_en: 'Quiet Neutrality & Liquid Tech',
      desc: '羊绒暖米与智驾流银并行，座舱开始剥离高光镀铬与繁复装饰。',
      spectrumNote: '暖米 · 液银 · 星夜'
    },
    {
      year: '2025',
      theme: '情绪安顿',
      theme_en: 'Emotional Grounding & Bio-Matter',
      desc: '摩卡、深林绿与茶竹生物基进入主流，以温润肌理对冲多屏焦虑。',
      spectrumNote: '摩卡 · 深林 · 暮紫'
    },
    {
      year: '2026',
      theme: '诚实材质',
      theme_en: 'Honest Materiality & Light Calm',
      desc: '云舞暖白、影青雾面与哑光古铜 PVD 建立无压感的东方松弛基调。',
      spectrumNote: '云白 · 青蓝 · 古铜'
    },
    {
      year: '2027',
      theme: '空间秩序与微光',
      theme_en: 'Spatial Order & Subtle Luminance',
      desc: '70/20/10 建筑色序与借光造境成熟：85% 静谧留白 × 15% 高密度触点。',
      spectrumNote: '流光灰 · 苔石 · 天青 · 玄墨'
    }
  ];

  const ic = {
    right: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>',
    left: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M20 12H4m7-7-7 7 7 7"/></svg>',
    out: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 19 19 5M7 5h12v12"/></svg>',
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><path d="M5 3.5q0-.5.5-.5h13q.5 0 .5.5V21l-7-4.8L5 21z"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 3v10M3 8h10"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3.2 8.4 6.5 11.7 12.8 4.8"/></svg>',
    down: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 9 6 6 6-6"/></svg>',
    grid: '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z"/></svg>',
    list: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 5h18M3 12h18M3 19h18"/></svg>',
    ig: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
    pinOrg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M9.4 20.8 12 10m-3.7 3c-2.2-4.7 3.7-8.5 7-5.1 3.8 3.8-1.3 11.3-4.4 6"/></svg>'
  };

  function showNotice(s) {
    const n = $('#notice');
    n.textContent = s;
    n.classList.add('show');
    clearTimeout(n._t);
    n._t = setTimeout(() => n.classList.remove('show'), 1900);
  }
  window.showNotice = showNotice;

  function syncSavedCount() {
    localStorage.setItem(SAVED_KEY, JSON.stringify([...state.saved]));
    const el = $('#saved-count');
    if (el) el.textContent = state.saved.size ? String(state.saved.size) : '';
  }

  function hexLuminance(hex) {
    const h = String(hex || '888888').replace('#', '');
    const r = parseInt(h.slice(0, 2), 16) || 0;
    const g = parseInt(h.slice(2, 4), 16) || 0;
    const b = parseInt(h.slice(4, 6), 16) || 0;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  // Exact Shortest-Column-First Staggered Editorial Masonry (Safari & Chrome bulletproof)
  let masonryRO = null;
  function layoutMasonry(grid) {
    if (!grid || !grid.classList.contains('grid')) return;
    const gw = grid.clientWidth;
    if (!gw) return;
    grid._lastW = gw;
    const cs = getComputedStyle(grid);
    const cols = Math.max(1, parseInt(cs.getPropertyValue('--cols'), 10) || 4);
    const colGap = parseFloat(cs.columnGap) || 22;
    const rowGap = parseFloat(cs.rowGap) || 35;
    const w = (gw - colGap * (cols - 1)) / cols;
    const heights = Array(cols).fill(0);
    const items = [...grid.children];

    items.forEach(el => {
      el.style.width = w + 'px';
      const cov = el.querySelector('.cover');
      if (cov) {
        const asp = parseFloat(el.style.getPropertyValue('--aspect')) || 0.82;
        cov.style.height = Math.round(w / asp) + 'px';
      }
      const med = el.querySelector('.media');
      if (med && !cov) {
        const ratio = parseFloat(el.style.getPropertyValue('--ratio')) || 0.85;
        med.style.height = Math.round(w / ratio) + 'px';
      }
    });

    const sizes = items.map(el => Math.ceil(el.getBoundingClientRect().height));
    items.forEach((el, i) => {
      const col = heights.indexOf(Math.min(...heights));
      el.style.transform = `translate3d(${Math.round(col * (w + colGap))}px, ${Math.round(heights[col])}px, 0)`;
      heights[col] += sizes[i] + rowGap;
    });
    grid.style.height = Math.ceil(Math.max(0, ...heights)) + 'px';
  }

  let masonryRAF = 0;
  function scheduleMasonry(grid) {
    if (!grid) return;
    cancelAnimationFrame(masonryRAF);
    masonryRAF = requestAnimationFrame(() => layoutMasonry(grid));
  }
  function observeMasonry(grid) {
    if (!grid || !window.ResizeObserver) return;
    if (masonryRO) masonryRO.disconnect();
    masonryRO = new ResizeObserver(() => {
      if (grid.clientWidth && Math.abs(grid.clientWidth - (grid._lastW || 0)) > 1) {
        scheduleMasonry(grid);
      }
    });
    masonryRO.observe(grid);
  }

  function paletteBar(colors, large = false) {
    if (!large) return `<div class="palette" aria-hidden="true">${colors.map(c => `<i style="--tone:#${c}"></i>`).join('')}</div>`;
    return `<div class="palette large" aria-label="复制色值">${colors.map(c =>
      `<button type="button" style="--tone:#${c}" data-copy="#${c}" title="复制 #${c}" aria-label="复制 #${c}"></button>`
    ).join('')}</div>`;
  }

  // =========================================================================
  // NEW V3 VIEW: 2024 -> 2027 Cross-Year Evolution Overview (#timeline)
  // =========================================================================
  function renderTimeline() {
    const allBoards = window.CMF_BOARDS || [];

    const columnsHtml = TIMELINE_YEARS.map(meta => {
      const boards = allBoards.filter(b => b.section === meta.year);
      // Extract primary & structural mid-tone swatches from each board and sort smoothly bright -> deep
      const rawSwatches = [];
      boards.forEach(b => {
        const pal = b.palette || [];
        [pal[1], pal[2], pal[3]].filter(Boolean).forEach(hex => {
          rawSwatches.push({ hex: hex.toUpperCase(), board: b.title_zh });
        });
      });
      const spectrum = rawSwatches.sort((a, b) => hexLuminance(b.hex) - hexLuminance(a.hex));

      return `
        <section class="tl-col" aria-label="${meta.year} ${meta.theme}">
          <div class="tl-col-head">
            <div class="tl-year-row">
              <a class="tl-year" href="#${meta.year}">${meta.year}${meta.year === '2027' ? '<i class="tl-year-dot" aria-hidden="true"></i>' : ''}</a>
              <a class="tl-year-go" href="#${meta.year}">${boards.length} 组 ${ic.right}</a>
            </div>
            <h2 class="tl-theme">${meta.theme}</h2>
            <span class="tl-theme-en">${meta.theme_en}</span>
            <p class="tl-desc">${meta.desc}</p>
          </div>

          <div class="tl-spectrum-wrap">
            <div class="tl-spectrum" aria-label="${meta.year} 年度色彩光谱">
              ${spectrum.map(s => `<button type="button" style="background:#${s.hex}" data-copy="#${s.hex}" title="${esc(s.board)} · #${s.hex}" aria-label="复制 #${s.hex}"></button>`).join('')}
            </div>
            <div class="tl-spectrum-cap">
              <span>${meta.spectrumNote}</span>
              <span>${spectrum.length} TONES</span>
            </div>
          </div>

          <div class="tl-cards">
            ${boards.map(b => `
                <a class="tl-card" href="#${b.section}/${b.id}">
                  <img src="previews/thumbs/${b.id}.webp" width="46" height="46" alt="${esc(b.title_zh)}" decoding="async">
                  <div class="tl-card-text">
                    <strong>${esc(b.title_zh)}</strong>
                    <small>${esc(b.title_en)}</small>
                  </div>
                  <span class="tl-dots" aria-hidden="true">
                    ${(b.palette || []).slice(0, 5).map(c => `<i style="background:#${c}"></i>`).join('')}
                  </span>
                </a>
              `).join('')}
          </div>
        </section>
      `;
    }).join('');

    $('main').innerHTML = `
      <div class="heading">
        <div>
          <h1>2024 — 2027 演进趋势</h1>
          <span class="total">4 年跨度 · 24 组情绪板 · 色彩与材质迁徙总览</span>
        </div>
        <button type="button" class="st-btn st-btn-dark" id="open-tray-timeline">打开样板托盘 ${ic.right}</button>
      </div>

      <div class="tl-grid">${columnsHtml}</div>

      <section class="tl-summary" aria-label="四年演进核心观察">
        <div class="tl-sum-item">
          <div class="tl-sum-head"><span>01 / COLOR REDUCTION</span><strong>色彩降噪</strong></div>
          <p>从 2024 暖米与镜面冷银的二元对立，演进为 2027 低彩度苔绿、宋瓷天青、流光哑灰与玄墨的 70/20/10 建筑色序。</p>
        </div>
        <div class="tl-sum-item">
          <div class="tl-sum-head"><span>02 / HONEST MATERIALITY</span><strong>材质诚实</strong></div>
          <p>彻底褪去高光镀铬与钢琴黑装饰，以安吉炭化竹、川渝苎麻、青石切片与等静压氧化锆落实 85% 静谧留白 × 15% 精密触点。</p>
        </div>
        <div class="tl-sum-item">
          <div class="tl-sum-head"><span>03 / OPTICAL DEPTH</span><strong>光学纵深</strong></div>
          <p>告别直白氛围灯带，以仿宣纸透光、天然云母漫射、微弱掠射石影与随角异色清漆，将自然光与微光转化为座舱材质。</p>
        </div>
      </section>
    `;

    $$('[data-copy]').forEach(btn => btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.copy).catch(() => {});
      showNotice(`${btn.dataset.copy} 已复制`);
    }));
    $('#open-tray-timeline')?.addEventListener('click', () => CMFStudio.openStudio(allBoards[0]));
  }

  // Curated staggered aspect ratios per year
  const CARD_RATIOS_BY_SEC = {
    '2027': [0.92, 0.90, 1.22, 0.86, 0.86, 0.96, 0.76],
    '2026': [0.84, 1.02, 0.82, 1.10, 0.80, 0.94],
    '2025': [1.08, 0.80, 0.88, 1.18, 0.96, 0.82],
    '2024': [0.82, 1.12, 0.96, 0.80, 0.92]
  };
  const COVER_POS = {
    horizon: '48% 58%', soil: '50% 48%', moss: '50% 52%', celadon: '50% 50%', swan: '50% 54%', noir: '66% 52%', lapis: '50% 50%',
    cloud: '50% 50%', teal: '50% 50%', safari: '50% 52%', glacial: '50% 50%', bronze: '50% 48%', sanctuary: '50% 50%',
    magnetar: '50% 52%', mocha: '50% 50%', dusk: '50% 50%', evergreen: '50% 52%', biofuse: '50% 52%', brutalism: '50% 50%',
    neutrality: '50% 50%', liquid: '50% 52%', starry: '50% 52%', apricot: '50% 50%', rawweave: '50% 50%'
  };

  function renderSection(sec) {
    const boards = (window.CMF_BOARDS || []).filter(b => b.section === sec);
    const title = SECTIONS[sec] || sec;
    const ratios = CARD_RATIOS_BY_SEC[sec] || CARD_RATIOS_BY_SEC['2027'];

    const filtered = state.tone === 'all' ? boards : boards.filter(b => b.ncs_zone === state.tone);
    const activeTone = TONES.find(t => t.id === state.tone) || TONES[0];

    $('main').innerHTML = `
      <div class="heading">
        <div><h1>${title}</h1><span class="total">${filtered.length} 组风格</span></div>
        <div class="tools">
          <div class="filter">
            <button type="button" class="tone-switch" id="tone-btn" aria-expanded="false">
              <i style="--chip:${activeTone.chip}"></i>${activeTone.label} ${ic.down}
            </button>
            <div class="menu" id="tone-menu" hidden>
              ${TONES.map(t => `<button type="button" data-tone="${t.id}"><i style="--chip:${t.chip}"></i>${t.label}${t.id === state.tone ? ic.check : ''}</button>`).join('')}
            </div>
          </div>
          <div class="modes">
            <button type="button" data-view="grid" aria-pressed="${state.viewMode === 'grid'}" aria-label="网格">${ic.grid}</button>
            <button type="button" data-view="list" aria-pressed="${state.viewMode === 'list'}" aria-label="列表">${ic.list}</button>
          </div>
        </div>
      </div>
      <div class="gallery ${state.viewMode}" id="boards" data-count="${filtered.length}">
        ${filtered.map((b, i) => {
          const cov = b.cover_2k || b.images[b.cover || 0] || b.images[0];
          const ratio = ratios[i % ratios.length];
          const isList = state.viewMode === 'list';
          const previews = isList ? [b.images[1], b.images[5], b.images[9]].filter(Boolean) : [];
          return `
            <a class="tile" href="#${b.section}/${b.id}" style="--aspect:${ratio.toFixed(3)};--paper:#${b.palette[1]}">
              <div class="cover">
                <img class="art" src="${isList ? `previews/thumbs/${b.id}.webp` : cov.src}" width="${cov.w}" height="${cov.h}" style="object-position:${COVER_POS[b.id] || '50% 50%'}" alt="${esc(b.title_zh)}" loading="${i < 4 ? 'eager' : 'lazy'}" fetchpriority="${i < 4 ? 'high' : 'auto'}" decoding="async">
                <span class="badge">${b.images.length} images ${ic.right}</span>
              </div>
              <div class="caption">
                <div><h2 class="font-${b.id}">${b.title_zh}</h2>${paletteBar(b.palette)}</div>
                <span class="range">${b.tones[0]}${ic.right}${b.tones[2]}</span>
              </div>
              ${isList ? `<span class="line-previews">${previews.map(p => `<img src="${p.src}" alt="" loading="lazy" decoding="async">`).join('')}</span>` : ''}
              <span class="line-go">${b.images.length} images ${ic.right}</span>
            </a>
          `;
        }).join('')}
      </div>
    `;

    $('#tone-btn').addEventListener('click', e => {
      e.stopPropagation();
      const m = $('#tone-menu');
      m.hidden = !m.hidden;
      $('#tone-btn').setAttribute('aria-expanded', String(!m.hidden));
    });
    $$('[data-tone]').forEach(btn => btn.addEventListener('click', () => { state.tone = btn.dataset.tone; renderSection(sec); }));
    $$('[data-view]').forEach(btn => btn.addEventListener('click', () => {
      state.viewMode = btn.dataset.view;
      localStorage.setItem(MODE_KEY, state.viewMode);
      renderSection(sec);
    }));

    const g = $('#boards');
    if (state.viewMode === 'grid') {
      layoutMasonry(g);
      observeMasonry(g);
      scheduleMasonry(g);
      document.fonts?.ready.then(() => scheduleMasonry(g));
    }
  }

  function photoEl(p, b, pinned = false) {
    const key = `${b.id}:${p.id}`;
    const did = state.saved.has(key);
    const origPost = p.post
      ? `<a class="original" href="${esc(p.post)}" target="_blank" rel="noopener noreferrer" title="原帖 (${p.post.includes('instagram') ? 'Instagram' : 'Pinterest'})">${p.post.includes('instagram') ? ic.ig : ic.pinOrg}</a>`
      : '';
    return `
      <figure class="frame" style="--ratio:${(p.w / p.h).toFixed(4)};--paper:#${b.palette[1]}">
        <div class="media">
          <a target="_blank" rel="noopener noreferrer" href="${esc(p.page)}" title="${esc(p.alt)} · 前往 ${esc(p.host)}">
            <img class="art" src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" loading="lazy" decoding="async">
            <span class="source">${esc(p.host)} ${ic.out}</span>
          </a>
          ${origPost}
          <button type="button" class="pin" data-pin="${key}" aria-pressed="${did}" title="收藏">${ic.pin}</button>
        </div>
        ${pinned ? `<figcaption><a href="#${b.section}/${b.id}">${b.title_zh} ${ic.right}</a><small>${b.section}</small></figcaption>` : ''}
      </figure>
    `;
  }

  function renderBoard(id) {
    const allBoards = window.CMF_BOARDS || [];
    const b = allBoards.find(x => x.id === id);
    if (!b) { location.hash = '#2027'; return; }
    const boards = allBoards.filter(x => x.section === b.section);
    const i = boards.findIndex(x => x.id === id);
    const prev = boards[(i - 1 + boards.length) % boards.length];
    const next = boards[(i + 1) % boards.length];

    const refs = (b.refs || []).map(rid => {
      const s = CMF_SOURCES[rid];
      return s ? `<a class="ref" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.short)} ${ic.out}</a>` : '';
    }).join('');

    const heritageHtml = (b.heritage_tags && b.heritage_tags.length)
      ? `<div class="heritage-row" aria-label="适配非遗参考"><span class="heritage-label">适配非遗参考 ·</span>${b.heritage_tags.map(t => `<span class="heritage-chip">${esc(t)}</span>`).join('')}</div>`
      : '';

    $('main').innerHTML = `
      <div class="crumbs">
        <a href="#${b.section}">${ic.left} ${SECTIONS[b.section] || b.section}</a>
        <div>
          <a href="#${prev.section}/${prev.id}" title="${prev.title_zh}">${ic.left}</a>
          ${i + 1} / ${boards.length}
          <a href="#${next.section}/${next.id}" title="${next.title_zh}">${ic.right}</a>
        </div>
      </div>

      <div class="intro">
        <div>
          <h1 class="font-${b.id}">${b.title_zh}</h1>
          <p class="genre">${b.title_en}</p>
          ${heritageHtml}
        </div>
        <p>${b.note}</p>
        ${paletteBar(b.palette, true)}
      </div>

      <div class="board">
        <aside aria-label="情绪递进">
          <div class="rail">
            ${b.tones.map((t, j) => `<button type="button" data-step="${j}" aria-current="${j === 0}"><span style="--tone:#${b.palette[j * 2]}"></span>${t}</button>`).join('')}
          </div>
        </aside>
        <div>
          ${b.tones.map((t, j) => `
            <section class="band" id="band${j}" data-band="${j}">
              <h2>${t}</h2>
              <div class="strip">
                ${b.images.slice(j * 4, j * 4 + 4).map(p => photoEl(p, b)).join('')}
              </div>
            </section>
          `).join('')}
          <div class="reading">
            <p>${b.signal}</p>
            ${refs}
          </div>
        </div>
      </div>

      <div id="kit-host"></div>

      <div class="next">
        <a href="#${b.section}">${ic.left} 全部风格</a>
        <a href="#${next.section}/${next.id}">${next.title_zh} ${ic.right}</a>
      </div>
    `;

    $$('[data-copy]').forEach(btn => btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.dataset.copy).catch(() => {});
      showNotice(`${btn.dataset.copy} 已复制`);
    }));
    $$('[data-pin]').forEach(btn => btn.addEventListener('click', () => {
      const k = btn.dataset.pin;
      if (state.saved.has(k)) state.saved.delete(k);
      else state.saved.add(k);
      btn.setAttribute('aria-pressed', String(state.saved.has(k)));
      syncSavedCount();
      showNotice(state.saved.has(k) ? '已收藏' : '已取消收藏');
    }));

    const steps = $$('[data-step]');
    steps.forEach(btn => btn.addEventListener('click', () => {
      $(`#band${btn.dataset.step}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          steps.forEach(s => s.setAttribute('aria-current', String(s.dataset.step === en.target.dataset.band)));
        }
      });
    }, { rootMargin: '-22% 0px -58% 0px' });
    $$('.band').forEach(el => io.observe(el));

    CMFStudio.mountKit($('#kit-host'), b);
  }

  // Ultra-clean Visual-First Atlas (V3.5 HD 20 Materials + 12 Finishes + 12 Sculptural Hardware + HD Spec Lightbox)
  function openSpecLightbox(kind, id) {
    let dlg = $('#spec-lightbox');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'spec-lightbox';
      dlg.className = 'spec-dlg';
      dlg.setAttribute('aria-label', '高清色材样板详览');
      document.body.appendChild(dlg);
      dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
    }
    const isMat = kind === 'm2';
    const isFin = kind === 'f';
    const item = isMat
      ? CMF_ATLAS.materials.find(x => x.id === id)
      : isFin
        ? CMF_ATLAS.finishes.find(x => x.id === id)
        : CMF_ATLAS.hardware.find(x => x.id === id);
    if (!item) return;

    const sid = isMat ? `atlas:m2:${item.id}` : (isFin ? '' : `hw:${item.id}`);
    const on = sid ? CMFStudio.hasItem(sid) : false;
    const imgSrc = isMat || isFin ? item.img : item.file;
    const codeLabel = isMat || isFin ? item.id : item.id.toUpperCase().replace('_', '-');
    const subTag = isMat
      ? `${item.group} · ${item.origin}`
      : isFin
        ? `表面与光学工艺 · ${item.tag || '车规光学'}`
        : `15% 触点雕塑 · ${item.group || '精密微件'}`;
    const specLine = isMat ? (item.gloss || '车规级哑光') : (item.spec || item.name_en);
    const meta2Label = isFin ? '工艺方向分类' : '建议应用区域';
    const meta2Val = isFin ? (item.tag || '东方表面光学') : (item.app || '核心人机触点区');
    const bodyDesc = isFin ? (item.desc || '') : (item.sensory || '');
    const sourceLinkHtml = isFin && item.page
      ? `<a class="st-btn" href="${esc(item.page)}" target="_blank" rel="noopener noreferrer">前往参考原站 · ${esc(item.host || 'Source')} ${ic.out}</a>`
      : '';

    dlg.innerHTML = `
      <div class="spec-dlg-grid">
        <div class="spec-dlg-media ${isMat || isFin ? '' : 'is-hw'}">
          <img src="${imgSrc}" alt="${esc(item.name_zh)}">
        </div>
        <div class="spec-dlg-body">
          <div class="spec-dlg-top">
            <span class="spec-dlg-code">${esc(codeLabel)} · ${esc(subTag)}</span>
            <button type="button" class="spec-dlg-close" data-close-spec aria-label="关闭">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>
            </button>
          </div>
          <h2>${esc(item.name_zh)}</h2>
          <p class="spec-dlg-en">${esc(item.name_en)}</p>

          <dl class="spec-dlg-meta">
            <div><dt>光学与表面规格</dt><dd>${esc(specLine)}</dd></div>
            <div><dt>${meta2Label}</dt><dd>${esc(meta2Val)}</dd></div>
          </dl>

          <p class="spec-dlg-desc">${esc(bodyDesc)}</p>

          <div class="spec-dlg-foot">
            ${isFin ? sourceLinkHtml : `
              <button type="button" class="st-btn ${on ? '' : 'st-btn-dark'}" data-spec-toggle>
                ${on ? `${ic.check} 已在样板托盘（点击移出）` : `${ic.plus} 加入样板托盘`}
              </button>
            `}
            <button type="button" class="st-btn ${isFin ? 'st-btn-dark' : ''}" data-spec-open-tray>打开样板托盘 ${ic.right}</button>
          </div>
        </div>
      </div>
    `;

    dlg.querySelector('[data-close-spec]').addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-spec-toggle]')?.addEventListener('click', () => {
      const payload = isMat
        ? { id: sid, kind: 'texture', code: item.id, src: item.img, label: item.name_zh }
        : { id: sid, kind: 'hardware', code: item.id, src: item.file, label: item.name_zh };
      CMFStudio.toggleItem(payload);
      openSpecLightbox(kind, id);
      const pageBtn = document.querySelector(`[data-sample-id="${sid}"]`);
      if (pageBtn) {
        const nowOn = CMFStudio.hasItem(sid);
        pageBtn.setAttribute('aria-pressed', String(nowOn));
        pageBtn.innerHTML = nowOn ? ic.check : ic.plus;
      }
    });
    dlg.querySelector('[data-spec-open-tray]').addEventListener('click', () => {
      dlg.close();
      CMFStudio.openStudio(window.CMF_BOARDS[0]);
    });

    if (!dlg.open) dlg.showModal();
  }

  function renderAtlas() {
    const groups = ['all', '植物与农副生物基', '东方天然织物', '本土矿物与陶瓷', '精密东方金属'];
    const hwGroups = ['all', '旋钮控制', '声学网罩', '饰梁与原石', '拨键与拨杆', '拉手与软包', '微光与铭牌'];
    const mats = state.atlasGroup === 'all' ? CMF_ATLAS.materials : CMF_ATLAS.materials.filter(m => m.group === state.atlasGroup);
    const hws = state.hwGroup === 'all' ? CMF_ATLAS.hardware : CMF_ATLAS.hardware.filter(h => h.group === state.hwGroup);

    $('main').innerHTML = `
      <div class="heading">
        <div><h1>色材图谱</h1><span class="total">6 组比例 · ${CMF_ATLAS.materials.length} 项本土新材 · ${CMF_ATLAS.finishes.length} 项光学处理 · ${CMF_ATLAS.hardware.length} 件雕塑微件</span></div>
        <button type="button" class="st-btn st-btn-dark" id="open-studio-atlas">打开样板托盘 ${ic.right}</button>
      </div>

      <section class="atlas-sec">
        <h2>70 / 20 / 10 东方色彩比例</h2>
        <div class="ratio-grid">
          ${CMF_ATLAS.colorSystems.map(cs => `
            <div class="ratio-card">
              <div class="ratio-strip">
                ${cs.roles.map((r, ri) => `<button type="button" style="flex:${cs.ratio[ri]};background:${r.hex}" data-copy="${r.hex}" title="${r.name} ${r.pct} · ${r.hex}"></button>`).join('')}
              </div>
              <div class="ratio-meta">
                <h3>${cs.name_zh.split('·')[0].trim()}</h3>
                <span>${cs.roles.map(r => r.name).join(' / ')}</span>
              </div>
              ${(cs.heritage_tags && cs.heritage_tags.length) ? `
                <div class="ratio-heritage">
                  <span class="heritage-label">适配非遗参考</span>
                  ${cs.heritage_tags.map(t => `<span class="heritage-chip">${esc(t)}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </section>

      <section class="atlas-sec">
        <div class="atlas-sec-head">
          <h2>本土特色现代材料</h2>
          <span class="atlas-sec-tip">点按任意微距样片可放大审阅高清肌理与车规参数</span>
        </div>
        <div class="atlas-bar">
          ${groups.map(g => {
            const cnt = g === 'all' ? CMF_ATLAS.materials.length : CMF_ATLAS.materials.filter(m => m.group === g).length;
            return `<button type="button" class="atlas-pill" data-grp="${g}" aria-pressed="${state.atlasGroup === g}">${g === 'all' ? `全部 ${cnt} 项` : `${g} (${cnt})`}</button>`;
          }).join('')}
        </div>
        <div class="specimen-grid">
          ${mats.map(m => {
            const sid = `atlas:m2:${m.id}`;
            const on = CMFStudio.hasItem(sid);
            return `
              <article class="specimen">
                <div class="specimen-img">
                  <button type="button" class="specimen-zoom" data-zoom-m2="${m.id}" aria-label="放大查看 ${esc(m.name_zh)}">
                    <img src="${m.img}" alt="${esc(m.name_zh)}" loading="lazy" decoding="async">
                  </button>
                  <span class="specimen-code">${esc(m.id)}</span>
                  <button type="button" class="specimen-add" data-sample-id="${sid}" data-add-m2="${m.id}" aria-pressed="${on}" title="加入样板托盘">${on ? ic.check : ic.plus}</button>
                </div>
                <h3>${esc(m.name_zh)}</h3>
                <small>${esc(m.origin)} · ${esc(m.gloss || '车规哑光')}</small>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <section class="atlas-sec">
        <div class="atlas-sec-head">
          <h2>东方表面与光学处理</h2>
          <span class="atlas-sec-tip">12 项车规光学与表面工艺 · 点按卡片放大审阅光学原理与参考原站</span>
        </div>
        <div class="finish-grid">
          ${CMF_ATLAS.finishes.map(f => `
            <article class="finish-card">
              <div class="finish-media">
                <button type="button" class="finish-zoom" data-zoom-f="${f.id}" aria-label="放大查看 ${esc(f.name_zh)}">
                  <img src="${f.img}" alt="${esc(f.name_zh)}" loading="lazy" decoding="async">
                </button>
                <span class="finish-pill">${esc(f.id)} · ${esc(f.tag)}</span>
                ${f.page ? `<a class="finish-src" href="${esc(f.page)}" target="_blank" rel="noopener noreferrer" title="前往 ${esc(f.host)}">${esc(f.host)} ${ic.out}</a>` : ''}
              </div>
              <div class="finish-meta">
                <h3>${esc(f.name_zh)}</h3>
                <small>${esc(f.spec)}</small>
              </div>
            </article>
          `).join('')}
        </div>
      </section>

      <section class="atlas-sec">
        <div class="atlas-sec-head">
          <h2>15% 触点雕塑微件</h2>
          <span class="atlas-sec-tip">6 大车端触点原型 · ${CMF_ATLAS.hardware.length} 件材质与形态变体 · 点按可放大审阅或收入托盘</span>
        </div>
        <div class="atlas-bar">
          ${hwGroups.map(g => {
            const cnt = g === 'all' ? CMF_ATLAS.hardware.length : CMF_ATLAS.hardware.filter(h => h.group === g).length;
            return `<button type="button" class="atlas-pill" data-hw-grp="${g}" aria-pressed="${state.hwGroup === g}">${g === 'all' ? `全部 ${cnt} 件` : `${g} (${cnt})`}</button>`;
          }).join('')}
        </div>
        <div class="hw-shelf">
          ${hws.map(h => {
            const sid = `hw:${h.id}`;
            const on = CMFStudio.hasItem(sid);
            const codeNum = h.id.toUpperCase().replace('_', '-');
            return `
              <article class="hw-card">
                <div class="hw-stage">
                  <button type="button" class="hw-zoom" data-zoom-hw="${h.id}" aria-label="放大查看 ${esc(h.name_zh)}">
                    <img src="${h.file}" alt="${esc(h.name_zh)}" loading="lazy" decoding="async">
                  </button>
                  <span class="hw-code">${codeNum} · ${esc(h.group || '')}</span>
                  <button type="button" class="specimen-add" data-sample-id="${sid}" data-add-hw="${h.id}" aria-pressed="${on}" title="加入样板托盘">${on ? ic.check : ic.plus}</button>
                </div>
                <div class="hw-meta">
                  <h3>${esc(h.name_zh)}</h3>
                  <small>${esc(h.spec || h.name_en)}</small>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>
    `;

    $('#open-studio-atlas').addEventListener('click', () => CMFStudio.openStudio(window.CMF_BOARDS[0]));
    $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
      navigator.clipboard?.writeText(b.dataset.copy).catch(() => {});
      showNotice(`${b.dataset.copy} 已复制`);
    }));
    $$('[data-grp]').forEach(b => b.addEventListener('click', () => { state.atlasGroup = b.dataset.grp; renderAtlas(); }));
    $$('[data-hw-grp]').forEach(b => b.addEventListener('click', () => { state.hwGroup = b.dataset.hwGrp; renderAtlas(); }));
    $$('[data-zoom-m2]').forEach(b => b.addEventListener('click', () => openSpecLightbox('m2', b.dataset.zoomM2)));
    $$('[data-zoom-f]').forEach(b => b.addEventListener('click', () => openSpecLightbox('f', b.dataset.zoomF)));
    $$('[data-zoom-hw]').forEach(b => b.addEventListener('click', () => openSpecLightbox('hw', b.dataset.zoomHw)));
    $$('[data-add-m2]').forEach(b => b.addEventListener('click', () => {
      const m = CMF_ATLAS.materials.find(x => x.id === b.dataset.addM2);
      if (!m) return;
      const added = CMFStudio.toggleItem({ id: `atlas:m2:${m.id}`, kind: 'texture', code: m.id, src: m.img, label: m.name_zh });
      b.innerHTML = added ? ic.check : ic.plus;
    }));
    $$('[data-add-hw]').forEach(b => b.addEventListener('click', () => {
      const h = CMF_ATLAS.hardware.find(x => x.id === b.dataset.addHw);
      if (!h) return;
      const added = CMFStudio.toggleItem({ id: `hw:${h.id}`, kind: 'hardware', code: h.id, src: h.file, label: h.name_zh });
      b.innerHTML = added ? ic.check : ic.plus;
    }));
  }

  function renderSaved() {
    const items = [];
    state.saved.forEach(k => {
      const [bid, iid] = k.split(':');
      const b = (window.CMF_BOARDS || []).find(x => x.id === bid);
      const p = b && b.images.find(x => x.id === iid);
      if (b && p) items.push({ b, p });
    });
    if (!items.length) {
      $('main').innerHTML = `<div class="empty">${ic.pin}<h2>暂无收藏</h2><p>点击任意图片右上角书签即可在此汇总。</p><a href="#2027">浏览 2027 趋势 ${ic.right}</a></div>`;
      return;
    }
    $('main').innerHTML = `
      <div class="heading"><div><h1>收藏</h1><span class="total">${items.length} images</span></div></div>
      <div class="gallery grid" id="pinned">${items.map(({ b, p }) => photoEl(p, b, true)).join('')}</div>
    `;
    $$('[data-pin]').forEach(btn => btn.addEventListener('click', () => {
      state.saved.delete(btn.dataset.pin);
      syncSavedCount();
      renderSaved();
    }));
    const g = $('#pinned');
    layoutMasonry(g);
    observeMasonry(g);
    requestAnimationFrame(() => layoutMasonry(g));
    $$('img', g).forEach(im => im.addEventListener('load', () => layoutMasonry(g), { once: true }));
  }

  function openSearch() {
    const dlg = $('#search-dialog');
    const inp = $('#search-input');
    const out = $('#matches');
    const run = q => {
      const t = (q || '').trim().toLowerCase();
      const hits = (window.CMF_BOARDS || []).filter(b =>
        !t || `${b.section} ${b.title_zh} ${b.title_en} ${b.tones.join(' ')} ${(b.heritage_tags || []).join(' ')} ${b.signal} ${b.note}`.toLowerCase().includes(t)
      );
      out.innerHTML = hits.length
        ? hits.map(b => `<a class="hit" href="#${b.section}/${b.id}"><img src="previews/thumbs/${b.id}.webp" width="52" height="56" alt="" decoding="async"><div>${b.title_zh}<small>${b.section} · ${b.title_en}</small></div>${paletteBar(b.palette)}${ic.right}</a>`).join('')
        : '<p class="no-match">未找到匹配趋势。</p>';
      $$('a.hit', out).forEach(a => a.addEventListener('click', () => dlg.close()));
    };
    inp.value = ''; run(''); dlg.showModal(); inp.focus();
    inp.oninput = () => run(inp.value);
  }

  function openAbout() {
    const dlg = $('#about-dialog');
    $('#about-body').innerHTML = `
      <p>中国化汽车 CMF 情绪索引（2024–2027）保持当代现代色材底库的客观中立定位，与「48 项非遗母工艺筛选」双线互补，聚焦当代东方色彩比例、本土现代材料与跨界建筑/器物氛围，并在 2027 趋势板与色材图谱中提供轻量的适配非遗参考标签。</p>
      <p>每张参考图均直链原始设计媒体（Leibal / Yellowtrace / Designboom / Design Milk / Cosmos / Cleveland Museum）；底部 Swatch Tray 支持将色卡、本土现代新材与触点微件自由组合成极简白底 CMF 样板单（Spec Card）并离线高清导出。</p>
      <h2>五大核心判断</h2>
      ${CRITICAL_JUDGMENTS.map(j => `<h3>${j.num} · ${j.title}</h3><p>${j.body}</p>`).join('')}
      <h2>Reading list</h2>
      <section>${Object.values(CMF_SOURCES).map(s => `<a class="ref" href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ${ic.out}</a>`).join('')}</section>
    `;
    dlg.showModal();
  }

  function router() {
    const h = (location.hash || '#2027').replace(/^#/, '');
    const top = h.split('/')[0] || '2027';
    $$('header nav a, .saved-link').forEach(a => a.removeAttribute('aria-current'));
    $(`header nav a[href="#${top}"], header .saved-link[href="#${top}"]`)?.setAttribute('aria-current', 'page');

    if (h === 'timeline') renderTimeline();
    else if (h === 'atlas') renderAtlas();
    else if (h === 'saved') renderSaved();
    else if (h.includes('/')) renderBoard(h.split('/')[1]);
    else renderSection(SECTIONS[h] ? h : '2027');
    CMFStudio.updateDock();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncSavedCount();
    CMFStudio.init();
    router();
    window.addEventListener('hashchange', router);
    window.addEventListener('resize', () => { scheduleMasonry($('#boards')); scheduleMasonry($('#pinned')); }, { passive: true });
    document.addEventListener('click', () => { const m = $('#tone-menu'); if (m) m.hidden = true; });
    $('#open-search').addEventListener('click', openSearch);
    $('#open-about').addEventListener('click', openAbout);
    $('#footer-about').addEventListener('click', openAbout);
    $('#footer-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    $$('[data-close-dlg]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    document.addEventListener('keydown', e => {
      if (e.key === '/' && !e.target.matches('input,textarea')) { e.preventDefault(); openSearch(); }
    });
  });
})();
