import { useTranslation } from 'react-i18next';
import { NavLink, useParams } from 'react-router-dom';
import { Accordion, Button, Card } from '@/components/site';
import { infoLinks } from '@/components/site/navLinks';
import { SUPPORT_EMAIL } from '@/constants/site';
import { NotFoundPage } from '@/pages/NotFoundPage';

/** FAQ, about, contact, responsible play and terms. All text is under "info" in the locale files. */
export function InfoPage() {
  const { t } = useTranslation('site');
  const params = useParams();
  const topic = infoLinks.find((name) => name === params.topic);
  if (!topic) return <NotFoundPage />;
  const items = t(`info.${topic}.items`, { returnObjects: true }) as {
    title: string;
    text: string;
  }[];
  return (
    <div className="wrap section grid items-start gap-4 md:grid-cols-[15rem_1fr] md:gap-6">
      <Card className="overflow-hidden p-0">
        <nav aria-label={t('footer.help')} className="flex flex-wrap md:grid">
          {infoLinks.map((name) => (
            <NavLink
              key={name}
              to={`/info/${name}`}
              className="px-4 py-3 text-ink no-underline hover:bg-sunk aria-[current=page]:bg-brand aria-[current=page]:font-bold aria-[current=page]:text-on-brand"
            >
              {t(`info.${name}.title`)}
            </NavLink>
          ))}
        </nav>
      </Card>
      <Card className="md:p-8">
        <h1 className="mb-4">{t(`info.${topic}.title`)}</h1>
        {topic === 'faq' ? (
          <Accordion items={items} />
        ) : (
          items.map(({ title, text }) => (
            <section key={title} className="mb-6 max-w-prose last:mb-0">
              <h2 className="mb-1 text-lg md:text-lg">{title}</h2>
              <p>{text}</p>
            </section>
          ))
        )}
        {topic === 'contact' && (
          <p className="mt-6">
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>
        )}
        {topic === 'responsible' && (
          <Button variant="secondary" className="mt-6" to="/info/contact">
            {t('info.contact.title')}
          </Button>
        )}
      </Card>
    </div>
  );
}
