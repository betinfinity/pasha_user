import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Tabs } from '@/components/site';
import { useInbox } from '@/hooks/useInbox';
import { cn } from '@/utils';
import { AccountPanel } from '../components/AccountPanel';

const tabs = ['inbox', 'notification'] as const;
const action =
  'flex min-h-10 items-center gap-2 rounded px-2 text-sm hover:underline disabled:cursor-not-allowed disabled:text-ink-soft disabled:no-underline';

export function InboxPage() {
  const { t, i18n } = useTranslation('site');
  const { messages, markRead, remove } = useInbox();
  const [tab, setTab] = useState<(typeof tabs)[number]>('inbox');
  const [selected, setSelected] = useState<string[]>([]);
  const format = new Intl.DateTimeFormat(`${i18n.resolvedLanguage}-IN`, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
  const shown = tab === 'inbox' ? messages : []; // notifications come with the API
  const all = shown.length > 0 && selected.length === shown.length;
  const apply = (change: (id: string) => void) => {
    selected.forEach(change);
    setSelected([]);
  };
  return (
    <AccountPanel title={t('inbox.heading')}>
      <Tabs
        look="plain"
        label={t('inbox.heading')}
        value={tab}
        onChange={(value) => {
          setTab(value);
          setSelected([]);
        }}
        items={tabs.map((value) => ({ value, label: t(`inbox.tabs.${value}`) }))}
      />
      <hr className="-mx-5 my-5 border-line md:-mx-8" />
      {shown.length ? (
        <>
          <div className="flex flex-wrap items-center gap-x-4 rounded-control bg-sunk px-4 py-1">
            <label className="mr-auto flex min-h-10 items-center gap-4 text-sm">
              <input
                type="checkbox"
                className="size-5 accent-brand"
                checked={all}
                onChange={() => setSelected(all ? [] : shown.map((m) => m.id))}
              />
              {t('inbox.all')}
            </label>
            <button
              type="button"
              className={action}
              disabled={!selected.length}
              onClick={() => apply(markRead)}
            >
              {t('inbox.read')}
            </button>
            <button
              type="button"
              className={action}
              disabled={!selected.length}
              onClick={() => apply(remove)}
            >
              <Trash2 className="size-4" aria-hidden="true" />
              {t('inbox.delete')}
            </button>
          </div>
          <ul className="divide-y divide-line">
            {shown.map(({ id, at, read }) => {
              const title = t(`inbox.${id}.title`);
              return (
                <li key={id} className="flex items-start gap-4 px-4">
                  <input
                    type="checkbox"
                    className="mt-4 size-5 shrink-0 accent-brand"
                    aria-label={t('inbox.select', { title })}
                    checked={selected.includes(id)}
                    onChange={() =>
                      setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
                    }
                  />
                  <details
                    className="min-w-0 grow"
                    onToggle={(e) => e.currentTarget.open && markRead(id)}
                  >
                    <summary
                      className={cn(
                        'flex cursor-pointer list-none flex-wrap justify-between gap-x-4 py-3.5 [&::-webkit-details-marker]:hidden',
                        !read && 'font-bold'
                      )}
                    >
                      {title}
                      {!read && <span className="sr-only">({t('nav.new')})</span>}
                      <time dateTime={at} className="text-sm">
                        {format.format(new Date(at))}
                      </time>
                    </summary>
                    <p className="max-w-prose pb-4">{t(`inbox.${id}.text`)}</p>
                  </details>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="py-6 text-center text-ink-soft">{t('inbox.empty')}</p>
      )}
    </AccountPanel>
  );
}
