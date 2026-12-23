// Category filter for the web portfolio grid
const filterBtns = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    workCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
    });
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

    // 1. Hero Before/After Demo
    if (cfg.heroVideoId) {
      const heroCard = document.getElementById('heroDemoCard');
      const heroTitle = document.getElementById('heroDemoTitle');
      const heroCaption = document.getElementById('heroDemoCaption');
      const heroImg = heroCard?.querySelector('img');
      if (heroCard) {
        heroCard.dataset.videoId = cfg.heroVideoId;
        heroCard.dataset.videoTitle = cfg.heroVideoTitle || 'Raw Reel vs Edited — Demo Edit';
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
          pill.textContent = String(idx + 1).padStart(2, '0');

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
          pill.textContent = item.eyebrow || 'YouTube · 16:9';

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
  } catch {
    // Keep instant static fallback if network/Supabase is unreachable
  }
}

syncInMotionVideos();

// One-click email copy
const copyBtn = document.getElementById('copyEmailBtn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
