(function () {
  if (window.__dmaReelsInitialized) return;
  window.__dmaReelsInitialized = true;

  const prefix = '/';
  const DATA_URL = '/data/reels.json';

  const STYLE_CSS = `
    #dma-reels-section {
      width: 100%;
      background: #FBF9F0;
      padding: 84px 24px;
      box-sizing: border-box;
      font-family: "Inter", "General Sans", system-ui, -apple-system, sans-serif;
      color: #081646;
      position: relative;
      z-index: 2;
    }
    .dma-reels-inner {
      max-width: 1200px;
      margin: 0 auto;
    }
    .dma-reels-header {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      gap: 20px;
      margin-bottom: 32px;
    }
    .dma-reels-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .dma-reels-kicker {
      font-size: 38px;
      line-height: 1.1;
      font-weight: 400;
      color: #081646;
      margin: 0;
      letter-spacing: -0.02em;
    }
    .dma-reels-heading {
      font-size: 42px;
      line-height: 1.1;
      font-weight: 700;
      color: #081646;
      margin: 0;
      letter-spacing: -0.02em;
    }
    .dma-reels-nav {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .dma-reels-arrow {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid rgba(8, 22, 70, 0.18);
      background: #FFFFFF;
      color: #081646;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
    }
    .dma-reels-arrow:hover {
      background: #081646;
      color: #FFFFFF;
      transform: translateY(-1px);
    }
    .dma-reels-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 28px;
    }
    .dma-reels-pill {
      padding: 9px 18px;
      border-radius: 999px;
      border: 1px solid rgba(8, 22, 70, 0.16);
      background: #FFFFFF;
      color: #081646;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      font-family: inherit;
    }
    .dma-reels-pill:hover {
      border-color: #FF6464;
    }
    .dma-reels-pill.active {
      background: #FF6464;
      color: #FFFFFF;
      border-color: #FF6464;
    }
    .dma-reels-track {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: calc((100% - 64px) / 5);
      gap: 16px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      touch-action: pan-x pan-y;
      padding-bottom: 12px;
      scrollbar-width: none;
    }
    .dma-reels-track::-webkit-scrollbar {
      display: none;
    }
    @media (max-width: 1100px) {
      .dma-reels-track {
        grid-auto-columns: calc((100% - 32px) / 3);
      }
    }
    @media (max-width: 768px) {
      #dma-reels-section {
        padding: 52px 16px;
      }
      .dma-reels-header {
        margin-bottom: 22px;
        gap: 14px;
      }
      .dma-reels-kicker {
        font-size: 28px;
      }
      .dma-reels-heading {
        font-size: 32px;
      }
      .dma-reels-track {
        grid-auto-columns: calc((100% - 14px) / 2);
        gap: 14px;
      }
    }
    @media (max-width: 560px) {
      .dma-reels-track {
        grid-auto-columns: 68%;
        gap: 12px;
      }
      .dma-reel-play {
        width: 46px;
        height: 46px;
      }
    }
    @media (max-width: 380px) {
      #dma-reels-section {
        padding: 42px 12px;
      }
      .dma-reels-kicker {
        font-size: 24px;
      }
      .dma-reels-heading {
        font-size: 28px;
      }
      .dma-reels-arrow {
        width: 40px;
        height: 40px;
      }
      .dma-reels-track {
        grid-auto-columns: 76%;
      }
    }
    .dma-reel-card {
      scroll-snap-align: start;
      position: relative;
      aspect-ratio: 9 / 14;
      border-radius: 24px;
      overflow: hidden;
      background: #081646;
      border: 1px solid rgba(8, 22, 70, 0.14);
      cursor: pointer;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      box-shadow: 0 8px 24px rgba(8, 22, 70, 0.08);
    }
    .dma-reel-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 14px 32px rgba(8, 22, 70, 0.14);
    }
    .dma-reel-thumb {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.35s ease;
    }
    .dma-reel-card:hover .dma-reel-thumb {
      transform: scale(1.04);
    }
    .dma-reel-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(8, 22, 70, 0.18) 0%, rgba(8, 22, 70, 0.05) 45%, rgba(8, 22, 70, 0.88) 100%);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 16px;
      box-sizing: border-box;
    }
    .dma-reel-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .dma-reel-tag {
      background: #FFCF55;
      color: #081646;
      font-size: 12px;
      font-weight: 700;
      padding: 5px 11px;
      border-radius: 999px;
      letter-spacing: 0.01em;
    }
    .dma-reel-duration {
      background: rgba(8, 22, 70, 0.72);
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 999px;
      backdrop-filter: blur(6px);
    }
    .dma-reel-play {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.92);
      color: #081646;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
      transition: transform 0.2s ease, background-color 0.2s ease;
    }
    .dma-reel-card:hover .dma-reel-play {
      transform: translate(-50%, -50%) scale(1.08);
      background: #00BA59;
      color: #FFFFFF;
    }
    .dma-reel-bottom {
      color: #FFFFFF;
    }
    .dma-reel-title {
      font-size: 17px;
      font-weight: 700;
      line-height: 1.25;
      margin: 0 0 6px 0;
      color: #FFFFFF;
    }
    .dma-reel-caption {
      font-size: 13px;
      line-height: 1.4;
      margin: 0;
      color: rgba(255, 255, 255, 0.86);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    /* Modal */
    #dma-reel-modal {
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: rgba(8, 22, 70, 0.82);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      box-sizing: border-box;
    }
    #dma-reel-modal.open {
      display: flex;
    }
    .dma-modal-box {
      position: relative;
      width: 100%;
      max-width: 420px;
      max-height: 92dvh;
      overflow-y: auto;
      background: #FFFFFF;
      border-radius: 28px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
      display: flex;
      flex-direction: column;
    }
    .dma-modal-media {
      position: relative;
      width: 100%;
      aspect-ratio: 9 / 12;
      background: #081646;
      overflow: hidden;
    }
    .dma-modal-media img,
    .dma-modal-media video {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .dma-modal-close {
      position: absolute;
      top: 14px;
      right: 14px;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: none;
      background: rgba(8, 22, 70, 0.78);
      color: #FFFFFF;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 3;
    }
    .dma-modal-body {
      padding: 20px 22px 22px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .dma-modal-tag {
      display: inline-block;
      align-self: flex-start;
      background: #FFCF55;
      color: #081646;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 12px;
      border-radius: 999px;
    }
    .dma-modal-title {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      color: #081646;
    }
    .dma-modal-caption {
      margin: 0;
      font-size: 14px;
      line-height: 1.5;
      color: #4A4E69;
    }
    .dma-modal-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-top: 6px;
    }
    .dma-modal-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 10px 18px;
      border-radius: 12px;
      background: #00BA59;
      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
    }
    .dma-modal-link:hover {
      background: #00a34d;
    }
    .dma-modal-nav-group {
      display: flex;
      gap: 8px;
    }
    .dma-modal-nav-btn {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      border: 1px solid rgba(8, 22, 70, 0.16);
      background: #FBF9F0;
      color: #081646;
      cursor: pointer;
      font-size: 16px;
      font-weight: 700;
    }
  `;

  function injectStyles() {
    if (document.getElementById('dma-reels-style')) return;
    const style = document.createElement('style');
    style.id = 'dma-reels-style';
    style.textContent = STYLE_CSS;
    document.head.appendChild(style);
  }

  let reelsData = [];
  let activeCategory = 'All';
  let modalIndex = 0;
  let filteredList = [];

  function ensureModal() {
    let modal = document.getElementById('dma-reel-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'dma-reel-modal';
    modal.innerHTML = `
      <div class="dma-modal-box" role="dialog" aria-modal="true" aria-label="Campus Reel Preview">
        <div class="dma-modal-media">
          <button class="dma-modal-close" type="button" aria-label="Close">&times;</button>
          <div id="dma-modal-media-slot" style="width:100%;height:100%;"></div>
        </div>
        <div class="dma-modal-body">
          <span class="dma-modal-tag" id="dma-modal-tag"></span>
          <h3 class="dma-modal-title" id="dma-modal-title"></h3>
          <p class="dma-modal-caption" id="dma-modal-caption"></p>
          <div class="dma-modal-actions">
            <a id="dma-modal-link" class="dma-modal-link" href="#" target="_blank" rel="noopener noreferrer">View Full Post &#8599;</a>
            <div class="dma-modal-nav-group">
              <button type="button" class="dma-modal-nav-btn" id="dma-modal-prev" aria-label="Previous">&#8592;</button>
              <button type="button" class="dma-modal-nav-btn" id="dma-modal-next" aria-label="Next">&#8594;</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    modal.querySelector('.dma-modal-close').addEventListener('click', closeModal);
    modal.querySelector('#dma-modal-prev').addEventListener('click', () => {
      if (!filteredList.length) return;
      modalIndex = (modalIndex - 1 + filteredList.length) % filteredList.length;
      renderModalContent();
    });
    modal.querySelector('#dma-modal-next').addEventListener('click', () => {
      if (!filteredList.length) return;
      modalIndex = (modalIndex + 1) % filteredList.length;
      renderModalContent();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
    return modal;
  }

  function closeModal() {
    const modal = document.getElementById('dma-reel-modal');
    if (!modal) return;
    modal.classList.remove('open');
    const slot = modal.querySelector('#dma-modal-media-slot');
    if (slot) slot.innerHTML = '';
  }

  function renderModalContent() {
    const item = filteredList[modalIndex];
    if (!item) return;
    const modal = ensureModal();
    const slot = modal.querySelector('#dma-modal-media-slot');
    if (item.videoUrl) {
      slot.innerHTML = `<video src="${item.videoUrl}" poster="${prefix + item.thumbnail}" controls autoplay playsinline></video>`;
    } else {
      slot.innerHTML = `<img src="${prefix + item.thumbnail}" alt="${item.title}">`;
    }
    modal.querySelector('#dma-modal-tag').textContent = item.tag || item.category;
    modal.querySelector('#dma-modal-title').textContent = item.title;
    modal.querySelector('#dma-modal-caption').textContent = item.caption;
    const link = modal.querySelector('#dma-modal-link');
    link.href = item.postUrl || 'https://www.instagram.com/dmaofficial_sgr/?hl=en';
  }

  function openModal(idx) {
    modalIndex = idx;
    ensureModal().classList.add('open');
    renderModalContent();
  }

  function resolveUrl(u) {
    if (!u) return '';
    return /^https?:\/\//i.test(u) ? u : prefix + u;
  }

  function renderCards(section) {
    const track = section.querySelector('.dma-reels-track');
    if (!track) return;
    filteredList = activeCategory === 'All'
      ? reelsData
      : reelsData.filter((r) => r.category === activeCategory);

    track.innerHTML = '';
    filteredList.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'dma-reel-card';
      const thumbSrc = resolveUrl(item.thumbnail);
      card.innerHTML = `
        ${item.videoUrl
          ? `<video class="dma-reel-thumb" src="${resolveUrl(item.videoUrl)}" poster="${thumbSrc}" muted loop playsinline preload="metadata"></video>`
          : `<img class="dma-reel-thumb" src="${thumbSrc}" alt="${item.title || 'Campus Reel'}" loading="lazy">`
        }
        <div class="dma-reel-overlay" style="background: linear-gradient(180deg, rgba(8,22,70,0.04) 0%, rgba(8,22,70,0.18) 100%);">
          <div class="dma-reel-play" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
      `;
      card.addEventListener('click', () => {
        if (item.videoUrl) {
          openModal(idx);
        } else if (item.postUrl) {
          window.open(item.postUrl, '_blank', 'noopener,noreferrer');
        }
      });
      track.appendChild(card);
    });
  }

  function buildSection() {
    const section = document.createElement('section');
    section.id = 'dma-reels-section';
    section.setAttribute('aria-label', 'Campus Reels & Moments');

    section.innerHTML = `
      <div class="dma-reels-inner">
        <div class="dma-reels-header">
          <div class="dma-reels-title-wrap">
            <h4 class="dma-reels-kicker">Campus</h4>
            <h4 class="dma-reels-heading">Reels &amp; Moments</h4>
          </div>
          <div class="dma-reels-nav">
            <button type="button" class="dma-reels-arrow" id="dma-reels-prev" aria-label="Scroll left">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
            </button>
            <button type="button" class="dma-reels-arrow" id="dma-reels-next" aria-label="Scroll right">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>
        <div class="dma-reels-track"></div>
      </div>
    `;

    section.querySelectorAll('.dma-reels-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        section.querySelectorAll('.dma-reels-pill').forEach((b) => b.classList.toggle('active', b === btn));
        renderCards(section);
      });
    });

    const track = section.querySelector('.dma-reels-track');
    section.querySelector('#dma-reels-prev').addEventListener('click', () => {
      track.scrollBy({ left: -340, behavior: 'smooth' });
    });
    section.querySelector('#dma-reels-next').addEventListener('click', () => {
      track.scrollBy({ left: 340, behavior: 'smooth' });
    });

    renderCards(section);
    return section;
  }

  function mountSection() {
    if (!reelsData.length) return;
    if (document.getElementById('dma-reels-section')) return;
    const faq = document.querySelector('section[data-framer-name="FAQ"]');
    const footer = document.querySelector('footer');
    const targetParent = faq ? faq.parentElement : (footer ? footer.parentElement : null);
    if (!targetParent) return;

    const section = buildSection();
    if (faq) {
      targetParent.insertBefore(section, faq);
    } else if (footer) {
      targetParent.insertBefore(section, footer);
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  injectStyles();

  // Try /api/reels first (supports live Meta Graph API when token is configured), fallback to data/reels.json
  fetch(prefix + 'api/reels')
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .catch(() => fetch(DATA_URL).then((r) => r.json()))
    .then((data) => {
      if (Array.isArray(data)) {
        const shuffled = shuffleArray(data);
        const picked = [];
        const seenThumbs = new Set();
        for (const item of shuffled) {
          if (!seenThumbs.has(item.thumbnail)) {
            seenThumbs.add(item.thumbnail);
            picked.push(item);
          }
          if (picked.length === 5) break;
        }
        reelsData = picked.length ? picked : shuffled.slice(0, 5);
        mountSection();
        const observer = new MutationObserver(() => {
          if (!document.getElementById('dma-reels-section')) {
            mountSection();
          }
        });
        observer.observe(document.body, { childList: true, subtree: true });
      }
    })
    .catch(() => {});
})();
