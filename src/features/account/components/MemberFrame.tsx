import { Outlet } from 'react-router-dom';
import { useIsAuthenticated } from '@/hooks/redux';
import { AccountLayout } from './AccountLayout';

/** For pages open to everyone: signed-in players see them inside the account frame. */
export function MemberFrame() {
  return useIsAuthenticated() ? <AccountLayout /> : <Outlet />;
}
