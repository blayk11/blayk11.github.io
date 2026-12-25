const SUPABASE_URL = 'https://siasaqvjktpclgpqkedt.supabase.co';
const SUPABASE_ANON = 'sb_publishable_WFzg1LsHtHIe_3Wo96LoSg_UkJqsoym';
const STORAGE_BUCKET = 'portfolio';
const ADMIN_EMAILS = ['blayk11@gmail.com', 'c.inmotion.design@gmail.com'];

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

const DEFAULT_PORTFOLIO_CONFIG = {
  heroEyebrow: 'BRAZIL (UTC-3) · US EAST & EUROPE OVERLAP',
  heroHeadline: 'Video, motion &amp; landing pages <span class="accent-text">built to sell.</span>',
  heroSub:
    "I'm <strong>César Nascimento</strong>, founder of InMotion Studio. I craft short-form and long-form video edits, clean motion graphics, and fast landing pages — built for tight pacing, visual polish, and reliable 12h/24h delivery.",
  statusLabel: 'Available',
  metrics: [
    { value: '12H', label: 'Short-form & motion' },
    { value: '24H', label: 'Long-form YouTube' },
    { value: '4–8 / DAY', label: 'Daily Shorts capacity' },
    { value: '14 LIVE', label: 'Landing pages, brands & apps' },
  ],
  services: [
    {
      time: '12H TURNAROUND',
      title: 'Short-Form Video & Motion',
      description: 'Reels, TikToks, and YouTube Shorts edited for any niche — tight hooks, clean captions, custom motion graphics, and sound design delivered in 12 hours.',
      price: 'From $75 / cut',
    },
    {
      time: '24H TURNAROUND',
      title: 'Long-Form YouTube',
      description: 'Full YouTube videos edited for retention, structure, B-roll rhythm, and motion graphics — turned around in 24 hours without endless meetings.',
      price: 'From $280 / video',
    },
    {
      time: 'DESIGN + CODE',
      title: 'Landing Pages & Brand Sites',
      description: 'Fast, responsive marketing pages, visual identity lookbooks, and studio sites designed to make your offer clear and easy to buy.',
      price: 'From $490 · 3–5 days',
    },
    {
      time: 'CUSTOM SCOPE',
      title: 'Web Apps & Interactive Tools',
      description: 'Custom browser tools, dashboards, SaaS interfaces, and interactive utilities engineered from scratch to fit your workflow.',
      price: 'From $950 · Custom scope',
    },
  ],
  contactEmail: 'c.inmotion.design@gmail.com',
  studioIg: '@c.inmotion.studio',
  personalIg: '@blayk11',
  videoSiteUrl: 'https://inmotionstudio.netlify.app/',
  projects: [
    {
      title: 'BARRETO Streetwear',
      category: 'brand',
      tag: 'Brand Identity',
      badge: 'Live Site ↗',
      url: 'https://inmotionbranding.netlify.app/barreto/',
      image: 'assets/shots/barreto_streetwear.png',
      description: 'Complete urban streetwear visual identity and lookbook inspired by 90s and 2000s skate culture.',
    },
    {
      title: 'OrganizePrime',
      category: 'product',
      tag: 'SaaS & Web App',
      badge: 'Live App ↗',
      url: 'https://organizeprime.netlify.app/',
      image: 'assets/shots/organizeprime.png',
      description: 'Business management SaaS platform for sales, inventory, and cash-flow control.',
    },
    {
      title: 'InMotion Studio',
      category: 'brand',
      tag: 'Brand & Studio',
      badge: 'Live Site ↗',
      url: 'https://inmotionstudio.netlify.app/',
      image: 'assets/shots/inmotionstudio.png',
      description: 'Async video editing & motion graphics site built around fast 12h/24h delivery and direct checkout.',
    },
    {
      title: 'PC Master Ranking',
      category: 'product',
      tag: 'Interactive UI',
      badge: 'Live Site ↗',
      url: 'https://setupranking.netlify.app/',
      image: 'assets/shots/setupranking.png',
      description: 'Bold neo-brutalist hardware benchmark podium built for Cinebench and SketchUp scores.',
    },
    {
      title: 'RP Assessoria — 60-Day Program',
      category: 'landing',
      tag: 'Landing Page',
      badge: 'Live Site ↗',
      url: 'https://rpassessoria60dias.vercel.app/',
      image: 'assets/shots/rpassessoria60dias.png',
      description: 'High-contrast fitness campaign landing page engineered for direct lead conversion.',
    },
    {
      title: 'JEMM — JSON Prompt Builder',
      category: 'product',
      tag: 'Web App',
      badge: 'Live Site ↗',
      url: 'https://jemm.netlify.app/',
      image: 'assets/shots/jemm.png',
      description: 'Neo-brutalist web app for crafting structured JSON prompts for AI image workflows.',
    },
    {
      title: 'Gu Ruas Treinador',
      category: 'landing',
      tag: 'Brand & Landing Page',
      badge: 'Live Site ↗',
      url: 'https://inmotionbranding.netlify.app/guruas/',
      image: 'assets/shots/guruas.png',
      description: 'High-impact athletic coaching landing page and custom mascot branding built for direct client signups.',
    },
    {
      title: 'TotalCard Financeira',
      category: 'landing',
      tag: 'Landing Page',
      badge: 'Live Site ↗',
      url: 'https://totalcard.vercel.app/',
      image: 'assets/shots/totalcard.png',
      description: 'Trust-focused credit and financial services landing page designed for fast WhatsApp inquiries.',
    },
    {
      title: 'InMotion DropGuest',
      category: 'product',
      tag: 'Web App',
      badge: 'Live Site ↗',
      url: 'https://inmotiondropguest.vercel.app/',
      image: 'assets/shots/inmotiondropguest.png',
      description: 'Direct peer-to-peer file transfer interface with hand-gesture sending and zero cloud storage.',
    },
    {
      title: 'Nascimento Design',
      category: 'brand',
      tag: 'Brand & Studio',
      badge: 'Live Site ↗',
      url: 'https://nascimentodesign.vercel.app/',
      image: 'assets/shots/nascimentodesign.png',
      description: 'Custom lettering and old-school visual art showcase with dark metallic branding.',
    },
    {
      title: 'NAFIG Studio',
      category: 'brand',
      tag: 'Brand & Studio',
      badge: 'Live Site ↗',
      url: 'https://nafig.vercel.app/',
      image: 'assets/shots/nafigstudio.png',
      description: 'Gallery-grade storefront for custom resin action figures, busts, and limited collectibles.',
    },
    {
      title: 'ArmaCAD',
      category: 'product',
      tag: 'Engineering Tool',
      badge: 'Live Site ↗',
      url: 'https://b11armacad.vercel.app/',
      image: 'assets/shots/b11armacad.png',
      description: 'Browser-based structural engineering tool for steel rebar detailing, summaries, and PDF export.',
    },
    {
      title: 'LeadLeash',
      category: 'product',
      tag: 'SaaS Web App',
      badge: 'Live App ↗',
      url: 'https://leadleash.netlify.app/',
      image: 'assets/shots/leadleash.png',
      description: 'AI-assisted outbound prospecting and lead extraction web app interface.',
    },
    {
      title: 'InMotion Branding',
      category: 'brand',
      tag: 'Brand & Studio',
      badge: 'Live Site ↗',
      url: 'https://inmotionbranding.netlify.app/',
      image: 'assets/shots/inmotionbranding.png',
      description: 'Dark editorial hub presenting visual identity case studies and brand lookbooks.',
    },
  ],
};

let state = structuredClone(DEFAULT_PORTFOLIO_CONFIG);
let mainStudioConfig = null;
let videosDirty = false;

const loginView = document.getElementById('loginView');
const adminView = document.getElementById('adminView');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const loginBtn = document.getElementById('loginBtn');
const feedbackBox = document.getElementById('feedbackBox');
const projectsList = document.getElementById('projectsList');
const projectCount = document.getElementById('projectCount');

function showFeedback(type, text) {
  feedbackBox.className = `feedback ${type}`;
  feedbackBox.textContent = text;
}

function clearFeedback() {
  feedbackBox.className = 'feedback hidden';
  feedbackBox.textContent = '';
}

function isAdminEmail(email) {
  return Boolean(email && ADMIN_EMAILS.includes(email.trim().toLowerCase()));
}

function mergeConfig(saved) {
  const base = structuredClone(DEFAULT_PORTFOLIO_CONFIG);
  if (!saved || typeof saved !== 'object') return base;
  return {
    ...base,
    ...saved,
    metrics: Array.isArray(saved.metrics) && saved.metrics.length === 4 ? saved.metrics : base.metrics,
    services: Array.isArray(saved.services) && saved.services.length === 4 ? saved.services : base.services,
    projects: Array.isArray(saved.projects) && saved.projects.length > 0 ? saved.projects : base.projects,
  };
}

async function loadPortfolioConfig() {
  const { data, error } = await sb
    .from('studio_settings')
    .select('config')
    .eq('id', 'main')
    .maybeSingle();

  if (error) {
    showFeedback('error', `Failed to load from Supabase: ${error.message}`);
    return;
  }

  mainStudioConfig = data?.config && typeof data.config === 'object'
    ? structuredClone(data.config)
    : {
        heroVideoId: 'hrPDWBNylc8',
        heroVideoTag: 'Featured Demo',
        heroVideoTitle: 'Raw Reel vs Edited Reel — Demo Edit',
        heroVideoCaption: 'Raw vs edited talking-head demo — pacing, motion graphics, visual hooks, and sound design.',
        shortsSamples: [],
        longFormEnabled: true,
        longFormSamples: [],
      };

  state = mergeConfig(mainStudioConfig.githubPortfolio);

  if (!Array.isArray(mainStudioConfig.shortsSamples)) mainStudioConfig.shortsSamples = [];
  if (!Array.isArray(mainStudioConfig.longFormSamples) || mainStudioConfig.longFormSamples.length === 0) {
    mainStudioConfig.longFormSamples = mainStudioConfig.longFormVideoId
      ? [{
          id: mainStudioConfig.longFormVideoId,
          title: mainStudioConfig.longFormHeading || 'Long-Form YouTube Sample',
          eyebrow: mainStudioConfig.longFormEyebrow || 'YouTube · 16:9',
          description: mainStudioConfig.longFormDescription || '',
          ctaLabel: mainStudioConfig.longFormCtaLabel || 'Pay $150 — Start 24h Pilot',
        }]
      : [];
  }
  videosDirty = false;
  renderAll();
}

function moveProject(from, to) {
  if (to < 0 || to >= state.projects.length || from === to) return;
  const [moved] = state.projects.splice(from, 1);
  state.projects.splice(to, 0, moved);
  clearFeedback();
  renderProjects();
}

async function uploadScreenshot(file, idx) {
  if (!file) return;
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `github-portfolio/${Date.now()}-${safeName}`;
  showFeedback('success', `Uploading "${file.name}" to Supabase Storage...`);

  const { error: uploadError } = await sb.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, { cacheControl: '3600', upsert: true });

  if (uploadError) {
    showFeedback('error', `Upload failed: ${uploadError.message}`);
    return;
  }

  const { data } = sb.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  if (data?.publicUrl) {
    state.projects[idx].image = data.publicUrl;
    renderProjects();
    showFeedback('success', 'Screenshot uploaded! Click "Save & Publish" to push live.');
  }
}

function renderProjects() {
  projectCount.textContent = String(state.projects.length);
  projectsList.innerHTML = '';

  state.projects.forEach((proj, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';

    const posOptions = state.projects
      .map((_, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${i + 1}</option>`)
      .join('');

    card.innerHTML = `
      <div class="item-top">
        <div class="item-pos">
          <span class="badge-num">#${String(idx + 1).padStart(2, '0')}</span>
          <label style="font-size:0.75rem;color:var(--muted);display:inline-flex;align-items:center;gap:6px;">
            Position:
            <select class="select pos-select" data-action="pos">${posOptions}</select>
          </label>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-icon" data-action="up" ${idx === 0 ? 'disabled' : ''} title="Move up">↑</button>
          <button type="button" class="btn btn-icon" data-action="down" ${idx === state.projects.length - 1 ? 'disabled' : ''} title="Move down">↓</button>
          <button type="button" class="btn btn-icon btn-danger" data-action="delete" title="Remove">✕</button>
        </div>
      </div>

      <div class="item-body">
        <div class="thumb-box">
          <img src="${proj.image || ''}" alt="${(proj.title || '').replace(/"/g, '&quot;')}" />
          <label class="thumb-upload">
            Upload Screenshot
            <input type="file" accept="image/*" data-action="upload" />
          </label>
        </div>

        <div>
          <div class="grid-3">
            <div class="field">
              <label>Title</label>
              <input type="text" class="input" data-field="title" value="${(proj.title || '').replace(/"/g, '&quot;')}" />
            </div>
            <div class="field">
              <label>Category (Filter)</label>
              <select class="select" data-field="category">
                <option value="landing" ${proj.category === 'landing' ? 'selected' : ''}>Landing Pages</option>
                <option value="brand" ${proj.category === 'brand' ? 'selected' : ''}>Brand &amp; Studio</option>
                <option value="product" ${proj.category === 'product' ? 'selected' : ''}>Web Apps &amp; Tools</option>
              </select>
            </div>
            <div class="field">
              <label>Tag (e.g. Brand Identity)</label>
              <input type="text" class="input" data-field="tag" value="${(proj.tag || '').replace(/"/g, '&quot;')}" />
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <label>Live URL</label>
              <input type="url" class="input" data-field="url" value="${(proj.url || '').replace(/"/g, '&quot;')}" />
            </div>
            <div class="field">
              <label>Screenshot URL or path</label>
              <input type="text" class="input" data-field="image" value="${(proj.image || '').replace(/"/g, '&quot;')}" />
            </div>
          </div>

          <div class="field" style="margin-bottom:0;">
            <label>Short Description (1 line)</label>
            <input type="text" class="input" data-field="description" value="${(proj.description || '').replace(/"/g, '&quot;')}" />
          </div>
        </div>
      </div>
    `;

    card.querySelector('[data-action="pos"]').addEventListener('change', (e) => {
      moveProject(idx, Number(e.target.value));
    });
    card.querySelector('[data-action="up"]').addEventListener('click', () => moveProject(idx, idx - 1));
    card.querySelector('[data-action="down"]').addEventListener('click', () => moveProject(idx, idx + 1));
    card.querySelector('[data-action="delete"]').addEventListener('click', () => {
      state.projects.splice(idx, 1);
      clearFeedback();
      renderProjects();
    });
    card.querySelector('[data-action="upload"]').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) uploadScreenshot(file, idx);
    });

    card.querySelectorAll('[data-field]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const key = e.target.dataset.field;
        state.projects[idx][key] = e.target.value;
        if (key === 'image') {
          card.querySelector('.thumb-box img').src = e.target.value;
        }
        clearFeedback();
      });
    });

    projectsList.appendChild(card);
  });
}

function renderHeroAndContact() {
  document.getElementById('heroEyebrow').value = state.heroEyebrow || '';
  document.getElementById('statusLabel').value = state.statusLabel || '';
  document.getElementById('heroHeadline').value = state.heroHeadline || '';
  document.getElementById('heroSub').value = state.heroSub || '';

  const metricsEditor = document.getElementById('metricsEditor');
  metricsEditor.innerHTML = '';
  state.metrics.forEach((m, idx) => {
    const box = document.createElement('div');
    box.className = 'item-card';
    box.style.marginBottom = '0';
    box.innerHTML = `
      <div class="grid-2">
        <div class="field" style="margin-bottom:0;">
          <label>Metric #${idx + 1} (Value)</label>
          <input type="text" class="input" data-m-val="${idx}" value="${(m.value || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Label</label>
          <input type="text" class="input" data-m-lbl="${idx}" value="${(m.label || '').replace(/"/g, '&quot;')}" />
        </div>
      </div>
    `;
    box.querySelector(`[data-m-val="${idx}"]`).addEventListener('input', (e) => {
      state.metrics[idx].value = e.target.value;
      clearFeedback();
    });
    box.querySelector(`[data-m-lbl="${idx}"]`).addEventListener('input', (e) => {
      state.metrics[idx].label = e.target.value;
      clearFeedback();
    });
    metricsEditor.appendChild(box);
  });

  const servicesEditor = document.getElementById('servicesEditor');
  if (servicesEditor) {
    servicesEditor.innerHTML = '';
    state.services.forEach((svc, idx) => {
      const box = document.createElement('div');
      box.className = 'item-card';
      box.style.marginBottom = '0';
      box.innerHTML = `
        <div class="grid-2" style="margin-bottom:10px;">
          <div class="field" style="margin-bottom:0;">
            <label>Card #${idx + 1} Kicker</label>
            <input type="text" class="input" data-s-time="${idx}" value="${(svc.time || '').replace(/"/g, '&quot;')}" />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>Starting Price</label>
            <input type="text" class="input" data-s-price="${idx}" value="${(svc.price || '').replace(/"/g, '&quot;')}" />
          </div>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>Title</label>
          <input type="text" class="input" data-s-title="${idx}" value="${(svc.title || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Description</label>
          <input type="text" class="input" data-s-desc="${idx}" value="${(svc.description || '').replace(/"/g, '&quot;')}" />
        </div>
      `;
      box.querySelector(`[data-s-time="${idx}"]`).addEventListener('input', (e) => {
        state.services[idx].time = e.target.value;
        clearFeedback();
      });
      box.querySelector(`[data-s-price="${idx}"]`).addEventListener('input', (e) => {
        state.services[idx].price = e.target.value;
        clearFeedback();
      });
      box.querySelector(`[data-s-title="${idx}"]`).addEventListener('input', (e) => {
        state.services[idx].title = e.target.value;
        clearFeedback();
      });
      box.querySelector(`[data-s-desc="${idx}"]`).addEventListener('input', (e) => {
        state.services[idx].description = e.target.value;
        clearFeedback();
      });
      servicesEditor.appendChild(box);
    });
  }

  document.getElementById('contactEmail').value = state.contactEmail || '';
  document.getElementById('studioIg').value = state.studioIg || '';
  document.getElementById('personalIg').value = state.personalIg || '';
  document.getElementById('videoSiteUrl').value = state.videoSiteUrl || '';
}

function moveVideoItem(listKey, from, to) {
  const list = mainStudioConfig?.[listKey];
  if (!Array.isArray(list) || to < 0 || to >= list.length || from === to) return;
  const [moved] = list.splice(from, 1);
  list.splice(to, 0, moved);
  videosDirty = true;
  clearFeedback();
  renderVideos();
}

function renderVideos() {
  if (!mainStudioConfig) return;
  document.getElementById('vidHeroId').value = mainStudioConfig.heroVideoId || '';
  document.getElementById('vidHeroTag').value = mainStudioConfig.heroVideoTag || '';
  document.getElementById('vidHeroTitle').value = mainStudioConfig.heroVideoTitle || '';
  document.getElementById('vidHeroCaption').value = mainStudioConfig.heroVideoCaption || '';

  const shorts = mainStudioConfig.shortsSamples || [];
  document.getElementById('shortsAdminCount').textContent = String(shorts.length);
  const shortsWrap = document.getElementById('shortsAdminList');
  shortsWrap.innerHTML = '';

  shorts.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    const posOpts = shorts.map((_, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${i + 1}</option>`).join('');
    card.innerHTML = `
      <div class="item-top">
        <div class="item-pos">
          <span class="badge-num">#${String(idx + 1).padStart(2, '0')}</span>
          <label style="font-size:0.75rem;color:var(--muted);display:inline-flex;align-items:center;gap:6px;">
            Position: <select class="select pos-select" data-act="pos">${posOpts}</select>
          </label>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-icon" data-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="btn btn-icon" data-act="down" ${idx === shorts.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn btn-icon btn-danger" data-act="del">✕</button>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:10px;">
        <div class="field" style="margin-bottom:0;">
          <label>YouTube ID</label>
          <input type="text" class="input" data-f="id" value="${(item.id || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Tag / Pill (blank = ${String(idx + 1).padStart(2, '0')})</label>
          <input type="text" class="input" data-f="tag" placeholder="${String(idx + 1).padStart(2, '0')} or Motion Graphics" value="${(item.tag || '').replace(/"/g, '&quot;')}" />
        </div>
      </div>
      <div class="grid-2">
        <div class="field" style="margin-bottom:0;">
          <label>Title</label>
          <input type="text" class="input" data-f="title" value="${(item.title || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Short Description</label>
          <input type="text" class="input" data-f="meta" value="${(item.meta || '').replace(/"/g, '&quot;')}" />
        </div>
      </div>
    `;
    card.querySelector('[data-act="pos"]').addEventListener('change', (e) => moveVideoItem('shortsSamples', idx, Number(e.target.value)));
    card.querySelector('[data-act="up"]').addEventListener('click', () => moveVideoItem('shortsSamples', idx, idx - 1));
    card.querySelector('[data-act="down"]').addEventListener('click', () => moveVideoItem('shortsSamples', idx, idx + 1));
    card.querySelector('[data-act="del"]').addEventListener('click', () => {
      mainStudioConfig.shortsSamples.splice(idx, 1);
      videosDirty = true;
      renderVideos();
    });
    card.querySelectorAll('[data-f]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        mainStudioConfig.shortsSamples[idx][e.target.dataset.f] = e.target.value;
        videosDirty = true;
        clearFeedback();
      });
    });
    shortsWrap.appendChild(card);
  });

  const longs = mainStudioConfig.longFormSamples || [];
  document.getElementById('longAdminCount').textContent = String(longs.length);
  const longWrap = document.getElementById('longAdminList');
  longWrap.innerHTML = '';

  longs.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'item-card';
    const posOpts = longs.map((_, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${i + 1}</option>`).join('');
    card.innerHTML = `
      <div class="item-top">
        <div class="item-pos">
          <span class="badge-num">#${String(idx + 1).padStart(2, '0')}</span>
          <label style="font-size:0.75rem;color:var(--muted);display:inline-flex;align-items:center;gap:6px;">
            Position: <select class="select pos-select" data-act="pos">${posOpts}</select>
          </label>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn btn-icon" data-act="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="btn btn-icon" data-act="down" ${idx === longs.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn btn-icon btn-danger" data-act="del">✕</button>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom:10px;">
        <div class="field" style="margin-bottom:0;">
          <label>YouTube ID (16:9)</label>
          <input type="text" class="input" data-f="id" value="${(item.id || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Tag / Pill (blank = ${String(idx + 1).padStart(2, '0')})</label>
          <input type="text" class="input" data-f="eyebrow" placeholder="YouTube · 16:9" value="${(item.eyebrow || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>Title</label>
          <input type="text" class="input" data-f="title" value="${(item.title || '').replace(/"/g, '&quot;')}" />
        </div>
      </div>
      <div class="field" style="margin-bottom:0;">
        <label>Description</label>
        <input type="text" class="input" data-f="description" value="${(item.description || '').replace(/"/g, '&quot;')}" />
      </div>
    `;
    card.querySelector('[data-act="pos"]').addEventListener('change', (e) => moveVideoItem('longFormSamples', idx, Number(e.target.value)));
    card.querySelector('[data-act="up"]').addEventListener('click', () => moveVideoItem('longFormSamples', idx, idx - 1));
    card.querySelector('[data-act="down"]').addEventListener('click', () => moveVideoItem('longFormSamples', idx, idx + 1));
    card.querySelector('[data-act="del"]').addEventListener('click', () => {
      mainStudioConfig.longFormSamples.splice(idx, 1);
      videosDirty = true;
      renderVideos();
    });
    card.querySelectorAll('[data-f]').forEach((inp) => {
      inp.addEventListener('input', (e) => {
        mainStudioConfig.longFormSamples[idx][e.target.dataset.f] = e.target.value;
        videosDirty = true;
        clearFeedback();
      });
    });
    longWrap.appendChild(card);
  });
}

function renderAll() {
  renderProjects();
  renderVideos();
  renderHeroAndContact();
}

// Bind simple text inputs
[
  ['heroEyebrow', 'heroEyebrow'],
  ['statusLabel', 'statusLabel'],
  ['heroHeadline', 'heroHeadline'],
  ['heroSub', 'heroSub'],
  ['contactEmail', 'contactEmail'],
  ['studioIg', 'studioIg'],
  ['personalIg', 'personalIg'],
  ['videoSiteUrl', 'videoSiteUrl'],
].forEach(([elId, key]) => {
  document.getElementById(elId).addEventListener('input', (e) => {
    state[key] = e.target.value;
    clearFeedback();
  });
});

// Bind hero video inputs
[
  ['vidHeroId', 'heroVideoId'],
  ['vidHeroTag', 'heroVideoTag'],
  ['vidHeroTitle', 'heroVideoTitle'],
  ['vidHeroCaption', 'heroVideoCaption'],
].forEach(([elId, key]) => {
  document.getElementById(elId).addEventListener('input', (e) => {
    if (!mainStudioConfig) return;
    mainStudioConfig[key] = e.target.value;
    videosDirty = true;
    clearFeedback();
  });
});

document.getElementById('addShortBtn').addEventListener('click', () => {
  if (!mainStudioConfig) return;
  mainStudioConfig.shortsSamples.push({
    id: '',
    tag: 'Motion Graphics',
    title: 'New Short',
    meta: 'Motion graphics · Short-form & UI',
  });
  videosDirty = true;
  renderVideos();
});

document.getElementById('addLongBtn').addEventListener('click', () => {
  if (!mainStudioConfig) return;
  mainStudioConfig.longFormSamples.push({
    id: '',
    eyebrow: 'YouTube · 16:9',
    title: 'New YouTube Edit',
    description: 'Retention pacing, motion graphics, and B-roll rhythm.',
    ctaLabel: mainStudioConfig.longFormCtaLabel || 'Pay $150 — Start 24h Pilot',
  });
  videosDirty = true;
  renderVideos();
});

// Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.tab;
    ['projects', 'videos', 'hero', 'contact'].forEach((id) => {
      document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== target);
    });
  });
});

// Add project
document.getElementById('addProjectBtn').addEventListener('click', () => {
  state.projects.unshift({
    title: 'New Project',
    category: 'landing',
    tag: 'Landing Page',
    badge: 'Live Site ↗',
    url: 'https://',
    image: '',
    description: 'Short one-line description in English.',
  });
  clearFeedback();
  renderProjects();
});

// Reset to default
document.getElementById('resetBtn').addEventListener('click', () => {
  state = structuredClone(DEFAULT_PORTFOLIO_CONFIG);
  renderAll();
  showFeedback('success', 'Defaults restored. Click "Save & Publish" to push live.');
});

// Save to Supabase inside existing id = 'main' row (passes studio_settings RLS)
document.getElementById('saveBtn').addEventListener('click', async () => {
  const saveBtn = document.getElementById('saveBtn');
  saveBtn.disabled = true;
  saveBtn.textContent = 'Saving...';
  clearFeedback();

  try {
    const now = new Date().toISOString();
    const nextConfig = {
      ...(mainStudioConfig || {}),
      githubPortfolio: state,
    };

    const firstLong = nextConfig.longFormSamples?.[0];
    if (firstLong) {
      nextConfig.longFormVideoId = firstLong.id || nextConfig.longFormVideoId;
      nextConfig.longFormHeading = firstLong.title || nextConfig.longFormHeading;
      nextConfig.longFormEyebrow = firstLong.eyebrow || nextConfig.longFormEyebrow;
      nextConfig.longFormDescription = firstLong.description || nextConfig.longFormDescription;
    }

    const { error } = await sb
      .from('studio_settings')
      .update({
        config: nextConfig,
        updated_at: now,
      })
      .eq('id', 'main');

    if (error) throw error;
    mainStudioConfig = nextConfig;
    videosDirty = false;

    showFeedback('success', 'Saved & published live to both sites!');
  } catch (err) {
    showFeedback('error', `Failed to save to Supabase: ${err?.message || err}`);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Save & Publish';
  }
});

// Login & Auth session check
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginBtn.disabled = true;
  loginBtn.textContent = 'Signing in...';
  loginError.classList.add('hidden');

  try {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      loginError.textContent = 'Invalid email or password.';
      loginError.classList.remove('hidden');
      return;
    }
    if (!isAdminEmail(data.user?.email)) {
      await sb.auth.signOut();
      loginError.textContent = 'This email does not have admin access.';
      loginError.classList.remove('hidden');
      return;
    }
    enterAdmin();
  } catch {
    loginError.textContent = 'Failed to connect to Supabase.';
    loginError.classList.remove('hidden');
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = 'Sign In';
  }
});

document.getElementById('logoutBtn').addEventListener('click', async () => {
  await sb.auth.signOut();
  adminView.classList.add('hidden');
  loginView.classList.remove('hidden');
});

async function enterAdmin() {
  loginView.classList.add('hidden');
  adminView.classList.remove('hidden');
  await loadPortfolioConfig();
}

(async () => {
  const { data } = await sb.auth.getSession();
  if (data?.session?.user && isAdminEmail(data.session.user.email)) {
    enterAdmin();
  }
})();
