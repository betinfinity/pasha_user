import { Outlet } from 'react-router-dom';
import { AccountSidebar } from './AccountSidebar';
import { AccountTabs } from './AccountTabs';

/** Tabs and player summary around every page for signed-in players. Pages bring their own cards. */
export function AccountLayout() {
  return (
    <div className="wrap section grid gap-4 md:gap-6">
      <AccountTabs />
      <div className="grid gap-4 md:grid-cols-sidebar md:gap-6">
        <AccountSidebar />
        {/* Pages that are also public bring a full-width band and page margins: fit both to the frame */}
        <div className="flex min-w-0 flex-col [&>.bg-board>.wrap]:w-[calc(100%-3rem)] [&>.bg-board]:rounded-t-panel [&>.wrap:first-child]:pt-0 [&>.wrap]:w-full [&>.wrap]:pb-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
