import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronDown, RotateCw } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Trans, useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { z } from 'zod';

import { Button, Checkbox, Input, Select } from '@/components/site';
import { controlStyles } from '@/components/site/Field';
import { IMAGES } from '@/constants/images';
import { useAppDispatch } from '@/hooks/redux';
import { useRegisterMutation } from '../api/authApi';
import { AuthPanel } from '../components/AuthPanel';
import { login } from '../store/authSlice';
import { getFormError } from '../utils';

/** Each currency sets the country code and the numbers allowed after it. */
const currencies = {
  INR: { dialCode: '+91', mobile: /^[6-9]\d{9}$/ },
  BDT: { dialCode: '+880', mobile: /^1[3-9]\d{8}$/ },
};

// Messages are keys under "errors" in src/locales/site
const registerSchema = z
  .object({
    username: z
      .string()
      .trim()
      .toLowerCase()
      .min(1, 'required')
      .regex(/^[a-z0-9]{4,15}$/, 'username'),
    password: z.string().min(1, 'required').min(8, 'passwordShort'),
    confirmPassword: z.string().min(1, 'required'),
    currency: z.enum(['INR', 'BDT']),
    // Spaces, dashes and the leading 0 used inside the country are dropped
    mobile: z
      .string()
      .transform((value) => value.replace(/[\s-]/g, '').replace(/^0/, ''))
      .pipe(z.string().min(1, 'required')),
    code: z.string().trim().min(1, 'required'),
    referralCode: z.string().trim(),
    terms: z.boolean().refine(Boolean, 'terms'),
  })
  .superRefine(({ password, confirmPassword, currency, mobile }, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: [path], message });
    if (password !== confirmPassword) issue('confirmPassword', 'passwordMatch');
    if (!currencies[currency].mobile.test(mobile)) issue('mobile', 'mobile');
  });
type RegisterFormData = z.infer<typeof registerSchema>;

const newCode = () => String(Math.floor(1000 + Math.random() * 9000));

export function RegisterPage() {
  const { t } = useTranslation('site');
  const [params] = useSearchParams();
  const referral = params.get('ref') ?? '';
  const dispatch = useAppDispatch();
  const [registerMutation, { isLoading, error }] = useRegisterMutation();
  // Only for show: made in the browser, so it stops no bots. The server must issue and check it (T-07)
  const [code, setCode] = useState(newCode);
  const {
    register,
    handleSubmit,
    setError,
    resetField,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { currency: 'INR', code: '', referralCode: referral, terms: false },
  });
  const errorText = (key?: string) => key && t(`errors.${key}`);
  const currency = watch('currency');

  const refreshCode = () => {
    setCode(newCode());
    resetField('code');
  };

  const onSubmit = async (data: RegisterFormData) => {
    if (isLoading) return;
    if (data.code !== code) {
      setError('code', { message: 'code' }, { shouldFocus: true });
      return;
    }
    const result = await registerMutation({
      username: data.username,
      password: data.password,
      confirmPassword: data.confirmPassword,
      currency: data.currency,
      mobile: currencies[data.currency].dialCode + data.mobile,
      referralCode: data.referralCode || undefined,
    });
    // AuthPanel redirects once the user is signed in
    if ('data' in result) dispatch(login(result.data.data));
    else refreshCode();
  };

  return (
    <AuthPanel
      title={t('auth.registerTitle')}
      intro={t('auth.registerIntro')}
      wide
      // The left part of the wide home page picture. The rest shows steps this form doesn't have
      banner={
        <img
          src={IMAGES.home.register}
          alt="Create your account now and join the No. 1 platform"
          lang="en"
          className="aspect-[25/8] w-full object-cover object-left"
        />
      }
      formError={getFormError(error, 'usernameTaken')}
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        required
        label={t('auth.username')}
        help={t('auth.usernameHint')}
        placeholder={t('auth.fill')}
        autoComplete="username"
        autoCapitalize="none"
        error={errorText(errors.username?.message)}
        {...register('username')}
      />
      <Input
        required
        label={t('auth.password')}
        help={t('auth.passwordHint')}
        placeholder={t('auth.fillPassword')}
        type="password"
        autoComplete="new-password"
        error={errorText(errors.password?.message)}
        {...register('password')}
      />
      <Input
        required
        label={t('auth.confirmPassword')}
        placeholder={t('auth.fillConfirm')}
        type="password"
        autoComplete="new-password"
        error={errorText(errors.confirmPassword?.message)}
        {...register('confirmPassword')}
      />
      <Select
        required
        label={t('auth.currency')}
        options={Object.keys(currencies).map((value) => ({ value, label: value }))}
        before={<img src={IMAGES.flags[currency]} alt="" className="size-6 shrink-0" />}
        className="md:w-5/6"
        {...register('currency')}
      />
      <Input
        required
        label={t('auth.mobile')}
        help={t('auth.mobileHint')}
        placeholder={t('auth.fill')}
        type="tel"
        autoComplete="tel-national"
        before={
          <span className="flex min-h-10 w-20 shrink-0 items-center rounded-control border border-control px-3 text-ink-soft md:w-32">
            {currencies[currency].dialCode}
          </span>
        }
        error={errorText(errors.mobile?.message)}
        {...register('mobile')}
      />
      <Input
        required
        label={t('auth.code')}
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        after={
          <span className="flex min-h-10 shrink-0 items-center gap-1 rounded-lg bg-board pl-3 text-xl text-board-ink md:ml-16">
            <span data-code>{code}</span>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-lg"
              onClick={refreshCode}
              aria-label={t('auth.newCode')}
            >
              <RotateCw className="size-4" aria-hidden="true" />
            </button>
          </span>
        }
        error={errorText(errors.code?.message)}
        {...register('code')}
      />
      <details className="group border-t border-line pt-3" open={Boolean(referral)}>
        <summary className="flex cursor-pointer list-none items-center justify-between text-sm [&::-webkit-details-marker]:hidden">
          {t('auth.referralCode')}
          <ChevronDown className="size-5 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <input
          className={`${controlStyles} mt-3`}
          aria-label={t('auth.referralCode')}
          placeholder={t('auth.fill')}
          autoComplete="off"
          {...register('referralCode')}
        />
      </details>
      <Button type="submit" block loading={isLoading} className="mt-4 font-medium">
        {t('nav.register')}
      </Button>
      <Checkbox
        label={
          <span className="block text-xs">
            <Trans
              t={t}
              i18nKey="auth.terms"
              components={{ terms: <Link to="/info/terms" target="_blank" /> }}
            />
          </span>
        }
        error={errorText(errors.terms?.message)}
        {...register('terms')}
      />
    </AuthPanel>
  );
}
