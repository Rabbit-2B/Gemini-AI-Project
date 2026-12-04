(() => {
  const STORAGE_KEY = 'kairos_wire_archive_v3';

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
      content: '这是一条用于展示完整文章阅读模式的示例推文归档。\n\n【事件背景】\n早高峰时段多条轨道交通换乘站发布大客流预警，部分站外采取分批限流措施。现场投稿者反馈站外排队时间约 15–25 分钟，站内广播循环提示乘客错峰出行。\n\n【归档说明】\n真实接入推文数据后，点开任意文章即可完整查看长文正文、分段投稿摘录、附件快照数量以及原帖链接，避免在窄栏里挤着阅读。',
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
      content: '示例长文内容：用于演示事件持续追踪与文章点开阅读体验。\n\n【网友投稿摘录】\n1. 多位在校学生反映夜间断电时间提前后，期末复习与实验数据处理受到影响；\n2. 校方后勤处随后在校园公告栏发布了补充说明，表示将在指定自习室延长供电至次日凌晨。\n\n【追踪记录】\n你可以在下方批注框中记录后续进展或补充关联链接，也可以直接按键盘 ← / → 切换上一篇或下一篇文章。',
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
      content: '示例长文内容：演示行业观察类信息归档。\n\n【一线反馈整理】\n多名配送员在社交平台晒出近期单价明细，午高峰短途单补贴有所回落，而恶劣天气补贴触发门槛提高。部分站点骑手自发整理了不同时段收益对比表。\n\n【使用提示】\n点击左上角「+ 录入新推文」即可随时手动归档一条新推文，也可以通过「导入 JSON」批量导入外部抓取的数据。',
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
      content: '示例长文内容：展示政策与公共服务类信息的结构化归档格式。\n\n【变更要点】\n多地政务 App 与小程序近期升级了人脸核验与多因素认证流程，部分老年群体线下代办窗口新增了辅助核验通道。\n\n【本地导出】\n在文章阅读界面点击「复制 Markdown」即可将当前文章整理成标准 Markdown 文档，方便粘贴到 Obsidian / Notion 等本地知识库。',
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
      content: '示例长文内容：展示多媒体附件计数、地区标签与时间格式化展示。\n\n【现场投稿汇总】\n寒潮过境期间，多位网友上传了家中室温实测照片与物业群通知截图。其中老旧小区顶楼与边户温差问题较为集中。\n\n【扩展能力】\n未来如果部署本地后端（Node / Python），点开文章后可直接预览本地缓存的推文原图与视频快照，防止原链接失效。',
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
      content: '示例长文内容：展示科技与网络主题归档。\n\n【技术方案摘录】\n社区开发者对比了几种轻量级信息归档方式：静态 JSON 快照 + 本地浏览器查看、RSSHub 自托管订阅、以及 SQLite 全文索引方案。\n\n【当前架构】\n本站点目前采用纯静态前端 + LocalStorage 本地持久化设计，在 MacBook / Windows 本地无需任何复杂配置即可直接打开浏览。',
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
    readerOpen: false,
    channel: '全部信号',
    search: '',
    region: '全部地区',
    sortBy: 'newest'
  };

  const els = {
    clock: document.getElementById('telemetry-clock'),
    activeChannelLabel: document.getElementById('active-channel-label'),
    channelList: document.getElementById('channel-list'),
    telTotal: document.getElementById('tel-total'),
    telHigh: document.getElementById('tel-high'),
    telStarred: document.getElementById('tel-starred'),
    searchInput: document.getElementById('search-input'),
    regionSelect: document.getElementById('region-select'),
    sortSelect: document.getElementById('sort-select'),
    dispatchStage: document.getElementById('dispatch-stage'),
    wireCountLabel: document.getElementById('wire-count-label'),
    wireList: document.getElementById('wire-list'),
    articleReader: document.getElementById('article-reader'),
    readerShell: document.getElementById('reader-shell'),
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

  function showToast(msg) {
    els.toast.textContent = `> ${msg}`;
    els.toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('visible'), 2300);
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso || '-';
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function fmtShortDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '-';
    const p = n => String(n).padStart(2, '0');
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function fmtNum(n) {
    const num = Number(n || 0);
    if (num >= 10000) return `${(num / 10000).toFixed(1)}w`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return String(num);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tweets));
    } catch {
      // ignore quota errors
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
      // fall through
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

    state.tweets = FALLBACK_TWEETS.map(item => ({
      ...item,
      tags: [...item.tags],
      metrics: { ...item.metrics }
    }));
    saveState();
  }

  function getFilteredTweets() {
    const q = state.search.trim().toLowerCase();
    const list = state.tweets.filter(t => {
      if (state.channel === '__STARRED__') {
        if (!t.starred) return false;
      } else if (state.channel !== '全部信号' && t.category !== state.channel) {
        return false;
      }
      if (state.region !== '全部地区' && t.region !== state.region) return false;
      if (q) {
        const hay = [t.id, t.title, t.content, t.category, t.region, t.note, ...(t.tags || [])].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const rank = { high: 3, medium: 2, normal: 1 };
    list.sort((a, b) => {
      if (state.sortBy === 'oldest') return new Date(a.publishedAt) - new Date(b.publishedAt);
      if (state.sortBy === 'priority') {
        const diff = (rank[b.priority] || 1) - (rank[a.priority] || 1);
        return diff !== 0 ? diff : new Date(b.publishedAt) - new Date(a.publishedAt);
      }
      if (state.sortBy === 'engagement') {
        return ((b.metrics?.likes || 0) + (b.metrics?.reposts || 0) * 2) - ((a.metrics?.likes || 0) + (a.metrics?.reposts || 0) * 2);
      }
      return new Date(b.publishedAt) - new Date(a.publishedAt);
    });

    return list;
  }

  function copyMarkdown(item) {
    const md = [
      `### ${item.title}`,
      `- **来源**：${item.author || '李老师不是你老师'} (${item.handle || '@whyyoutouzhele'})`,
      `- **时间**：${fmtDate(item.publishedAt)}`,
      `- **频道 / 地区**：${item.category} / ${item.region || '未分区'}`,
      `- **标签**：${(item.tags || []).map(t => `#${t}`).join(' ')}`,
      `- **原链**：${item.sourceUrl || 'https://x.com/whyyoutouzhele'}`,
      '',
      item.content,
      item.note ? `\n> 批注：${item.note}` : ''
    ].join('\n');

    navigator.clipboard.writeText(md).then(
      () => showToast('已复制 Markdown 归档'),
      () => showToast('剪贴板受限，请手动复制')
    );
  }

  function openArticleReader(id) {
    if (id) state.selectedId = id;
    state.readerOpen = true;
    document.body.style.overflow = 'hidden';
    renderStageAndWire();
    renderArticleReader();
  }

  function closeArticleReader() {
    state.readerOpen = false;
    document.body.style.overflow = '';
    els.articleReader.classList.remove('open');
  }

  function renderArticleReader() {
    if (!state.readerOpen) {
      els.articleReader.classList.remove('open');
      return;
    }

    const filtered = getFilteredTweets();
    let idx = filtered.findIndex(t => t.id === state.selectedId);
    if (idx === -1 && filtered.length) {
      idx = 0;
      state.selectedId = filtered[0].id;
    }
    const item = filtered[idx] || state.tweets.find(t => t.id === state.selectedId);

    if (!item) {
      closeArticleReader();
      return;
    }

    const priorityLabel = { high: 'HIGH · 重点追踪', medium: 'MEDIUM · 常规关注', normal: 'NORMAL · 普通归档' }[item.priority] || 'NORMAL';
    const mediaHtml = item.mediaCount > 0
      ? `<div class="reader-media-grid">${Array.from({ length: item.mediaCount }, (_, i) => `
          <div class="reader-media-slot">
            <strong>ARCHIVE_MEDIA_${String(i + 1).padStart(2, '0')}</strong>
            <span>推文附带媒体占位（本地部署后端后可自动缓存原图/视频）</span>
          </div>
        `).join('')}</div>`
      : '';

    els.readerShell.innerHTML = `
      <div class="reader-topbar">
        <div class="reader-nav-group">
          <button type="button" class="btn" id="reader-back-btn">← 返回列表</button>
          <span class="reader-id-badge">DISPATCH // ${esc(item.id)}</span>
        </div>
        <div class="reader-nav-group">
          <button type="button" class="btn btn-subtle" id="reader-prev-btn">← 上一篇</button>
          <button type="button" class="btn btn-subtle" id="reader-next-btn">下一篇 →</button>
          <button type="button" class="btn btn-subtle" id="reader-esc-btn">ESC</button>
        </div>
      </div>

      <article class="reader-article">
        <div class="reader-author-bar">
          <div class="reader-author-info">
            <div class="reader-avatar">李</div>
            <div>
              <div class="reader-author-name">${esc(item.author || '李老师不是你老师')}</div>
              <div class="reader-author-handle">${esc(item.handle || '@whyyoutouzhele')}</div>
            </div>
          </div>
          <div class="reader-meta-chips">
            <span class="kicker-cat">${esc(item.category)}</span>
            <span class="kicker-region">${esc(item.region || '未分区')}</span>
            <span>${esc(fmtDate(item.publishedAt))}</span>
            <span>${priorityLabel}</span>
          </div>
        </div>

        <h1 class="reader-title">${esc(item.title)}</h1>
        <div class="reader-body">${esc(item.content)}</div>

        ${mediaHtml}

        <div class="stage-tags" style="margin-bottom:18px;">
          ${(item.tags || []).map(tag => `<span class="wire-tag">#${esc(tag)}</span>`).join('')}
        </div>

        <div class="reader-stats-bar">
          <div class="reader-stats-nums">
            <span>REPLIES <strong>${fmtNum(item.metrics?.replies)}</strong></span>
            <span>REPOSTS <strong>${fmtNum(item.metrics?.reposts)}</strong></span>
            <span>LIKES <strong>${fmtNum(item.metrics?.likes)}</strong></span>
          </div>
          <a class="stage-link" href="${esc(item.sourceUrl || 'https://x.com/whyyoutouzhele')}" target="_blank" rel="noopener noreferrer">
            ↗ 前往 X 查看原推文
          </a>
        </div>

        <div class="reader-note-box">
          <label class="field-label" for="reader-note-input">ANALYST NOTE // 个人情报批注（保存至本地）</label>
          <textarea id="reader-note-input" class="textarea-box" placeholder="补充事件背景、核实结果或关联线索...">${esc(item.note || '')}</textarea>
        </div>

        <div class="reader-footer-bar">
          <button type="button" class="btn btn-phosphor" id="reader-save-note-btn">保存批注</button>
          <button type="button" class="btn ${item.starred ? 'btn-phosphor' : ''}" id="reader-star-btn">${item.starred ? '★ 已收藏' : '☆ 加入收藏'}</button>
          <button type="button" class="btn" id="reader-copy-md-btn">复制 Markdown</button>
          <button type="button" class="btn btn-danger" id="reader-delete-btn" style="margin-left:auto;">删除此文章</button>
        </div>
      </article>
    `;

    els.articleReader.classList.add('open');
    els.articleReader.scrollTop = 0;

    document.getElementById('reader-back-btn').addEventListener('click', closeArticleReader);
    document.getElementById('reader-esc-btn').addEventListener('click', closeArticleReader);
    document.getElementById('reader-prev-btn').addEventListener('click', () => stepSelection(-1, true));
    document.getElementById('reader-next-btn').addEventListener('click', () => stepSelection(1, true));

    document.getElementById('reader-save-note-btn').addEventListener('click', () => {
      item.note = document.getElementById('reader-note-input').value;
      saveState();
      renderStageAndWire();
      showToast('批注已保存至本地');
    });

    document.getElementById('reader-star-btn').addEventListener('click', () => {
      item.starred = !item.starred;
      saveState();
      renderAll();
      renderArticleReader();
      showToast(item.starred ? '已加入星标收藏' : '已取消收藏');
    });

    document.getElementById('reader-copy-md-btn').addEventListener('click', () => copyMarkdown(item));

    document.getElementById('reader-delete-btn').addEventListener('click', () => {
      state.tweets = state.tweets.filter(t => t.id !== item.id);
      state.selectedId = null;
      saveState();
      closeArticleReader();
      renderAll();
      showToast(`已移除文章 ${item.id}`);
    });
  }

  function renderRail() {
    const total = state.tweets.length;
    const high = state.tweets.filter(t => t.priority === 'high').length;
    const starred = state.tweets.filter(t => t.starred).length;

    els.telTotal.textContent = String(total).padStart(2, '0');
    els.telHigh.textContent = String(high).padStart(2, '0');
    els.telStarred.textContent = String(starred).padStart(2, '0');

    const categories = Array.from(new Set(state.tweets.map(t => t.category)));
    const items = [
      { key: '全部信号', label: '全部信号', count: total, star: false },
      { key: '__STARRED__', label: '★ 星标收藏', count: starred, star: true },
      ...categories.map(cat => ({
        key: cat,
        label: cat,
        count: state.tweets.filter(t => t.category === cat).length,
        star: false
      }))
    ];

    if (!items.some(i => i.key === state.channel)) {
      state.channel = '全部信号';
    }

    els.channelList.innerHTML = items.map(item => `
      <button
        type="button"
        class="channel-btn ${item.star ? 'star-channel' : ''} ${state.channel === item.key ? 'active' : ''}"
        data-channel="${esc(item.key)}"
      >
        <span>${esc(item.label)}</span>
        <span class="channel-count">${String(item.count).padStart(2, '0')}</span>
      </button>
    `).join('');

    const channelDisplay = state.channel === '__STARRED__' ? '★ 星标收藏' : state.channel;
    els.activeChannelLabel.textContent = `CHANNEL: ${channelDisplay}`;

    const regions = ['全部地区', ...Array.from(new Set(state.tweets.map(t => t.region).filter(Boolean)))];
    if (!regions.includes(state.region)) state.region = '全部地区';
    els.regionSelect.innerHTML = regions.map(r => `<option value="${esc(r)}" ${r === state.region ? 'selected' : ''}>${esc(r)}</option>`).join('');
  }

  function renderStageAndWire() {
    const filtered = getFilteredTweets();
    els.wireCountLabel.textContent = `${filtered.length} 条信号`;

    if (!filtered.length) {
      els.dispatchStage.innerHTML = `
        <div class="empty-wire">
          [ NO SIGNAL LOCKED ] — 当前筛选条件下没有可展示的推文，请切换左侧频道或清空搜索词。
        </div>
      `;
      els.wireList.innerHTML = `
        <div class="empty-wire">电报流为空</div>
      `;
      return;
    }

    let activeIdx = filtered.findIndex(t => t.id === state.selectedId);
    if (activeIdx === -1) {
      activeIdx = 0;
      state.selectedId = filtered[0].id;
    }

    const item = filtered[activeIdx];
    const indexStr = String(activeIdx + 1).padStart(2, '0');
    const priorityClass = item.priority === 'high' ? 'high' : item.priority === 'medium' ? 'medium' : '';
    const priorityLabel = { high: 'HIGH', medium: 'MID', normal: 'NORM' }[item.priority] || 'NORM';

    els.dispatchStage.innerHTML = `
      <div class="stage-grid">
        <div class="stage-index-col">
          <div class="big-index">${indexStr}</div>
          <div class="stage-priority-tag ${priorityClass}">${priorityLabel}</div>
          <div class="stage-nav-arrows">
            <button type="button" class="arrow-btn" id="prev-signal-btn" title="上一条 (←)">←</button>
            <button type="button" class="arrow-btn" id="next-signal-btn" title="下一条 (→)">→</button>
          </div>
        </div>

        <article class="stage-article">
          <div class="stage-kicker">
            <span class="kicker-cat">${esc(item.category)}</span>
            <span class="kicker-region">${esc(item.region || '未分区')}</span>
            <span>${esc(item.id)}</span>
            <span>${esc(fmtDate(item.publishedAt))}</span>
            ${item.mediaCount ? `<span>MEDIA ×${item.mediaCount}</span>` : ''}
          </div>

          <h2 class="stage-headline" id="stage-open-headline" title="点击点开阅读全文">${esc(item.title)}</h2>
          <p class="stage-body">${esc(item.content)}</p>

          <div class="stage-tags">
            ${(item.tags || []).map(tag => `<span class="wire-tag">#${esc(tag)}</span>`).join('')}
          </div>

          <div class="stage-toolbar">
            <button type="button" class="btn btn-akira" id="stage-open-reader-btn">点开阅读全文 ↗</button>
            <button type="button" class="btn ${item.starred ? 'btn-phosphor' : ''}" id="stage-star-btn">
              ${item.starred ? '★ 已收藏' : '☆ 加入收藏'}
            </button>
            <button type="button" class="btn" id="stage-copy-md-btn">复制 Markdown</button>
            <a class="stage-link" href="${esc(item.sourceUrl || 'https://x.com/whyyoutouzhele')}" target="_blank" rel="noopener noreferrer">
              ↗ 打开 X 原推文
            </a>
          </div>
        </article>

        <div class="stage-side">
          <div class="mini-metrics">
            <div><span>REPLIES</span><strong>${fmtNum(item.metrics?.replies)}</strong></div>
            <div><span>REPOSTS</span><strong>${fmtNum(item.metrics?.reposts)}</strong></div>
            <div><span>LIKES</span><strong>${fmtNum(item.metrics?.likes)}</strong></div>
          </div>

          <div>
            <label class="field-label" for="stage-note-input">ANALYST NOTE // 个人批注</label>
            <textarea id="stage-note-input" class="textarea-box" placeholder="记录事件脉络、核实情况或本地索引...">${esc(item.note || '')}</textarea>
          </div>

          <button type="button" class="btn btn-phosphor" id="stage-save-note-btn">保存批注至本地</button>
        </div>
      </div>
    `;

    document.getElementById('prev-signal-btn').addEventListener('click', () => stepSelection(-1, false));
    document.getElementById('next-signal-btn').addEventListener('click', () => stepSelection(1, false));
    document.getElementById('stage-open-headline').addEventListener('click', () => openArticleReader(item.id));
    document.getElementById('stage-open-reader-btn').addEventListener('click', () => openArticleReader(item.id));

    document.getElementById('stage-star-btn').addEventListener('click', () => {
      item.starred = !item.starred;
      saveState();
      renderAll();
      showToast(item.starred ? '已加入星标收藏' : '已取消收藏');
    });

    document.getElementById('stage-save-note-btn').addEventListener('click', () => {
      item.note = document.getElementById('stage-note-input').value;
      saveState();
      showToast('批注已写入本地存储');
    });

    document.getElementById('stage-copy-md-btn').addEventListener('click', () => copyMarkdown(item));

    els.wireList.innerHTML = filtered.map((t, idx) => `
      <div class="wire-row ${t.id === state.selectedId ? 'active' : ''}" data-id="${esc(t.id)}" data-priority="${esc(t.priority || 'normal')}">
        <div class="row-idx">${String(idx + 1).padStart(2, '0')}</div>
        <div class="row-time">${esc(fmtShortDate(t.publishedAt))}</div>
        <div class="row-cat">${esc(t.category)}</div>
        <div class="row-main">
          <div class="row-headline">${esc(t.title)}</div>
          <div class="row-sub">${esc(t.region || '全国')} · ${esc(t.content.replace(/\n+/g, ' '))}</div>
        </div>
        <div class="row-metrics">RT ${fmtNum(t.metrics?.reposts)} · ❤ ${fmtNum(t.metrics?.likes)}</div>
        <button type="button" class="row-star ${t.starred ? 'starred' : ''}" data-star-id="${esc(t.id)}" title="收藏">${t.starred ? '★' : '☆'}</button>
      </div>
    `).join('');
  }

  function stepSelection(delta, keepReader) {
    const filtered = getFilteredTweets();
    if (!filtered.length) return;
    const idx = filtered.findIndex(t => t.id === state.selectedId);
    const nextIdx = (idx + delta + filtered.length) % filtered.length;
    state.selectedId = filtered[nextIdx].id;
    renderStageAndWire();
    if (keepReader || state.readerOpen) renderArticleReader();
  }

  function renderAll() {
    renderRail();
    renderStageAndWire();
  }

  function openModal() {
    els.addModal.classList.add('open');
    document.getElementById('input-title').focus();
  }

  function closeModal() {
    els.addModal.classList.remove('open');
  }

  function bindEvents() {
    els.channelList.addEventListener('click', e => {
      const btn = e.target.closest('[data-channel]');
      if (!btn) return;
      state.channel = btn.dataset.channel;
      renderAll();
    });

    els.searchInput.addEventListener('input', e => {
      state.search = e.target.value;
      renderStageAndWire();
    });

    els.regionSelect.addEventListener('change', e => {
      state.region = e.target.value;
      renderStageAndWire();
    });

    els.sortSelect.addEventListener('change', e => {
      state.sortBy = e.target.value;
      renderStageAndWire();
    });

    els.wireList.addEventListener('click', e => {
      const starBtn = e.target.closest('[data-star-id]');
      if (starBtn) {
        e.stopPropagation();
        const target = state.tweets.find(t => t.id === starBtn.dataset.starId);
        if (target) {
          target.starred = !target.starred;
          saveState();
          renderAll();
          showToast(target.starred ? '已加入星标收藏' : '已取消收藏');
        }
        return;
      }

      const row = e.target.closest('.wire-row');
      if (!row) return;
      openArticleReader(row.dataset.id);
    });

    els.articleReader.addEventListener('click', e => {
      if (e.target === els.articleReader) closeArticleReader();
    });

    els.openAddModalBtn.addEventListener('click', openModal);
    els.closeAddModalBtn.addEventListener('click', closeModal);
    els.cancelAddBtn.addEventListener('click', closeModal);
    els.addModal.addEventListener('click', e => {
      if (e.target === els.addModal) closeModal();
    });

    els.addForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('input-title').value.trim();
      const content = document.getElementById('input-content').value.trim();
      if (!title || !content) return;

      const now = new Date();
      const id = `WIRE-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getTime()).slice(-4)}`;
      const tagsRaw = document.getElementById('input-tags').value.trim();

      state.tweets.unshift({
        id,
        handle: '@whyyoutouzhele',
        author: '李老师不是你老师',
        publishedAt: now.toISOString(),
        category: document.getElementById('input-category').value,
        region: document.getElementById('input-region').value.trim() || '全国',
        priority: document.getElementById('input-priority').value,
        isDemo: false,
        title,
        content,
        tags: tagsRaw ? tagsRaw.split(/[,，\s]+/).filter(Boolean) : ['手动收录'],
        mediaCount: 0,
        metrics: { replies: 0, reposts: 0, likes: 0 },
        sourceUrl: document.getElementById('input-url').value.trim() || 'https://x.com/whyyoutouzhele',
        starred: false,
        note: ''
      });

      state.channel = '全部信号';
      state.selectedId = id;
      saveState();
      els.addForm.reset();
      closeModal();
      renderAll();
      openArticleReader(id);
      showToast(`已收录新文章 ${id}`);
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
      a.download = `kairos-wire-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出 JSON 备份');
    });

    els.importTriggerBtn.addEventListener('click', () => els.importInput.click());

    els.importInput.addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        const arr = Array.isArray(data) ? data : data.tweets;
        if (!Array.isArray(arr)) throw new Error('invalid');

        const existingIds = new Set(state.tweets.map(t => t.id));
        let added = 0;
        arr.forEach((x, idx) => {
          const id = x.id || `IMP-${Date.now()}-${idx}`;
          if (existingIds.has(id)) return;
          state.tweets.unshift({
            id,
            handle: x.handle || '@whyyoutouzhele',
            author: x.author || '李老师不是你老师',
            publishedAt: x.publishedAt || new Date().toISOString(),
            category: x.category || '社会民生',
            region: x.region || '全国',
            priority: x.priority || 'normal',
            isDemo: Boolean(x.isDemo),
            title: x.title || (x.content ? x.content.slice(0, 32) : '未命名推文'),
            content: x.content || '',
            tags: Array.isArray(x.tags) ? x.tags : ['导入归档'],
            mediaCount: Number(x.mediaCount || 0),
            metrics: x.metrics || { replies: 0, reposts: 0, likes: 0 },
            sourceUrl: x.sourceUrl || 'https://x.com/whyyoutouzhele',
            starred: Boolean(x.starred),
            note: x.note || ''
          });
          added += 1;
        });

        saveState();
        renderAll();
        showToast(`导入成功：新增 ${added} 条信号`);
      } catch {
        showToast('JSON 格式解析失败');
      } finally {
        e.target.value = '';
      }
    });

    els.resetDataBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state.tweets = FALLBACK_TWEETS.map(item => ({ ...item, tags: [...item.tags], metrics: { ...item.metrics } }));
      state.channel = '全部信号';
      state.region = '全部地区';
      state.search = '';
      state.selectedId = state.tweets[0]?.id || null;
      els.searchInput.value = '';
      closeArticleReader();
      saveState();
      renderAll();
      showToast('已恢复内置示例数据');
    });

    document.addEventListener('keydown', e => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);
      if (e.key === '/' && !typing && !state.readerOpen) {
        e.preventDefault();
        els.searchInput.focus();
      } else if (e.key === 'Escape') {
        if (els.addModal.classList.contains('open')) {
          closeModal();
        } else if (state.readerOpen) {
          closeArticleReader();
        }
      } else if (!typing && !els.addModal.classList.contains('open')) {
        if (e.key === 'ArrowLeft') stepSelection(-1, state.readerOpen);
        if (e.key === 'ArrowRight') stepSelection(1, state.readerOpen);
      }
    });
  }

  function startClock() {
    const tick = () => {
      els.clock.textContent = new Date().toLocaleString('zh-CN', { hour12: false });
    };
    tick();
    setInterval(tick, 1000);
  }

  async function init() {
    startClock();
    bindEvents();
    await loadInitialTweets();
    renderAll();
  }

  init();
})();
