(() => {
  const STORAGE_KEY = 'kairos_wire_archive_v5';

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
      content: '这是一条包含真实本地 MP4 视频与配图的示例推文归档。\n\n【事件背景】\n早高峰时段多条轨道交通换乘站发布大客流预警，部分站外采取分批限流措施。现场投稿者拍摄并上传了站外排队视频，排队时间约 15–25 分钟。\n\n【视频归档说明】\n李老师的推文中大量包含网友投稿的现场短视频。真实采集时，本地下载脚本（如 yt-dlp）会将原视频保存到 ./media/ 目录并写入 JSON；点开文章即可直接离线播放，不怕原帖被删或链接失效。',
      tags: ['公共交通', '城市运行', '含视频投稿'],
      media: [
        { type: 'video', url: './media/demo-subway.mp4', poster: './media/subway-scene.jpg', duration: '00:04', caption: '地铁站外早高峰限流排队实拍视频（H.264 MP4 示例）' },
        { type: 'image', url: './media/subway-scene.jpg', caption: '站外排队现场画面' }
      ],
      metrics: { replies: 412, reposts: 1280, likes: 5840 },
      sourceUrl: 'https://x.com/whyyoutouzhele',
      starred: true,
      note: '示例批注：含现场短视频与截图，可通过左侧「▶ 含视频推文」快速筛选。'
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
      media: [
        { type: 'image', url: './media/campus-notice.jpg', caption: '宿舍楼道公告栏现场照片' }
      ],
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
      content: '示例长文内容：演示包含视频访谈的行业观察归档。\n\n【一线反馈整理】\n多名配送员在社交平台发布视频与近期单价明细，午高峰短途单补贴有所回落，而恶劣天气补贴触发门槛提高。\n\n【本地测试视频播放】\n你可以点击左侧「+ 录入新推文」，在表单底部直接选择电脑里的任意 .mp4 / .mov 本地视频文件，立即测试自己视频在文章页中的播放效果。',
      tags: ['灵活用工', '平台经济', '含视频投稿'],
      media: [
        { type: 'video', url: './media/demo-riders.mp4', poster: './media/riders-scene.jpg', duration: '00:04', caption: '夜间路口外卖骑手聚集反馈片段（H.264 MP4 示例）' }
      ],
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
      media: [],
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
      content: '示例长文内容：展示视频 + 图片混合推文归档。\n\n【现场投稿汇总】\n寒潮过境期间，多位网友上传了现场视频与通知照片。\n\n【自动归档建议】\n因为 X 原视频链接带有效期且可能因原帖删除失效，后续接入采集脚本时建议把视频直接下载到本地硬盘的 media/ 文件夹，本前端会直接读取本地路径播放。',
      tags: ['民生保障', '极端天气', '含视频投稿'],
      media: [
        { type: 'video', url: './media/demo-subway.mp4', poster: './media/subway-scene.jpg', duration: '00:04', caption: '现场实拍回传片段（示例 MP4）' },
        { type: 'image', url: './media/riders-scene.jpg', caption: '晚间现场环境配图' }
      ],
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
      content: '示例长文内容：展示纯文本归档条目。\n\n【技术方案摘录】\n社区开发者对比了几种轻量级信息归档方式：yt-dlp 音视频抓取 + 静态 JSON 快照、RSSHub 自托管订阅、以及 SQLite 全文索引方案。\n\n【当前架构】\n本站点目前采用纯静态前端 + LocalStorage 本地持久化设计，在 MacBook / Windows 本地无需任何复杂配置即可直接打开浏览。',
      tags: ['信息归档', '开源工具', '数据备份'],
      media: [],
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
    sortBy: 'newest',
    pendingBlobMediaUrl: ''
  };

  const els = {
    clock: document.getElementById('telemetry-clock'),
    activeChannelLabel: document.getElementById('active-channel-label'),
    channelList: document.getElementById('channel-list'),
    telTotal: document.getElementById('tel-total'),
    telHigh: document.getElementById('tel-high'),
    telVideo: document.getElementById('tel-video'),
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
    mediaTypeInput: document.getElementById('input-media-type'),
    mediaFileInput: document.getElementById('input-media-file'),
    mediaUrlInput: document.getElementById('input-media-url'),
    exportBtn: document.getElementById('export-json-btn'),
    importInput: document.getElementById('import-json-input'),
    importTriggerBtn: document.getElementById('import-json-btn'),
    resetDataBtn: document.getElementById('reset-data-btn'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  let activeDemoLoops = [];

  function stopDemoLoops() {
    activeDemoLoops.forEach(stop => stop());
    activeDemoLoops = [];
  }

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

  function parseDurationSec(dur) {
    if (!dur || typeof dur !== 'string') return 30;
    const parts = dur.split(':').map(Number);
    if (parts.length === 2 && !parts.some(Number.isNaN)) return Math.max(5, parts[0] * 60 + parts[1]);
    return 30;
  }

  function fmtSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getMedia(item) {
    if (Array.isArray(item.media)) return item.media;
    const count = Number(item.mediaCount || 0);
    return Array.from({ length: count }, (_, i) => ({
      type: 'image',
      url: `demo://legacy-${i + 1}`,
      caption: `归档媒体附件 #${i + 1}`
    }));
  }

  function hasVideo(item) {
    return getMedia(item).some(m => m.type === 'video');
  }

  function getVideoBadgeHtml(item) {
    const videos = getMedia(item).filter(m => m.type === 'video');
    if (!videos.length) return '';
    const dur = videos[0].duration ? ` ${esc(videos[0].duration)}` : '';
    return `<span class="video-badge">▶ VIDEO${dur}</span>`;
  }

  function saveState() {
    try {
      const serializable = state.tweets.map(t => ({
        ...t,
        media: getMedia(t).map(m => ({ ...m }))
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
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
      media: item.media.map(m => ({ ...m })),
      metrics: { ...item.metrics }
    }));
    saveState();
  }

  function getFilteredTweets() {
    const q = state.search.trim().toLowerCase();
    const list = state.tweets.filter(t => {
      if (state.channel === '__STARRED__') {
        if (!t.starred) return false;
      } else if (state.channel === '__VIDEO__') {
        if (!hasVideo(t)) return false;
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
    const mediaLines = getMedia(item).map((m, i) => `- 附件 ${i + 1} (${m.type}): ${m.caption || ''} ${m.url}`);
    const md = [
      `### ${item.title}`,
      `- **来源**：${item.author || '李老师不是你老师'} (${item.handle || '@whyyoutouzhele'})`,
      `- **时间**：${fmtDate(item.publishedAt)}`,
      `- **频道 / 地区**：${item.category} / ${item.region || '未分区'}`,
      `- **标签**：${(item.tags || []).map(t => `#${t}`).join(' ')}`,
      `- **原链**：${item.sourceUrl || 'https://x.com/whyyoutouzhele'}`,
      ...mediaLines,
      '',
      item.content,
      item.note ? `\n> 批注：${item.note}` : ''
    ].join('\n');

    navigator.clipboard.writeText(md).then(
      () => showToast('已复制 Markdown 归档'),
      () => showToast('剪贴板受限，请手动复制')
    );
  }

  function initDemoPlayers(container, item) {
    stopDemoLoops();
    const players = container.querySelectorAll('[data-demo-player]');
    players.forEach((box, idx) => {
      const canvas = box.querySelector('canvas');
      const overlayBtn = box.querySelector('.demo-overlay-btn');
      const playBtn = box.querySelector('.demo-play-btn');
      const scrubber = box.querySelector('.demo-scrubber');
      const timeLabel = box.querySelector('.demo-timecode');
      const durationSec = parseDurationSec(box.dataset.duration || '00:32');

      let playing = false;
      let elapsed = 0;
      let lastTs = 0;
      let rafId = null;

      const ctx = canvas.getContext('2d');

      function drawFrame() {
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = '#05070c';
        ctx.fillRect(0, 0, w, h);

        // Subtle telemetry scan grid
        ctx.strokeStyle = 'rgba(0, 255, 157, 0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 48) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += 36) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Animated audio/signal waveform
        ctx.strokeStyle = playing ? '#00ff9d' : '#ffb800';
        ctx.lineWidth = 2;
        ctx.beginPath();
        const phase = elapsed * 4.5 + idx * 1.7;
        for (let x = 24; x < w - 24; x += 6) {
          const amp = playing ? (18 + Math.sin(x * 0.03 + phase) * 22) : 6;
          const y = h * 0.56 + Math.sin(x * 0.055 + phase) * amp * Math.cos(x * 0.015);
          if (x === 24) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // HUD corner reticles
        ctx.strokeStyle = '#ff3b1f';
        ctx.lineWidth = 2;
        const m = 14;
        const len = 18;
        ctx.beginPath();
        ctx.moveTo(m, m + len); ctx.lineTo(m, m); ctx.lineTo(m + len, m);
        ctx.moveTo(w - m - len, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + len);
        ctx.moveTo(m, h - m - len); ctx.lineTo(m, h - m); ctx.lineTo(m + len, h - m);
        ctx.moveTo(w - m - len, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - len);
        ctx.stroke();

        // HUD text
        ctx.fillStyle = playing ? '#00ff9d' : '#ffb800';
        ctx.font = 'bold 13px monospace';
        ctx.fillText(playing ? '● PLAYBACK // DEMO STREAM' : '❚❚ PAUSED // DEMO STREAM', 26, 36);

        ctx.fillStyle = '#f3efe6';
        ctx.font = '13px monospace';
        ctx.fillText(`${item.id} · CLIP_0${idx + 1}.MP4`, 26, 58);

        ctx.fillStyle = '#9fb0c4';
        ctx.font = '12px sans-serif';
        ctx.fillText('真实接入后：本地采集脚本下载 MP4 至 ./media/，此处直接调用原生播放器硬解播放', 26, h - 24);
      }

      function syncUi() {
        scrubber.value = String((elapsed / durationSec) * 100);
        timeLabel.textContent = `${fmtSeconds(elapsed)} / ${fmtSeconds(durationSec)}`;
        playBtn.textContent = playing ? '❚❚ 暂停' : '▶ 播放';
        overlayBtn.classList.toggle('hidden', playing);
        drawFrame();
      }

      function loop(ts) {
        if (!playing) return;
        if (!lastTs) lastTs = ts;
        const dt = (ts - lastTs) / 1000;
        lastTs = ts;
        elapsed += dt;
        if (elapsed >= durationSec) {
          elapsed = 0;
          playing = false;
          syncUi();
          return;
        }
        syncUi();
        rafId = requestAnimationFrame(loop);
      }

      function togglePlay() {
        playing = !playing;
        lastTs = 0;
        if (playing) {
          rafId = requestAnimationFrame(loop);
        } else if (rafId) {
          cancelAnimationFrame(rafId);
        }
        syncUi();
      }

      box.querySelector('.demo-viewport').addEventListener('click', togglePlay);
      playBtn.addEventListener('click', togglePlay);
      scrubber.addEventListener('input', e => {
        elapsed = (Number(e.target.value) / 100) * durationSec;
        syncUi();
      });

      syncUi();
      activeDemoLoops.push(() => {
        playing = false;
        if (rafId) cancelAnimationFrame(rafId);
      });
    });
  }

  function renderReaderMediaHtml(item) {
    const media = getMedia(item);
    if (!media.length) return '';

    const videos = media.filter(m => m.type === 'video');
    const images = media.filter(m => m.type !== 'video');

    const videosHtml = videos.length
      ? `<div class="video-theater">${videos.map((v, i) => {
          const isDemoStream = String(v.url || '').startsWith('demo://');
          if (isDemoStream) {
            return `
              <div class="video-card" data-demo-player data-duration="${esc(v.duration || '00:32')}">
                <div class="video-card-head">
                  <span><strong>▶ VIDEO_0${i + 1}</strong> · ${esc(v.duration || '00:32')} · DEMO STREAM</span>
                  <span>本地接入后自动播放 ./media/*.mp4</span>
                </div>
                <div class="demo-player">
                  <div class="demo-viewport" title="点击播放/暂停示例视频">
                    <canvas class="demo-canvas" width="760" height="360"></canvas>
                    <button type="button" class="demo-overlay-btn" aria-label="播放示例视频">▶</button>
                  </div>
                  <div class="demo-controls">
                    <button type="button" class="demo-play-btn">▶ 播放</button>
                    <input type="range" class="demo-scrubber" min="0" max="100" value="0" aria-label="播放进度" />
                    <span class="demo-timecode">00:00 / ${esc(v.duration || '00:32')}</span>
                  </div>
                </div>
                <div class="video-caption">
                  <span>${esc(v.caption || '推文附带视频')}</span>
                  <span style="font-family:var(--font-mono); font-size:11.5px; color:var(--ink-muted);">可用左侧「+ 录入新推文」选本地 MP4 实测</span>
                </div>
              </div>
            `;
          }

          const posterAttr = v.poster ? `poster="${esc(v.poster)}"` : '';
          return `
            <div class="video-card">
              <div class="video-card-head">
                <span><strong>▶ VIDEO_0${i + 1}</strong> · LOCAL / DIRECT MP4 STREAM</span>
                <span>${esc(v.duration || 'HTML5 VIDEO')}</span>
              </div>
              <video class="native-video" controls loop playsinline preload="metadata" ${posterAttr} src="${esc(v.url)}"></video>
              <div class="video-caption">
                <span>${esc(v.caption || '推文视频附件')}</span>
                <a class="stage-link" href="${esc(v.url)}" download style="margin-left:0;">↓ 下载视频文件</a>
              </div>
            </div>
          `;
        }).join('')}</div>`
      : '';

    const imagesHtml = images.length
      ? `<div class="reader-media-grid">${images.map((img, i) => {
          const isDemoImg = String(img.url || '').startsWith('demo://');
          if (isDemoImg) {
            return `
              <div class="reader-media-slot">
                <strong>ARCHIVE_IMG_${String(i + 1).padStart(2, '0')}</strong>
                <span>${esc(img.caption || '推文配图快照（接入采集脚本后直接显示原图）')}</span>
              </div>
            `;
          }
          return `
            <div class="reader-media-slot">
              <img class="reader-media-img" src="${esc(img.url)}" alt="${esc(img.caption || '推文配图')}" loading="lazy" />
              <span>${esc(img.caption || `配图 #${i + 1}`)}</span>
            </div>
          `;
        }).join('')}</div>`
      : '';

    return videosHtml + imagesHtml;
  }

  function openArticleReader(id) {
    if (id) state.selectedId = id;
    state.readerOpen = true;
    document.body.style.overflow = 'hidden';
    renderStageAndWire();
    renderArticleReader();
  }

  function closeArticleReader() {
    stopDemoLoops();
    state.readerOpen = false;
    document.body.style.overflow = '';
    els.articleReader.classList.remove('open');
  }

  function renderArticleReader() {
    if (!state.readerOpen) {
      stopDemoLoops();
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

    els.readerShell.innerHTML = `
      <div class="reader-topbar">
        <div class="reader-nav-group">
          <button type="button" class="btn" id="reader-back-btn">← 返回列表</button>
          <span class="reader-id-badge">DISPATCH // ${esc(item.id)}</span>
          ${getVideoBadgeHtml(item)}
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

        ${renderReaderMediaHtml(item)}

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

    initDemoPlayers(els.readerShell, item);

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
    const videos = state.tweets.filter(t => hasVideo(t)).length;
    const starred = state.tweets.filter(t => t.starred).length;

    els.telTotal.textContent = String(total).padStart(2, '0');
    els.telHigh.textContent = String(high).padStart(2, '0');
    els.telVideo.textContent = String(videos).padStart(2, '0');
    els.telStarred.textContent = String(starred).padStart(2, '0');

    const categories = Array.from(new Set(state.tweets.map(t => t.category)));
    const items = [
      { key: '全部信号', label: '全部信号', count: total, cls: '' },
      { key: '__VIDEO__', label: '▶ 含视频推文', count: videos, cls: 'video-channel' },
      { key: '__STARRED__', label: '★ 星标收藏', count: starred, cls: 'star-channel' },
      ...categories.map(cat => ({
        key: cat,
        label: cat,
        count: state.tweets.filter(t => t.category === cat).length,
        cls: ''
      }))
    ];

    if (!items.some(i => i.key === state.channel)) {
      state.channel = '全部信号';
    }

    els.channelList.innerHTML = items.map(item => `
      <button
        type="button"
        class="channel-btn ${item.cls} ${state.channel === item.key ? 'active' : ''}"
        data-channel="${esc(item.key)}"
      >
        <span>${esc(item.label)}</span>
        <span class="channel-count">${String(item.count).padStart(2, '0')}</span>
      </button>
    `).join('');

    const channelDisplay =
      state.channel === '__STARRED__' ? '★ 星标收藏' :
      state.channel === '__VIDEO__' ? '▶ 含视频推文' : state.channel;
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
    const mediaList = getMedia(item);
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
            ${getVideoBadgeHtml(item)}
            <span>${esc(item.id)}</span>
            <span>${esc(fmtDate(item.publishedAt))}</span>
            ${mediaList.length ? `<span>MEDIA ×${mediaList.length}</span>` : ''}
          </div>

          <h2 class="stage-headline" id="stage-open-headline" title="点击点开阅读全文与播放视频">${esc(item.title)}</h2>
          <p class="stage-body">${esc(item.content)}</p>

          <div class="stage-tags">
            ${(item.tags || []).map(tag => `<span class="wire-tag">#${esc(tag)}</span>`).join('')}
          </div>

          <div class="stage-toolbar">
            <button type="button" class="btn btn-akira" id="stage-open-reader-btn">${hasVideo(item) ? '▶ 点开看全文与视频' : '点开阅读全文 ↗'}</button>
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
          <div class="row-headline">${getVideoBadgeHtml(t)} ${esc(t.title)}</div>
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
    state.pendingBlobMediaUrl = '';
    els.mediaFileInput.value = '';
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

    els.mediaFileInput.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      state.pendingBlobMediaUrl = URL.createObjectURL(file);
      if (file.type.startsWith('video/')) {
        els.mediaTypeInput.value = 'video';
      } else if (file.type.startsWith('image/')) {
        els.mediaTypeInput.value = 'image';
      }
      els.mediaUrlInput.value = `./media/${file.name}`;
      showToast(`已载入本地文件：${file.name}（当前会话可直接播放）`);
    });

    els.addForm.addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('input-title').value.trim();
      const content = document.getElementById('input-content').value.trim();
      if (!title || !content) return;

      const now = new Date();
      const id = `WIRE-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getTime()).slice(-4)}`;
      const tagsRaw = document.getElementById('input-tags').value.trim();

      const mediaType = els.mediaTypeInput.value;
      const typedMediaUrl = els.mediaUrlInput.value.trim();
      const resolvedUrl = state.pendingBlobMediaUrl || typedMediaUrl;
      const media = [];
      if (mediaType !== 'none' && resolvedUrl) {
        media.push({
          type: mediaType,
          url: resolvedUrl,
          duration: mediaType === 'video' ? 'LOCAL' : undefined,
          caption: state.pendingBlobMediaUrl ? `本地测试媒体（${typedMediaUrl}）` : typedMediaUrl
        });
      }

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
        tags: tagsRaw ? tagsRaw.split(/[,，\s]+/).filter(Boolean) : (mediaType === 'video' ? ['手动收录', '含视频'] : ['手动收录']),
        media,
        metrics: { replies: 0, reposts: 0, likes: 0 },
        sourceUrl: document.getElementById('input-url').value.trim() || 'https://x.com/whyyoutouzhele',
        starred: false,
        note: ''
      });

      state.channel = '全部信号';
      state.selectedId = id;
      state.pendingBlobMediaUrl = '';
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
            media: Array.isArray(x.media) ? x.media : [],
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
      state.tweets = FALLBACK_TWEETS.map(item => ({
        ...item,
        tags: [...item.tags],
        media: item.media.map(m => ({ ...m })),
        metrics: { ...item.metrics }
      }));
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
