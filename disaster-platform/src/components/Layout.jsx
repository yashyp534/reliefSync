import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, FileText, BarChart3, MessageSquare, LogOut, Bell, Search, Settings, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

const Layout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, role } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const govNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Resources', href: '/resources', icon: Package },
    { name: 'Reports', href: '/reports', icon: FileText },
  ];

  const ngoNavigation = [
    { name: 'Dashboard', href: '/ngo-dashboard', icon: LayoutDashboard },
    { name: 'Resources', href: '/resources', icon: Package },
    { name: 'Reports', href: '/reports', icon: FileText },
  ];

  const volunteerNavigation = [
    { name: 'Mission Board', href: '/volunteer-dashboard', icon: LayoutDashboard },
  ];

  const sharedNavigation = [];

  const navigation = [
    ...(role === 'government' ? govNavigation : role === 'ngo' ? ngoNavigation : volunteerNavigation),
    ...sharedNavigation
  ];

  return (
    <div className="min-h-screen bg-brand-light flex">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col z-20">
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-lg leading-none">R</span>
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">RELIEFSYNC</span>
          </Link>
        </div>
        
        <div className="px-4 py-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">Main Menu</p>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-blue-50 text-brand-blue' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? 'text-brand-blue' : 'text-slate-400'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 mb-4">
             <p className="text-xs font-medium text-slate-500 mb-2">Need help?</p>
             <button className="text-xs font-semibold text-brand-blue hover:text-brand-blue/80 transition-colors">
               View Documentation &rarr;
             </button>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10 sticky top-0">
          <div className="flex items-center max-w-md w-full">
            <div className="relative w-full max-w-sm hidden md:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search resources, tasks, or reports..." 
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-transparent hover:border-slate-200 focus:border-brand-blue focus:bg-white rounded-lg text-sm focus:outline-none focus:ring-4 focus:ring-brand-blue/10 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-50">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-orange rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-50">
               <Settings className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-slate-200 mx-1"></div>
            <button className="flex items-center gap-3 hover:bg-slate-50 p-1.5 rounded-lg transition-colors text-left">
              <img 
                src={`https://ui-avatars.com/api/?name=${user?.displayName || 'User'}&background=1E3A8A&color=fff`}
                alt="Profile" 
                className="w-8 h-8 rounded-full border border-slate-200"
              />
              <div className="hidden sm:block leading-tight">
                <p className="text-sm font-semibold text-slate-700">{user?.displayName || user?.email?.split('@')[0] || 'User'}</p>
                <p className="text-xs text-slate-500 capitalize">{role}</p>
              </div>
            </button>
          </div>
        </header>
        
        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-brand-light p-8">
          <div className="max-w-7xl mx-auto">
             <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
