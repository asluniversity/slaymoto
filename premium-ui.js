
/* =====================================================
   SLAY RACING — PREMIUM UI
   ===================================================== */

(function () {
  'use strict';

  const FEATURES = [
    {
      id: 'rider-profile',
      number: '01',
      title: 'Rider Profile',
      description: 'Your personal rider identity.'
    },
    {
      id: 'my-garage',
      number: '02',
      title: 'My Garage',
      description: 'Manage your motorcycles.'
    },
    {
      id: 'rider-analytics',
      number: '03',
      title: 'Rider Analytics',
      description: 'Understand your riding performance.'
    },
    {
      id: 'community',
      number: '04',
      title: 'Community & Leaderboard',
      description: 'Connect with other riders.'
    }
  ];

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  function createPremiumSection() {
    if ($('#slayPremium')) return $('#slayPremium');

    const section = document.createElement('section');
    section.id = 'slayPremium';
    section.className = 'slay-premium';

    section.innerHTML = `
      <div class="slay-premium-container">

        <div class="slay-premium-heading">
          <div>
            <span class="slay-eyebrow">SLAY RACING MEMBERSHIP</span>
            <h2>RIDE BEYOND LIMITS.</h2>
            <p>
              Four exclusive experiences designed
              for riders who demand more.
            </p>
          </div>

          <span class="slay-premium-label">
            PREMIUM ACCESS
          </span>
        </div>

        <div class="slay-premium-grid">

          ${FEATURES.map(feature => `
            <button
              type="button"
              class="slay-premium-card"
              data-premium-feature="${feature.id}">

              <span class="slay-card-number">
                ${feature.number}
              </span>

              <span class="slay-card-title">
                ${feature.title}
              </span>

              <span class="slay-card-description">
                ${feature.description}
              </span>

              <span class="slay-card-action">
                EXPLORE ↗
              </span>

            </button>
          `).join('')}

        </div>

        <div class="slay-membership-strip">
          <div>
            <span>SLAY RACING PREMIUM</span>
            <h3>Unlock the complete experience.</h3>
            <p>One membership. Four exclusive features.</p>
          </div>

          <button
            type="button"
            id="slayOpenMembership"
            class="slay-buy-button">
            EXPLORE MEMBERSHIP
          </button>
        </div>

      </div>
    `;

    const main = $('main');

    if (main) {
      main.appendChild(section);
    } else {
      document.body.appendChild(section);
    }

    return section;
  }

  function ensureModal() {
    let modal = $('#slayPremiumModal');

    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'slayPremiumModal';
    modal.className = 'slay-modal';
    modal.hidden = true;

    modal.innerHTML = `
      <div class="slay-modal-backdrop"
           data-close-modal></div>

      <div class="slay-modal-panel"
           role="dialog"
           aria-modal="true">

        <button
          type="button"
          class="slay-modal-close"
          data-close-modal>
          ×
        </button>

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

  function openMembership() {
    const status =
      window.SLAY_SUBSCRIPTION?.getStatus?.();

    showModal(`
      <span class="slay-eyebrow">
        SLAY RACING
      </span>

      <h2>UNLOCK PREMIUM.</h2>

      <p>
        Access your complete rider experience
        with four exclusive membership features.
      </p>

      <div class="slay-modal-features">

        ${FEATURES.map(feature => `
          <div>
            <span>${feature.number}</span>
            <strong>${feature.title}</strong>
          </div>
        `).join('')}

      </div>

      <div class="slay-subscription-status">
        <span>MEMBERSHIP STATUS</span>
        <strong>
          ${status?.active ? 'ACTIVE' : 'NOT ACTIVE'}
        </strong>
      </div>

      <button
        type="button"
        class="slay-buy-button slay-buy-full"
        id="slayPaymentComingSoon">
        PAYMENT COMING SOON
      </button>

      <small>
        Secure payment verification will be connected
        before paid membership activation.
      </small>
    `);

    $('#slayPaymentComingSoon')?.addEventListener(
      'click',
      () => {
        showModal(`
          <h2>PAYMENT NOT AVAILABLE YET</h2>
          <p>
            SLAY RACING payment activation
            is currently being prepared.
          </p>
          <button
            type="button"
            class="slay-buy-button"
            data-close-modal>
            CLOSE
          </button>
        `);
      }
    );
  }

  function showFeature(featureId) {
    const feature = FEATURES.find(
      item => item.id === featureId
    );

    if (!feature) return;

    const access = window.SLAY_ACCESS;

    if (
      access &&
      typeof access.requirePremium === 'function' &&
      !access.requirePremium(featureId)
    ) {
      openMembership();
      return;
    }

    showModal(`
      <span class="slay-eyebrow">
        SLAY RACING PREMIUM
      </span>

      <h2>${feature.title}</h2>

      <p>${feature.description}</p>

      <p>
        This feature is being prepared for
        the SLAY RACING platform.
      </p>
    `);
  }

  function scrollToPremium() {
    const section = $('#slayPremium');

    if (!section) return;

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  function init() {
    createPremiumSection();

    document.addEventListener('click', event => {
      const featureButton =
        event.target.closest('[data-premium-feature]');

      if (featureButton) {
        showFeature(
          featureButton.dataset.premiumFeature
        );
      }

      if (
        event.target.closest('#slayOpenMembership')
      ) {
        openMembership();
      }

      const premiumLink =
        event.target.closest('a[href="#slayPremium"]');

      if (premiumLink) {
        setTimeout(scrollToPremium, 50);
      }
    });

    if (window.location.hash === '#slayPremium') {
      setTimeout(scrollToPremium, 150);
    }

    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#slayPremium') {
        setTimeout(scrollToPremium, 100);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      init
    );
  } else {
    init();
  }

})();
