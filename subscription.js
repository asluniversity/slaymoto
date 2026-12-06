/* SLAY MOTO — Subscription Placeholder */
(function () {
  'use strict';

  window.SLAY_SUBSCRIPTION = {
    getStatus() {
      return {
        active: false,
        verified: false,
        expiresAt: null,
        source: 'backend-not-connected'
      };
    },

    clearLocalState() {
      localStorage.removeItem('slay_subscription_v1');
    }
  };
})();
