document.addEventListener('DOMContentLoaded', () => {
  // 1. Hamburger / Mobile Navigation Toggle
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

  // 2. Homepage Banner Slider
  const slides = document.querySelectorAll('.banner-slider .slide');
  const dots = document.querySelectorAll('#sliderDots .dot');
  const prevSlideBtn = document.getElementById('prevSlide');
  const nextSlideBtn = document.getElementById('nextSlide');
  let slideIdx = 0;

  function showSlide(idx) {
    if (!slides.length) return;
    slideIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIdx));
  }

  if (slides.length) {
    if (prevSlideBtn) prevSlideBtn.addEventListener('click', () => showSlide(slideIdx - 1));
    if (nextSlideBtn) nextSlideBtn.addEventListener('click', () => showSlide(slideIdx + 1));
    dots.forEach((d) => {
      d.addEventListener('click', () => showSlide(Number(d.dataset.slide)));
    });
    setInterval(() => showSlide(slideIdx + 1), 5500);
  }

  // 3. Sports Events SE 1 - SE 8 Split Box
  const seData = {
    se1: {
      badge: 'SE 1 · PAFI & WB ARMWRESTLING',
      title: 'ARM WRESTLING CHAMPIONSHIP',
      price: 'Nomination Open',
      desc: 'PAFI and WB Armwrestling Association. Right and left hand, junior and women. Men Open COC for ₹20,000.',
      rules: [
        'Official PAFI & WB Armwrestling Association table rules apply.',
        'Weigh-in begins at 9:30 AM on event day; carry valid photo ID.',
        'Elbow must stay on pad; referee foul calls are final.',
      ],
      contact: 'Subhajit Dey',
      option: 'Arm Wrestling',
    },
    se2: {
      badge: 'SE 2 · FIRST TIME IN BENGAL',
      title: 'STRICT CURL',
      price: 'Nomination Open',
      desc: 'First time in Bengal. Weight classes: Men 65 kg, 80 kg, and 80+ kg, plus Women Open.',
      rules: [
        'Back, glutes, and shoulders must remain flat against the wall.',
        'Strict bar path with no hip thrust or leg drive allowed.',
        'Best of 3 attempts; highest clean single-rep lift wins.',
      ],
      contact: 'Amit Kumar Ghosh',
      option: 'Strict Curl',
    },
    se3: {
      badge: 'SE 3 · CENTRAL ARENA SHOWDOWN',
      title: 'EGO LIFTING',
      price: 'Nomination Open',
      desc: 'Max-weight showdown: weighted dips and pull-ups, dumbbell press, EZ-bar curl, and rack pull.',
      rules: [
        'Full lockout and controlled eccentric required for every rep.',
        'Lifting belts and wrist wraps permitted; straps allowed on rack pull only.',
        'Judges signal start and rack commands on every attempt.',
      ],
      contact: 'Amit Kumar Ghosh',
      option: 'Ego Lifting',
    },
    se4: {
      badge: 'SE 4 · MAIN STAGE',
      title: 'BODYBUILDING',
      price: 'Nomination Open',
      desc: 'Premier bodybuilding competition on the Main Stage in front of 10,000+ spectators and federation judges.',
      rules: [
        'Compulsory poses plus 60-second free posing routine for finalists.',
        'Standard competition trunks and clean stage tan required.',
        'Pre-judging begins Day 1 afternoon; finals on Main Stage.',
      ],
      contact: 'Neha',
      option: 'Fitness Championship',
    },
    se5: {
      badge: 'SE 5 · MAIN STAGE',
      title: "MEN'S & WOMEN'S PHYSIQUE",
      price: 'Nomination Open',
      desc: "Athletic aesthetics, symmetry, and stage presentation across Men's Physique and Women's Physique.",
      rules: [
        "Board shorts for Men's Physique; two-piece competition attire for Women.",
        'Quarter turns and comparison rounds judged on proportion and conditioning.',
        'Check-in and athlete numbering 2 hours prior to stage call.',
      ],
      contact: 'Neha',
      option: 'Fitness Championship',
    },
    se6: {
      badge: 'SE 6 · MAIN STAGE SHOWCASE',
      title: 'DENIM MODEL',
      price: 'Nomination Open',
      desc: 'Lifestyle fitness & ramp presentation on the Main Stage combining athletic physique with stage confidence.',
      rules: [
        'Fitted denim attire; footwear and styling guidelines shared post-nomination.',
        'Judged on stage walk, posture, aesthetics, and crowd presence.',
        'Open to both male and female fitness models.',
      ],
      contact: 'Neha',
      option: 'Fitness Championship',
    },
    se7: {
      badge: 'SE 7 · LIFTING STAGE',
      title: 'STRENGTHLIFTING',
      price: 'Nomination Open',
      desc: 'Open WB Strengthlifting championship officiated with the WB Strengthlifting Association.',
      rules: [
        'Official WB Strengthlifting Association weight classes and lift commands.',
        'Three attempts per lift; total determines podium ranking.',
        'Approved singlet and flat-soled lifting shoes required.',
      ],
      contact: 'Amit Kumar Ghosh',
      option: 'Strengthlifting',
    },
    se8: {
      badge: 'SE 8 · LIFTING STAGE',
      title: 'INCLINE BENCH PRESS',
      price: 'Nomination Open',
      desc: 'Heavy incline barbell press showdown on the Lifting Stage alongside Open WB Strengthlifting.',
      rules: [
        'Bar must touch chest with a visible pause before press command.',
        'Feet must remain planted; glutes stay on bench throughout the lift.',
        'Spotters and calibrated plates provided on stage.',
      ],
      contact: 'Subhajit Dey',
      option: 'Strengthlifting',
    },
  };

  const seTabs = document.querySelectorAll('.se-tab');
  const seBadge = document.getElementById('seBadge');
  const seTitle = document.getElementById('seTitle');
  const sePrice = document.getElementById('sePrice');
  const seDesc = document.getElementById('seDesc');
  const seRules = document.getElementById('seRules');
  const seContact = document.getElementById('seContact');
  const seRegisterBtn = document.getElementById('seRegisterBtn');
  let activeSeKey = 'se1';

  function selectSe(key) {
    const item = seData[key];
    if (!item || !seTitle) return;
    activeSeKey = key;
    seTabs.forEach((t) => {
      const active = t.dataset.se === key;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    seBadge.textContent = item.badge;
    seTitle.textContent = item.title;
    sePrice.textContent = item.price;
    seDesc.textContent = item.desc;
    seContact.textContent = item.contact;
    seRules.innerHTML = item.rules.map((r) => `<li>${r}</li>`).join('');
  }

  if (seTabs.length) {
    seTabs.forEach((t) => t.addEventListener('click', () => selectSe(t.dataset.se)));
    if (seRegisterBtn) {
      seRegisterBtn.addEventListener('click', () => {
        openModal('athlete', seData[activeSeKey].option);
      });
    }
  }

  // 4. Sponsorship Category Search & Specific Deliverables
  const sponsorCategories = [
    {
      id: 'title',
      tag: 'EXCLUSIVE TIER · ONE BRAND ONLY',
      name: 'Title Sponsor',
      price: '₹3,00,000',
      summary: 'One brand only. Your name leads Super Gym Classic 2026 across all stages, media, and ground branding.',
      deliverables: [
        'Continuous LED Screen: Your brand runs on the LED screen through both days.',
        'Logo on Event T-Shirts worn across the ground.',
        'Branding & Media Placement: Posters, banners, stage backdrop & social media.',
        'Prime Booth: A stall in the highest-footfall spot on the ground.',
        'Stage & Content Access: Stage access plus rights to event photos and videos.',
        'Speaking Slot & Anchor Shout-Outs on both days.',
        'After-Party & Refreshments invitations for your team.',
        'Networking with gym owners, athletes, and partners.',
      ],
      prefill: 'Title Sponsor (₹3,00,000)',
    },
    {
      id: 'backstage',
      tag: 'MAIN STAGE · FRONT-ROW PARTNER',
      name: 'Back Stage (Main Stage)',
      price: '₹1,50,000',
      summary: 'The backdrop behind every pose, lift, and prize ceremony on the Main Stage.',
      deliverables: [
        'Full main stage backdrop branding visible in every photo and video.',
        'Anchor shout-outs during Bodybuilding, Physique, and Prize Ceremonies.',
        'High-visibility logo placement across official event creatives.',
      ],
      prefill: 'Back Stage, main stage (₹1,50,000)',
    },
    {
      id: 'cosponsor',
      tag: 'PARTNER · FRONT-ROW POSITION',
      name: 'Co-Sponsor',
      price: '₹1,00,000',
      summary: 'Top billing alongside the Title Sponsor, on the ground and online.',
      deliverables: [
        'Co-branding on main banners, digital promotions, and stage wings.',
        'Priority LED screen rotation across both days.',
        'VIP hospitality and networking access with gym owners.',
      ],
      prefill: 'Co-Sponsor (₹1,00,000)',
    },
    {
      id: 'welcomegate',
      tag: 'MAIN ENTRY · HIGHEST FOOTFALL',
      name: 'Welcome Gate',
      price: '₹1,00,000',
      summary: 'The first thing every athlete and 10,000+ visitors walk through on Pari Road.',
      deliverables: [
        'Exclusive branding on the Main Entry Welcome Arch.',
        'Seen by 100% of arriving athletes, coaches, and families.',
        'Ideal for flagship brand recall and photo check-ins.',
      ],
      prefill: 'Welcome Gate (₹1,00,000)',
    },
    {
      id: 'greenroom',
      tag: 'NEW FOR 2026 · ONE BRAND ONLY',
      name: 'Green Room Partner',
      price: 'On request',
      summary: 'Where every athlete gets ready. The last thing they see before the stage is your brand.',
      deliverables: [
        'Naming Rights: "[Your Brand] Green Room" on signage and schedule.',
        'Full Room Branding: Walls, mirrors, and athlete pump-up area.',
        'Product in Their Hands: Direct sampling of supplements, hydration, or oils.',
        'Backstage Content: Athlete prep photos & videos with your brand in frame.',
      ],
      prefill: 'Green Room (On request)',
    },
    {
      id: 'trophy',
      tag: 'EVERY PODIUM · MERCHANDISE',
      name: 'Trophy & Medal Sponsor',
      price: '₹50,000',
      summary: 'Your brand on every trophy and medal handed out across all five championships.',
      deliverables: [
        'Logo engraved/printed on all winner trophies and medals.',
        'Podium photo visibility with every champion.',
        'Social media winner post mentions.',
      ],
      prefill: 'Trophy & Medal Sponsor (₹50,000)',
    },
    {
      id: 'gates',
      tag: 'VENUE BRANDING · FIXED POSITION',
      name: 'Emergency Gate / Side Gate',
      price: '₹50,000',
      summary: 'High-visibility perimeter gate branding on Lake Gate Road / Main Road.',
      deliverables: [
        'Full gate arch structure branding for both event days.',
        'Constant visibility to street traffic and ground visitors.',
      ],
      prefill: 'Emergency Gate (₹50,000)',
    },
    {
      id: 'selfie',
      tag: 'CENTRAL ARENA · ENGAGEMENT',
      name: 'Selfie Zone',
      price: '₹40,000',
      summary: 'Dedicated interactive photo booth at the centre of the ground.',
      deliverables: [
        'Custom-branded photo backdrop in the highest-engagement central zone.',
        'Organic social media reach as visitors tag and share photos.',
      ],
      prefill: 'Selfie Zone (₹40,000)',
    },
    {
      id: 'tshirt',
      tag: 'MERCHANDISE · GROUND-WIDE',
      name: 'Event T-Shirt Sponsor',
      price: '₹35,000',
      summary: 'Your brand logo printed on official Event T-shirts worn across the ground.',
      deliverables: [
        'Prominent chest/sleeve branding on official athlete & crew T-shirts.',
        'Lasting brand recall long after the two-day festival.',
      ],
      prefill: 'T-Shirt Sponsor (₹35,000)',
    },
    {
      id: 'game',
      tag: 'GAMES & MERCH · CHAMPIONSHIP',
      name: 'Individual Game Sponsor (1 / 2 Games)',
      price: '₹30,000 / ₹50,000',
      summary: 'Put your name on Bodybuilding, Arm Wrestling, Ego Lifting, Strict Curl, Strengthlifting, or Denim Model.',
      deliverables: [
        '1 Game for ₹30,000 or 2 Games for ₹50,000.',
        'Dedicated stage branding & anchor callouts during your chosen game.',
        'Prize presentation opportunity on stage.',
      ],
      prefill: 'Individual Game Sponsor - 1 Game (₹30,000)',
    },
    {
      id: 'tower',
      tag: 'VENUE BRANDING · 6 TOWERS',
      name: "Branding Tower (12'×6', each)",
      price: '₹30,000',
      summary: 'Tall 12×6 ft freestanding branding towers positioned across key ground sightlines.',
      deliverables: [
        '360-degree ground visibility across 6 prime tower locations.',
        'Host support for placement and setup.',
      ],
      prefill: 'Branding Towers ×6 (₹30,000 each)',
    },
    {
      id: 'roadgate',
      tag: 'VENUE BRANDING · ROAD ACCESS',
      name: 'Road Gate',
      price: '₹25,000',
      summary: 'Perimeter road gate branding facing incoming Kalyani traffic.',
      deliverables: [
        'Full gate banner visibility across both days.',
        'Seen by pedestrians and commuters around ITI More.',
      ],
      prefill: 'Road Gate (₹25,000)',
    },
    {
      id: 'pillar',
      tag: 'VENUE BRANDING · 14 PILLARS',
      name: "Box Pillar (6'×4', each)",
      price: '₹10,000',
      summary: '14 box pillars lining the central walkways and audience zones.',
      deliverables: [
        'Eye-level branding along high-traffic crowd walkways.',
        'Cost-effective entry point for local & regional brands.',
      ],
      prefill: 'Box Pillars ×14 (₹10,000 each)',
    },
    {
      id: 'led',
      tag: 'DIGITAL SCREEN · 30-SEC AD',
      name: 'LED Giant Screen (30 sec)',
      price: '₹5,000',
      summary: '30-second video or motion ad slots on the Main Stage LED Giant Screen.',
      deliverables: [
        'High-impact digital ad playback between competition rounds.',
        'Instant audio-visual reach to the entire crowd.',
      ],
      prefill: 'LED Giant Screen, 30 sec (₹5,000)',
    },
  ];

  const sponsorSearchInput = document.getElementById('sponsorSearchInput');
  const sponsorCategoryList = document.getElementById('sponsorCategoryList');
  const delivTag = document.getElementById('delivTag');
  const delivTitle = document.getElementById('delivTitle');
  const delivPrice = document.getElementById('delivPrice');
  const delivSummary = document.getElementById('delivSummary');
  const delivList = document.getElementById('delivList');
  const delivInquireBtn = document.getElementById('delivInquireBtn');
  let activeSponsorCat = sponsorCategories[0];

  function renderSponsorCategories(filter = '') {
    if (!sponsorCategoryList) return;
    const q = filter.trim().toLowerCase();
    const filtered = sponsorCategories.filter(
      (c) => c.name.toLowerCase().includes(q) || c.price.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
    );
    sponsorCategoryList.innerHTML = '';
    if (!filtered.length) {
      sponsorCategoryList.innerHTML = '<div class="sc-item"><span>No matching category found.</span></div>';
      return;
    }
    filtered.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sc-item' + (cat.id === activeSponsorCat.id ? ' active' : '');
      btn.innerHTML = `<strong>${cat.name}</strong><span>${cat.price}</span>`;
      btn.addEventListener('click', () => selectSponsorCategory(cat));
      sponsorCategoryList.appendChild(btn);
    });
  }

  function selectSponsorCategory(cat) {
    activeSponsorCat = cat;
    if (delivTag) delivTag.textContent = cat.tag;
    if (delivTitle) delivTitle.textContent = cat.name.toUpperCase();
    if (delivPrice) delivPrice.textContent = cat.price;
    if (delivSummary) delivSummary.textContent = cat.summary;
    if (delivList) {
      delivList.innerHTML = cat.deliverables.map((d) => `<li>${d}</li>`).join('');
    }
    renderSponsorCategories(sponsorSearchInput ? sponsorSearchInput.value : '');
  }

  if (sponsorCategoryList) {
    selectSponsorCategory(sponsorCategories[0]);
    if (sponsorSearchInput) {
      sponsorSearchInput.addEventListener('input', (e) => renderSponsorCategories(e.target.value));
    }
    if (delivInquireBtn) {
      delivInquireBtn.addEventListener('click', () => {
        openModal('sponsor', activeSponsorCat.prefill);
      });
    }
  }

  // 5. Top View of Stalls (52 Stalls, Occupied Auto-Blocked, Search)
  const zoneARow = document.getElementById('zoneARow');
  const zoneBRow = document.getElementById('zoneBRow');
  const zoneCRow = document.getElementById('zoneCRow');
  const zoneDRow = document.getElementById('zoneDRow');
  const stallSearchInput = document.getElementById('stallSearchInput');
  const stallZoneFilter = document.getElementById('stallZoneFilter');
  const stallStatusPill = document.getElementById('stallStatusPill');
  const selectedStallTitle = document.getElementById('selectedStallTitle');
  const selectedStallMeta = document.getElementById('selectedStallMeta');
  const bookStallBtn = document.getElementById('bookStallBtn');

  // 52 stalls across A (14), B (10), C (16), D (12)
  const occupiedStalls = new Set(['A1', 'A4', 'A9', 'B2', 'B6', 'C3', 'C8', 'C12', 'D2', 'D7']);
  const zoneInfo = {
    A: { count: 14, size: "10'×8'", price: '₹20,000', prefill: "A Zone Stall (10'x8' - ₹20,000)" },
    B: { count: 10, size: "10'×7'", price: '₹15,000', prefill: "B Zone Stall (10'x7' - ₹15,000)" },
    C: { count: 16, size: "10'×7'", price: '₹15,000', prefill: "C Zone Stall (10'x7' - ₹15,000)" },
    D: { count: 12, size: "10'×7'", price: '₹15,000', prefill: "D Zone Stall (10'x7' - ₹15,000)" },
  };
  let selectedStallId = null;

  function buildStallGrid() {
    const containers = { A: zoneARow, B: zoneBRow, C: zoneCRow, D: zoneDRow };
    Object.entries(zoneInfo).forEach(([zone, cfg]) => {
      const container = containers[zone];
      if (!container) return;
      container.innerHTML = '';
      for (let i = 1; i <= cfg.count; i++) {
        const id = `${zone}${i}`;
        const isBooked = occupiedStalls.has(id);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'stall-btn' + (isBooked ? ' booked' : '');
        btn.dataset.stallId = id;
        btn.dataset.zone = zone;
        btn.textContent = id;
        btn.title = isBooked ? `${id} — Occupied (Blocked)` : `${id} — Available (${cfg.size} · ${cfg.price})`;
        if (isBooked) {
          btn.disabled = true;
        } else {
          btn.addEventListener('click', () => selectStall(id));
        }
        container.appendChild(btn);
      }
    });
  }

  function updateStallResult(id) {
    const zone = id.charAt(0).toUpperCase();
    const cfg = zoneInfo[zone];
    if (!cfg) return;
    const isBooked = occupiedStalls.has(id);

    if (isBooked) {
      stallStatusPill.textContent = 'ALREADY BOOKED · BLOCKED';
      stallStatusPill.className = 'status-pill booked';
      selectedStallTitle.textContent = `Stall ${id} (${zone} Zone)`;
      selectedStallMeta.textContent = `This stall is already occupied and automatically blocked. Please choose another open stall.`;
      bookStallBtn.disabled = true;
    } else {
      stallStatusPill.textContent = 'AVAILABLE';
      stallStatusPill.className = 'status-pill available';
      selectedStallTitle.textContent = `Stall ${id} · ${zone} Zone (${cfg.size})`;
      selectedStallMeta.textContent = `Price: ${cfg.price}/- · Ready for booking across both event days (26–27 Dec 2026).`;
      bookStallBtn.disabled = false;
    }
  }

  function selectStall(id) {
    if (occupiedStalls.has(id)) {
      updateStallResult(id);
      return;
    }
    selectedStallId = id;
    document.querySelectorAll('.stall-btn').forEach((b) => {
      b.classList.toggle('selected', b.dataset.stallId === id);
    });
    updateStallResult(id);
  }

  function filterStalls() {
    const q = (stallSearchInput ? stallSearchInput.value : '').trim().toUpperCase();
    const z = stallZoneFilter ? stallZoneFilter.value : 'ALL';

    document.querySelectorAll('.stall-btn').forEach((b) => {
      const matchZone = z === 'ALL' || b.dataset.zone === z;
      const matchQuery = !q || b.dataset.stallId.includes(q) || `${b.dataset.zone} ZONE`.includes(q);
      b.classList.toggle('dimmed', !(matchZone && matchQuery));
    });

    if (/^[ABCD]\d{1,2}$/.test(q)) {
      const zone = q.charAt(0);
      const num = Number(q.slice(1));
      if (num >= 1 && num <= zoneInfo[zone].count) {
        updateStallResult(q);
        if (!occupiedStalls.has(q)) {
          selectedStallId = q;
          document.querySelectorAll('.stall-btn').forEach((b) => {
            b.classList.toggle('selected', b.dataset.stallId === q);
          });
        }
      }
    }
  }

  if (zoneARow) {
    buildStallGrid();
    if (stallSearchInput) stallSearchInput.addEventListener('input', filterStalls);
    if (stallZoneFilter) stallZoneFilter.addEventListener('change', filterStalls);
    if (bookStallBtn) {
      bookStallBtn.addEventListener('click', () => {
        if (!selectedStallId) return;
        const zone = selectedStallId.charAt(0);
        openModal('sponsor', zoneInfo[zone].prefill, `Requested Stall ID: ${selectedStallId}`);
      });
    }
  }

  // 6. Interactive Field Map (venue.html)
  const mapPins = document.querySelectorAll('.map-pin');
  const spotRows = document.querySelectorAll('.spot-row');
  const selectedSpotNum = document.getElementById('selectedSpotNum');
  const selectedSpotName = document.getElementById('selectedSpotName');
  const selectedSpotPrice = document.getElementById('selectedSpotPrice');
  const bookSpotBtn = document.getElementById('bookSpotBtn');

  let currentSpot = { id: '1', name: 'Welcome Gate', price: '₹1,00,000' };

  function selectSpot(spotId) {
    const targetRow = document.querySelector(`.spot-row[data-spot="${spotId}"]`);
    if (!targetRow) return;
    spotRows.forEach((r) => r.classList.remove('active'));
    mapPins.forEach((p) => p.classList.remove('active'));
    targetRow.classList.add('active');
    const targetPin = document.querySelector(`.map-pin[data-spot="${spotId}"]`);
    if (targetPin) targetPin.classList.add('active');
    currentSpot = { id: spotId, name: targetRow.dataset.name, price: targetRow.dataset.price };
    if (selectedSpotNum) selectedSpotNum.textContent = currentSpot.id;
    if (selectedSpotName) selectedSpotName.textContent = currentSpot.name;
    if (selectedSpotPrice) selectedSpotPrice.textContent = currentSpot.price;
  }

  if (spotRows.length) {
    selectSpot('1');
    spotRows.forEach((row) => {
      row.addEventListener('click', () => selectSpot(row.dataset.spot));
      row.addEventListener('mouseenter', () => selectSpot(row.dataset.spot));
    });
    mapPins.forEach((pin) => {
      pin.addEventListener('click', () => selectSpot(pin.dataset.spot));
    });
  }

  // 7. Inquiry / Nomination Modal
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
    { value: 'Branding Towers ×6 (₹30,000 each)', label: "6 · Branding Tower 12'×6' (₹30,000 each)" },
    { value: 'Road Gate (₹25,000)', label: 'Road Gate (₹25,000)' },
    { value: 'Box Pillars ×14 (₹10,000 each)', label: "7 · Box Pillar 6'×4' (₹10,000 each)" },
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
    { value: 'Arm Wrestling', label: 'SE 1 · Arm Wrestling (PAFI & WB Assoc.)' },
    { value: 'Strict Curl', label: 'SE 2 · Strict Curl (Men 65/80/80+ kg & Women Open)' },
    { value: 'Ego Lifting', label: 'SE 3 · Ego Lifting (Max-Weight Showdown)' },
    { value: 'Fitness Championship', label: 'SE 4–6 · Bodybuilding / Physique / Denim Model' },
    { value: 'Strengthlifting', label: 'SE 7–8 · Strengthlifting & Incline Bench Press' },
  ];

  let activeMode = 'sponsor';

  function populateSelect(options, prefill) {
    if (!interestSelect) return;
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

  function setModalMode(mode, prefillValue = '', notePrefill = '') {
    activeMode = mode;
    modalTabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === mode));

    if (mode === 'athlete') {
      modalEyebrow.textContent = 'COMPETITOR NOMINATION · 26–27 DEC 2026';
      modalTitle.textContent = 'ATHLETE NOMINATION';
      brandRow.querySelector('label').textContent = 'Gym / Club / City';
      brandRow.querySelector('input').placeholder = 'Your gym or city';
      interestLabel.textContent = 'Select Sports Event';
      populateSelect(athleteOptions, prefillValue);
    } else {
      modalEyebrow.textContent = 'SPONSORSHIP & STALL INQUIRY';
      modalTitle.textContent = 'BOOK YOUR POSITION';
      brandRow.querySelector('label').textContent = 'Brand / Company / Gym Name';
      brandRow.querySelector('input').placeholder = 'Brand or organisation';
      interestLabel.textContent = 'Selected Category / Stall';
      populateSelect(sponsorOptions, prefillValue);
    }

    const notesEl = document.getElementById('notes');
    if (notesEl && notePrefill) notesEl.value = notePrefill;
    if (inquiryForm) inquiryForm.hidden = false;
    if (formSuccess) formSuccess.hidden = true;
  }

  function openModal(mode = 'sponsor', prefill = '', notePrefill = '') {
    if (!modal) return;
    setModalMode(mode, prefill, notePrefill);
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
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
    bookSpotBtn.addEventListener('click', () => openModal('sponsor', currentSpot.name));
  }

  modalTabs.forEach((tab) => {
    tab.addEventListener('click', () => setModalMode(tab.dataset.tab));
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  let latestSummaryText = '';
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const brand = document.getElementById('brandName').value.trim() || 'N/A';
      const interest = interestSelect.value;
      const notes = document.getElementById('notes').value.trim() || 'None';
      const typeLabel = activeMode === 'athlete' ? 'Athlete Nomination' : 'Sponsor / Stall Inquiry';

      latestSummaryText =
        `SuperGym Classic 2026 — ${typeLabel}\nName: ${name}\nPhone: ${phone}\nBrand/Gym: ${brand}\nSelection: ${interest}\nNotes: ${notes}`;

      successSummary.textContent = `Thank you, ${name}! Your ${typeLabel.toLowerCase()} for "${interest}" is ready.`;
      inquiryForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(latestSummaryText);
        copySummaryBtn.textContent = 'Copied to Clipboard!';
        setTimeout(() => { copySummaryBtn.textContent = 'Copy Summary'; }, 2200);
      } catch {
        copySummaryBtn.textContent = 'Summary Ready';
      }
    });
  }

  // 8. Contact Person Calendar & Time Meeting Modal
  const meetingModal = document.getElementById('meetingModal');
  const meetingCloseBtn = document.getElementById('meetingCloseBtn');
  const meetingPersonName = document.getElementById('meetingPersonName');
  const meetingForm = document.getElementById('meetingForm');
  const meetingSuccess = document.getElementById('meetingSuccess');
  const meetingSummary = document.getElementById('meetingSummary');
  let activeMeetPerson = 'Team';

  function closeMeetingModal() {
    if (!meetingModal) return;
    meetingModal.hidden = true;
    meetingModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-book-meeting]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMeetPerson = btn.dataset.bookMeeting;
      if (meetingPersonName) meetingPersonName.textContent = activeMeetPerson.toUpperCase();
      if (meetingForm) meetingForm.hidden = false;
      if (meetingSuccess) meetingSuccess.hidden = true;
      if (meetingModal) {
        meetingModal.hidden = false;
        meetingModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (meetingCloseBtn) meetingCloseBtn.addEventListener('click', closeMeetingModal);
  if (meetingModal) {
    meetingModal.addEventListener('click', (e) => {
      if (e.target === meetingModal) closeMeetingModal();
    });
  }

  if (meetingForm) {
    meetingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const vName = document.getElementById('meetVisitorName').value.trim();
      const date = document.getElementById('meetDate').value;
      const time = document.getElementById('meetTime').value;
      meetingSummary.textContent = `Hi ${vName}, your meeting request with ${activeMeetPerson} on ${date} (${time}) has been recorded.`;
      meetingForm.hidden = true;
      meetingSuccess.hidden = false;
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) closeModal();
      if (meetingModal && !meetingModal.hidden) closeMeetingModal();
    }
  });
});
