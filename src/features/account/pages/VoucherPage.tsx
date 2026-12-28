import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { Button, Input } from '@/components/site';
import { useNumber } from '@/hooks/useNumber';
import { usePlayer } from '@/hooks/usePlayer';

// Sample codes. Real ones must be checked by the server, because anyone can read this file.
const DEMO_CODE = 'CRICKET50';
const vouchers: Record<string, number> = { [DEMO_CODE]: 50 };

export function VoucherPage() {
  const { t } = useTranslation('site');
  const number = useNumber();
  const { player, record } = usePlayer();
  const [code, setCode] = useState('');
  const [error, setError] = useState<string>();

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
    <>
      <h1 className="mb-5">{t('account.voucher')}</h1>
      <form noValidate onSubmit={submit} className="grid max-w-sm gap-4">
        <Input
          required
          label={t('voucher.code')}
          hint={t('voucher.demo', { code: DEMO_CODE })}
          autoComplete="off"
          value={code}
          error={error}
          onChange={(e) => setCode(e.target.value)}
        />
        <Button type="submit" className="justify-self-start">
          {t('voucher.use')}
        </Button>
      </form>
    </>
  );
}
