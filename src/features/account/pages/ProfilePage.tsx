import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { PenSquare } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Button, Input } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { useAppDispatch, useCurrentUser } from '@/hooks/redux';
import { useCurrency } from '@/hooks/useMoney';
import { usePlayer } from '@/hooks/usePlayer';
import { setUser } from '@/store';
import { AccountPanel } from '../components/AccountPanel';
import { maskPhone } from '../utils';

/** Latest birthday of someone who is 18 today, as YYYY-MM-DD. */
function adultBirthDate() {
  const date = new Date();
  date.setFullYear(date.getFullYear() - 18);
  return date.toLocaleDateString('en-CA');
}

const addressFields = [
  { name: 'house', autoComplete: 'street-address' },
  { name: 'town', autoComplete: 'address-level2' },
  { name: 'thana', autoComplete: 'off' },
  { name: 'zila', autoComplete: 'address-level1' },
  { name: 'postCode', autoComplete: 'postal-code' },
] as const;
const line = z.string().trim().max(100, 'tooLong');
const schema = z.object({
  name: z.string().trim().min(2, 'name').max(40, 'name'),
  birthDate: z.string().refine((v) => !v || v <= adultBirthDate(), 'birthDate'),
  house: line,
  town: line,
  thana: line,
  zila: line,
  postCode: line,
});
type FormData = z.infer<typeof schema>;

export function ProfilePage() {
  const { t } = useTranslation('site');
  const user = useCurrentUser();
  const currency = useCurrency();
  const dispatch = useAppDispatch();
  const { player } = usePlayer();
  const [editing, setEditing] = useState<'personal' | 'address' | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name ?? '',
      birthDate: '',
      house: '',
      town: '',
      thana: '',
      zila: '',
      postCode: '',
      ...user?.details,
    },
  });
  const items = (Object.keys(IMAGES.rewards) as (keyof typeof IMAGES.rewards)[]).filter((id) =>
    player.claimed.includes(`reward:${id}`)
  );
  if (!user) return null;

  const field = (name: keyof FormData, section: typeof editing) => {
    const error = errors[name]?.message;
    return {
      ...register(name),
      readOnly: editing !== section,
      error: error && t(`errors.${error}`),
    };
  };
  // Saved in this browser only until there is a profile API
  const onSubmit = (data: FormData) => {
    const { name, ...details } = data;
    dispatch(setUser({ ...user, name, details }));
    reset(data);
    setEditing(null);
    toast.success(t('account.saved'));
  };
  const cancel = () => {
    reset();
    setEditing(null);
  };
  const editButton = (section: 'personal' | 'address', label: string) =>
    editing !== section && (
      <button
        type="button"
        className="grid size-10 place-items-center rounded-lg hover:bg-sunk"
        aria-label={t('common.edit', { label })}
        onClick={() => {
          reset(); // drops unsaved changes in the other section
          setEditing(section);
        }}
      >
        <PenSquare className="size-5" aria-hidden="true" />
      </button>
    );
  const saveButtons = (
    <div className="flex gap-3">
      <Button type="submit" size="s">
        {t('account.save')}
      </Button>
      <Button variant="secondary" size="s" onClick={cancel}>
        {t('common.cancel')}
      </Button>
    </div>
  );
  const notReady = () => toast(t('common.notReady'));
  const heading = 'flex min-h-10 items-center gap-2 text-lg md:text-xl';

  return (
    <AccountPanel
      title={t('account.profile')}
      action={editButton('personal', t('account.profile'))}
    >
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid max-w-md gap-5">
        <Input label={t('profile.username')} value={user.username ?? user.name} disabled />
        <Input
          label={t('profile.birthDate')}
          type="date"
          max={adultBirthDate()}
          autoComplete="bday"
          {...field('birthDate', 'personal')}
        />
        <Input
          required
          label={t('profile.fullName')}
          autoComplete="name"
          {...field('name', 'personal')}
        />
        <Input label={t('profile.currency')} value={currency} disabled />
        {editing === 'personal' ? saveButtons : null}

        <h2 className={heading}>
          {t('profile.address')}
          {editButton('address', t('profile.address'))}
        </h2>
        {addressFields.map(({ name, autoComplete }) => (
          <Input
            key={name}
            label={t(`profile.${name}`)}
            autoComplete={autoComplete}
            {...field(name, 'address')}
          />
        ))}
        {editing === 'address' ? saveButtons : null}
      </form>

      <h2 className={`${heading} mb-4 mt-8`}>{t('profile.contact')}</h2>
      <div className="grid max-w-md gap-5">
        <Input label={t('profile.email')} type="email" value={user.email ?? ''} disabled />
        <div className="relative">
          <Input
            label={t('profile.phone')}
            value={user.phone ? maskPhone(user.phone) : t('profile.noPhone')}
            disabled
          />
          {user.phone && (
            <button
              type="button"
              className="absolute bottom-0 right-3 min-h-10 text-sm font-medium text-[#b45309] underline dark:text-[#ffb74d]"
              onClick={notReady}
            >
              {t('profile.verify')}
            </button>
          )}
        </div>
        <Button className="justify-self-start uppercase" onClick={notReady}>
          {t('profile.secondary')}
        </Button>
      </div>

      {items.length > 0 && (
        <>
          <h2 className={`${heading} mb-3 mt-8`}>{t('account.items')}</h2>
          <ul className="flex flex-wrap gap-4">
            {items.map((id) => (
              <li key={id} className="w-32 text-sm">
                <img src={IMAGES.rewards[id]} alt="" className="mb-1 rounded-lg" />
                {t(`rewards.${id}`)}
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-8 text-sm font-medium md:text-right">{t('profile.privacy')}</p>
    </AccountPanel>
  );
}
