
/* SLAY MOTO — Premium Interface */
(function () {
  'use strict';

  const FEATURES = [
    {
      id: 'rider-profile',
      number: '01',
      title: 'Rider Profile',
      description: 'Build your rider identity and showcase your journey.',
      icon: '♙'
    },
    {
      id: 'my-garage',
      number: '02',
      title: 'My Garage',
      description: 'Keep your motorcycles and bike details in one place.',
      icon: '⌁'
    },
    {
      id: 'rider-analytics',
      number: '03',
      title: 'Rider Analytics',
      description: 'Understand your riding history and performance.',
      icon: '◫'
    },
    {
      id: 'community',
      number: '04',
      title: 'Community & Leaderboard',
      description: 'Discover the rider community and compare achievements.',
      icon: '◎'
    }
  ];

  const $ = (selector, root = document) => root.querySelector(selector);

  function createInterface() {
    if ($('#slayPremium')) return;

    const section = document.createElement('section');
    section.id = 'slayPremium';
    section.className = 'slay-premium';

    section.innerHTML = `
      <div class="slay-premium-heading">
        <div>
          <p class="eyebrow">THE SLAY MEMBERSHIP</p>
          <h2>Make every ride count.</h2>
          <p class="slay-premium-intro">
            Your identity, your machines, your performance.
            One place for your riding journey.
          </p>
        </div>
        <span class="slay-premium-tag">PREMIUM ACCESS</span>
      </div>

      <div class="slay-premium-grid">
        ${FEATURES.map(feature => `
          <button class="slay-premium-card"
            type="button"
            data-premium-feature="${feature.id}">
            <span class="slay-card-number">${feature.number}</span>
            <span class="slay-card-icon">${feature.icon}</span>
            <strong>${feature.title}</strong>
            <span class="slay-card-description">${feature.description}</span>
            <span class="slay-card-action">EXPLORE <span>↗</span></span>
            <span class="slay-lock" aria-hidden="true">♢</span>
          </button>
        `).join('')}
      </div>

      <div class="slay-membership-strip">
        <div>
          <span class="slay-strip-label">SLAY MOTO MEMBERSHIP</span>
          <strong>Unlock the complete rider experience.</strong>
          <small>One-month subscription · Premium features</small>
        </div>
        <button type="button" class="slay-buy-button" id="slayOpenMembership">
          EXPLORE MEMBERSHIP
        </button>
      </div>

      <div class="slay-device-note">
        <span>DEVICE ID</span>
        <code id="slayDeviceLabel">Preparing your device ID…</code>
        <small>Your current browser installation identity. Not an account or payment credential.</small>
      </div>
    `;

    const main = $('main');
    const about = $('#aboutSection');

    if (main && about) {
      main.insertBefore(section, about);
    } else if (main) {
      main.appendChild(section);
    } else {
      document.body.appendChild(section);
    }

    $('#slayDeviceLabel').textContent =
      window.SLAY_DEVICE_ID || 'Unavailable';

    // Fix direct hash navigation after the section is created.
    if (window.location.hash === '#slayPremium') {
      requestAnimationFrame(() => {
        section.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    }

    section.addEventListener('click', event => {
      const card = event.target.closest('[data-premium-feature]');

      if (card) {
        openFeature(card.dataset.premiumFeature);
      }
    });

    $('#slayOpenMembership')?.addEventListener('click', openMembership);
  }

  function openFeature(featureId) {
    if (!FEATURES.some(item => item.id === featureId)) return;

    if (!window.SLAY_ACCESS?.requirePremium(featureId)) {
      openMembership(featureId);
      return;
    }

    renderFeature(featureId);
  }

  function renderFeature(featureId) {
    const feature = FEATURES.find(item => item.id === featureId);
    if (!feature) return;

    if (featureId === 'rider-profile') {
      openProfile();
      return;
    }

    if (featureId === 'my-garage') {
      openGarage();
      return;
    }

    if (featureId === 'rider-analytics') {
      openAnalytics();
      return;
    }

    if (featureId === 'community') {
      showMessage(
        'Community & Leaderboard',
        'Community features will be connected when the SLAY MOTO backend is ready.'
      );
    }
  }

  function ensureModal() {
    let modal = $('#slayPremiumModal');

    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'slayPremiumModal';
    modal.className = 'slay-modal';
    modal.hidden = true;

    modal.innerHTML = `
      <div class="slay-modal-backdrop" data-close-modal></div>
      <div class="slay-modal-panel" role="dialog" aria-modal="true"
        aria-labelledby="slayModalTitle">
        <button class="slay-modal-close" type="button"
          aria-label="Close" data-close-modal>×</button>
        <div id="slayModalContent"></div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener('click', event => {
      if (event.target.closest('[data-close-modal]')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeModal();
    });

    return modal;
  }

  function showModal(content) {
    const modal = ensureModal();
    $('#slayModalContent').innerHTML = content;
    modal.hidden = false;
    document.body.classList.add('slay-modal-open');
  }

  function closeModal() {
    const modal = $('#slayPremiumModal');
    if (modal) modal.hidden = true;
    document.body.classList.remove('slay-modal-open');
  }

  function openMembership(featureId) {
    const status = window.SLAY_SUBSCRIPTION?.getStatus();

    showModal(`
      <p class="eyebrow">SLAY MOTO MEMBERSHIP</p>
      <h2 id="slayModalTitle">Unlock your riding potential.</h2>
      <p class="slay-modal-copy">
        Four exclusive spaces. One complete rider experience.
      </p>

      <div class="slay-modal-features">
        ${FEATURES.map(item => `
          <div>
            <span>${item.number}</span>
            <strong>${item.title}</strong>
          </div>
        `).join('')}
      </div>

      <div class="slay-subscription-status">
        <span>YOUR MEMBERSHIP</span>
        <strong>${status?.active ? 'ACTIVE' : 'NOT ACTIVE'}</strong>
      </div>

      <button class="slay-buy-button slay-buy-full" type="button"
        id="slayPaymentComingSoon">
        PAYMENT SETUP COMING SOON
      </button>

      <p class="slay-modal-footnote">
        Payment activation will be available after secure payment verification
        is connected. No payment is being collected at this stage.
      </p>
    `);

    $('#slayPaymentComingSoon')?.addEventListener('click', () => {
      showMessage(
        'Payment setup',
        'Payment link and QR activation will be added after the payment verification system is connected.'
      );
    });
  }

  async function openProfile() {
    const profile = await window.SLAY_STORAGE.get('riderProfile') || {};

    showModal(`
      <p class="eyebrow">YOUR RIDER IDENTITY</p>
      <h2 id="slayModalTitle">Rider Profile</h2>
      <form id="slayProfileForm" class="slay-form">
        <label>Rider name
          <input name="name" maxlength="40"
            value="${escapeHTML(profile.name || '')}"
            placeholder="Your rider name" required>
        </label>
        <label>Home country
          <input name="country" maxlength="50"
            value="${escapeHTML(profile.country || '')}"
            placeholder="Country">
        </label>
        <label>Riding experience
          <select name="experience">
            <option value="Beginner" ${profile.experience === 'Beginner' ? 'selected' : ''}>Beginner</option>
            <option value="Intermediate" ${profile.experience === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
            <option value="Advanced" ${profile.experience === 'Advanced' ? 'selected' : ''}>Advanced</option>
          </select>
        </label>
        <button class="slay-buy-button slay-buy-full">SAVE PROFILE</button>
      </form>
    `);

    $('#slayProfileForm')?.addEventListener('submit', async event => {
      event.preventDefault();

      const data = Object.fromEntries(new FormData(event.currentTarget));
      await window.SLAY_STORAGE.set('riderProfile', data);

      showMessage('Profile saved', 'Your profile has been saved on this device.');
    });
  }

  async function openGarage() {
    const bikes = await window.SLAY_STORAGE.get('garage') || [];

    showModal(`
      <p class="eyebrow">YOUR MACHINES</p>
      <h2 id="slayModalTitle">My Garage</h2>

      <div class="slay-garage-list">
        ${bikes.length ? bikes.map((bike, index) => `
          <div class="slay-bike-row">
            <strong>${escapeHTML(bike.make)} ${escapeHTML(bike.model)}</strong>
            <span>${escapeHTML(bike.year || 'Year not set')}</span>
            <button type="button" data-remove-bike="${index}">REMOVE</button>
          </div>
        `).join('') : '<p class="slay-empty">Your garage is waiting for its first motorcycle.</p>'}
      </div>

      <form id="slayGarageForm" class="slay-form">
        <label>Brand
          <input name="make" maxlength="35" placeholder="e.g. Yamaha" required>
        </label>
        <label>Model
          <input name="model" maxlength="35" placeholder="e.g. MT-07" required>
        </label>
        <label>Year
          <input name="year" type="number" min="1950" max="2099" placeholder="2025">
        </label>
        <button class="slay-buy-button slay-buy-full">ADD MOTORCYCLE</button>
      </form>
    `);

    $('#slayGarageForm')?.addEventListener('submit', async event => {
      event.preventDefault();

      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const current = await window.SLAY_STORAGE.get('garage') || [];

      current.push(data);
      await window.SLAY_STORAGE.set('garage', current);
      openGarage();
    });

    document.querySelectorAll('[data-remove-bike]').forEach(button => {
      button.addEventListener('click', async () => {
        const current = await window.SLAY_STORAGE.get('garage') || [];
        current.splice(Number(button.dataset.removeBike), 1);
        await window.SLAY_STORAGE.set('garage', current);
        openGarage();
      });
    });
  }

  async function openAnalytics() {
    const rides = await window.SLAY_STORAGE.get('rides') || [];

    const totalDistance = rides.reduce(
      (sum, ride) => sum + (Number(ride.distance) || 0), 0
    );

    showModal(`
      <p class="eyebrow">YOUR PERFORMANCE</p>
      <h2 id="slayModalTitle">Rider Analytics</h2>
      <div class="slay-analytics-grid">
        <div><small>RECORDED RIDES</small><strong>${rides.length}</strong></div>
        <div><small>TOTAL DISTANCE</small><strong>${totalDistance.toFixed(1)} km</strong></div>
      </div>
      <p class="slay-modal-footnote">
        These figures use ride records saved in the SLAY local data store.
        Your existing ride history will be connected in a later integration step.
      </p>
    `);
  }

  function showMessage(title, message) {
    showModal(`
      <p class="eyebrow">SLAY MOTO</p>
      <h2 id="slayModalTitle">${escapeHTML(title)}</h2>
      <p class="slay-modal-copy">${escapeHTML(message)}</p>
      <button class="slay-buy-button slay-buy-full"
        type="button" data-close-modal>GOT IT</button>
    `);
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  window.addEventListener('slay:premium-required', event => {
    openMembership(event.detail?.feature);
  });

  // Scroll to the dynamically created Premium section.
  function scrollToPremium() {
    const section = $('#slayPremium');
    if (!section) return;

    requestAnimationFrame(() => {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  function init() {
    createInterface();

    // Handle direct links ending in #slayPremium.
    if (window.location.hash === '#slayPremium') {
      scrollToPremium();
    }

    // Handle hash changes while the page is already open.
    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#slayPremium') {
        scrollToPremium();
      }
    });

    // Handle clicks on desktop and mobile Premium navigation links.
    document.querySelectorAll('a[href="#slayPremium"]').forEach(link => {
      link.addEventListener('click', () => {
        requestAnimationFrame(scrollToPremium);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
