const STORAGE_KEY = 'portfolio-theme';
const CHANGE_EVENT = 'portfolio-theme-change';
const DARK_SCHEME = '(prefers-color-scheme: dark)';

export const themeColors = { dark: '#0a0b0d', light: '#fafaf9' } as const;
type Theme = keyof typeof themeColors;

// runs in the document head, before the first paint
export const themeInitScript = `try {
  const theme = localStorage.getItem(${JSON.stringify(STORAGE_KEY)});
  if (theme === 'dark' || theme === 'light') {
    document.documentElement.dataset.theme = theme;
  }
} catch {}`;

function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

export function activeTheme(): Theme {
  const override = document.documentElement.dataset.theme;
  if (isTheme(override)) return override;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function updateThemeColor() {
  const override = document.documentElement.dataset.theme;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => {
    const mediaTheme = meta.media === DARK_SCHEME ? 'dark' : 'light';
    meta.content = themeColors[isTheme(override) ? override : mediaTheme];
  });
}

export function chooseTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // The override remains usable for this document when storage is unavailable.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeToTheme(onChange: () => void) {
  const scheme = window.matchMedia(DARK_SCHEME);
  const notify = () => {
    updateThemeColor();
    onChange();
  };
  const syncPreference = (event: StorageEvent) => {
    if (event.storageArea !== window.localStorage || (event.key !== STORAGE_KEY && event.key !== null)) return;
    const root = document.documentElement;
    if (isTheme(event.newValue)) root.dataset.theme = event.newValue;
    else delete root.dataset.theme;
    notify();
  };

  updateThemeColor();
  window.addEventListener(CHANGE_EVENT, notify);
  window.addEventListener('storage', syncPreference);
  scheme.addEventListener('change', notify);
  return () => {
    window.removeEventListener(CHANGE_EVENT, notify);
    window.removeEventListener('storage', syncPreference);
    scheme.removeEventListener('change', notify);
  };
}
