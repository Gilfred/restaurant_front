import React, { Suspense } from 'react';
import { Navigate, Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Sidebar } from '../../components/Sidebar';
import { Loader } from '../../components/Loader';
import { Topbar } from '../../components/Topbar';
import { cn } from '../../utils/cn';

export const Dashboard: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = React.useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const pathSegment = location.pathname.replace(/^\/dashboard\/?/, '').split('/')[0];
  const legacyPage = searchParams.get('page');

  if (!pathSegment && legacyPage) {
    const target = legacyPage === 'dashboard' ? '/dashboard' : `/dashboard/${legacyPage}`;
    return <Navigate to={target} replace />;
  }

  const activeMenuId = pathSegment || 'dashboard';

  const handleMenuItemClick = (id: string) => {
    const target = id === 'dashboard' ? '/dashboard' : `/dashboard/${id}`;
    if (location.pathname !== target) {
      navigate(target);
    }
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-0 sm:p-4 lg:p-8 font-sans selection:bg-accent-neon/30">
      {/* Root Glass Container */}
      <div className="glass-main w-full max-w-[1800px] h-screen lg:h-[95vh] overflow-hidden flex flex-col lg:flex-row relative glass-reflection">
        <Sidebar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
          activeId={activeMenuId}
          onMenuItemClick={handleMenuItemClick}
        />

        <main
          className={cn(
            'flex-1 transition-all duration-300 overflow-y-auto relative h-full',
          )}
        >
          <Topbar onMenuClick={() => setIsSidebarOpen(true)} />

          <Suspense
            fallback={
              <div className="flex items-center justify-center min-h-[50vh] h-[calc(100vh-150px)] lg:h-[calc(95vh-120px)] w-full">
                <Loader size="lg" message="Chargement..." />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>

      {/* Decorative Background Glows */}
      <div className="fixed top-[10%] right-[10%] w-[400px] h-[400px] bg-accent-light/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      <div className="fixed bottom-[10%] left-[10%] w-[300px] h-[300px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
};
