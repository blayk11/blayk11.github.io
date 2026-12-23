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

// Shorts carousel navigation (desktop arrows + native touch swipe on mobile)
const shortsTrack = document.getElementById('shortsTrack');
const shortsControls = document.getElementById('shortsControls');
const shortsPrev = document.getElementById('shortsPrev');
const shortsNext = document.getElementById('shortsNext');

function updateCarouselButtons() {
  if (!shortsTrack || !shortsPrev || !shortsNext) return;
  const maxScroll = shortsTrack.scrollWidth - shortsTrack.clientWidth;
  shortsPrev.disabled = shortsTrack.scrollLeft <= 4;
  shortsNext.disabled = maxScroll - shortsTrack.scrollLeft <= 4;
}

if (shortsTrack && shortsPrev && shortsNext) {
  shortsTrack.addEventListener('scroll', updateCarouselButtons, { passive: true });
  window.addEventListener('resize', updateCarouselButtons);

  const scrollByCard = (dir) => {
    const firstCard = shortsTrack.querySelector('.short-card');
    const step = firstCard ? firstCard.offsetWidth + 20 : shortsTrack.clientWidth * 0.85;
    shortsTrack.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  shortsPrev.addEventListener('click', () => scrollByCard(-1));
  shortsNext.addEventListener('click', () => scrollByCard(1));
  updateCarouselButtons();
}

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
        updateCarouselButtons();
      }
    }

    // 3. Long-Form YouTube Sample
    const longCard = document.getElementById('longFormCard');
    if (longCard) {
      if (cfg.longFormEnabled === false || !cfg.longFormVideoId) {
        longCard.hidden = true;
      } else {
        longCard.hidden = false;
        longCard.dataset.videoId = cfg.longFormVideoId;
        longCard.dataset.videoTitle = cfg.longFormHeading || 'Long-Form YouTube Sample';
        const lTitle = document.getElementById('longFormTitle');
        const lDesc = document.getElementById('longFormDesc');
        const lPill = document.getElementById('longFormPill');
        const lImg = longCard.querySelector('img');
        if (lTitle && cfg.longFormHeading) lTitle.textContent = cfg.longFormHeading;
        if (lDesc && cfg.longFormDescription) lDesc.textContent = cfg.longFormDescription;
        if (lPill && cfg.longFormEyebrow) lPill.textContent = cfg.longFormEyebrow;
        if (lImg) attachThumbFallback(lImg, cfg.longFormVideoId);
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
