import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Button, ChoiceGroup, Input, Select } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useMoney } from '@/hooks/useMoney';
import { useNumber } from '@/hooks/useNumber';
import { PaymentLayout } from '../components/PaymentLayout';
import { deposit, type PaymentMethod } from '../data/payments';
import { amountSchema } from '../utils';

const schema = z.object({
  method: z.string(),
  channel: z.string(),
  amount: amountSchema(deposit),
  promotion: z.string(),
});
type FormData = z.infer<typeof schema>;

export function DepositPage() {
  const { t } = useTranslation('site');
  const money = useMoney();
  const number = useNumber();
  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      method: deposit.methods[0],
      channel: deposit.channels[0]?.id,
      amount: String(deposit.min),
      promotion: '',
    },
  });
  const limits = { min: money(deposit.min, 0), max: money(deposit.max, 0) };
  const bonusTag = (percent: number) => (percent ? `+${number(percent)}%` : undefined);
  // TODO(T-17): send to the payment API. Nothing is charged or saved here.
  const onSubmit = () => toast(t('deposit.notReady'));
  return (
    <PaymentLayout title={t('account.deposit')}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
        <Controller
          control={control}
          name="method"
          render={({ field }) => (
            <ChoiceGroup
              required
              look="logo"
              label={t('deposit.options')}
              value={field.value as PaymentMethod}
              onChange={field.onChange}
              items={deposit.methods.map((id) => ({
                value: id,
                label: t(`payment.${id}`),
                image: IMAGES.payments[id],
              }))}
            />
          )}
        />
        <Controller
          control={control}
          name="channel"
          render={({ field }) => (
            <ChoiceGroup
              required
              look="outline"
              label={t('deposit.channel')}
              value={field.value}
              onChange={field.onChange}
              items={deposit.channels.map(({ id, bonus }) => ({
                value: id,
                label: id,
                tag: bonusTag(bonus),
              }))}
            />
          )}
        />
        <Input
          required
          className="max-w-sm"
          label={t('deposit.amount')}
          help={t('deposit.range', limits)}
          inputMode="numeric"
          autoComplete="off"
          error={errors.amount && t('errors.amount', limits)}
          {...register('amount')}
        />
        <ChoiceGroup
          hideLabel
          look="solid"
          label={t('deposit.quick')}
          value={watch('amount')}
          onChange={(value) => setValue('amount', value, { shouldValidate: true })}
          items={deposit.amounts.map(({ amount, bonus }) => ({
            value: String(amount),
            label: number(amount),
            tag: bonusTag(bonus),
          }))}
        />
        <Select
          className="max-w-sm"
          label={t('deposit.promotion')}
          options={[{ value: '', label: t('deposit.noBonus') }]}
          {...register('promotion')}
        />
        <Button type="submit" variant="accent" className="w-full max-w-sm rounded-full">
          {t('deposit.submit')}
        </Button>
      </form>
    </PaymentLayout>
  );
}
