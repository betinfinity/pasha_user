import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle } from 'lucide-react';
import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Button, ChoiceGroup, Input, Select } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { sampleWallet } from '@/constants/wallet';
import { useCurrentUser } from '@/hooks/redux';
import { useMoney } from '@/hooks/useMoney';
import { PaymentLayout } from '../components/PaymentLayout';
import { withdrawal, type PaymentMethod } from '../data/payments';
import { amountSchema, maskPhone } from '../utils';

const schema = z.object({
  method: z.string(),
  phone: z.string().min(1, 'phone'),
  amount: amountSchema(withdrawal),
});
type FormData = z.infer<typeof schema>;

export function WithdrawalPage() {
  const { t } = useTranslation('site');
  const money = useMoney();
  const phone = useCurrentUser()?.phone;
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: { method: withdrawal.methods[0], phone: '', amount: '' },
  });
  const limits = { min: money(withdrawal.min, 0), max: money(withdrawal.max, 0) };
  // TODO(T-17): send to the payment API, which must check the balance and the phone number
  const onSubmit = () => toast(t('withdrawal.notReady'));
  return (
    <PaymentLayout title={t('account.withdrawal')}>
      <p className="mb-6 flex items-start gap-3">
        <AlertCircle
          className="size-6 shrink-0 text-[#b45309] dark:text-[#ffb74d]"
          aria-hidden="true"
        />
        <span>
          {t('withdrawal.unverified')}{' '}
          <button
            type="button"
            className="font-medium text-[#b45309] underline dark:text-[#ffb74d]"
            onClick={() => toast(t('common.notReady'))}
          >
            {t('withdrawal.verify')}
          </button>
        </span>
      </p>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
        <Controller
          control={control}
          name="method"
          render={({ field }) => (
            <ChoiceGroup
              required
              look="logo"
              label={t('withdrawal.options')}
              value={field.value as PaymentMethod}
              onChange={field.onChange}
              items={withdrawal.methods.map((id) => ({
                value: id,
                label: t(`payment.${id}`),
                image: IMAGES.payments[id],
              }))}
            />
          )}
        />
        <Select
          required
          className="max-w-sm"
          label={t('withdrawal.phone')}
          error={errors.phone && t('errors.phone')}
          options={[
            { value: '', label: t('withdrawal.choosePhone') },
            ...(phone ? [{ value: phone, label: maskPhone(phone) }] : []),
          ]}
          {...register('phone')}
        />
        <Input
          required
          className="max-w-sm"
          label={t('withdrawal.amount')}
          help={t('withdrawal.balance', { balance: money(sampleWallet.balance) })}
          placeholder={t('withdrawal.placeholder', limits)}
          inputMode="numeric"
          autoComplete="off"
          error={errors.amount && t('errors.amount', limits)}
          {...register('amount')}
        />
        <Button
          type="submit"
          variant="accent"
          disabled={!isValid}
          className="w-full max-w-sm rounded-full uppercase"
        >
          {t('withdrawal.submit')}
        </Button>
      </form>
    </PaymentLayout>
  );
}
