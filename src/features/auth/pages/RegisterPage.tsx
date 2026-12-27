import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { z } from 'zod';

import { Button } from '@/components/site/Button';
import { Checkbox } from '@/components/site/Checkbox';
import { Input } from '@/components/site/Input';
import { useAppDispatch } from '@/hooks/redux';
import { useRegisterMutation } from '../api/authApi';
import { AuthPanel } from '../components/AuthPanel';
import { login } from '../store/authSlice';
import { getFormError } from '../utils';

// Messages are keys under "errors" in src/locales/site
const registerSchema = z.object({
  name: z.string().trim().min(2, 'name').max(40, 'name'),
  email: z.string().trim().email('email'),
  password: z.string().min(8, 'passwordShort'),
  adult: z.boolean().refine(Boolean, 'adult'),
});
type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const { t } = useTranslation('site');
  const { state } = useLocation();
  const dispatch = useAppDispatch();
  const [registerMutation, { isLoading, error }] = useRegisterMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { adult: false },
  });
  const errorText = (key?: string) => key && t(`errors.${key}`);

  const onSubmit = async ({ name, email, password }: RegisterFormData) => {
    if (isLoading) return;
    // The form has a show/hide button in place of a second password field
    const result = await registerMutation({ name, email, password, confirmPassword: password });
    if ('data' in result) dispatch(login(result.data.data));
  };

  return (
    <AuthPanel
      title={t('auth.registerTitle')}
      intro={t('auth.registerIntro')}
      art="middleIt"
      formError={getFormError(error, 'emailTaken')}
      onSubmit={handleSubmit(onSubmit)}
      footer={
        <>
          {t('auth.haveAccount')}{' '}
          <Link to="/login" state={state}>
            {t('nav.login')}
          </Link>
        </>
      }
    >
      <Input
        label={t('auth.name')}
        hint={t('auth.nameHint')}
        autoComplete="name"
        error={errorText(errors.name?.message)}
        {...register('name')}
      />
      <Input
        label={t('auth.email')}
        type="email"
        autoComplete="email"
        error={errorText(errors.email?.message)}
        {...register('email')}
      />
      <Input
        label={t('auth.password')}
        hint={t('auth.passwordHint')}
        type="password"
        autoComplete="new-password"
        error={errorText(errors.password?.message)}
        {...register('password')}
      />
      <Checkbox
        label={t('auth.adult')}
        error={errorText(errors.adult?.message)}
        {...register('adult')}
      />
      <Button type="submit" block loading={isLoading}>
        {t('nav.register')}
      </Button>
    </AuthPanel>
  );
}
