/* SLAY MOTO — Subscription State */
(function () {
  'use strict';

  const STORAGE_KEY = 'slay_subscription_v1';

  function readLocalState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
      return null;
    }
  }

  function getStatus() {
    const state = readLocalState();

    // Local browser data is not proof of a paid subscription.
    // Premium activation must be verified by the backend.
    if (!state || state.verified !== true || !state.expiresAt) {
      return {
        active: false,
        verified: false,
        expiresAt: null,
        source: 'local-unverified'
      };
    }

    const expiry = new Date(state.expiresAt);

    if (Number.isNaN(expiry.getTime()) || expiry <= new Date()) {
      return {
        active: false,
        verified: false,
        expiresAt: null,
        source: 'expired-or-invalid'
      };
    }

    return {
      active: true,
      verified: true,
      expiresAt: expiry.toISOString(),
      source: 'backend-verified'
    };
  }

  function clearLocalState() {
    localStorage.removeItem(STORAGE_KEY);
  }

  window.SLAY_SUBSCRIPTION = {
    getStatus,
    clearLocalState,

    // Reserved for a future authenticated backend response.
    applyVerifiedStatus(data) {
      if (!data || data.verified !== true || !data.expiresAt) {
        throw new Error('A verified subscription response is required.');
      }

      const expiry = new Date(data.expiresAt);

      if (Number.isNaN(expiry.getTime()) || expiry <= new Date()) {
        throw new Error('Invalid subscription expiry.');
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        verified: true,
        expiresAt: expiry.toISOString()
      }));
    }
  };
})();
