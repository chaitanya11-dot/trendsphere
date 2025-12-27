
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  PlusCircle, 
  BarChart3, 
  LogOut, 
  Zap,
  Menu,
  X,
  Globe
} from 'lucide-react';
import { UserRole, Campaign, AppState } from './types';
import LandingPage from './pages/LandingPage';
import PODashboard from './pages/PODashboard';
import InfluencerExplore from './pages/InfluencerExplore';
import CreateCampaign from './pages/CreateCampaign';
import CampaignDetails from './pages/CampaignDetails';
import Analytics from './pages/Analytics';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(() => {
    const saved = localStorage.getItem('trendsphere_state');
    return saved ? JSON.parse(saved) : {
      user: null,
      campaigns: []
    };
  });

  useEffect(() => {
    localStorage.setItem('trendsphere_state', JSON.stringify(appState));
  }, [appState]);

  const login = (role: UserRole) => {
    setAppState(prev => ({
      ...prev,
      user: { role, name: role === UserRole.PRODUCT_OWNER ? 'Alex BrandOwner' : 'Jordan Influencer' }
    }));
  };

  const logout = () => {
    setAppState(prev => ({ ...prev, user: null }));
  };

  const addCampaign = (campaign: Campaign) => {
    setAppState(prev => ({
      ...prev,
      campaigns: [campaign, ...prev.campaigns]
    }));
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        {!appState.user ? (
          <Routes>
            <Route path="/" element={<LandingPage onLogin={login} />} />
            <Route path="*" element={<LandingPage onLogin={login} />} />
          </Routes>
        ) : (
          <AuthenticatedLayout appState={appState} onLogout={logout}>
            <Routes>
              <Route path="/" element={
                appState.user.role === UserRole.PRODUCT_OWNER 
                  ? <PODashboard campaigns={appState.campaigns} /> 
                  : <InfluencerExplore campaigns={appState.campaigns} />
              } />
              <Route path="/explore" element={<InfluencerExplore campaigns={appState.campaigns} />} />
              <Route path="/create" element={<CreateCampaign onAdd={addCampaign} />} />
              <Route path="/campaign/:id" element={<CampaignDetails campaigns={appState.campaigns} />} />
              <Route path="/analytics" element={<Analytics campaigns={appState.campaigns} />} />
            </Routes>
          </AuthenticatedLayout>
        )}
      </div>
    </HashRouter>
  );
};

const AuthenticatedLayout: React.FC<{ 
  children: React.ReactNode; 
  appState: AppState; 
  onLogout: () => void 
}> = ({ children, appState, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/', roles: [UserRole.PRODUCT_OWNER] },
    { label: 'Explore', icon: Search, path: '/explore', roles: [UserRole.INFLUENCER] },
    { label: 'Create Campaign', icon: PlusCircle, path: '/create', roles: [UserRole.PRODUCT_OWNER] },
    { label: 'Analytics', icon: BarChart3, path: '/analytics', roles: [UserRole.PRODUCT_OWNER, UserRole.CAMPAIGN_MANAGER] },
  ];

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-1 relative">
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Zap className="text-white fill-current" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">TrendSphere</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.filter(item => item.roles.includes(appState.user!.role)).map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === item.path ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-800 space-y-4">
            <div className="flex items-center gap-3 px-4">
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold">
                {appState.user?.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium truncate">{appState.user?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{appState.user?.role.toLowerCase().replace('_', ' ')}</p>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6">
          <button className="md:hidden text-slate-600" onClick={toggleSidebar}>
            <Menu size={24} />
          </button>
          <div className="flex-1 md:hidden flex justify-center">
            <span className="font-bold text-lg text-indigo-600">TrendSphere</span>
          </div>
          <div className="hidden md:block">
            <h1 className="text-lg font-semibold text-slate-800 capitalize">
              {location.pathname === '/' ? 'Dashboard' : location.pathname.substring(1).replace('/', ' ')}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1">
              <Globe size={14} className="text-indigo-600" />
              <span className="text-xs font-bold text-indigo-600 italic">Global Access</span>
            </div>
          </div>
        </header>

        <div className="p-6 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
