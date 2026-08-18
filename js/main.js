/**
 * NOIRÉ — Main Engine & Global Interactions
 * Custom Cursor, Ambient Audio Synthesizer, Page Transitions, Magnetic Buttons
 */

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initPreloaderAndTransitions();
  initHeaderScroll();
  initMobileNav();
  initScrollReveals();
  initMagneticButtons();
  initAmbientAudioEngine();
});

/* ==========================================================================
   1. CUSTOM CURSOR WITH LERP PHYSICS
   ========================================================================== */
function initCustomCursor() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor';
  
  const cursorFollower = document.createElement('div');
  cursorFollower.className = 'cursor-follower';
  
  const cursorText = document.createElement('span');
  cursorText.className = 'cursor-text';
  cursorText.innerText = 'VIEW';
  
  cursorFollower.appendChild(cursorText);
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorFollower);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followerX = mouseX;
  let followerY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderCursor() {
    followerX += (mouseX - followerX) * 0.16;
    followerY += (mouseY - followerY) * 0.16;
    cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;
    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  // Dynamic Cursor States
  const interactiveElements = document.querySelectorAll('a, button, .menu-list-item, .dish-card-luxury, .article-card, .gallery-item, .exp-option-card, .time-slot-pill');
  
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      const customText = el.getAttribute('data-cursor');
      if (customText) {
        cursorText.innerText = customText;
        document.body.classList.add('cursor-hover');
      } else {
        document.body.classList.add('cursor-link');
      }
    });

    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover', 'cursor-link');
      cursorText.innerText = 'VIEW';
    });
  });
}

/* ==========================================================================
   2. PRELOADER & SEAMLESS PAGE TRANSITIONS
   ========================================================================== */
function initPreloaderAndTransitions() {
  // Create transition curtain if not present
  let curtain = document.querySelector('.page-transition-curtain');
  if (!curtain) {
    curtain = document.createElement('div');
    curtain.className = 'page-transition-curtain';
    curtain.innerHTML = `
      <div class="curtain-logo">NOIRÉ</div>
      <div class="curtain-bar"></div>
    `;
    document.body.appendChild(curtain);
  }

  // Reveal hero and content
  const heroSection = document.querySelector('.hero-section');
  if (heroSection) {
    setTimeout(() => {
      heroSection.classList.add('is-loaded');
    }, 150);
  }

  // Intercept internal links for cinematic veil transition
  const links = document.querySelectorAll('a[href]:not([target="_blank"]):not([href^="#"]):not([href^="mailto:"]):not([href^="tel:"])');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHref = link.getAttribute('href');
      if (!targetHref || targetHref.startsWith('#')) return;

      e.preventDefault();
      curtain.classList.add('is-active');

      setTimeout(() => {
        window.location.href = targetHref;
      }, 700);
    });
  });
}

/* ==========================================================================
   3. HEADER BEHAVIOR ON SCROLL
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   4. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('is-open');
    toggleBtn.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  const mobileLinks = drawer.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('is-open');
      toggleBtn.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   5. SCROLL-TRIGGERED REVEALS
   ========================================================================== */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-elem');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   6. MAGNETIC BUTTONS (LUXURY SPRING PHYSICS)
   ========================================================================== */
function initMagneticButtons() {
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary, .audio-toggle, .btn-reserve-nav');
  
  magneticBtns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.28}px, ${y * 0.28}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* ==========================================================================
   7. WEB AUDIO API AMBIENT SOUND SYNTHESIZER
   Creates a warm, subtle, sensual analog drone / low-fi atmospheric tone
   ========================================================================== */
let audioCtx = null;
let masterGain = null;
let isAudioPlaying = false;
let oscillators = [];

function initAmbientAudioEngine() {
  const audioToggle = document.querySelector('.audio-toggle');
  if (!audioToggle) return;

  audioToggle.addEventListener('click', () => {
    if (!isAudioPlaying) {
      startAmbientAudio();
      audioToggle.classList.add('is-playing');
      audioToggle.setAttribute('title', 'Mute Atmosphere Sound');
      showLuxuryToast('Ambient audio enabled. Experience the acoustic room tone.');
    } else {
      stopAmbientAudio();
      audioToggle.classList.remove('is-playing');
      audioToggle.setAttribute('title', 'Play Atmosphere Sound');
      showLuxuryToast('Ambient audio paused.');
    }
  });
}

function startAmbientAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 3); // Soft ambient volume

  // Warm chord frequencies: Deep warm C minor luxury chord
  const freqs = [65.41, 130.81, 196.00, 246.94, 392.00];

  oscillators = freqs.map((freq, i) => {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    // Warm Low-pass filter to sound warm and cinematic
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320 + i * 40, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    osc.start();
    return osc;
  });

  masterGain.connect(audioCtx.destination);
  isAudioPlaying = true;
}

function stopAmbientAudio() {
  if (!masterGain || !audioCtx) return;
  masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
  setTimeout(() => {
    oscillators.forEach(osc => osc.stop());
    oscillators = [];
    isAudioPlaying = false;
  }, 1200);
}

/* ==========================================================================
   8. LUXURY TOAST NOTIFICATION HELPER
   ========================================================================== */
function showLuxuryToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'luxury-toast';
  toast.innerHTML = `
    <span style="color: var(--gold-primary); font-size: 1rem;">✦</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fade-out');
    setTimeout(() => toast.remove(), 400);
  }, 3800);
}

// Global Modal Helper
window.openModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }
};
