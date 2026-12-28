import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/site';
import { usePlayer } from '@/hooks/usePlayer';
import { messages } from '../data/messages';

export function InboxPage() {
  const { t } = useTranslation('site');
  const { player, record } = usePlayer();
  return (
    <>
      <h1 className="mb-4">{t('account.inbox')}</h1>
      <div className="divide-y divide-line">
        {messages.map((id) => {
          const claim = `read:${id}`;
          return (
            <details
              key={id}
              onToggle={(e) => e.currentTarget.open && record({ key: 'read', claim })}
            >
              <summary className="cursor-pointer py-4 font-bold">
                {t(`inbox.${id}.title`)}{' '}
                {!player.claimed.includes(claim) && <Badge tone="new">{t('nav.new')}</Badge>}
              </summary>
              <p className="max-w-prose pb-4">{t(`inbox.${id}.text`)}</p>
            </details>
          );
        })}
      </div>
    </>
  );
}
