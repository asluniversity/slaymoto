/* SLAY MOTO — Premium Access Control */
(function () {
  'use strict';

  const PREMIUM_FEATURES = [
    'rider-profile',
    'my-garage',
    'rider-analytics',
    'community'
  ];

  function isPremium(feature) {
    if (!PREMIUM_FEATURES.includes(feature)) {
      return true;
    }

    const status = window.SLAY_SUBSCRIPTION?.getStatus();

    return Boolean(status?.active && status?.verified);
  }

  function requirePremium(feature) {
    if (isPremium(feature)) return true;

    window.dispatchEvent(new CustomEvent('slay:premium-required', {
      detail: { feature }
    }));

    return false;
  }

  window.SLAY_ACCESS = {
    features: PREMIUM_FEATURES,
    isPremium,
    requirePremium
  };
})();
