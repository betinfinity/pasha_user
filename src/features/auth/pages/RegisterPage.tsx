import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronDown } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Trans, useTranslation } from 'react-i18next';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { z } from 'zod';

import { Button, Checkbox, Input, Select } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { CURRENCIES, DEFAULT_CURRENCY, type CurrencyCode } from '@/constants/wallet';
import { useAppDispatch } from '@/hooks/redux';
import { useRegisterMutation } from '../api/authApi';
import { AuthPanel } from '../components/AuthPanel';
import { CodeBox, newCode } from '../components/CodeBox';
import { login } from '../store/authSlice';
import { getFormError } from '../utils';

const currencies = Object.keys(CURRENCIES) as [CurrencyCode, ...CurrencyCode[]];

// Messages are keys under "errors" in src/locales/site
const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(1, 'required')
      .regex(/^[a-z0-9]{4,15}$/i, 'username'),
    password: z.string().min(1, 'required').min(8, 'passwordShort'),
    confirmPassword: z.string().min(1, 'required'),
    currency: z.enum(currencies),
    // Spaces, dashes and the leading 0 used inside the country are dropped
    phone: z
      .string()
      .transform((value) => value.replace(/[\s-]/g, '').replace(/^0/, ''))
      .pipe(z.string().min(1, 'required')),
    code: z.string().trim().min(1, 'required'),
    referralCode: z.string().trim().max(20, 'tooLong'),
    adult: z.boolean().refine(Boolean, 'adult'),
  })
  .refine((d) => !d.confirmPassword || d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'passwordMatch',
  })
  .refine((d) => !d.phone || CURRENCIES[d.currency].phone.test(d.phone), {
    path: ['phone'],
    message: 'mobile',
  });
type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { t, i18n } = useTranslation('site');
  const { state } = useLocation();
  const [params] = useSearchParams();
  const referral = params.get('ref') ?? '';
  const dispatch = useAppDispatch();
  const [registerMutation, { isLoading, error }] = useRegisterMutation();
  const [code, setCode] = useState(newCode);
  const {
    register,
    handleSubmit,
    watch,
    setError,
    resetField,
    trigger,
    formState: { errors, touchedFields },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
      currency: i18n.resolvedLanguage === 'hi' ? 'INR' : DEFAULT_CURRENCY,
      phone: '',
      code: '',
      referralCode: referral,
      adult: false,
    },
  });
  const { dial, flag } = CURRENCIES[watch('currency')];
  const field = (name: keyof RegisterFormData) => {
    const message = errors[name]?.message;
    return { ...register(name), error: message && t(`errors.${message}`) };
  };
  const refreshCode = () => {
    setCode(newCode());
    resetField('code');
  };

  const onSubmit = async (data: RegisterFormData) => {
    if (isLoading) return;
    if (data.code !== code) {
      refreshCode();
      setError('code', { message: 'code' }, { shouldFocus: true });
      return;
    }
    const result = await registerMutation({
      username: data.username,
      password: data.password,
      confirmPassword: data.confirmPassword,
      currency: data.currency,
      phone: dial + data.phone,
      referralCode: data.referralCode || undefined,
    });
    if ('data' in result) dispatch(login(result.data.data));
    else refreshCode();
  };

  return (
    <AuthPanel
      title={t('auth.registerTitle')}
      intro={t('auth.registerIntro')}
      wide
      banner={IMAGES.pages.register}
      formError={getFormError(error, 'usernameTaken')}
      onSubmit={handleSubmit(onSubmit)}
      footer={
        <p>
          {t('auth.haveAccount')}{' '}
          <Link to="/login" state={state}>
            {t('nav.login')}
          </Link>
        </p>
      }
    >
      <Input
        required
        label={t('profile.username')}
        help={t('auth.usernameHelp')}
        placeholder={t('auth.fill')}
        autoComplete="username"
        autoCapitalize="none"
        {...field('username')}
      />
      <Input
        required
        label={t('auth.password')}
        help={t('auth.passwordHint')}
        placeholder={t('auth.fillPassword')}
        type="password"
        autoComplete="new-password"
        {...field('password')}
      />
      <Input
        required
        label={t('auth.confirm')}
        placeholder={t('auth.fillConfirm')}
        type="password"
        autoComplete="new-password"
        {...field('confirmPassword')}
      />
      <Select
        required
        label={t('profile.currency')}
        before={<img src={flag} alt="" className="size-6 shrink-0 rounded-full" />}
        options={currencies.map((value) => ({ value, label: value }))}
        {...register('currency', {
          // The number is checked against the country of the currency
          onChange: () => touchedFields.phone && trigger('phone'),
        })}
      />
      <Input
        required
        label={t('auth.mobile')}
        help={t('auth.mobileHint')}
        placeholder={t('auth.fill')}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        before={
          <span className="grid min-h-10 w-20 shrink-0 place-items-center rounded-control border border-line bg-sunk tabular-nums">
            {dial}
          </span>
        }
        {...field('phone')}
      />
      <Input
        required
        label={t('auth.code')}
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        after={<CodeBox code={code} onRefresh={refreshCode} />}
        {...field('code')}
      />
      <details className="group border-t border-line pt-3" open={Boolean(referral)}>
        <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
          {t('auth.referral')}
          <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <Input
          label={t('auth.referral')}
          className="[&>label]:sr-only"
          placeholder={t('auth.fill')}
          autoComplete="off"
          {...field('referralCode')}
        />
      </details>
      <Button type="submit" size="l" block loading={isLoading}>
        {t('auth.submit')}
      </Button>
      <Checkbox
        label={
          <span className="text-sm">
            <Trans
              t={t}
              i18nKey="auth.terms"
              components={{ terms: <Link to="/info/terms" target="_blank" /> }}
            />
          </span>
        }
        {...field('adult')}
      />
    </AuthPanel>
  );
}
