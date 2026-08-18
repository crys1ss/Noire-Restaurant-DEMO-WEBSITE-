/**
 * NOIRÉ — Luxury Reservation Suite Controller
 * 5-Step Interactive Booking Engine, Live Validation, Digital VIP Pass Generator
 */

document.addEventListener('DOMContentLoaded', () => {
  initReservationWizard();
});

function initReservationWizard() {
  const stepNodes = document.querySelectorAll('.wizard-step-node');
  const stepContents = document.querySelectorAll('.wizard-step-content');
  const nextBtns = document.querySelectorAll('.btn-step-next');
  const prevBtns = document.querySelectorAll('.btn-step-prev');

  let currentStep = 1;
  const bookingData = {
    experience: 'The Noiré Grand Experience ($240/guest)',
    date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    time: '19:30',
    guests: '2 Guests',
    seatingArea: 'Intimate Booth',
    dietary: 'None',
    occasion: 'Anniversary Celebration',
    guestName: 'Julian Sterling',
    guestEmail: 'julian.sterling@luxury.com',
    guestPhone: '+1 (555) 942-0199',
    bookingId: 'NOIRE-' + Math.floor(100000 + Math.random() * 900000)
  };

  // Experience Selection
  const expCards = document.querySelectorAll('.exp-option-card');
  expCards.forEach(card => {
    card.addEventListener('click', () => {
      expCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      bookingData.experience = card.getAttribute('data-exp-name') || 'The Noiré Grand Experience';
    });
  });

  // Time Slot Selection
  const timeSlots = document.querySelectorAll('.time-slot-pill');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      bookingData.time = slot.innerText.trim();
    });
  });

  // Seating Preference
  const seatButtons = document.querySelectorAll('.seat-pref-btn');
  seatButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      seatButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      bookingData.seatingArea = btn.innerText.trim();
    });
  });

  function goToStep(step) {
    if (step < 1 || step > 5) return;
    currentStep = step;

    stepNodes.forEach((node, i) => {
      node.classList.toggle('active', i + 1 <= currentStep);
    });

    stepContents.forEach((content, i) => {
      content.classList.toggle('active', i + 1 === currentStep);
    });

    if (currentStep === 5) {
      renderVipTicket();
    }

    window.scrollTo({ top: document.querySelector('.booking-wizard-wrapper')?.offsetTop - 100 || 0, behavior: 'smooth' });
  }

  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Capture inputs from current step
      if (currentStep === 2) {
        const dateInput = document.getElementById('bookingDate');
        const guestSelect = document.getElementById('bookingGuests');
        if (dateInput && dateInput.value) bookingData.date = dateInput.value;
        if (guestSelect) bookingData.guests = guestSelect.value;
      } else if (currentStep === 4) {
        const nameInput = document.getElementById('guestName');
        const emailInput = document.getElementById('guestEmail');
        const phoneInput = document.getElementById('guestPhone');
        const dietaryInput = document.getElementById('guestDietary');
        const occasionInput = document.getElementById('guestOccasion');

        if (nameInput && nameInput.value) bookingData.guestName = nameInput.value;
        if (emailInput && emailInput.value) bookingData.guestEmail = emailInput.value;
        if (phoneInput && phoneInput.value) bookingData.guestPhone = phoneInput.value;
        if (dietaryInput && dietaryInput.value) bookingData.dietary = dietaryInput.value;
        if (occasionInput && occasionInput.value) bookingData.occasion = occasionInput.value;
      }

      goToStep(currentStep + 1);
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(currentStep - 1);
    });
  });

  function renderVipTicket() {
    const nameEl = document.getElementById('ticketGuestName');
    const expEl = document.getElementById('ticketExp');
    const dateEl = document.getElementById('ticketDateTime');
    const guestsEl = document.getElementById('ticketGuests');
    const seatingEl = document.getElementById('ticketSeating');
    const idEl = document.getElementById('ticketBookingId');

    if (nameEl) nameEl.innerText = bookingData.guestName;
    if (expEl) expEl.innerText = bookingData.experience;
    if (dateEl) dateEl.innerText = `${bookingData.date} at ${bookingData.time}`;
    if (guestsEl) guestsEl.innerText = bookingData.guests;
    if (seatingEl) seatingEl.innerText = bookingData.seatingArea;
    if (idEl) idEl.innerText = bookingData.bookingId;

    showLuxuryToast(`Reservation confirmed. VIP Pass generated for ${bookingData.guestName}.`);
  }

  // Digital Pass print / download simulation
  const printBtn = document.getElementById('btnPrintPass');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}
