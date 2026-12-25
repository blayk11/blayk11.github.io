// Category filter for the web portfolio grid (supports dynamically rendered cards)
const filterBtns = document.querySelectorAll('.filter-btn');
let activeWorkFilter = 'all';

function applyWorkFilter() {
  document.querySelectorAll('.work-card').forEach((card) => {
    const match = activeWorkFilter === 'all' || card.dataset.category === activeWorkFilter;
    card.classList.toggle('is-hidden', !match);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    activeWorkFilter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    applyWorkFilter();
  });
});

// Lightweight YouTube lightbox modal (event delegation supports dynamically synced cards)
const modal = document.getElementById('videoModal');
const modalTitle = document.getElementById('modalTitle');
const modalVideoWrap = document.getElementById('modalVideoWrap');

function openVideo(id, title) {
  if (!id) return;
  modalTitle.textContent = title || 'Video Preview';
  modalVideoWrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="${(title || 'Video Preview').replace(/"/g, '&quot;')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeVideo() {
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  modalVideoWrap.innerHTML = '';
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const card = e.target.closest('.video-card');
  if (card && card.dataset.videoId) {
    openVideo(card.dataset.videoId, card.dataset.videoTitle);
  }
});

document.querySelectorAll('[data-close-modal]').forEach((el) => {
  el.addEventListener('click', closeVideo);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) {
    closeVideo();
  }
});

// Shorts & Long-Form carousel navigation (desktop arrows + native touch swipe on mobile)
function bindCarousel(trackEl, prevBtn, nextBtn, cardSelector) {
  if (!trackEl || !prevBtn || !nextBtn) return () => {};
  const update = () => {
    const maxScroll = trackEl.scrollWidth - trackEl.clientWidth;
    prevBtn.disabled = trackEl.scrollLeft <= 4;
    nextBtn.disabled = maxScroll - trackEl.scrollLeft <= 4;
  };
  trackEl.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);

  const scrollByCard = (dir) => {
    const firstCard = trackEl.querySelector(cardSelector);
    const step = firstCard ? firstCard.offsetWidth + 20 : trackEl.clientWidth;
    trackEl.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  prevBtn.addEventListener('click', () => scrollByCard(-1));
  nextBtn.addEventListener('click', () => scrollByCard(1));
  update();
  return update;
}

const shortsTrack = document.getElementById('shortsTrack');
const shortsControls = document.getElementById('shortsControls');
const updateShortsButtons = bindCarousel(
  shortsTrack,
  document.getElementById('shortsPrev'),
  document.getElementById('shortsNext'),
  '.short-card'
);

const longFormTrack = document.getElementById('longFormTrack');
const longFormControls = document.getElementById('longFormControls');
const updateLongFormButtons = bindCarousel(
  longFormTrack,
  document.getElementById('longFormPrev'),
  document.getElementById('longFormNext'),
  '.longform-card'
);

// Thumbnail fallback chain for YouTube IDs (maxres -> sd -> hq)
function attachThumbFallback(img, videoId) {
  const stages = [
    `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
  ];
  let stage = 0;
  img.src = stages[0];
  img.onerror = () => {
    stage += 1;
    if (stage < stages.length) {
      img.src = stages[stage];
    }
  };
}

// Live read-only mirror of InMotion Studio video config from Supabase
const INMOTION_SUPABASE_URL = 'https://siasaqvjktpclgpqkedt.supabase.co';
const INMOTION_SUPABASE_ANON = 'sb_publishable_WFzg1LsHtHIe_3Wo96LoSg_UkJqsoym';

async function syncInMotionVideos() {
  try {
    const res = await fetch(
      `${INMOTION_SUPABASE_URL}/rest/v1/studio_settings?select=config&id=eq.main`,
      {
        headers: {
          apikey: INMOTION_SUPABASE_ANON,
          Authorization: `Bearer ${INMOTION_SUPABASE_ANON}`,
        },
      }
    );
    if (!res.ok) return;
    const rows = await res.json();
    const cfg = rows?.[0]?.config;
    if (!cfg || typeof cfg !== 'object') return;

    if (cfg.githubPortfolio && typeof cfg.githubPortfolio === 'object') {
      applyPortfolioCmsConfig(cfg.githubPortfolio);
    }

    // 1. Hero Featured Video
    if (cfg.heroVideoId) {
      const heroCard = document.getElementById('heroDemoCard');
      const heroTitle = document.getElementById('heroDemoTitle');
      const heroCaption = document.getElementById('heroDemoCaption');
      const heroPill = heroCard?.querySelector('.video-pill');
      const heroImg = heroCard?.querySelector('img');
      if (heroCard) {
        heroCard.dataset.videoId = cfg.heroVideoId;
        heroCard.dataset.videoTitle = cfg.heroVideoTitle || 'Featured Demo';
      }
      if (heroPill) {
        heroPill.textContent = (cfg.heroVideoTag && cfg.heroVideoTag.trim())
          ? cfg.heroVideoTag.trim()
          : 'Featured Demo';
      }
      if (heroTitle && cfg.heroVideoTitle) heroTitle.textContent = cfg.heroVideoTitle;
      if (heroCaption && cfg.heroVideoCaption) heroCaption.textContent = cfg.heroVideoCaption;
      if (heroImg) attachThumbFallback(heroImg, cfg.heroVideoId);
    }

    // 2. Shorts Samples (in exact Admin order)
    if (Array.isArray(cfg.shortsSamples) && cfg.shortsSamples.length > 0 && shortsTrack) {
      const validShorts = cfg.shortsSamples.filter((s) => s && s.id && s.id.trim());
      if (validShorts.length > 0) {
        shortsTrack.innerHTML = '';
        validShorts.forEach((sample, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'video-card short-card';
          btn.dataset.videoId = sample.id.trim();
          btn.dataset.videoTitle = sample.title || `Short ${idx + 1}`;

          const thumb = document.createElement('div');
          thumb.className = 'video-thumb video-thumb-vertical';

          const img = document.createElement('img');
          img.alt = sample.title || `Short ${idx + 1}`;
          img.loading = 'lazy';
          attachThumbFallback(img, sample.id.trim());

          const pill = document.createElement('span');
          pill.className = 'video-pill';
          pill.textContent = (sample.tag && sample.tag.trim()) ? sample.tag.trim() : String(idx + 1).padStart(2, '0');

          const play = document.createElement('span');
          play.className = 'play-btn';
          play.setAttribute('aria-hidden', 'true');
          play.textContent = '▶';

          thumb.append(img, pill, play);

          const meta = document.createElement('div');
          meta.className = 'video-meta';
          const h3 = document.createElement('h3');
          h3.textContent = sample.title || 'Untitled Cut';
          const p = document.createElement('p');
          p.textContent = sample.meta || 'Short-form edit';
          meta.append(h3, p);

          btn.append(thumb, meta);
          shortsTrack.appendChild(btn);
        });

        const countEl = document.getElementById('shortsCount');
        if (countEl) {
          countEl.textContent = `${String(validShorts.length).padStart(2, '0')} cuts · synced live with InMotion Studio`;
        }
        if (shortsControls) {
          shortsControls.hidden = validShorts.length <= 3;
        }
        updateShortsButtons();
      }
    }

    // 3. Long-Form YouTube Samples (supports array longFormSamples + legacy single longFormVideoId)
    const longSection = document.getElementById('longFormSection');
    if (longSection && longFormTrack) {
      const rawLongList =
        Array.isArray(cfg.longFormSamples) && cfg.longFormSamples.length > 0
          ? cfg.longFormSamples
          : cfg.longFormVideoId
            ? [
                {
                  id: cfg.longFormVideoId,
                  title: cfg.longFormHeading || 'Long-Form YouTube Sample',
                  eyebrow: cfg.longFormEyebrow || 'YouTube · 16:9',
                  description: cfg.longFormDescription || '',
                },
              ]
            : [];

      const validLong = rawLongList.filter((item) => item && item.id && item.id.trim());

      if (cfg.longFormEnabled === false || validLong.length === 0) {
        longSection.hidden = true;
      } else {
        longSection.hidden = false;
        longFormTrack.innerHTML = '';

        validLong.forEach((item, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'video-card video-longform longform-card';
          btn.dataset.videoId = item.id.trim();
          btn.dataset.videoTitle = item.title || `YouTube Edit ${idx + 1}`;

          const thumb = document.createElement('div');
          thumb.className = 'video-thumb video-thumb-wide';

          const img = document.createElement('img');
          img.alt = item.title || `YouTube Edit ${idx + 1}`;
          img.loading = 'lazy';
          attachThumbFallback(img, item.id.trim());

          const pill = document.createElement('span');
          pill.className = 'video-pill';
          pill.textContent = (item.eyebrow && item.eyebrow.trim())
            ? item.eyebrow.trim()
            : String(idx + 1).padStart(2, '0');

          const play = document.createElement('span');
          play.className = 'play-btn';
          play.setAttribute('aria-hidden', 'true');
          play.textContent = '▶';

          thumb.append(img, pill, play);

          const meta = document.createElement('div');
          meta.className = 'video-meta';

          const kicker = document.createElement('span');
          kicker.className = 'video-kicker';
          kicker.textContent = `LONG-FORM YOUTUBE · ${String(idx + 1).padStart(2, '0')}`;

          const h3 = document.createElement('h3');
          h3.textContent = item.title || 'Long-Form YouTube Edit';

          const p = document.createElement('p');
          p.textContent = item.description || '';

          meta.append(kicker, h3, p);
          btn.append(thumb, meta);
          longFormTrack.appendChild(btn);
        });

        const longCountEl = document.getElementById('longFormCount');
        if (longCountEl) {
          const label = validLong.length === 1 ? 'video' : 'videos';
          longCountEl.textContent = `${String(validLong.length).padStart(2, '0')} ${label} · synced live with InMotion Studio`;
        }
        if (longFormControls) {
          longFormControls.hidden = validLong.length <= 1;
        }
        updateLongFormButtons();
      }
    }

    // 4. Dynamic Channels Strip (auto-dedupes unique YouTube channels across all featured videos)
    const allVideoIds = [
      cfg.heroVideoId,
      ...(Array.isArray(cfg.shortsSamples) ? cfg.shortsSamples.map((s) => s?.id) : []),
      ...(Array.isArray(cfg.longFormSamples) ? cfg.longFormSamples.map((l) => l?.id) : [cfg.longFormVideoId]),
    ]
      .filter((id) => typeof id === 'string' && id.trim().length > 0)
      .map((id) => id.trim());

    const uniqueVideoIds = [...new Set(allVideoIds)];
    if (uniqueVideoIds.length > 0) {
      syncDynamicChannels(uniqueVideoIds);
    }
  } catch {
    // Keep instant static fallback if network/Supabase is unreachable
  }
}

async function syncDynamicChannels(videoIds) {
  const wrap = document.getElementById('channelsWrap');
  const track = document.getElementById('channelsTrack');
  if (!wrap || !track) return;

  const results = await Promise.allSettled(
    videoIds.map((id) =>
      fetch(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(id)}&format=json`)
        .then((r) => (r.ok ? r.json() : null))
    )
  );

  const channelMap = new Map();
  results.forEach((res) => {
    if (res.status !== 'fulfilled' || !res.value || !res.value.author_url) return;
    const url = res.value.author_url.replace(/\/+$/, '');
    const key = url.toLowerCase();
    const existing = channelMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      channelMap.set(key, {
        name: res.value.author_name || 'YouTube Channel',
        url,
        count: 1,
      });
    }
  });

  if (channelMap.size === 0) return;

  const isPt = document.documentElement.lang === 'pt-BR';
  const cardsData = [];

  channelMap.forEach((ch) => {
    const lowerUrl = ch.url.toLowerCase();
    const handle = ch.url.replace(/^https?:\/\/(www\.)?/, '');
    const cutsText =
      ch.count === 1
        ? (isPt ? '1 vídeo no portfólio' : '1 featured cut')
        : (isPt ? `${ch.count} vídeos no portfólio` : `${ch.count} featured cuts`);

    if (lowerUrl.includes('@b11recaps')) {
      cardsData.push({
        badge: isPt ? `CANAL PRÓPRIO · ${cutsText.toUpperCase()}` : `OWN CHANNEL · ${cutsText.toUpperCase()}`,
        title: ch.name,
        desc: isPt
          ? 'Canal de YouTube Shorts em inglês criado para testar ganchos, ritmo visual e publicação diária em alto volume.'
          : 'English-language YouTube Shorts channel built to test hooks, visual pacing, and high-volume daily publishing.',
        href: ch.url,
        linkLabel: `${handle} ↗`,
        accent: false,
      });
    } else if (lowerUrl.includes('@nsouti')) {
      cardsData.push({
        badge: isPt ? `CANAL PRÓPRIO · ${cutsText.toUpperCase()}` : `OWN CHANNEL · ${cutsText.toUpperCase()}`,
        title: ch.name,
        desc: isPt
          ? 'Canal de tecnologia e IA em português focado em workflows práticos, ferramentas criativas e automações.'
          : 'Tech and AI channel in Portuguese focused on practical workflows, creative tools, and automation experiments.',
        href: ch.url,
        linkLabel: `${handle} ↗`,
        accent: false,
      });
    } else {
      cardsData.push({
        badge: isPt ? `CANAL EDITADO · ${cutsText.toUpperCase()}` : `FEATURED CHANNEL · ${cutsText.toUpperCase()}`,
        title: ch.name,
        desc: isPt
          ? `Edição e ritmo visual produzidos para ${ch.name} (${cutsText}).`
          : `Editing and visual pacing produced for ${ch.name} (${cutsText}).`,
        href: ch.url,
        linkLabel: `${handle} ↗`,
        accent: false,
      });
    }
  });

  // Always include InMotion Studio card
  cardsData.push({
    badge: isPt ? 'VÍDEO & MOTION GRAPHICS' : 'VIDEO & MOTION EDITING',
    title: 'InMotion Studio',
    desc: isPt
      ? 'Site dedicado à edição de vídeo e motion graphics assíncrona — envie o bruto e receba pronto em 12h ou 24h.'
      : 'Dedicated async video editing and motion graphics site — drop raw clips and get finished cuts back in 12h or 24h.',
    href: 'https://inmotionstudio.netlify.app/',
    linkLabel: isPt ? 'Acessar inmotionstudio.netlify.app ↗' : 'Visit inmotionstudio.netlify.app ↗',
    accent: true,
  });

  const buildCardEl = (item) => {
    const card = document.createElement('div');
    card.className = item.accent ? 'channel-card channel-card-accent' : 'channel-card';

    const head = document.createElement('div');
    head.className = 'channel-head';
    const badge = document.createElement('span');
    badge.className = 'channel-badge';
    badge.textContent = item.badge;
    const h3 = document.createElement('h3');
    h3.textContent = item.title;
    head.append(badge, h3);

    const p = document.createElement('p');
    p.textContent = item.desc;

    const a = document.createElement('a');
    a.className = 'channel-link';
    a.href = item.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = item.linkLabel;

    card.append(head, p, a);
    return card;
  };

  track.innerHTML = '';
  const shouldMarquee = cardsData.length > 3;

  if (shouldMarquee) {
    // Duplicate track once for seamless 0% -> -50% infinite loop
    [...cardsData, ...cardsData].forEach((item) => track.appendChild(buildCardEl(item)));
    wrap.classList.add('is-marquee');
    wrap.style.setProperty('--marquee-duration', `${Math.max(28, cardsData.length * 7)}s`);
  } else {
    cardsData.forEach((item) => track.appendChild(buildCardEl(item)));
    wrap.classList.remove('is-marquee');
  }
}

function applyPortfolioCmsConfig(pcfg) {
  // Update EN dictionary and DOM if currently in EN
  const isEn = document.documentElement.lang !== 'pt-BR';
  if (pcfg.heroEyebrow) {
    I18N.en.hero_eyebrow = pcfg.heroEyebrow;
    if (isEn) {
      const el = document.querySelector('[data-i18n="hero_eyebrow"]');
      if (el) el.textContent = pcfg.heroEyebrow;
    }
  }
  if (pcfg.heroHeadline) {
    I18N.en.hero_h1 = pcfg.heroHeadline;
    if (isEn) {
      const el = document.querySelector('[data-i18n-html="hero_h1"]');
      if (el) {
        el.innerHTML = pcfg.heroHeadline;
        animateHeroHeadlineWords();
      }
    }
  }
  if (pcfg.heroSub) {
    I18N.en.hero_sub = pcfg.heroSub;
    if (isEn) {
      const el = document.querySelector('[data-i18n-html="hero_sub"]');
      if (el) el.innerHTML = pcfg.heroSub;
    }
  }
  if (pcfg.statusLabel) {
    I18N.en.card_status = pcfg.statusLabel;
    if (isEn) {
      const el = document.querySelector('[data-i18n="card_status"]');
      if (el) el.textContent = pcfg.statusLabel;
    }
  }
  if (Array.isArray(pcfg.metrics) && pcfg.metrics.length === 4) {
    const metricEls = document.querySelectorAll('.hero-metrics .metric');
    pcfg.metrics.forEach((m, i) => {
      if (!metricEls[i]) return;
      const valEl = metricEls[i].querySelector('.metric-val');
      const lblEl = metricEls[i].querySelector('.metric-lbl');
      if (valEl && m.value && isEn) valEl.textContent = m.value;
      if (lblEl && m.label && isEn) lblEl.textContent = m.label;
    });
  }

  if (Array.isArray(pcfg.services) && pcfg.services.length === 4) {
    const svcEls = document.querySelectorAll('.service-card[data-service-idx]');
    pcfg.services.forEach((svc, i) => {
      const card = svcEls[i];
      if (!card) return;
      const n = i + 1;
      if (svc.time) I18N.en[`sv${n}_t`] = svc.time;
      if (svc.title) I18N.en[`sv${n}_h`] = svc.title;
      if (svc.description) I18N.en[`sv${n}_p`] = svc.description;
      if (svc.price) I18N.en[`sv${n}_price`] = svc.price;
      if (isEn) {
        const tEl = card.querySelector('.service-time');
        const hEl = card.querySelector('h3');
        const pEl = card.querySelector('p');
        const prEl = card.querySelector('.service-price');
        if (tEl && svc.time) tEl.textContent = svc.time;
        if (hEl && svc.title) hEl.textContent = svc.title;
        if (pEl && svc.description) pEl.textContent = svc.description;
        if (prEl && svc.price) prEl.textContent = svc.price;
      }
    });
  }

  // Render projects mural in exact Admin order
  const workGrid = document.getElementById('workGrid');
  if (workGrid && Array.isArray(pcfg.projects) && pcfg.projects.length > 0) {
    workGrid.innerHTML = '';
    pcfg.projects.forEach((proj, idx) => {
      const a = document.createElement('a');
      a.className = 'work-card reveal-ready';
      a.dataset.category = proj.category || 'landing';
      a.href = proj.url || '#';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.setProperty('--reveal-delay', `${(idx % 3) * 85}ms`);

      const frame = document.createElement('div');
      frame.className = 'shot-frame';

      const bar = document.createElement('div');
      bar.className = 'browser-bar';
      bar.setAttribute('aria-hidden', 'true');
      bar.innerHTML = '<span></span><span></span><span></span>';

      const img = document.createElement('img');
      img.src = proj.image || '';
      img.alt = `${proj.title || 'Project'} preview`;
      img.loading = 'lazy';

      const badge = document.createElement('span');
      badge.className = 'visit-badge';
      badge.textContent = proj.badge || (proj.category === 'product' ? 'Live App ↗' : 'Live Site ↗');

      frame.append(bar, img, badge);

      const meta = document.createElement('div');
      meta.className = 'work-meta';

      const tag = document.createElement('span');
      tag.className = 'work-tag';
      tag.textContent = proj.tag || 'Project';

      const h3 = document.createElement('h3');
      h3.textContent = proj.title || 'Untitled';

      const p = document.createElement('p');
      p.textContent = proj.description || '';

      meta.append(tag, h3, p);
      a.append(frame, meta);
      workGrid.appendChild(a);
      if (window.__portfolioRevealObserver) {
        window.__portfolioRevealObserver.observe(a);
      } else {
        a.classList.add('is-visible');
      }
    });

    const countEl = document.querySelector('.filter-btn[data-filter="all"] .count');
    if (countEl) countEl.textContent = String(pcfg.projects.length);
    applyWorkFilter();
  }
}

syncInMotionVideos();

// One-click email copy
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    const isPt = document.documentElement.lang === 'pt-BR';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = isPt ? 'Copiado' : 'Copied';
      setTimeout(() => {
        copyBtn.textContent = isPt ? 'Copiar' : 'Copy';
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Discreet EN | PT language switcher (EN default)
const I18N = {
  en: {
    nav_work: 'Work',
    nav_video: 'Video',
    nav_services: 'Services',
    nav_contact: 'Contact',
    nav_cta: 'Get in Touch',
    hero_eyebrow: 'BRAZIL (UTC-3) · US EAST & EUROPE OVERLAP',
    hero_h1: 'Video, motion &amp; landing pages <span class="accent-text">built to sell.</span>',
    hero_sub: 'I\'m <strong>César Nascimento</strong>, founder of InMotion Studio. I craft short-form and long-form video edits, clean motion graphics, and fast landing pages — built for tight pacing, visual polish, and reliable 12h/24h delivery.',
    hero_cta_email: 'Email Me',
    hero_cta_work: 'Explore Work',
    hero_cta_video: 'Video & Motion Site',
    m1: 'Short-form & motion',
    m2: 'Long-form YouTube',
    m3_val: '4–8 / DAY',
    m3: 'Daily Shorts capacity',
    m4_val: '14 LIVE',
    m4: 'Landing pages, brands & apps',
    card_role: 'Founder · <span class="accent-text">InMotion Studio</span>',
    card_status: 'Available',
    f1_k: 'Focus',
    f1_v: 'Video, Motion Graphics & Web',
    f2_k: 'Timezone',
    f2_v: 'UTC-3 (US East & EU overlap)',
    f3_k: 'Workflow',
    f3_v: 'Direct & async · Zero meetings',
    f4_k: 'Personal IG',
    s1_kicker: '01 / SELECTED WEB WORK',
    s1_h2: 'Landing pages, brand sites & interactive tools.',
    flt_all: 'All',
    flt_landing: 'Landing Pages',
    flt_brand: 'Brand & Studio',
    flt_product: 'Web Apps & Tools',
    s2_kicker: '02 / VIDEO, MOTION & CHANNELS',
    s2_h2: 'Built for pacing, motion, and daily scale.',
    s2_desc: 'Years crafting short-form, long-form, and custom motion graphics across niches — built for retention, sharp pacing, and consistent visual polish at high volume.',
    ch1_badge: 'OWN CHANNEL · ENGLISH',
    ch1_desc: 'English-language YouTube Shorts channel built to test hooks, visual pacing, and high-volume daily publishing.',
    ch2_badge: 'OWN CHANNEL · PORTUGUESE',
    ch2_desc: 'Tech and AI channel in Portuguese focused on practical workflows, creative tools, and automation experiments.',
    ch3_badge: 'VIDEO & MOTION EDITING',
    ch3_desc: 'Dedicated async video editing and motion graphics site for creators, founders, and agencies — drop raw clips and get finished cuts back in 12h or 24h.',
    ch3_link: 'Visit inmotionstudio.netlify.app ↗',
    s3_kicker: '03 / SERVICES & STARTING RATES',
    s3_h2: 'Fast turnaround. Transparent rates. Zero fluff.',
    s3_rate_cta: 'Video Rate Card & Checkout',
    sv1_t: '12H TURNAROUND',
    sv1_h: 'Short-Form Video & Motion',
    sv1_p: 'Reels, TikToks, and YouTube Shorts edited for any niche — tight hooks, clean captions, custom motion graphics, and sound design delivered in 12 hours.',
    sv1_price: 'From $75 / cut',
    sv2_t: '24H TURNAROUND',
    sv2_h: 'Long-Form YouTube',
    sv2_p: 'Full YouTube videos edited for retention, structure, B-roll rhythm, and motion graphics — turned around in 24 hours without endless meetings.',
    sv2_price: 'From $280 / video',
    sv3_t: 'DESIGN + CODE',
    sv3_h: 'Landing Pages & Brand Sites',
    sv3_p: 'Fast, responsive marketing pages, visual identity lookbooks, and studio sites designed to make your offer clear and easy to buy.',
    sv3_price: 'From $490 · 3–5 days',
    sv4_t: 'CUSTOM SCOPE',
    sv4_h: 'Web Apps & Interactive Tools',
    sv4_p: 'Custom browser tools, dashboards, SaaS interfaces, and interactive utilities engineered from scratch to fit your workflow.',
    sv4_price: 'From $950 · Custom scope',
    s4_kicker: '04 / CONTACT',
    s4_h2: 'Need sharper video edits or a landing page that converts?',
    s4_p: 'Based in Brazil (UTC-3) with strong US East Coast & European timezone overlap. Reach out directly by email or Instagram — fast replies, clear scope, no wasted meetings.',
    copy_btn: 'Copy',
    c_video_lbl: 'VIDEO & MOTION EDITING',
  },
  pt: {
    nav_work: 'Trabalhos',
    nav_video: 'Vídeos',
    nav_services: 'Serviços',
    nav_contact: 'Contato',
    nav_cta: 'Falar Comigo',
    hero_eyebrow: 'BRASIL (UTC-3) · FUSO COMPATÍVEL COM COSTA LESTE EUA & EUROPA',
    hero_h1: 'Vídeo, motion &amp; landing pages <span class="accent-text">feitas para vender.</span>',
    hero_sub: 'Sou <strong>César Nascimento</strong>, fundador da InMotion Studio. Produzo edição de vídeos curtos e longos, motion graphics limpo e landing pages rápidas — com ritmo forte, acabamento visual e entrega confiável em 12h/24h.',
    hero_cta_email: 'Enviar E-mail',
    hero_cta_work: 'Ver Trabalhos',
    hero_cta_video: 'Site de Vídeo & Motion',
    m1: 'Short-form & motion',
    m2: 'Long-form YouTube',
    m3_val: '4–8 / DIA',
    m3: 'Capacidade diária de Shorts',
    m4_val: '14 NO AR',
    m4: 'Landing pages, marcas & apps',
    card_role: 'Fundador · <span class="accent-text">InMotion Studio</span>',
    card_status: 'Disponível',
    f1_k: 'Foco',
    f1_v: 'Vídeo, Motion Graphics & Web',
    f2_k: 'Fuso',
    f2_v: 'UTC-3 (Costa Leste EUA & EU)',
    f3_k: 'Workflow',
    f3_v: 'Direto & assíncrono · Zero calls',
    f4_k: 'IG Pessoal',
    s1_kicker: '01 / TRABALHOS WEB SELECIONADOS',
    s1_h2: 'Landing pages, sites de marca & ferramentas interativas.',
    flt_all: 'Todos',
    flt_landing: 'Landing Pages',
    flt_brand: 'Marca & Estúdio',
    flt_product: 'Web Apps & Ferramentas',
    s2_kicker: '02 / VÍDEO, MOTION & CANAIS',
    s2_h2: 'Ritmo, motion graphics e escala diária.',
    s2_desc: 'Anos produzindo formato curto, longo e motion graphics sob medida em diversos nichos — com foco em retenção, ritmo preciso e consistência visual em alto volume.',
    ch1_badge: 'CANAL PRÓPRIO · INGLÊS',
    ch1_desc: 'Canal de YouTube Shorts em inglês criado para testar ganchos, ritmo visual e publicação diária em alto volume.',
    ch2_badge: 'CANAL PRÓPRIO · PORTUGUÊS',
    ch2_desc: 'Canal de tecnologia e IA em português focado em workflows práticos, ferramentas criativas e automações.',
    ch3_badge: 'VÍDEO & MOTION GRAPHICS',
    ch3_desc: 'Site dedicado à edição de vídeo e motion graphics assíncrona para criadores, founders e agências — envie o bruto e receba pronto em 12h ou 24h.',
    ch3_link: 'Acessar inmotionstudio.netlify.app ↗',
    s3_kicker: '03 / SERVIÇOS & VALORES INICIAIS',
    s3_h2: 'Entrega rápida. Valores claros. Sem enrolação.',
    s3_rate_cta: 'Tabela de Vídeo & Checkout',
    sv1_t: 'ENTREGA EM 12H',
    sv1_h: 'Vídeos Curtos & Motion',
    sv1_p: 'Reels, TikToks e YouTube Shorts para qualquer nicho — gancho forte, legendas limpas, motion graphics sob medida e sound design entregues em 12 horas.',
    sv1_price: 'A partir de $75 / corte',
    sv2_t: 'ENTREGA EM 24H',
    sv2_h: 'YouTube Longo',
    sv2_p: 'Vídeos completos para YouTube editados para retenção, ritmo de B-roll e motion graphics — entregues em 24 horas sem reuniões infinitas.',
    sv2_price: 'A partir de $280 / vídeo',
    sv3_t: 'DESIGN + CÓDIGO',
    sv3_h: 'Landing Pages & Sites de Marca',
    sv3_p: 'Páginas de vendas rápidas e responsivas, lookbooks de identidade visual e sites de estúdio desenhados para deixar sua oferta clara e fácil de comprar.',
    sv3_price: 'A partir de $490 · 3–5 dias',
    sv4_t: 'ESCOPO SOB MEDIDA',
    sv4_h: 'Web Apps & Ferramentas',
    sv4_p: 'Ferramentas web interativas, dashboards, interfaces SaaS e utilitários desenvolvidos do zero para o seu fluxo.',
    sv4_price: 'A partir de $950 · Sob medida',
    s4_kicker: '04 / CONTATO',
    s4_h2: 'Precisa de edições mais fortes ou uma landing page que converte?',
    s4_p: 'Baseado no Brasil (UTC-3) com ótimo overlap com a Costa Leste dos EUA e Europa. Chame direto por e-mail ou Instagram — resposta rápida e escopo claro.',
    copy_btn: 'Copiar',
    c_video_lbl: 'VÍDEO & MOTION GRAPHICS',
  },
};

function applyLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  animateHeroHeadlineWords();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  try {
    localStorage.setItem('blayk11_lang', lang);
  } catch {}
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// Split Hero H1 into word-by-word slam spans (keeps punctuation attached & accent color intact)
function animateHeroHeadlineWords() {
  const h1 = document.querySelector('.hero-copy h1');
  if (!h1) return;

  const tokens = [];
  const collectTokens = (node, isAccent) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.trim().split(/\s+/).filter(Boolean);
      parts.forEach((word) => tokens.push({ word, isAccent }));
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const nextAccent = isAccent || node.classList.contains('accent-text');
      node.childNodes.forEach((child) => collectTokens(child, nextAccent));
    }
  };
  h1.childNodes.forEach((child) => collectTokens(child, false));
  if (tokens.length === 0) return;

  // Pace words across the exact same 0.05s -> 0.95s master window as every other Hero block
  const totalWords = tokens.length;
  const startOffset = 0.05;
  const dropDuration = 0.34;
  const endTarget = 0.95;
  const step = totalWords > 1 ? (endTarget - dropDuration - startOffset) / (totalWords - 1) : 0;

  h1.innerHTML = '';
  tokens.forEach((tok, i) => {
    const span = document.createElement('span');
    span.className = tok.isAccent ? 'word-slam accent-text' : 'word-slam';
    span.textContent = tok.word;
    span.style.setProperty('--word-delay', `${(startOffset + i * step).toFixed(3)}s`);
    h1.appendChild(span);
    if (i < totalWords - 1) {
      h1.appendChild(document.createTextNode(' '));
    }
  });
}

animateHeroHeadlineWords();

try {
  const savedLang = localStorage.getItem('blayk11_lang');
  if (savedLang === 'pt') applyLanguage('pt');
} catch {}

// Subtle portrait zoom tap-toggle for touch devices (hover handles desktop)
const portraitWrap = document.querySelector('.portrait-wrap');
if (portraitWrap) {
  portraitWrap.addEventListener('click', (e) => {
    e.stopPropagation();
    portraitWrap.classList.toggle('is-zoomed');
  });
  document.addEventListener('click', (e) => {
    if (!portraitWrap.contains(e.target)) {
      portraitWrap.classList.remove('is-zoomed');
    }
  });
}

// Scroll-build reveal that replays cleanly every time you scroll back down
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    '.section-head, .work-card, .video-featured, .shorts-carousel-head, .shorts-track, .longform-section, .channels-marquee-wrap, .service-card, .contact-box'
  );
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal-ready');
    if (el.classList.contains('work-card')) {
      el.style.setProperty('--reveal-delay', `${(idx % 3) * 85}ms`);
    } else if (el.classList.contains('service-card')) {
      el.style.setProperty('--reveal-delay', `${(idx % 4) * 80}ms`);
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
          // Reset only when scrolled back up above the element so downward scroll rebuilds it
          entry.target.classList.remove('is-visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  window.__portfolioRevealObserver = observer;
  revealTargets.forEach((el) => observer.observe(el));
}
