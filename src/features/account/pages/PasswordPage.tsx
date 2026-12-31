import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Button, Input } from '@/components/site';
import { AccountPanel } from '../components/AccountPanel';

const schema = z
  .object({
    current: z.string().min(1, 'passwordRequired'),
    next: z.string().min(8, 'passwordShort'),
    confirm: z.string().min(1, 'passwordRequired'),
  })
  .refine((v) => v.next === v.confirm, { path: ['confirm'], message: 'passwordMatch' });
type FormData = z.infer<typeof schema>;

const fields = [
  { name: 'current', autoComplete: 'current-password' },
  { name: 'next', autoComplete: 'new-password' },
  { name: 'confirm', autoComplete: 'new-password' },
] as const;

export function PasswordPage() {
  const { t } = useTranslation('site');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  // TODO(T-17): send to the API
  const onSubmit = () => toast(t('password.notReady'));
  return (
    <AccountPanel title={t('password.title')}>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid max-w-md gap-6">
        {fields.map(({ name, autoComplete }) => {
          const error = errors[name]?.message;
          return (
            <Input
              key={name}
              required
              type="password"
              label={t(`password.${name}`)}
              placeholder={t('password.placeholder')}
              help={name === 'next' ? t('auth.passwordHint') : undefined}
              autoComplete={autoComplete}
              error={error && t(`errors.${error}`)}
              {...register(name)}
            />
          );
        })}
        <Button type="submit" variant="accent" className="w-full max-w-xs uppercase">
          {t('password.submit')}
        </Button>
      </form>
    </AccountPanel>
  );
}
