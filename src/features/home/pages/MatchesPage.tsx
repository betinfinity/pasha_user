import { Matches } from '../components/Matches';
import { NextBall } from '../components/NextBall';

export function MatchesPage() {
  return (
    <div className="grow bg-surface pb-8">
      <Matches heading="h1" />
      <div className="wrap">
        <NextBall />
      </div>
    </div>
  );
}
