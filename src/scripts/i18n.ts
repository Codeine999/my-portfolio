import { translations, type I18nKey, type Lang } from '../data/i18n';

const STORAGE_KEY = 'portfolio-lang';

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'th') return saved;
  } catch {
    // ignore storage errors
  }
  return 'th';
}

export function applyLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dataset.lang = lang;

  for (const el of document.querySelectorAll<Element>('[data-i18n]')) {
    const key = el.getAttribute('data-i18n') as I18nKey | null;
    if (key && key in translations) {
      el.textContent = translations[key][lang];
    }
  }

  for (const el of document.querySelectorAll<HTMLElement>('[data-i18n-html]')) {
    const key = el.getAttribute('data-i18n-html') as I18nKey | null;
    if (key && key in translations) {
      el.innerHTML = translations[key][lang];
    }
  }

  for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-lang-btn]')) {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute('aria-pressed', String(active));
    btn.dataset.active = active ? 'true' : 'false';
  }
}

export function initI18n() {
  const initial = getInitialLang();
  applyLang(initial);

  document.addEventListener('click', (event) => {
    const target = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-lang-btn]');
    if (!target) return;
    const next = target.dataset.langBtn as Lang | undefined;
    if (next !== 'th' && next !== 'en') return;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    applyLang(next);
  });
}

initI18n();
