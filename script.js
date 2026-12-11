document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Interactive Field Map (Sync SVG Pins & Legend List)
  const mapPins = document.querySelectorAll('.map-pin');
  const spotRows = document.querySelectorAll('.spot-row');
  const selectedSpotNum = document.getElementById('selectedSpotNum');
  const selectedSpotName = document.getElementById('selectedSpotName');
  const selectedSpotPrice = document.getElementById('selectedSpotPrice');
  const bookSpotBtn = document.getElementById('bookSpotBtn');

  let currentSpot = {
    id: '1',
    name: 'Welcome Gate',
    price: '₹1,00,000',
  };

  function selectSpot(spotId) {
    const targetRow = document.querySelector(`.spot-row[data-spot="${spotId}"]`);
    if (!targetRow) return;

    spotRows.forEach((r) => r.classList.remove('active'));
    mapPins.forEach((p) => p.classList.remove('active'));

    targetRow.classList.add('active');
    const targetPin = document.querySelector(`.map-pin[data-spot="${spotId}"]`);
    if (targetPin) targetPin.classList.add('active');

    currentSpot = {
      id: spotId,
      name: targetRow.dataset.name,
      price: targetRow.dataset.price,
    };

    if (selectedSpotNum) selectedSpotNum.textContent = currentSpot.id;
    if (selectedSpotName) selectedSpotName.textContent = currentSpot.name;
    if (selectedSpotPrice) selectedSpotPrice.textContent = currentSpot.price;
  }

  // Initialize pin 1 active
  selectSpot('1');

  spotRows.forEach((row) => {
    row.addEventListener('click', () => selectSpot(row.dataset.spot));
    row.addEventListener('mouseenter', () => selectSpot(row.dataset.spot));
  });

  mapPins.forEach((pin) => {
    pin.addEventListener('click', () => selectSpot(pin.dataset.spot));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectSpot(pin.dataset.spot);
      }
    });
  });

  // Modal Logic (Sponsor vs Athlete)
  const modal = document.getElementById('inquiryModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalTabs = document.querySelectorAll('.modal-tab');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const brandRow = document.getElementById('brandRow');
  const interestLabel = document.getElementById('interestLabel');
  const interestSelect = document.getElementById('interestSelect');
  const inquiryForm = document.getElementById('inquiryForm');
  const formSuccess = document.getElementById('formSuccess');
  const successSummary = document.getElementById('successSummary');
  const copySummaryBtn = document.getElementById('copySummaryBtn');

  const sponsorOptions = [
    { value: 'Title Sponsor (₹3,00,000)', label: 'Title Sponsor — Own The Event (₹3,00,000)' },
    { value: 'Back Stage, main stage (₹1,50,000)', label: 'Back Stage, main stage (₹1,50,000)' },
    { value: 'Co-Sponsor (₹1,00,000)', label: 'Co-Sponsor (₹1,00,000)' },
    { value: 'Welcome Gate (₹1,00,000)', label: '1 · Welcome Gate (₹1,00,000)' },
    { value: 'Green Room (On request)', label: '3 · Green Room Partner (On request)' },
    { value: 'Emergency Gate (₹50,000)', label: '8 · Emergency Gate (₹50,000)' },
    { value: 'Side Gate (₹50,000)', label: 'Side Gate (₹50,000)' },
    { value: 'Selfie Zone (₹40,000)', label: '4 · Selfie Zone (₹40,000)' },
    { value: 'Branding Towers ×6 (₹30,000 each)', label: '6 · Branding Tower 12\'×6\' (₹30,000 each)' },
    { value: 'Road Gate (₹25,000)', label: 'Road Gate (₹25,000)' },
    { value: 'Box Pillars ×14 (₹10,000 each)', label: '7 · Box Pillar 6\'×4\' (₹10,000 each)' },
    { value: 'LED Giant Screen, 30 sec (₹5,000)', label: '5 · LED Giant Screen, 30-sec ad (₹5,000)' },
    { value: 'Back Gate (On request)', label: '9 · Back Gate (On request)' },
    { value: 'Individual Game Sponsor - 1 Game (₹30,000)', label: 'Individual Game Sponsor — 1 Game (₹30,000)' },
    { value: 'Individual Game Sponsor - 2 Games (₹50,000)', label: 'Individual Game Sponsor — 2 Games (₹50,000)' },
    { value: 'T-Shirt Sponsor (₹35,000)', label: 'Merch — Event T-Shirt Sponsor (₹35,000)' },
    { value: 'Game T-Shirt Sponsor (₹10,000)', label: 'Merch — Game T-Shirt Sponsor (₹10,000)' },
    { value: 'Trophy & Medal Sponsor (₹50,000)', label: 'Merch — Trophy & Medal Sponsor (₹50,000)' },
    { value: "A Zone Stall (10'x8' - ₹20,000)", label: "A Zone Stall (10'×8' · ₹20,000)" },
    { value: "B Zone Stall (10'x7' - ₹15,000)", label: "B Zone Stall (10'×7' · ₹15,000)" },
    { value: "C Zone Stall (10'x7' - ₹15,000)", label: "C Zone Stall (10'×7' · ₹15,000)" },
    { value: "D Zone Stall (10'x7' - ₹15,000)", label: "D Zone Stall (10'×7' · ₹15,000)" },
  ];

  const athleteOptions = [
    { value: 'Arm Wrestling', label: '01 · Arm Wrestling (PAFI & WB Assoc.)' },
    { value: 'Strict Curl', label: '02 · Strict Curl (Men 65/80/80+ kg & Women Open)' },
    { value: 'Ego Lifting', label: '03 · Ego Lifting (Max-Weight Showdown)' },
    { value: 'Fitness Championship', label: '04 · Fitness Championship (Bodybuilding / Physique / Model)' },
    { value: 'Strengthlifting', label: '05 · Strengthlifting (WB Assoc. & Incline Bench)' },
  ];

  let activeMode = 'sponsor';

  function setModalMode(mode, prefillValue = '') {
    activeMode = mode;
    modalTabs.forEach((t) => {
      t.classList.toggle('active', t.dataset.tab === mode);
    });

    if (mode === 'athlete') {
      modalEyebrow.textContent = 'COMPETITOR ENTRY · 26–27 DEC 2026';
      modalTitle.textContent = 'ATHLETE REGISTRATION';
      brandRow.querySelector('label').textContent = 'Gym / Club / City';
      brandRow.querySelector('input').placeholder = 'Your gym or city';
      interestLabel.textContent = 'Select Championship';
      populateSelect(athleteOptions, prefillValue);
    } else {
      modalEyebrow.textContent = 'SPONSORSHIP & STALL INQUIRY';
      modalTitle.textContent = 'BOOK YOUR POSITION';
      brandRow.querySelector('label').textContent = 'Brand / Company / Gym Name';
      brandRow.querySelector('input').placeholder = 'Brand or organisation';
      interestLabel.textContent = 'Selected Position / Zone';
      populateSelect(sponsorOptions, prefillValue);
    }

    inquiryForm.hidden = false;
    formSuccess.hidden = true;
  }

  function populateSelect(options, prefill) {
    interestSelect.innerHTML = '';
    options.forEach((opt) => {
      const el = document.createElement('option');
      el.value = opt.value;
      el.textContent = opt.label;
      if (prefill && opt.value.toLowerCase().includes(prefill.toLowerCase())) {
        el.selected = true;
      }
      interestSelect.appendChild(el);
    });
  }

  function openModal(mode = 'sponsor', prefill = '') {
    setModalMode(mode, prefill);
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.openModal, btn.dataset.prefill || '');
    });
  });

  if (bookSpotBtn) {
    bookSpotBtn.addEventListener('click', () => {
      openModal('sponsor', currentSpot.name);
    });
  }

  modalTabs.forEach((tab) => {
    tab.addEventListener('click', () => setModalMode(tab.dataset.tab));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  let latestSummaryText = '';

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const brand = document.getElementById('brandName').value.trim() || 'N/A';
    const interest = interestSelect.value;
    const notes = document.getElementById('notes').value.trim() || 'None';

    const typeLabel = activeMode === 'athlete' ? 'Athlete Registration' : 'Sponsor / Stall Inquiry';
    latestSummaryText =
      `SuperGym Classic 2026 — ${typeLabel}\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Brand/Gym: ${brand}\n` +
      `Selection: ${interest}\n` +
      `Notes: ${notes}`;

    successSummary.textContent = `Thank you, ${name}! Your ${typeLabel.toLowerCase()} for "${interest}" has been prepared.`;
    inquiryForm.hidden = true;
    formSuccess.hidden = false;
  });

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(latestSummaryText);
        copySummaryBtn.textContent = 'Copied to Clipboard!';
        setTimeout(() => {
          copySummaryBtn.textContent = 'Copy Inquiry Summary';
        }, 2200);
      } catch {
        copySummaryBtn.textContent = 'Summary Ready';
      }
    });
  }
});
