import { useTranslation } from 'react-i18next';
import { getSystemTheme } from '@/theme/config';
import { useTheme } from '@/theme/ThemeProvider';
import './ThemeToggle.css';

export function ThemeToggle() {
  const { t } = useTranslation('site');
  const { themeMode, toggleTheme } = useTheme();
  const isDark = (themeMode === 'system' ? getSystemTheme() : themeMode) === 'dark';
  const label = t(isDark ? 'nav.toLight' : 'nav.toDark');
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    </button>
  );
}
