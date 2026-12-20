/**
 * Banner de consentimento LGPD — camada de interface.
 *
 * A decisão em si (Consent Mode v2, cookies de medição) vive em
 * assets/js/analytics.js; aqui só se mostra e se esconde o banner.
 */
(function () {
  'use strict';

  var BANNER_ID = 'lgpd-banner';
  var CONSENT_KEY = 'cc-ga-consent';

  function api() {
    return window.CaraCoreAnalytics || null;
  }

  function currentConsent() {
    return api() && typeof api().consent === 'function' ? api().consent() : null;
  }

  function banner() {
    return document.getElementById(BANNER_ID);
  }

  var CLEARANCE_GAP_PX = 12;
  var clearanceAppliedPx = 0;
  var clearanceListening = false;

  /* A faixa e `position: fixed`, entao nao empurra nada: sem folga no corpo,
     o pe da pagina fica sob ela na rolagem maxima e nenhum dedo alcanca. O
     numero sai tambem como variavel porque elemento fixo nao desce com a
     folga do corpo -- quem esta colado no rodape precisa ler a altura so. */
  function setClearance(px) {
    if (px === clearanceAppliedPx) {
      return;
    }
    document.body.style.paddingBottom = px > 0 ? px + 'px' : '';
    document.body.style.setProperty('--cc-clearance', px > 0 ? px + 'px' : '0px');
    clearanceAppliedPx = px;
  }

  function syncClearance() {
    var element = banner();
    setClearance(element && getComputedStyle(element).display !== 'none'
      ? Math.ceil(element.getBoundingClientRect().height) + CLEARANCE_GAP_PX
      : 0);
  }

  function showBanner() {
    var element = banner();
    if (!element) {
      return;
    }
    element.style.display = 'block';
    element.style.animation = 'slideUp 0.5s ease-out';
    syncClearance();
    if (!clearanceListening) {
      window.addEventListener('resize', syncClearance);
      clearanceListening = true;
    }
  }

  function hideBanner() {
    var element = banner();
    if (!element) {
      return;
    }
    element.style.animation = 'slideDown 0.3s ease-in';
    setTimeout(function () {
      element.style.display = 'none';
      syncClearance();
      if (clearanceListening) {
        window.removeEventListener('resize', syncClearance);
        clearanceListening = false;
      }
    }, 300);
  }

  window.acceptLGPD = function () {
    if (api()) {
      api().grant();
    }
    hideBanner();
  };

  window.declineLGPD = function () {
    if (api()) {
      api().deny();
    }
    hideBanner();
  };

  window.showLGPDPreferences = function () {
    var consent = currentConsent();
    if (!consent) {
      showBanner();
      return;
    }

    var status = consent === 'granted' ? 'Aceito' : 'Recusado';
    if (window.confirm('Preferência de medição atual: ' + status + '.\n\nDeseja escolher de novo?')) {
      try {
        localStorage.removeItem(CONSENT_KEY);
        localStorage.removeItem(CONSENT_KEY + '-date');
      } catch (error) {
        /* sem localStorage o banner aparece de qualquer forma */
      }
      showBanner();
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (currentConsent() === null && banner()) {
      setTimeout(showBanner, 1000);
    }
  });
})();
