import { lazy, type ComponentType } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { LoginPage, ProtectedRoute, RegisterPage } from '@/features/auth';
import { GamesPage, HomePage, MatchesPage } from '@/features/home';
import { SiteLayout } from '@/layouts/SiteLayout';
import { NotFoundPage } from '@/pages/NotFoundPage';

/** Downloads a feature only when one of its pages is opened. */
const page = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => load().then((feature) => ({ default: feature[name] })));

const PromotionsPage = page(() => import('@/features/promotions'), 'PromotionsPage');
const PassPage = page(() => import('@/features/pass'), 'PassPage');
const ReferralPage = page(() => import('@/features/referral'), 'ReferralPage');
const VipPage = page(() => import('@/features/vip'), 'VipPage');
const AffiliatePage = page(() => import('@/features/affiliate'), 'AffiliatePage');
const RewardsPage = page(() => import('@/features/rewards'), 'RewardsPage');
const WheelPage = page(() => import('@/features/rewards'), 'WheelPage');
const LotteryPage = page(() => import('@/features/lottery'), 'LotteryPage');
const InfoPage = page(() => import('@/features/info'), 'InfoPage');
const account = () => import('@/features/account');
const AccountLayout = page(account, 'AccountLayout');
const MemberFrame = page(account, 'MemberFrame');
const DepositPage = page(account, 'DepositPage');
const WithdrawalPage = page(account, 'WithdrawalPage');
const BankPage = page(account, 'BankPage');
const PasswordPage = page(account, 'PasswordPage');
const ProfilePage = page(account, 'ProfilePage');
const HistoryPage = page(account, 'HistoryPage');
const InboxPage = page(account, 'InboxPage');
const VoucherPage = page(account, 'VoucherPage');

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/:category" element={<GamesPage />} />
        <Route path="/matches" element={<MatchesPage />} />
        <Route path="/promotions" element={<PromotionsPage />} />
        <Route path="/pass" element={<PassPage />} />
        <Route path="/affiliate" element={<AffiliatePage />} />
        <Route path="/lottery" element={<LotteryPage />} />
        <Route path="/info" element={<Navigate to="/info/faq" replace />} />
        <Route path="/info/:topic" element={<InfoPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* Open to everyone; signed-in players see them inside the account frame */}
        <Route element={<MemberFrame />}>
          <Route path="/referral" element={<ReferralPage />} />
          <Route path="/vip" element={<VipPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/wheel" element={<WheelPage />} />
        </Route>
        {/* Pages that need login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/account" element={<AccountLayout />}>
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="deposit" element={<DepositPage />} />
            <Route path="withdrawal" element={<WithdrawalPage />} />
            <Route path="bank" element={<BankPage />} />
            <Route path="password" element={<PasswordPage />} />
            <Route path="history" element={<HistoryPage />} />
            <Route path="inbox" element={<InboxPage />} />
            <Route path="voucher" element={<VoucherPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
