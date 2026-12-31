import { useTranslation } from 'react-i18next';
import { Accordion, Card } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { DrawSummary } from '../components/DrawSummary';
import { LastDraw } from '../components/LastDraw';
import { MyTickets } from '../components/MyTickets';
import { PastResults } from '../components/PastResults';
import { TicketStats } from '../components/TicketStats';
import { TicketTicker } from '../components/TicketTicker';
import { draws } from '../data/lottery';
import { useTickets } from '../hooks/useTickets';

const [lastDraw, ...olderDraws] = draws;

export function LotteryPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const tickets = useTickets();
  const faq = t('lottery.faq', { returnObjects: true }) as { title: string; text: string }[];
  return (
    <div className="wrap section grid grid-cols-[minmax(0,1fr)] gap-5">
      <h1 className="text-lg md:text-xl">{t('lottery.title')}</h1>
      <DrawSummary active={tickets.active.length} />
      <TicketTicker />
      <h2 className="text-lg md:text-xl">{t('lottery.earn')}</h2>
      <TicketStats active={tickets.active.length} lastWinning={tickets.matches(lastDraw)} />
      <MyTickets tickets={tickets} />
      <LastDraw draw={lastDraw} matches={tickets.matches(lastDraw)} />
      <PastResults draws={olderDraws} matches={tickets.matches} />
      <section>
        <h2 className="mb-4 text-lg md:text-xl">{t('lottery.faqTitle')}</h2>
        <Card className="py-1">
          <Accordion
            items={faq.map(({ title, text }, i) => ({ title: `${number(i + 1)}. ${title}`, text }))}
          />
        </Card>
      </section>
    </div>
  );
}
