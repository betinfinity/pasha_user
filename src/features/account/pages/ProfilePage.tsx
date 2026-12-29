import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Button, Input } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { usePlayer } from '@/hooks/usePlayer';
import { setUser } from '@/store';

const schema = z.object({ name: z.string().trim().min(2, 'name').max(40, 'name') });
type FormData = z.infer<typeof schema>;

export function ProfilePage() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  const dispatch = useAppDispatch();
  const { player } = usePlayer();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { name: user?.name } });
  const items = (Object.keys(IMAGES.rewards) as (keyof typeof IMAGES.rewards)[]).filter((id) =>
    player.claimed.includes(`reward:${id}`)
  );
  if (!user) return null;
  // Saved in this browser only until there is a profile API
  const onSubmit = ({ name }: FormData) => {
    dispatch(setUser({ ...user, name }));
    toast.success(t('account.saved'));
  };
  return (
    <>
      <h1 className="mb-5">{t('account.profile')}</h1>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid max-w-sm gap-5">
        <Input
          required
          label={t('auth.name')}
          autoComplete="name"
          error={errors.name?.message && t(`errors.${errors.name.message}`)}
          {...register('name')}
        />
        {user.username && <Input label={t('auth.username')} value={user.username} readOnly />}
        {user.email && <Input label={t('auth.email')} type="email" value={user.email} readOnly />}
        {user.mobile && <Input label={t('auth.mobile')} type="tel" value={user.mobile} readOnly />}
        <Button type="submit" className="justify-self-start">
          {t('account.save')}
        </Button>
      </form>
      <h2 className="mb-3 mt-8 text-xl md:text-xl">{t('account.items')}</h2>
      {items.length ? (
        <ul className="flex flex-wrap gap-4">
          {items.map((id) => (
            <li key={id} className="w-32 text-sm">
              <img src={IMAGES.rewards[id]} alt="" className="mb-1 rounded-lg" />
              {t(`rewards.${id}`)}
            </li>
          ))}
        </ul>
      ) : (
        <p>{t('account.noItems')}</p>
      )}
    </>
  );
}
