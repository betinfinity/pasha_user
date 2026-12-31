import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/site';
import { AccountPanel } from './AccountPanel';

/** A payment form with the Important Notice beside it, or below it on smaller screens. */
export function PaymentLayout({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useTranslation('site');
  const items = t('notice.items', { returnObjects: true }) as { title: string; text: string }[];
  return (
    <div className="grid grow gap-4 md:gap-6 xl:grid-cols-notice">
      <AccountPanel title={title}>{children}</AccountPanel>
      <Card className="text-sm leading-snug 2xl:text-base 2xl:leading-snug">
        <h2 className="mb-5 text-base md:text-base">{t('notice.title')}</h2>
        <ol className="grid list-inside list-decimal gap-5">
          {items.map((item) => (
            <li key={item.title} className="font-bold">
              {item.title}
              <p className="mt-1 font-normal">{item.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5">{t('notice.end')}</p>
      </Card>
    </div>
  );
}
