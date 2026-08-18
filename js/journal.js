/**
 * NOIRÉ — Journal & Press Editorial Controller
 * Article reader modal, category switching, simulated newsletter subscription
 */

document.addEventListener('DOMContentLoaded', () => {
  initJournalFilters();
  initArticleReaderModal();
  initNewsletterForm();
});

function initJournalFilters() {
  const filterChips = document.querySelectorAll('.journal-chip');
  const cards = document.querySelectorAll('.article-card');

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const cat = chip.getAttribute('data-category');

      cards.forEach(card => {
        if (cat === 'all' || card.getAttribute('data-cat') === cat) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initArticleReaderModal() {
  const triggerElements = document.querySelectorAll('.article-card, .journal-featured');
  let modal = document.getElementById('articleModal');

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'articleModal';
    modal.className = 'luxury-modal';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="closeModal('articleModal')"></div>
      <div class="modal-container" style="max-width: 900px; padding: clamp(2rem, 5vw, 4rem);">
        <button class="modal-close-btn" onclick="closeModal('articleModal')">✕</button>
        <span class="eyebrow" id="articleModalCat">EDITORIAL</span>
        <h2 id="articleModalTitle" class="font-serif" style="font-size: clamp(2rem, 3.5vw, 2.8rem); margin-bottom: 1.5rem; line-height: 1.2;">Article Title</h2>
        <div style="display: flex; gap: 2rem; font-family: var(--font-mono); font-size: 0.75rem; color: var(--gold-primary); margin-bottom: 2rem; border-bottom: 1px solid var(--border-subtle); padding-bottom: 1rem;">
          <span id="articleModalAuthor">Antoine Noiré</span>
          <span id="articleModalDate">Autumn Edition</span>
          <span id="articleModalRead">6 Min Read</span>
        </div>
        <div id="articleModalContent" style="font-size: 1.05rem; line-height: 1.9; color: var(--text-secondary);">
          <p style="margin-bottom: 1.5rem;">Article content will load dynamically.</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  triggerElements.forEach(item => {
    item.addEventListener('click', () => {
      const title = item.querySelector('.article-title, h3')?.innerText || 'Editorial Feature';
      const cat = item.querySelector('.article-category, .eyebrow')?.innerText || 'NOIRÉ JOURNAL';
      const excerpt = item.querySelector('.article-excerpt, p')?.innerText || '';

      document.getElementById('articleModalTitle').innerText = title;
      document.getElementById('articleModalCat').innerText = cat;
      document.getElementById('articleModalContent').innerHTML = `
        <p class="lead" style="font-size: 1.35rem; color: var(--gold-light); margin-bottom: 2rem;">“${excerpt}”</p>
        <p style="margin-bottom: 1.5rem;">To dine at Noiré is to surrender to darkness. Not a darkness of absence, but a darkness of profound focus. When peripheral distractions melt into shadow, every acoustic frequency, every drop of 40-year aged balsamic reduction, and every flicker of candle flame is magnified into an unforgettable sensory imprint.</p>
        <blockquote style="border-left: 2px solid var(--gold-primary); padding-left: 1.5rem; margin: 2.5rem 0; font-family: var(--font-serif); font-size: 1.4rem; font-style: italic; color: var(--text-primary);">
          “We do not simply prepare food; we curate an intimate memory suspended between smoke, stone, and time.”
        </blockquote>
        <p style="margin-bottom: 1.5rem;">Our culinary architects spend months deconstructing ancestral fermentation recipes before introducing the singular kiss of binchotan fire. Each course is choreographed to evoke emotions that transcend the plate, forging a communion between guest, ingredient, and the nocturnal atmosphere.</p>
      `;

      window.openModal('articleModal');
    });
  });
}

function initNewsletterForm() {
  const form = document.getElementById('journalNewsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (input && input.value) {
      showLuxuryToast(`Thank you for subscribing to the Noiré Gazette.`);
      input.value = '';
    }
  });
}
