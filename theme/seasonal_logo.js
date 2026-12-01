/* ==========================================================================
   Synchro-Note Web — Logos & couleurs d'accentuation saisonniers
   ========================================================================== */

(() => {
  const DEFAULT_LOGO_NAME = 'synchro_base';
  const DEFAULT_ACCENT_COLOR = '#E68A38';
  const ASSETS_BASE_PATH = 'assets';

  // Palette associée à chaque logo (modifiable facilement avec tes codes hexadécimaux)
  // Note : synchro_mai (muguet blanc) utilise un vert muguet clair distinct de synchro_decembre
  const LOGO_PALETTE = {
    synchro_base:      { accent: '#E68A38', lightText: '#FFFFFF', darkText: '#121212' },
    synchro_janvier:   { accent: '#EAB308', lightText: '#111827', darkText: '#121212' },
    synchro_fevrier:   { accent: '#C62828', lightText: '#FFFFFF', darkText: '#FFFFFF' },
    synchro_mars:      { accent: '#E57373', lightText: '#111827', darkText: '#121212' },
    synchro_avril:     { accent: '#D4AF37', lightText: '#111827', darkText: '#121212' },
    synchro_mai:       { accent: '#4CAF7D', lightText: '#FFFFFF', darkText: '#121212' }, // Muguet : vert clair frais
    synchro_mai1:      { accent: '#E6B800', lightText: '#111827', darkText: '#121212' },
    synchro_juin1:     { accent: '#64B5F6', lightText: '#111827', darkText: '#121212' },
    synchro_juin2:     { accent: '#E5C158', lightText: '#111827', darkText: '#121212' },
    synchro_juillet:   { accent: '#F2C94C', lightText: '#111827', darkText: '#121212' },
    synchro_aout:      { accent: '#F57C00', lightText: '#FFFFFF', darkText: '#121212' },
    synchro_septembre: { accent: '#E68A38', lightText: '#FFFFFF', darkText: '#121212' },
    synchro_octobre:   { accent: '#2E7D32', lightText: '#FFFFFF', darkText: '#FFFFFF' },
    synchro_novembre:  { accent: '#9C27B0', lightText: '#FFFFFF', darkText: '#FFFFFF' },
    synchro_decembre:  { accent: '#0F6B46', lightText: '#FFFFFF', darkText: '#FFFFFF' }  // Décembre : vert sapin profond
  };

  // Catalogue aligné sur _festiveEvents de DateManager (Dart)
  const FESTIVE_EVENTS = [
    { month: 1,  day: 1,  duration: 5, logo: 'synchro_janvier' },
    { month: 2,  day: 14, duration: 5, logo: 'synchro_fevrier' },
    { month: 3,  day: 8,  duration: 5, logo: 'synchro_mars' },
    { month: 4,  day: 1,  duration: 5, logo: 'synchro_avril' },
    { month: 5,  day: 1,  duration: 5, logo: 'synchro_mai' },
    { month: 5,  day: 15, duration: 5, logo: 'synchro_mai1' },
    { month: 6,  day: 15, duration: 5, logo: 'synchro_juin1' },
    { month: 6,  day: 21, duration: 5, logo: 'synchro_juin2' },
    { month: 7,  day: 17, duration: 5, logo: 'synchro_juillet' },
    { month: 8,  day: 1,  duration: 5, logo: 'synchro_aout' },
    { month: 9,  day: 20, duration: 5, logo: 'synchro_septembre' },
    { month: 10, day: 10, duration: 5, logo: 'synchro_octobre' },
    { month: 11, day: 1,  duration: 6, logo: 'synchro_novembre' },
    { month: 12, day: 24, duration: 5, logo: 'synchro_decembre' }
  ];

  function startOfDay(year, month, day) {
    return new Date(year, month - 1, day, 0, 0, 0, 0);
  }

  function addDays(date, daysToAdd) {
    const copy = new Date(date.getTime());
    copy.setDate(copy.getDate() + daysToAdd);
    return copy;
  }

  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (clean.length !== 6) return { r: 230, g: 138, b: 56 };
    const num = Number.parseInt(clean, 16);
    if (Number.isNaN(num)) return { r: 230, g: 138, b: 56 };
    return {
      r: (num >> 16) & 255,
      g: (num >> 8) & 255,
      b: num & 255
    };
  }

  const SeasonalLogoManager = {
    getActiveEvent(referenceDate = new Date()) {
      const today = startOfDay(
        referenceDate.getFullYear(),
        referenceDate.getMonth() + 1,
        referenceDate.getDate()
      );

      let activeEvent = null;
      let latestStartDate = null;

      for (const event of FESTIVE_EVENTS) {
        const durationDays = event.duration ?? 5;
        const startDate = startOfDay(today.getFullYear(), event.month, event.day);
        const endDate = addDays(startDate, durationDays - 1);

        if (today >= startDate && today <= endDate) {
          if (!latestStartDate || startDate > latestStartDate) {
            latestStartDate = startDate;
            activeEvent = event;
          }
        }
      }

      return activeEvent;
    },

    getLogoName(referenceDate = new Date()) {
      const activeEvent = this.getActiveEvent(referenceDate);
      return activeEvent && activeEvent.logo ? activeEvent.logo : DEFAULT_LOGO_NAME;
    },

    getLogoPath(referenceDate = new Date()) {
      return `${ASSETS_BASE_PATH}/${this.getLogoName(referenceDate)}.png`;
    },

    getDefaultLogoPath() {
      return `${ASSETS_BASE_PATH}/${DEFAULT_LOGO_NAME}.png`;
    },

    applyAccentForLogo(logoName) {
      const isFestive = logoName !== DEFAULT_LOGO_NAME;
      const paletteEntry = isFestive
        ? (LOGO_PALETTE[logoName] || LOGO_PALETTE[DEFAULT_LOGO_NAME])
        : LOGO_PALETTE[DEFAULT_LOGO_NAME];

      const accentHex = isFestive
        ? (paletteEntry.accent || DEFAULT_ACCENT_COLOR)
        : DEFAULT_ACCENT_COLOR;

      const { r, g, b } = hexToRgb(accentHex);
      const isDarkTheme = document.documentElement.getAttribute('data-theme') === 'dark';
      const softAlpha = isDarkTheme ? 0.20 : 0.16;
      const textColor = isDarkTheme
        ? (paletteEntry.darkText || '#121212')
        : (paletteEntry.lightText || '#FFFFFF');

      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--accent-color', accentHex);
      rootStyle.setProperty('--accent-soft-color', `rgba(${r}, ${g}, ${b}, ${softAlpha})`);
      rootStyle.setProperty('--accent-text-color', textColor);

      if (isDarkTheme) {
        rootStyle.setProperty('--hover-color', `rgba(${r}, ${g}, ${b}, 0.12)`);
      } else {
        rootStyle.setProperty('--hover-color', 'rgba(26, 35, 126, 0.06)');
      }
    },

    applyToDom(referenceDate = new Date()) {
      const logoName = this.getLogoName(referenceDate);
      const logoPath = this.getLogoPath(referenceDate);
      const fallbackPath = this.getDefaultLogoPath();

      document.documentElement.setAttribute('data-seasonal-logo', logoName);
      this.applyAccentForLogo(logoName);

      // 1. Mise à jour du favicon dans l'onglet du navigateur
      const favicon = document.getElementById('dynamic-favicon') || document.querySelector('link[rel~="icon"]');
      if (favicon && favicon.getAttribute('href') !== logoPath) {
        favicon.setAttribute('href', logoPath);
      }

      // 2. Mise à jour de toutes les images marquées comme logos dynamiques
      document.querySelectorAll('img[data-seasonal-logo], .welcome-logo').forEach((img) => {
        img.dataset.fallbackSrc = fallbackPath;
        if (!img.dataset.seasonalFallbackBound) {
          img.dataset.seasonalFallbackBound = '1';
          img.addEventListener('error', () => {
            if (img.getAttribute('src') !== fallbackPath) {
              img.setAttribute('src', fallbackPath);
            }
          });
        }
        if (img.getAttribute('src') !== logoPath) {
          img.setAttribute('src', logoPath);
        }
      });

      document.dispatchEvent(
        new CustomEvent('synchro:logochange', {
          detail: { logoName, logoPath, isFestive: logoName !== DEFAULT_LOGO_NAME }
        })
      );
    },

    init() {
      this.applyToDom();

      // Ré-applique quand une page est injectée dynamiquement ou quand la langue/thème change
      document.addEventListener('synchro:pagechange', () => this.applyToDom());
      document.addEventListener('synchro:langchange', () => this.applyToDom());
      document.addEventListener('synchro:themechange', () => this.applyToDom());

      // Vérifie périodiquement (toutes les 15 min) au cas où l'onglet reste ouvert minuit passé
      window.setInterval(() => this.applyToDom(), 15 * 60 * 1000);
    }
  };

  window.SeasonalLogoManager = SeasonalLogoManager;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => SeasonalLogoManager.init());
  } else {
    SeasonalLogoManager.init();
  }
})();