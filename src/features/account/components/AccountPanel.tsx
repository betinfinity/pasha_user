import type { ReactNode } from 'react';
import { Card } from '@/components/site';

interface AccountPanelProps {
  title: string;
  /** Button beside the title. */
  action?: ReactNode;
  children: ReactNode;
}

/** White card with a title that fills the account frame. */
export function AccountPanel({ title, action, children }: AccountPanelProps) {
  return (
    <Card className="min-w-0 grow md:p-8">
      <div className="mb-5 flex min-h-10 items-center gap-3">
        <h1 className="text-xl md:text-2xl">{title}</h1>
        {action}
      </div>
      {children}
    </Card>
  );
}
