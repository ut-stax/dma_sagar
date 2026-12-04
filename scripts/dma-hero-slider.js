(function () {
  if (window.__dmaHeroSliderInit) return;
  window.__dmaHeroSliderInit = true;

  const HERO_IMAGES = [
    '/assets/images/dma/09-1536x864.jpg',
    '/assets/images/dma/01.jpg',
    '/assets/images/dma/13.jpg',
    '/assets/images/dma/03-1536x1152.jpg',
    '/assets/images/dma/05-1536x1152.jpg',
    '/assets/images/dma/10-1536x864.jpg',
    '/assets/images/dma/14.jpg',
    '/assets/images/dma/IMG-20190126-WA0184.jpg',
    '/assets/images/dma/IMG-20190126-WA0261.jpg',
    '/assets/images/dma/IMG20221111100516-2048x922.jpg',
  ];

  // Preload all hero images
  HERO_IMAGES.forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  // Add subtle rounded styling & smooth fade transition
  if (!document.getElementById('dma-hero-slider-style')) {
    const style = document.createElement('style');
    style.id = 'dma-hero-slider-style';
    style.textContent = `
      #hero [data-framer-name="Kid Image"] {
        border-radius: 28px !important;
        overflow: hidden !important;
        box-shadow: 0 16px 36px rgba(8, 22, 70, 0.12) !important;
      }
      #hero [data-framer-name="Kid Image"] img {
        transition: opacity 0.45s ease-in-out !important;
      }
    `;
    document.head.appendChild(style);
  }

  let idx = 0;

  function swapHeroImage() {
    const imgs = document.querySelectorAll('#hero [data-framer-name="Kid Image"] img');
    if (!imgs.length) return;
    idx = (idx + 1) % HERO_IMAGES.length;
    const nextSrc = HERO_IMAGES[idx];
    imgs.forEach((img) => {
      img.style.opacity = '0.25';
      setTimeout(() => {
        img.removeAttribute('srcset');
        img.src = nextSrc;
        img.style.opacity = '1';
      }, 220);
    });
  }

  setInterval(swapHeroImage, 3500);
})();
