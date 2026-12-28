import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme/ThemeProvider';

export function ThemeToggle() {
  const { t } = useTranslation('site');
  const { theme, toggleTheme } = useTheme();
  const Icon = theme === 'dark' ? Sun : Moon;
  const label = t(theme === 'dark' ? 'nav.toLight' : 'nav.toDark');
  return (
    <button
      type="button"
      className="grid size-10 place-items-center rounded-full hover:bg-sunk"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  );
}
