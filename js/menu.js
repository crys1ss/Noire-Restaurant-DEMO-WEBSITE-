/**
 * NOIRÉ — Menu & Cellar Experience Interactions
 * Tab switching, dietary filters, currency converter, dish inspection modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initMenuTabs();
  initDietaryFilters();
  initCurrencySwitcher();
  initDishModalInspector();
});

/* ==========================================================================
   1. MENU CATEGORY TAB SWITCHING
   ========================================================================== */
function initMenuTabs() {
  const tabBtns = document.querySelectorAll('.menu-tab-btn');
  const sections = document.querySelectorAll('.menu-section-block');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      tabBtns.forEach(b => b.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));

      btn.classList.add('active');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   2. DIETARY CHIP FILTERING
   ========================================================================== */
function initDietaryFilters() {
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.dish-card-luxury');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const filter = chip.getAttribute('data-filter');

      cards.forEach(card => {
        if (filter === 'all') {
          card.style.display = 'grid';
        } else {
          const tags = card.getAttribute('data-tags') || '';
          if (tags.includes(filter)) {
            card.style.display = 'grid';
          } else {
            card.style.display = 'none';
          }
        }
      });
    });
  });
}

/* ==========================================================================
   3. CURRENCY SWITCHER (USD, EUR, GBP, INR)
   ========================================================================== */
const rates = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  INR: { symbol: '₹', rate: 83.5 }
};
let currentCurrency = 'USD';

function initCurrencySwitcher() {
  const currencySelect = document.getElementById('currencySelector');
  if (!currencySelect) return;

  currencySelect.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    updateAllPrices();
    showLuxuryToast(`Currency updated to ${currentCurrency}`);
  });
}

function updateAllPrices() {
  const priceElements = document.querySelectorAll('[data-base-price]');
  const curr = rates[currentCurrency] || rates.USD;

  priceElements.forEach(el => {
    const base = parseFloat(el.getAttribute('data-base-price'));
    if (!isNaN(base)) {
      const converted = Math.round(base * curr.rate);
      el.innerText = `${curr.symbol}${converted.toLocaleString()}`;
    }
  });
}

/* ==========================================================================
   4. DISH DETAIL INSPECTOR MODAL
   ========================================================================== */
function initDishModalInspector() {
  const cards = document.querySelectorAll('.dish-card-luxury');
  let modal = document.getElementById('dishModal');

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'dishModal';
    modal.className = 'luxury-modal';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="closeModal('dishModal')"></div>
      <div class="modal-container">
        <button class="modal-close-btn" onclick="closeModal('dishModal')">✕</button>
        <span class="eyebrow" id="modalDishCourse">COURSE DETAIL</span>
        <h3 id="modalDishTitle" class="font-serif" style="font-size: 2.2rem; margin-bottom: 0.75rem;">Dish Name</h3>
        <p id="modalDishDesc" style="font-size: 1.1rem; color: var(--gold-light); font-style: italic; margin-bottom: 2rem;">Ingredients composition</p>
        
        <div style="border-top: 1px solid var(--border-subtle); padding-top: 1.5rem; margin-bottom: 1.5rem;">
          <h4 style="font-family: var(--font-display); font-size: 0.8rem; letter-spacing: 0.2em; color: var(--gold-primary); margin-bottom: 0.5rem; text-transform: uppercase;">Culinary Technique & Terroir</h4>
          <p id="modalDishStory" style="font-size: 0.95rem; line-height: 1.8;">Details on the wood-fire reduction, aging process, and sustainably harvested coastal ingredients.</p>
        </div>

        <div style="background: var(--bg-tertiary); border: 1px solid var(--border-gold); padding: 1.25rem 1.5rem; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong style="font-family: var(--font-display); font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold-primary); display: block;">Sommelier Pairing</strong>
            <span id="modalDishWine" style="font-size: 0.95rem; color: var(--text-primary);">2018 Domaine de la Romanée-Conti</span>
          </div>
          <span id="modalDishPrice" style="font-family: var(--font-display); font-size: 1.4rem; color: var(--gold-primary);">$45</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.dish-name')?.innerText || 'Dish';
      const notes = card.querySelector('.dish-notes')?.innerText || '';
      const cost = card.querySelector('.dish-cost')?.innerText || '';
      const wine = card.querySelector('.dish-pairing-preview')?.innerText || 'Curated Cellar Selection';
      const story = card.getAttribute('data-story') || 'Cooked over artisanal binchotan charcoal with a 48-hour cold infusion.';

      document.getElementById('modalDishTitle').innerText = name;
      document.getElementById('modalDishDesc').innerText = notes;
      document.getElementById('modalDishPrice').innerText = cost;
      document.getElementById('modalDishWine').innerText = wine.replace('🍷 Pairing: ', '');
      document.getElementById('modalDishStory').innerText = story;

      window.openModal('dishModal');
    });
  });
}
