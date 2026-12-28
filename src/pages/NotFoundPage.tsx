import { useTranslation } from 'react-i18next';
import { Button } from '@/components/site';

export function NotFoundPage() {
  const { t } = useTranslation('site');
  return (
    <div className="wrap section grid justify-items-start gap-4">
      <h1>{t('notFound.title')}</h1>
      <p>{t('notFound.text')}</p>
      <Button to="/">{t('notFound.home')}</Button>
    </div>
  );
}
