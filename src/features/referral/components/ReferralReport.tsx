import { useTranslation } from 'react-i18next';
import { DataTable, DateSearch } from '@/components/site';
import { reports, sortable, type ReportType } from '../data/program';

/** Search and table of one report. TODO(T-15): load the rows for the chosen dates from the API. */
export function ReferralReport({ type }: { type: ReportType }) {
  const { t } = useTranslation('site');
  return (
    <div className="grid gap-6">
      <DateSearch onSearch={() => undefined} />
      <DataTable
        label={t(`referral.tabs.${type}`)}
        columns={reports[type].map((key) => ({
          key,
          label: t(`columns.${key}`),
          sortable: sortable.includes(key),
        }))}
        rows={[]}
      />
    </div>
  );
}
