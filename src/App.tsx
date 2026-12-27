import { Route, Routes } from 'react-router-dom';

import { LoginPage, RegisterPage } from '@/features/auth';
import { HomePage } from '@/features/home';
import { SiteLayout } from '@/layouts/SiteLayout';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        {/* Pages that need login go inside <Route element={<ProtectedRoute />}> from '@/features/auth' */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
