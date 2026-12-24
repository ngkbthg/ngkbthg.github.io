import { onekoBridge } from "./utils.js";

export function initOneko() {
  const nekoBtn = document.getElementById('nekoBtn');
  if (!nekoBtn) return;

  let desiredOn = false;
  let cat = null;
  let onekoModPromise = null;
  let catReadyPromise = null;
  let loadToken = 0;

  function loadOnekoMod() {
    if (!onekoModPromise) {
      onekoModPromise = import('./vendor/oneko.js');
    }
    return onekoModPromise;
  }

  function updateUi(on) {
    nekoBtn.textContent = on ? 'ONEKO: ON' : 'ONEKO: OFF';
    nekoBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    nekoBtn.classList.toggle('is-active', on);
    try {
      localStorage.setItem('ngkbthg-oneko', on ? 'on' : 'off');
    } catch (e) {}
  }

  function destroyCat() {
    if (cat) {
      cat.destroy();
      cat = null;
    }
  }

  function setOneko(on) {
    desiredOn = Boolean(on);
    updateUi(desiredOn);
    if (!desiredOn) {
      loadToken++;
      catReadyPromise = null;
      destroyCat();
      onekoBridge._notifyDisable();
      return Promise.resolve(null);
    }
    if (cat) return Promise.resolve(cat);
    if (catReadyPromise) return catReadyPromise;
    const token = ++loadToken;
    catReadyPromise = loadOnekoMod()
      .then(function (mod) {
        catReadyPromise = null;
        if (!desiredOn || token !== loadToken) return null;
        destroyCat();
        cat = mod.createOneko({ skin: 'classic', soundEnabled: false, zoneAttractionChance: 0 });
        return cat;
      })
      .catch(function () {
        onekoModPromise = null;
        catReadyPromise = null;
        desiredOn = false;
        destroyCat();
        updateUi(false);
        return null;
      });
    return catReadyPromise;
  }

  onekoBridge.ensure = function () {
    return setOneko(true);
  };
  onekoBridge.spawn = function (opts) {
    return loadOnekoMod()
      .then(function (mod) {
        return mod.createOneko(Object.assign({ skin: 'classic', soundEnabled: false, zoneAttractionChance: 0 }, opts || {}));
      })
      .catch(function () {
        onekoModPromise = null;
        return null;
      });
  };
  onekoBridge.getCat = function () {
    return cat;
  };

  let savedOn = false;
  try {
    savedOn = localStorage.getItem('ngkbthg-oneko') === 'on';
  } catch (e) {
    savedOn = false;
  }
  setOneko(savedOn);

  nekoBtn.addEventListener('click', function () {
    setOneko(!desiredOn);
  });
}
