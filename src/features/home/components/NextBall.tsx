import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { usePlayer } from '@/hooks/usePlayer';
import { useNumber } from '@/hooks/useNumber';
import { Button } from '@/components/site';
import './NextBall.css';

const REWARD = 10;
const TARGET = 168;
const BATTING = 'kites';
const BOWLING = 'stags';
type BallValue = number | 'W';
interface Pick {
  value: BallValue;
  label: string;
  weight: number;
}
interface Score {
  runs: number;
  wickets: number;
  balls: number;
  over: BallValue[];
}
const dot: Pick = { value: 0, label: 'dot', weight: 32 };
const picks: Pick[] = [
  dot,
  { value: 1, label: 'pick1', weight: 32 },
  { value: 2, label: 'pick2', weight: 10 },
  { value: 4, label: 'pick4', weight: 13 },
  { value: 6, label: 'pick6', weight: 7 },
  { value: 'W', label: 'pickW', weight: 6 },
];
const fresh: Score = { runs: 131, wickets: 4, balls: 99, over: [1, 4, 0] };

function bowl() {
  let roll = Math.random() * picks.reduce((sum, p) => sum + p.weight, 0);
  return picks.find((p) => (roll -= p.weight) < 0) ?? dot;
}

/** Free guessing game on a scoreboard. Nothing is staked: a wrong call never costs coins. */
export function NextBall() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const [score, setScore] = useState(fresh);
  const { player, record, signedIn } = usePlayer();
  const [guestCoins, setGuestCoins] = useState(100);
  const coins = signedIn ? player.coins : guestCoins;
  const [picked, setPicked] = useState<BallValue | null>(null);
  const [bowling, setBowling] = useState(false);
  const [last, setLast] = useState<{ label: string; right: boolean } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const chased = score.runs >= TARGET;
  const over = chased || score.wickets === 10 || score.balls === 120;

  const call = (pick: Pick) => {
    if (bowling) return;
    setPicked(pick.value);
    setBowling(true);
    timer.current = setTimeout(() => {
      const ball = bowl();
      const right = ball.value === pick.value;
      setScore((s) => ({
        runs: s.runs + (ball.value === 'W' ? 0 : ball.value),
        wickets: s.wickets + (ball.value === 'W' ? 1 : 0),
        balls: s.balls + 1,
        over: s.balls % 6 === 0 ? [ball.value] : [...s.over, ball.value],
      }));
      if (right && signedIn) record({ key: 'nextBall', amount: REWARD });
      else if (right) setGuestCoins((c) => c + REWARD);
      setLast({ label: ball.label, right });
      setBowling(false);
    }, 700);
  };
  const restart = () => {
    setScore(fresh);
    setLast(null);
    setPicked(null);
  };

  let status = t('board.ready');
  if (bowling) status = t('board.bowling');
  else if (last)
    status = t(last.right ? 'board.right' : 'board.wrong', {
      result: t(`board.${last.label}`),
      coins: number(REWARD),
    });
  if (over && last && !bowling) {
    const result =
      score.runs === TARGET - 1
        ? t('board.tied')
        : t('board.won', { team: t(`teams.${chased ? BATTING : BOWLING}`) });
    status = `${t(`board.${last.label}`)}. ${result}`;
  }

  return (
    <div className="board">
      <div className="board-score">
        <div className="board-teams">
          <p>{t(`teams.${BATTING}`)}</p>
          <p className="board-soft">{t('board.demo')}</p>
        </div>
        <dl className="board-plates">
          <Plates label={t('board.runs')} text={number(score.runs)} big />
          <Plates label={t('board.wickets')} text={number(score.wickets)} big />
          <Plates
            label={t('board.overs')}
            text={`${number(Math.floor(score.balls / 6))}.${number(score.balls % 6)}`}
          />
          <Plates label={t('board.target')} text={number(TARGET)} />
        </dl>
        <div className="board-over">
          <p>{t('board.thisOver')}</p>
          <ol>
            {Array.from({ length: 6 }, (_, i) => {
              const ball = score.over[i];
              return (
                <li key={i} className={ball === undefined ? 'empty' : ball === 'W' ? 'wicket' : ''}>
                  {ball === undefined ? '' : ball === 'W' ? t('board.wicketShort') : number(ball)}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="board-call">
        <h2>{t('board.title')}</h2>
        <p>{t('board.intro', { coins: number(REWARD) })}</p>
        {over ? (
          <Button className="justify-self-start" onClick={restart}>
            {t('board.restart')}
          </Button>
        ) : (
          <div className="board-picks">
            {picks.map((p) => (
              <button
                key={p.value}
                type="button"
                aria-pressed={picked === p.value}
                aria-disabled={bowling || undefined}
                onClick={() => call(p)}
              >
                {t(`board.${p.label}`)}
              </button>
            ))}
          </div>
        )}
        <div className="board-status">
          <p role="status">{status}</p>
          <p className="board-coins">
            {t('board.coins')} <strong>{number(coins)}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

function Plates({ label, text, big }: { label: string; text: string; big?: boolean }) {
  return (
    <div className={big ? 'plates plates-big' : 'plates'}>
      <dt>{label}</dt>
      <dd>
        <span className="sr-only">{text}</span>
        {/* Keying each plate by its digit makes only the changed ones flip. */}
        {[...text].map((c, i) =>
          c === '.' ? (
            <span key={i} className="plate-point" aria-hidden="true">
              .
            </span>
          ) : (
            <span key={`${i}${c}`} className="plate" aria-hidden="true">
              {c}
            </span>
          )
        )}
      </dd>
    </div>
  );
}
