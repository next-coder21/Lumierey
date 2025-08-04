// src/components/AccountLayout.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/store';
import AccountSidebar from './AccountSidebar';



const AccountLayout = () => {
  const { isAuthenticated } = useAppSelector(state => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <AccountSidebar />
            <div className="md:col-span-3">
              <Outlet />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AccountLayout;