import { RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/** Four random digits. Only for show: a real check has to come from the server (T-07). */
export const newCode = () => String(Math.floor(1000 + Math.random() * 9000));

/** The code to type, with a button for another one. */
export function CodeBox({ code, onRefresh }: { code: string; onRefresh: () => void }) {
  const { t } = useTranslation('site');
  return (
    <div className="flex min-h-10 shrink-0 items-center gap-1 rounded-control bg-board pl-3 text-board-ink">
      <span className="select-none font-serif text-lg tracking-wider" data-code>
        {code}
      </span>
      <button
        type="button"
        className="grid size-10 place-items-center rounded-control"
        aria-label={t('auth.newCode')}
        title={t('auth.newCode')}
        onClick={onRefresh}
      >
        <RefreshCw className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
