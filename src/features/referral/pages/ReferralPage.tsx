import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Tabs } from '@/components/site';
import { useIsAuthenticated } from '@/hooks/redux';
import { MyReferrals } from '../components/MyReferrals';
import { ReferralBanner } from '../components/ReferralBanner';
import { ReferralIntro } from '../components/ReferralIntro';
import { ReferralReport } from '../components/ReferralReport';
import { reports, type ReportType } from '../data/program';

const tabs: ('mine' | ReportType)[] = ['mine', ...(Object.keys(reports) as ReportType[])];

export function ReferralPage() {
  const { t } = useTranslation('site');
  const [tab, setTab] = useState(tabs[0] ?? 'mine');
  if (!useIsAuthenticated()) return <ReferralIntro />;
  return (
    <div className="grid grow content-start gap-1.5">
      <Card className="relative md:px-10 md:pb-6 md:pt-8">
        <h1 className="sr-only">{t('nav.referral')}</h1>
        <ReferralBanner />
        <Tabs
          label={t('nav.referral')}
          value={tab}
          onChange={setTab}
          items={tabs.map((value) => ({ value, label: t(`referral.tabs.${value}`) }))}
        />
      </Card>
      <Card className="min-w-0 md:p-8">
        {tab === 'mine' ? <MyReferrals /> : <ReferralReport key={tab} type={tab} />}
      </Card>
    </div>
  );
}
