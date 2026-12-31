import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { Button, Input } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';
import { AccountPanel } from '../components/AccountPanel';

// Sample codes. Real ones must be checked by the server, because anyone can read this file.
const DEMO_CODE = 'CRICKET50';
const vouchers: Record<string, number> = { [DEMO_CODE]: 50 };

export function VoucherPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, record } = usePlayer();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();
  const used = Object.entries(vouchers).filter(([name]) =>
    player.claimed.includes(`voucher:${name}`)
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = code.trim().toUpperCase();
    const amount = vouchers[name];
    const claim = `voucher:${name}`;
    if (!amount) return setError(t('voucher.wrong'));
    if (player.claimed.includes(claim)) return setError(t('voucher.used'));
    record({ key: 'voucher', amount, claim });
    toast.success(t('claim.added', { coins: number(amount) }));
    setError(undefined);
    setCode('');
  };
  return (
    <AccountPanel title={t('voucher.title')}>
      <form noValidate onSubmit={submit} className="flex flex-wrap gap-x-6 gap-y-3">
        <Input
          required
          label={t('voucher.have')}
          placeholder={t('voucher.code')}
          hint={t('voucher.demo', { code: DEMO_CODE })}
          className="w-full max-w-sm"
          autoComplete="off"
          value={code}
          error={error}
          onChange={(e) => setCode(e.target.value)}
        />
        {/* The margin lines the button up with the input, below the label */}
        <Button
          type="submit"
          variant="accent"
          className="min-h-10 rounded-full uppercase max-sm:w-full sm:mt-7 sm:min-w-40 sm:self-start"
        >
          {t('voucher.use')}
        </Button>
      </form>
      <hr className="-mx-5 my-6 border-line md:-mx-8" />
      <h2 className="mb-3 text-base font-medium md:text-base">{t('voucher.details')}</h2>
      {used.length ? (
        <ul className="grid gap-2">
          {used.map(([name, amount]) => (
            <li
              key={name}
              className="flex max-w-xl justify-between gap-4 rounded-control bg-sunk px-4 py-3"
            >
              <strong>{name}</strong>
              {t('levels.coins', { coins: number(amount) })}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ink-soft">{t('voucher.noneUsed')}</p>
      )}
    </AccountPanel>
  );
}
