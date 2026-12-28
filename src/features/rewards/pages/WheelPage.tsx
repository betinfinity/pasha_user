import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AuthButtons, Button, Card } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { today, usePlayer } from '@/hooks/usePlayer';
import { cn } from '@/utils';

const prizes = [5, 20, 10, 50, 5, 20, 10, 100];
const SLICE = 360 / prizes.length;
const SPIN_MS = 3000;
const colours = ['var(--brand)', 'var(--board)', 'var(--accent)', 'var(--board-deep)'];
const slices = prizes
  .map((_, i) => `rgb(${colours[i % 4]}) ${i * SLICE}deg ${(i + 1) * SLICE}deg`)
  .join(', ');

/** Free spin once a day. A real server must pick the prize; the browser can be tampered with. */
export function WheelPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, record, signedIn } = usePlayer();
  const [turn, setTurn] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);
  const claim = `wheel:${today()}`;
  const used = player.claimed.includes(claim);

  const spin = () => {
    if (spinning || used) return;
    const index = Math.floor(Math.random() * prizes.length);
    const prize = prizes[index] ?? 5;
    setSpinning(true);
    setTurn(360 * 5 - (index + 0.5) * SLICE); // the middle of that slice stops at the top
    timer.current = setTimeout(() => {
      record({ key: 'wheel', amount: prize, claim });
      setWon(prize);
      setSpinning(false);
    }, SPIN_MS);
  };

  let status = '';
  if (spinning) status = t('wheel.spinning');
  else if (won) status = t('claim.added', { coins: number(won) });
  else if (signedIn && used) status = t('wheel.used');

  return (
    <div className="wrap section">
      <Card className="grid items-center gap-8 p-6 md:grid-cols-2 md:p-10">
        <div className="relative mx-auto w-full max-w-80 overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/2 top-0 z-[1] -translate-x-1/2 border-x-[14px] border-t-[26px] border-x-transparent border-t-[#e53935]" />
          <div
            className="relative aspect-square rounded-full border-8 border-ink transition-transform ease-out"
            style={{
              background: `conic-gradient(${slices})`,
              transform: `rotate(${turn}deg)`,
              transitionDuration: `${SPIN_MS}ms`,
            }}
          >
            {prizes.map((prize, i) => (
              <span
                key={i}
                className={cn(
                  'absolute inset-0 pt-[9%] text-center text-xl font-bold text-white',
                  i % 4 === 0 && 'text-on-brand'
                )}
                style={{ transform: `rotate(${(i + 0.5) * SLICE}deg)` }}
              >
                {number(prize)}
              </span>
            ))}
          </div>
        </div>
        <div className="grid justify-items-start gap-4">
          <h1>{t('wheel.title')}</h1>
          <p>{t('wheel.intro')}</p>
          <AuthButtons />
          {signedIn && !used && (
            <Button size="l" loading={spinning} onClick={spin}>
              {t('wheel.spin')}
            </Button>
          )}
          <p role="status" className="font-bold empty:hidden">
            {status}
          </p>
          <Button variant="secondary" to="/rewards">
            {t('nav.rewards')}
          </Button>
        </div>
      </Card>
    </div>
  );
}
