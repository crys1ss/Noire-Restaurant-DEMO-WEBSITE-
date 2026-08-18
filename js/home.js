/**
 * NOIRÉ — Homepage Specific Interactions
 * Signature Dish 01/05 Carousel, Floating Cursor Menu Preview, Horizontal Experience Scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  initSignatureDishSlider();
  initMenuHoverPreview();
  initHorizontalScrollDrag();
  initGalleryLightbox();
});

/* ==========================================================================
   1. SIGNATURE DISH 01/05 SHOWCASE SLIDER
   ========================================================================== */
function initSignatureDishSlider() {
  const images = document.querySelectorAll('.dish-slide-img');
  const texts = document.querySelectorAll('.dish-slide-text');
  const dots = document.querySelectorAll('.dish-dot');
  const prevBtn = document.querySelector('.dish-prev-btn');
  const nextBtn = document.querySelector('.dish-next-btn');
  const counter = document.querySelector('.dish-index-counter');

  if (!images.length || !texts.length) return;

  let currentIndex = 0;
  const totalDishes = images.length;
  let autoPlayTimer = null;

  function updateDishSlide(index) {
    currentIndex = (index + totalDishes) % totalDishes;

    images.forEach((img, i) => {
      img.classList.toggle('is-active', i === currentIndex);
    });

    texts.forEach((text, i) => {
      text.classList.toggle('is-active', i === currentIndex);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === currentIndex);
    });

    if (counter) {
      counter.innerText = `0${currentIndex + 1} / 0${totalDishes}`;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      resetTimer();
      updateDishSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      resetTimer();
      updateDishSlide(currentIndex + 1);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      resetTimer();
      updateDishSlide(i);
    });
  });

  function startAutoPlay() {
    autoPlayTimer = setInterval(() => {
      updateDishSlide(currentIndex + 1);
    }, 6000);
  }

  function resetTimer() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  startAutoPlay();
}

/* ==========================================================================
   2. FLOATING CURSOR MENU PREVIEW
   ========================================================================== */
function initMenuHoverPreview() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const menuItems = document.querySelectorAll('.menu-list-item[data-preview]');
  if (!menuItems.length) return;

  let previewEl = document.querySelector('.floating-image-preview');
  if (!previewEl) {
    previewEl = document.createElement('div');
    previewEl.className = 'floating-image-preview';
    previewEl.innerHTML = `<img src="" alt="Dish Preview" id="floatingPreviewImg">`;
    document.body.appendChild(previewEl);
  }

  const previewImg = document.getElementById('floatingPreviewImg');
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX + 30;
    targetY = e.clientY + 20;
  });

  function renderFloatingPreview() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    previewEl.style.transform = `translate(${currentX}px, ${currentY}px)`;
    requestAnimationFrame(renderFloatingPreview);
  }
  requestAnimationFrame(renderFloatingPreview);

  menuItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const imgSrc = item.getAttribute('data-preview');
      if (imgSrc) {
        previewImg.src = imgSrc;
        previewEl.classList.add('is-active');
      }
    });

    item.addEventListener('mouseleave', () => {
      previewEl.classList.remove('is-active');
    });
  });
}

/* ==========================================================================
   3. HORIZONTAL DRAG & WHEEL SCROLL ASSIST
   ========================================================================== */
function initHorizontalScrollDrag() {
  const container = document.querySelector('.experience-scroll-container');
  if (!container) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  container.addEventListener('mousedown', (e) => {
    isDown = true;
    container.style.cursor = 'grabbing';
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });

  container.addEventListener('mouseleave', () => {
    isDown = false;
    container.style.cursor = 'grab';
  });

  container.addEventListener('mouseup', () => {
    isDown = false;
    container.style.cursor = 'grab';
  });

  container.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5;
    container.scrollLeft = scrollLeft - walk;
  });
}

/* ==========================================================================
   4. ATMOSPHERE GALLERY LIGHTBOX
   ========================================================================== */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!galleryItems.length) return;

  let modal = document.getElementById('galleryModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'galleryModal';
    modal.className = 'luxury-modal';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="closeModal('galleryModal')"></div>
      <div class="modal-container" style="max-width: 960px; padding: 1.5rem; background: #0c0c10;">
        <button class="modal-close-btn" onclick="closeModal('galleryModal')">✕</button>
        <img src="" id="galleryModalImg" style="width: 100%; height: 580px; object-fit: cover; border: 1px solid var(--border-gold);" alt="Enlarged view">
        <div style="padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: baseline;">
          <h4 id="galleryModalTitle" class="font-serif" style="font-size: 1.6rem;">Atmosphere</h4>
          <span id="galleryModalSub" class="eyebrow" style="margin-bottom: 0;">NOIRÉ EXPERIENCE</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  const modalImg = document.getElementById('galleryModalImg');
  const modalTitle = document.getElementById('galleryModalTitle');
  const modalSub = document.getElementById('galleryModalSub');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-item-title');
      const sub = item.querySelector('.gallery-item-sub');

      if (img) modalImg.src = img.src;
      if (title) modalTitle.innerText = title.innerText;
      if (sub) modalSub.innerText = sub.innerText;

      window.openModal('galleryModal');
    });
  });
}
