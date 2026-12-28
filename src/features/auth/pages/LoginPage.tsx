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
  email: z.string().trim().email('email'),
  password: z.string().min(1, 'passwordRequired'),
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
          {t('auth.noAccount')}{' '}
          <Link to="/register" state={state}>
            {t('nav.register')}
          </Link>
        </>
      }
    >
      <Input
        required
        label={t('auth.email')}
        type="email"
        autoComplete="username"
        error={errorText(errors.email?.message)}
        {...register('email')}
      />
      <Input
        required
        label={t('auth.password')}
        type="password"
        autoComplete="current-password"
        error={errorText(errors.password?.message)}
        {...register('password')}
      />
      <Button type="submit" size="l" block loading={isLoading}>
        {t('nav.login')}
      </Button>
      {/* Remove together with api/mockAuth.ts */}
      <p className="text-center text-sm text-ink-soft">
        {t('auth.demo', { user: 'user@example.com', password: 'user123' })}
      </p>
    </AuthPanel>
  );
}
