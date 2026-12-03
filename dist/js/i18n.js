import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from '../locales/en/translation.json';
import esTranslation from '../locales/es/translation.json';
import glTranslation from '../locales/gl/translation.json';

const resources = {
  en: { translation: enTranslation },
  es: { translation: esTranslation },
  gl: { translation: glTranslation }
};

const savedLanguage = localStorage.getItem('selectedLanguage') || 'en';

i18next
  .use(LanguageDetector)
  .init({
    resources,
    fallbackLng: 'en',
    lng: resources[savedLanguage] ? savedLanguage : 'en',
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'selectedLanguage'
    },
    interpolation: {
      escapeValue: false
    }
  });

export function t(key, options = {}) {
  if (!i18next.isInitialized) return key;
  return i18next.t(key, options);
}

export function getCurrentLanguage() {
  return i18next.language || 'en';
}

export function changeLanguage(lng) {
  const target = resources[lng] ? lng : 'en';
  return new Promise((resolve) => {
    i18next.changeLanguage(target, (err, translate) => {
      if (!err) {
        localStorage.setItem('selectedLanguage', target);
        updatePageContent();
        updateHtmlLang(target);
      }
      resolve(translate);
    });
  });
}

function updateHtmlLang(lng) {
  document.documentElement.setAttribute('lang', lng);
}

const cvByLang = {
  en: {
    href: 'assets/CV_FIZREYARMESTO_EN.pdf',
    download: 'CV Fiz Rey Armesto - Railway Simulation Software Engineer.pdf'
  },
  es: {
    href: 'assets/CV_FIZREYARMESTO_ES.pdf',
    download: 'CV Fiz Rey Armesto - Ingeniero de Software de Simulación Ferroviaria (ES).pdf'
  },
  gl: {
    href: 'assets/CV_FIZREYARMESTO_GL.pdf',
    download: 'CV Fiz Rey Armesto - Enxeñeiro de Software de Simulación Ferroviaria (GL).pdf'
  }
};

export function updatePageContent() {
  const title = t('meta.title');
  if (title && title !== 'meta.title') {
    document.title = title;
  }

  const metaDescription = document.querySelector('meta[name="description"]');
  const desc = t('meta.description');
  if (metaDescription && desc && desc !== 'meta.description') {
    metaDescription.setAttribute('content', desc);
  }

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    const translation = t(key);
    if (!translation || translation === key) return;

    if (element instanceof SVGElement) {
      element.textContent = translation;
    } else if (element.tagName === 'INPUT' && (element.type === 'submit' || element.type === 'button')) {
      element.value = translation;
    } else if (element.hasAttribute('placeholder')) {
      element.placeholder = translation;
    } else {
      element.textContent = translation;
    }
  });

  const activeCv = cvByLang[getCurrentLanguage()] || cvByLang.en;
  document.querySelectorAll('a[href*="CV_FIZREYARMESTO"]').forEach((link) => {
    link.setAttribute('href', activeCv.href);
    link.setAttribute('download', activeCv.download);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (i18next.isInitialized) {
    updatePageContent();
    updateHtmlLang(getCurrentLanguage());
  } else {
    i18next.on('initialized', () => {
      updatePageContent();
      updateHtmlLang(getCurrentLanguage());
    });
  }
});

i18next.on('languageChanged', (lng) => {
  updatePageContent();
  updateHtmlLang(lng);
});

export default i18next;
