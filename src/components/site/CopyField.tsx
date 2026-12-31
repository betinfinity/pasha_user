import { Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { copyToClipboard } from '@/utils';

/** Text the player can't change, with a copy button. */
export function CopyField({ label, value }: { label: string; value: string }) {
  const { t } = useTranslation('site');
  const copy = async () => {
    if (await copyToClipboard(value)) toast.success(t('common.copied'));
    else toast.error(t('common.copyFailed'));
  };
  return (
    <div className="min-w-0">
      <p className="mb-1 font-bold">{label}</p>
      <div className="flex items-center rounded-control bg-sunk pl-4">
        <span className="min-w-0 grow truncate text-link" title={value}>
          {value}
        </span>
        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-control text-link hover:bg-line"
          aria-label={t('common.copy', { label })}
          onClick={copy}
        >
          <Copy className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
