import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthButtons, Button, Card, PageHero } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useCurrentUser } from '@/hooks/redux';
import { useNumber } from '@/hooks/useNumber';
import { copyToClipboard } from '@/utils';

export function ReferralPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const user = useCurrentUser();
  const [copied, setCopied] = useState<boolean | null>(null);
  // TODO(T-15): use the code from the API. The register page fills in ?ref= but nothing checks it yet
  const code = user && `BB${user.id.padStart(5, '0')}`;
  const link = `${window.location.origin}/register?ref=${code}`;
  return (
    <>
      <PageHero title={t('nav.referral')} text={t('referral.intro')} image={IMAGES.offers.refer}>
        <AuthButtons />
      </PageHero>
      <div className="wrap section grid gap-6">
        {user && (
          <Card className="grid justify-items-start gap-3">
            <h2 className="text-xl md:text-xl">{t('referral.code')}</h2>
            <p className="rounded-control bg-sunk px-4 py-2 text-2xl font-bold tracking-wider">
              {code}
            </p>
            <p className="max-w-full break-all text-sm text-ink-soft">{link}</p>
            <Button onClick={async () => setCopied(await copyToClipboard(link))}>
              {t('referral.copy')}
            </Button>
            <p role="status" className="text-sm empty:hidden">
              {copied !== null && t(copied ? 'referral.copied' : 'referral.copyFailed')}
            </p>
            <p>{t('referral.joined', { n: number(0) })}</p>
          </Card>
        )}
        <Card>
          <h2 className="mb-5">{t('referral.how')}</h2>
          <ol className="grid gap-5 md:grid-cols-3">
            {['share', 'join', 'reward'].map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-bold text-on-brand">
                  {number(i + 1)}
                </span>
                <p>{t(`referral.${step}`)}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}
