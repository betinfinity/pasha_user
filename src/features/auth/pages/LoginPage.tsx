import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { z } from 'zod';

import { Button, Input } from '@/components/site';
import { useAppDispatch } from '@/hooks/redux';
import { useLoginMutation } from '../api/authApi';
import { AuthPanel } from '../components/AuthPanel';
import { login } from '../store/authSlice';
import { getFormError } from '../utils';

// Messages are keys under "errors" in src/locales/site
const loginSchema = z.object({
  username: z.string().trim().toLowerCase().min(1, 'required'),
  password: z.string().min(1, 'required'),
});
type LoginFormData = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { t } = useTranslation('site');
  const { state } = useLocation();
  const dispatch = useAppDispatch();
  const [loginMutation, { isLoading, error }] = useLoginMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });
  const errorText = (key?: string) => key && t(`errors.${key}`);

  const onSubmit = async (data: LoginFormData) => {
    if (isLoading) return;
    const result = await loginMutation(data);
    // AuthPanel redirects once the user is signed in
    if ('data' in result) dispatch(login(result.data.data));
  };

  return (
    <AuthPanel
      title={t('auth.loginTitle')}
      intro={t('auth.loginIntro')}
      formError={getFormError(error, 'badCredentials')}
      onSubmit={handleSubmit(onSubmit)}
      footer={
        <>
          {/* Support resets passwords until there is a reset page (T-17) */}
          <Link to="/info/contact">{t('auth.forgot')}</Link>
          <p>
            {t('auth.noAccount')}{' '}
            <Link to="/register" state={state}>
              {t('auth.registerHere')}
            </Link>
          </p>
          <p className="mt-4 border-t border-line pt-4">
            {t('auth.loginHelp')} <Link to="/info/contact">{t('info.contact.title')}</Link>
          </p>
          {/* Remove together with api/mockAuth.ts */}
          <p className="mt-2 text-ink-soft">
            {t('auth.demo', { user: 'user', password: 'user123' })}
          </p>
        </>
      }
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
        autoComplete="current-password"
        error={errorText(errors.password?.message)}
        {...register('password')}
      />
      <Button type="submit" size="l" block loading={isLoading} className="font-medium">
        {t('nav.login')}
      </Button>
    </AuthPanel>
  );
}
