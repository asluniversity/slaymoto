/* SLAY MOTO — Local Device Identity */
(function () {
  'use strict';

  const KEY = 'slay_device_id_v1';

  function createId() {
    if (window.crypto && crypto.randomUUID) {
      return crypto.randomUUID();
    }

    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);

    return Array.from(bytes, b =>
      b.toString(16).padStart(2, '0')
    ).join('');
  }

  function getDeviceId() {
    try {
      let id = localStorage.getItem(KEY);

      if (!id) {
        id = createId();
        localStorage.setItem(KEY, id);
      }

      return id;
    } catch (error) {
      console.error('SLAY device identity unavailable:', error);
      return null;
    }
  }

  window.SLAY_DEVICE = {
    getId: getDeviceId,
    isAvailable: () => Boolean(getDeviceId())
  };

  window.SLAY_DEVICE_ID = getDeviceId();
})();
