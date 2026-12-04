(() => {
  const STORAGE_KEY = 'gemini_cyber_archive_v1';

  const FALLBACK_TWEETS = [
    {
      id: 'DEMO-20261204-01',
      handle: '@whyyoutouzhele',
      author: '李老师不是你老师',
      publishedAt: '2026-12-04T09:15:00+08:00',
      category: '社会民生',
      region: '华东',
      priority: 'high',
      isDemo: true,
      title: '【示例归档】多地早高峰地铁客流预警与临时限流通报汇总',
      content: '这是一条用于展示界面排版与归档结构的示例推文。真实接入后，这里会展示推文完整正文、投稿背景与时间戳记录。支持按关键词、地区、分类快速检索，并可附加个人情报批注。',
      tags: ['公共交通', '城市运行', '网友投稿'],
      mediaCount: 3,
      metrics: { replies: 412, reposts: 1280, likes: 5840 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: true,
      note: '示例批注：可用于追踪同类城市基础设施运营动态，后续支持接入 RSSHub 自动抓取。'
    },
    {
      id: 'DEMO-20261203-02',
      handle: '@whyyoutouzhele',
      author: '李老师不是你老师',
      publishedAt: '2026-12-03T21:40:00+08:00',
      category: '热点追踪',
      region: '华北',
      priority: 'high',
      isDemo: true,
      title: '【示例归档】高校宿舍用电管理新规引发讨论的后续进展',
      content: '示例内容：用于演示事件持续追踪卡片。你可以在右侧详情面板中记录后续进展、补充关联链接，或一键复制为 Markdown 归档到 Obsidian / Notion 等本地知识库。',
      tags: ['校园动态', '后续更新', '舆情记录'],
      mediaCount: 2,
      metrics: { replies: 685, reposts: 1920, likes: 8310 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: true,
      note: '示例批注：已标记为重点追踪条目。'
    },
    {
      id: 'DEMO-20261203-03',
      handle: '@whyyoutouzhele',
      author: '李老师不是你老师',
      publishedAt: '2026-12-03T16:05:00+08:00',
      category: '行业财经',
      region: '华南',
      priority: 'medium',
      isDemo: true,
      title: '【示例归档】外卖与即时配送平台算法抽成调整一线骑手反馈',
      content: '示例内容：演示行业观察类信息归档。系统支持通过顶部的「收录推文」按钮手动录入单条推文，也支持通过「导入 JSON」批量同步外部采集脚本抓取的数据。',
      tags: ['灵活用工', '平台经济', '一线反馈'],
      mediaCount: 4,
      metrics: { replies: 328, reposts: 940, likes: 4210 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: false,
      note: ''
    },
    {
      id: 'DEMO-20261202-04',
      handle: '@whyyoutouzhele',
      author: '李老师不是你老师',
      publishedAt: '2026-12-02T19:22:00+08:00',
      category: '政策观察',
      region: '全国',
      priority: 'medium',
      isDemo: true,
      title: '【示例归档】地方公共服务数字平台实名认证流程变更整理',
      content: '示例内容：展示政策与公共服务类信息的结构化归档格式。通过顶部筛选栏可以快速切换到「仅看收藏」或按时间线模式浏览，方便做阶段性复盘。',
      tags: ['数字政务', '隐私合规', '政策解读'],
      mediaCount: 1,
      metrics: { replies: 219, reposts: 760, likes: 3150 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: false,
      note: ''
    },
    {
      id: 'DEMO-20261201-05',
      handle: '@whyyoutouzhele',
      author: '李老师不是你老师',
      publishedAt: '2026-12-01T14:10:00+08:00',
      category: '网友投稿',
      region: '西南',
      priority: 'normal',
      isDemo: true,
      title: '【示例归档】冬季极端降温天气下部分社区供暖实测记录',
      content: '示例内容：展示多媒体附件计数、地区标签与时间格式化展示。未来如果部署了本地后端（Node/Python），可以自动归档推文配图与视频快照防止原链失效。',
      tags: ['民生保障', '极端天气', '现场记录'],
      mediaCount: 5,
      metrics: { replies: 154, reposts: 430, likes: 1890 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: false,
      note: ''
    },
    {
      id: 'DEMO-20261130-06',
      handle: '@whyyoutouzhele',
      author: '李老师不是你老师',
      publishedAt: '2026-11-30T11:30:00+08:00',
      category: '科技网络',
      region: '全国',
      priority: 'normal',
      isDemo: true,
      title: '【示例归档】开源信息归档与去中心化镜像工具讨论摘录',
      content: '示例内容：展示科技与网络主题归档。本站点目前采用纯静态前端 + LocalStorage 本地持久化设计，无需复杂配置即可在 MacBook / Windows 本地直接运行，后续可无缝对接自动采集服务。',
      tags: ['信息归档', '开源工具', '数据备份'],
      mediaCount: 0,
      metrics: { replies: 98, reposts: 520, likes: 2470 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: true,
      note: '示例批注：可结合定时任务脚本每小时拉取一次并输出到 data/tweets.json。'
    }
  ];

  const state = {
    tweets: [],
    selectedId: null,
    search: '',
    category: '全部',
    region: '全部地区',
    sortBy: 'newest',
    starredOnly: false,
    viewMode: 'grid'
  };

  const els = {
    clock: document.getElementById('telemetry-clock'),
    metricTotal: document.getElementById('metric-total'),
    metricHigh: document.getElementById('metric-high'),
    metricStarred: document.getElementById('metric-starred'),
    metricCategories: document.getElementById('metric-categories'),
    searchInput: document.getElementById('search-input'),
    regionSelect: document.getElementById('region-select'),
    sortSelect: document.getElementById('sort-select'),
    categoryStrip: document.getElementById('category-strip'),
    starFilterBtn: document.getElementById('star-filter-btn'),
    viewGridBtn: document.getElementById('view-grid-btn'),
    viewTimelineBtn: document.getElementById('view-timeline-btn'),
    feedContainer: document.getElementById('feed-container'),
    inspectorPanel: document.getElementById('inspector-panel'),
    inspectorContent: document.getElementById('inspector-content'),
    inspectorCloseMobile: document.getElementById('inspector-close-mobile'),
    openAddModalBtn: document.getElementById('open-add-modal-btn'),
    addModal: document.getElementById('add-modal'),
    closeAddModalBtn: document.getElementById('close-add-modal-btn'),
    cancelAddBtn: document.getElementById('cancel-add-btn'),
    addForm: document.getElementById('add-tweet-form'),
    exportBtn: document.getElementById('export-json-btn'),
    importInput: document.getElementById('import-json-input'),
    importTriggerBtn: document.getElementById('import-json-btn'),
    resetDataBtn: document.getElementById('reset-data-btn'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function showToast(message) {
    els.toast.textContent = `> ${message}`;
    els.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('visible');
    }, 2400);
  }

  function escapeHtml(text) {
    return String(text ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function formatDate(isoStr) {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr || '-';
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function formatNumber(n) {
    const num = Number(n || 0);
    if (num >= 10000) return `${(num / 10000).toFixed(1)}w`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return String(num);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tweets));
    } catch {
      // Ignore storage quota errors
    }
  }

  async function loadInitialTweets() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.tweets = parsed;
          return;
        }
      }
    } catch {
      // Fall through to fetch/fallback
    }

    try {
      const resp = await fetch('./data/tweets.json');
      if (resp.ok) {
        const payload = await resp.json();
        if (Array.isArray(payload.tweets)) {
          state.tweets = payload.tweets;
          saveState();
          return;
        }
      }
    } catch {
      // file:// protocol fallback
    }

    state.tweets = FALLBACK_TWEETS.map(item => ({ ...item, tags: [...item.tags], metrics: { ...item.metrics } }));
    saveState();
  }

  function getFilteredTweets() {
    const q = state.search.trim().toLowerCase();
    const list = state.tweets.filter(t => {
      if (state.category !== '全部' && t.category !== state.category) return false;
      if (state.region !== '全部地区' && t.region !== state.region) return false;
      if (state.starredOnly && !t.starred) return false;
      if (q) {
        const haystack = [
          t.id,
          t.title,
          t.content,
          t.category,
          t.region,
          t.note,
          ...(t.tags || [])
        ].join(' ').toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const priorityRank = { high: 3, medium: 2, normal: 1 };
    list.sort((a, b) => {
      if (state.sortBy === 'oldest') {
        return new Date(a.publishedAt) - new Date(b.publishedAt);
      }
      if (state.sortBy === 'priority') {
        const diff = (priorityRank[b.priority] || 1) - (priorityRank[a.priority] || 1);
        return diff !== 0 ? diff : new Date(b.publishedAt) - new Date(a.publishedAt);
      }
      if (state.sortBy === 'engagement') {
        const scoreA = (a.metrics?.likes || 0) + (a.metrics?.reposts || 0) * 2;
        const scoreB = (b.metrics?.likes || 0) + (b.metrics?.reposts || 0) * 2;
        return scoreB - scoreA;
      }
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    });

    return list;
  }

  function renderMetrics() {
    const total = state.tweets.length;
    const high = state.tweets.filter(t => t.priority === 'high').length;
    const starred = state.tweets.filter(t => t.starred).length;
    const categories = new Set(state.tweets.map(t => t.category)).size;

    els.metricTotal.textContent = String(total).padStart(2, '0');
    els.metricHigh.textContent = String(high).padStart(2, '0');
    els.metricStarred.textContent = String(starred).padStart(2, '0');
    els.metricCategories.textContent = String(categories).padStart(2, '0');
  }

  function renderFilters() {
    const categories = ['全部', ...Array.from(new Set(state.tweets.map(t => t.category)))];
    if (!categories.includes(state.category)) state.category = '全部';

    els.categoryStrip.innerHTML = categories.map(cat => {
      const count = cat === '全部' ? state.tweets.length : state.tweets.filter(t => t.category === cat).length;
      const active = cat === state.category ? 'active' : '';
      return `<button type="button" class="cat-chip ${active}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
    }).join('');

    const regions = ['全部地区', ...Array.from(new Set(state.tweets.map(t => t.region).filter(Boolean)))];
    const currentRegion = regions.includes(state.region) ? state.region : '全部地区';
    state.region = currentRegion;
    els.regionSelect.innerHTML = regions.map(r => `<option value="${escapeHtml(r)}" ${r === currentRegion ? 'selected' : ''}>${escapeHtml(r)}</option>`).join('');

    els.starFilterBtn.classList.toggle('active', state.starredOnly);
    els.viewGridBtn.classList.toggle('active', state.viewMode === 'grid');
    els.viewTimelineBtn.classList.toggle('active', state.viewMode === 'timeline');
    els.feedContainer.classList.toggle('timeline-mode', state.viewMode === 'timeline');
  }

  function renderFeed() {
    const filtered = getFilteredTweets();

    if (!filtered.length) {
      els.feedContainer.innerHTML = `
        <div class="empty-state">
          <p style="margin:0 0 8px; font-family:var(--font-mono); color:var(--cyber-cyan);">[ NO MATCHING SIGNALS ]</p>
          <p style="margin:0; font-size:13px;">当前检索条件下没有匹配的推文归档，可清空筛选条件或点击右上角「收录推文」。</p>
        </div>
      `;
      return;
    }

    if (!state.selectedId || !filtered.some(t => t.id === state.selectedId)) {
      state.selectedId = filtered[0].id;
    }

    els.feedContainer.innerHTML = filtered.map(t => {
      const selectedClass = t.id === state.selectedId ? 'selected' : '';
      const priorityBadge = t.priority === 'high' ? '<span class="badge-priority-high">HIGH</span>' : '';
      const tagsHtml = (t.tags || []).slice(0, 4).map(tag => `<span class="hash-tag">#${escapeHtml(tag)}</span>`).join('');

      return `
        <article class="intel-card ${selectedClass}" data-id="${escapeHtml(t.id)}" data-priority="${escapeHtml(t.priority || 'normal')}">
          <div class="intel-card-top">
            <div class="intel-meta-left">
              <span class="badge-cat">${escapeHtml(t.category)}</span>
              <span class="badge-region">${escapeHtml(t.region || '未分区')}</span>
              ${priorityBadge}
            </div>
            <button
              type="button"
              class="star-btn ${t.starred ? 'starred' : ''}"
              data-star-id="${escapeHtml(t.id)}"
              aria-label="收藏该推文"
              title="${t.starred ? '取消收藏' : '加入收藏'}"
            >${t.starred ? '★' : '☆'}</button>
          </div>

          <h2 class="intel-title">${escapeHtml(t.title)}</h2>
          <p class="intel-excerpt">${escapeHtml(t.content)}</p>

          <div class="intel-tags">${tagsHtml}</div>

          <div class="intel-footer">
            <span>${escapeHtml(formatDate(t.publishedAt))}</span>
            <div class="intel-metrics">
              <span>RT ${formatNumber(t.metrics?.reposts)}</span>
              <span>LIKE ${formatNumber(t.metrics?.likes)}</span>
              ${t.mediaCount ? `<span>MEDIA ${t.mediaCount}</span>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderInspector() {
    const item = state.tweets.find(t => t.id === state.selectedId);
    if (!item) {
      els.inspectorContent.innerHTML = `<p style="color:var(--text-muted); font-size:13px;">点击左侧任意一条推文查看完整归档详情与批注。</p>`;
      return;
    }

    const priorityText = { high: '高优先级', medium: '中优先级', normal: '常规归档' }[item.priority] || '常规归档';
    const tagsHtml = (item.tags || []).map(tag => `<span class="hash-tag">#${escapeHtml(tag)}</span>`).join('');

    els.inspectorContent.innerHTML = `
      <div class="inspector-id">ID // ${escapeHtml(item.id)} ${item.isDemo ? '· DEMO' : '· ARCHIVED'}</div>
      <h3 class="inspector-title">${escapeHtml(item.title)}</h3>

      <div class="inspector-meta-grid">
        <div class="inspector-meta-item">
          <span>SOURCE HANDLE</span>
          <strong>${escapeHtml(item.handle || '@whyyoutouzhele')}</strong>
        </div>
        <div class="inspector-meta-item">
          <span>TIMESTAMP</span>
          <strong>${escapeHtml(formatDate(item.publishedAt))}</strong>
        </div>
        <div class="inspector-meta-item">
          <span>CATEGORY / REGION</span>
          <strong>${escapeHtml(item.category)} · ${escapeHtml(item.region || '未分区')}</strong>
        </div>
        <div class="inspector-meta-item">
          <span>PRIORITY / MEDIA</span>
          <strong>${priorityText} · ${item.mediaCount || 0} 附件</strong>
        </div>
      </div>

      <p class="inspector-body">${escapeHtml(item.content)}</p>

      <div class="intel-tags">${tagsHtml}</div>

      <a class="source-link" href="${escapeHtml(item.sourceUrl || 'https://x.com/whyyoutouzhele')}" target="_blank" rel="noopener noreferrer">
        ↗ 访问原推文 / X 主页
      </a>

      <div class="note-section">
        <label class="field-label" for="inspector-note">个人情报批注（自动保存在本地）</label>
        <textarea id="inspector-note" class="field-textarea" placeholder="记录事件背景、核实情况或关联线索...">${escapeHtml(item.note || '')}</textarea>
      </div>

      <div class="inspector-actions">
        <button type="button" class="btn btn-primary" id="save-note-btn">保存批注</button>
        <button type="button" class="btn" id="copy-md-btn">复制 Markdown</button>
        <button type="button" class="btn btn-danger" id="delete-item-btn">删除条目</button>
      </div>
    `;

    document.getElementById('save-note-btn').addEventListener('click', () => {
      const val = document.getElementById('inspector-note').value;
      item.note = val;
      saveState();
      showToast('情报批注已保存至本地存储');
    });

    document.getElementById('copy-md-btn').addEventListener('click', async () => {
      const md = [
        `### ${item.title}`,
        `- **来源**: ${item.author || '李老师不是你老师'} (${item.handle || '@whyyoutouzhele'})`,
        `- **时间**: ${formatDate(item.publishedAt)}`,
        `- **分类 / 地区**: ${item.category} / ${item.region || '未分区'}`,
        `- **标签**: ${(item.tags || []).map(t => `#${t}`).join(' ')}`,
        `- **原链**: ${item.sourceUrl || 'https://x.com/whyyoutouzhele'}`,
        '',
        item.content,
        item.note ? `\n> 批注：${item.note}` : ''
      ].join('\n');

      try {
        await navigator.clipboard.writeText(md);
        showToast('已复制 Markdown 归档文本');
      } catch {
        showToast('剪贴板受限，请手动复制');
      }
    });

    document.getElementById('delete-item-btn').addEventListener('click', () => {
      state.tweets = state.tweets.filter(t => t.id !== item.id);
      state.selectedId = null;
      saveState();
      els.inspectorPanel.classList.remove('mobile-open');
      renderAll();
      showToast(`已移除条目 ${item.id}`);
    });
  }

  function renderAll() {
    renderMetrics();
    renderFilters();
    renderFeed();
    renderInspector();
  }

  function openAddModal() {
    els.addModal.classList.add('open');
    document.getElementById('input-title').focus();
  }

  function closeAddModal() {
    els.addModal.classList.remove('open');
  }

  function bindEvents() {
    els.searchInput.addEventListener('input', e => {
      state.search = e.target.value;
      renderFeed();
      renderInspector();
    });

    els.regionSelect.addEventListener('change', e => {
      state.region = e.target.value;
      renderFeed();
      renderInspector();
    });

    els.sortSelect.addEventListener('change', e => {
      state.sortBy = e.target.value;
      renderFeed();
      renderInspector();
    });

    els.categoryStrip.addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderFilters();
      renderFeed();
      renderInspector();
    });

    els.starFilterBtn.addEventListener('click', () => {
      state.starredOnly = !state.starredOnly;
      renderFilters();
      renderFeed();
      renderInspector();
    });

    els.viewGridBtn.addEventListener('click', () => {
      state.viewMode = 'grid';
      renderFilters();
    });

    els.viewTimelineBtn.addEventListener('click', () => {
      state.viewMode = 'timeline';
      renderFilters();
    });

    els.feedContainer.addEventListener('click', e => {
      const starBtn = e.target.closest('[data-star-id]');
      if (starBtn) {
        e.stopPropagation();
        const target = state.tweets.find(t => t.id === starBtn.dataset.starId);
        if (target) {
          target.starred = !target.starred;
          saveState();
          renderAll();
          showToast(target.starred ? '已加入重点收藏' : '已取消收藏');
        }
        return;
      }

      const card = e.target.closest('.intel-card');
      if (!card) return;
      state.selectedId = card.dataset.id;
      renderFeed();
      renderInspector();
      if (window.innerWidth <= 1080) {
        els.inspectorPanel.classList.add('mobile-open');
      }
    });

    els.inspectorCloseMobile.addEventListener('click', () => {
      els.inspectorPanel.classList.remove('mobile-open');
    });

    els.openAddModalBtn.addEventListener('click', openAddModal);
    els.closeAddModalBtn.addEventListener('click', closeAddModal);
    els.cancelAddBtn.addEventListener('click', closeAddModal);
    els.addModal.addEventListener('click', e => {
      if (e.target === els.addModal) closeAddModal();
    });

    els.addForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('input-title').value.trim();
      const content = document.getElementById('input-content').value.trim();
      const category = document.getElementById('input-category').value;
      const region = document.getElementById('input-region').value.trim() || '全国';
      const priority = document.getElementById('input-priority').value;
      const sourceUrl = document.getElementById('input-url').value.trim() || 'https://x.com/whyyoutouzhele';
      const tagsRaw = document.getElementById('input-tags').value.trim();
      const tags = tagsRaw ? tagsRaw.split(/[,，\s]+/).filter(Boolean) : ['手动收录'];

      if (!title || !content) return;

      const now = new Date();
      const id = `ARC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getTime()).slice(-4)}`;
      const entry = {
        id,
        handle: '@whyyoutouzhele',
        author: '李老师不是你老师',
        publishedAt: now.toISOString(),
        category,
        region,
        priority,
        isDemo: false,
        title,
        content,
        tags,
        mediaCount: 0,
        metrics: { replies: 0, reposts: 0, likes: 0 },
        sourceUrl,
        starred: false,
        note: ''
      };

      state.tweets.unshift(entry);
      state.selectedId = id;
      saveState();
      els.addForm.reset();
      closeAddModal();
      renderAll();
      showToast(`已收录新推文 ${id}`);
    });

    els.exportBtn.addEventListener('click', () => {
      const payload = {
        exportedAt: new Date().toISOString(),
        source: '@whyyoutouzhele',
        tweets: state.tweets
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `whyyoutouzhele-archive-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出 JSON 归档文件');
    });

    els.importTriggerBtn.addEventListener('click', () => {
      els.importInput.click();
    });

    els.importInput.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        const incoming = Array.isArray(data) ? data : data.tweets;
        if (!Array.isArray(incoming)) throw new Error('invalid');

        const existingIds = new Set(state.tweets.map(t => t.id));
        let added = 0;
        incoming.forEach((item, idx) => {
          const id = item.id || `IMP-${Date.now()}-${idx}`;
          if (existingIds.has(id)) return;
          state.tweets.unshift({
            id,
            handle: item.handle || '@whyyoutouzhele',
            author: item.author || '李老师不是你老师',
            publishedAt: item.publishedAt || new Date().toISOString(),
            category: item.category || '社会民生',
            region: item.region || '全国',
            priority: item.priority || 'normal',
            isDemo: Boolean(item.isDemo),
            title: item.title || (item.content ? item.content.slice(0, 32) : '未命名推文'),
            content: item.content || '',
            tags: Array.isArray(item.tags) ? item.tags : ['导入归档'],
            mediaCount: Number(item.mediaCount || 0),
            metrics: item.metrics || { replies: 0, reposts: 0, likes: 0 },
            sourceUrl: item.sourceUrl || 'https://x.com/whyyoutouzhele',
            starred: Boolean(item.starred),
            note: item.note || ''
          });
          added += 1;
        });

        saveState();
        renderAll();
        showToast(`导入完成：新增 ${added} 条归档`);
      } catch {
        showToast('JSON 格式解析失败，请检查文件结构');
      } finally {
        e.target.value = '';
      }
    });

    els.resetDataBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state.tweets = FALLBACK_TWEETS.map(item => ({ ...item, tags: [...item.tags], metrics: { ...item.metrics } }));
      state.selectedId = state.tweets[0]?.id || null;
      state.search = '';
      state.category = '全部';
      state.region = '全部地区';
      state.starredOnly = false;
      els.searchInput.value = '';
      saveState();
      renderAll();
      showToast('已重置为示例归档数据');
    });

    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === 'Escape') {
        closeAddModal();
        els.inspectorPanel.classList.remove('mobile-open');
      }
    });
  }

  function startClock() {
    const update = () => {
      const now = new Date();
      els.clock.textContent = now.toLocaleString('zh-CN', { hour12: false });
    };
    update();
    setInterval(update, 1000);
  }

  async function init() {
    startClock();
    bindEvents();
    await loadInitialTweets();
    renderAll();
  }

  init();
})();
