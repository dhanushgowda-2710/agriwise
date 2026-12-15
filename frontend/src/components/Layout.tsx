import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, Sprout, Droplets, Image, IndianRupee, 
  FileText, MessageSquare, MapPin, Settings, 
  Globe, Wifi, WifiOff, Download
} from 'lucide-react';
import { useAppStore, Language } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language, setLanguage, isOnline, setOnline, profile } = useAppStore();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBtn, setShowInstallBtn] = useState(false);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // PWA Install prompt handling
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOnline]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowInstallBtn(false);
    }
  };

  const menuItems = [
    { path: '/dashboard', label: t('nav_dashboard'), icon: Home },
    { path: '/crops', label: t('nav_crops'), icon: Sprout },
    { path: '/water', label: t('nav_water'), icon: Droplets },
    { path: '/disease', label: t('nav_disease'), icon: Image },
    { path: '/market', label: t('nav_market'), icon: IndianRupee },
    { path: '/schemes', label: t('nav_schemes'), icon: FileText },
    { path: '/chatbot', label: t('nav_chatbot'), icon: MessageSquare },
    { path: '/nearby', label: t('nav_nearby'), icon: MapPin },
    { path: '/settings', label: t('nav_settings'), icon: Settings }
  ];

  // Language display map
  const langNames = {
    en: 'EN',
    hi: 'हिन्दी',
    kn: 'ಕನ್ನಡ'
  };

  const isLandingOrProfile = location.pathname === '/' || location.pathname === '/profile';

  if (isLandingOrProfile) {
    return (
      <div className="min-h-screen bg-earth-50 text-slate-800 flex items-center justify-center p-4">
        {!isOnline && (
          <div className="bg-red-600 text-white text-xs text-center py-1 font-medium flex items-center justify-center gap-1 fixed top-0 left-0 right-0 z-50">
            <WifiOff size={14} className="animate-pulse" />
            {t('offline_msg')}
          </div>
        )}
        <div className="max-w-md w-full">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-earth-50 text-slate-800">
      
      {/* Network Status Banner */}
      {!isOnline && (
        <div className="bg-red-600 text-white text-xs text-center py-1 font-medium flex items-center justify-center gap-1 sticky top-0 z-50 transition-all duration-300">
          <WifiOff size={14} className="animate-pulse" />
          {t('offline_msg')}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-brand-600 text-white flex-col shrink-0 h-screen sticky top-0 shadow-lg">
        <div className="p-6 border-b border-brand-500 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
            <div className="p-2 bg-brand-500 rounded-lg">
              <Sprout className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-outfit text-xl font-bold tracking-tight">{t('app_title')}</h1>
              <span className="text-[10px] text-brand-100 uppercase tracking-wider font-semibold">AI Assistant</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/crops' && location.pathname.startsWith('/crop/'));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                  isActive 
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-900/30' 
                    : 'text-brand-100 hover:bg-brand-500/20 hover:text-white'
                }`}
              >
                <Icon size={20} className={isActive ? 'scale-110' : ''} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop Footer Control Panel */}
        <div className="p-4 border-t border-brand-500 space-y-3">
          {showInstallBtn && (
            <button 
              onClick={handleInstallClick}
              className="w-full py-2.5 px-4 bg-accent-amber hover:bg-amber-500 text-brand-900 font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all duration-200"
            >
              <Download size={16} />
              <span>{t('pwa_install_btn')}</span>
            </button>
          )}

          <div className="flex items-center justify-between gap-1 bg-brand-900/30 p-1.5 rounded-xl">
            {(['en', 'hi', 'kn'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  language === lang 
                    ? 'bg-brand-500 text-white shadow-sm' 
                    : 'text-brand-100 hover:text-white'
                }`}
              >
                {langNames[lang]}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main View Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Mobile Header */}
        <header className="md:hidden bg-brand-600 text-white px-4 py-3.5 flex items-center justify-between sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-2" onClick={() => navigate(profile ? '/dashboard' : '/')} style={{ cursor: 'pointer' }}>
            <Sprout className="h-5 w-5 text-accent-amber" />
            <h1 className="font-outfit font-bold text-lg">{t('app_title')}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            {showInstallBtn && (
              <button 
                onClick={handleInstallClick}
                className="p-2 bg-accent-amber text-brand-900 rounded-lg shadow-sm"
                aria-label="Install App"
              >
                <Download size={16} />
              </button>
            )}

            {/* Language quick switcher */}
            <div className="flex items-center gap-1 bg-brand-900/30 p-1 rounded-lg">
              <Globe size={14} className="text-brand-100 ml-1" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent text-xs font-bold text-white focus:outline-none pr-1 cursor-pointer"
              >
                <option value="en" className="text-slate-800">EN</option>
                <option value="hi" className="text-slate-800">हिन्दी</option>
                <option value="kn" className="text-slate-800">ಕನ್ನಡ</option>
              </select>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto pb-24 md:pb-8">
          <div className="max-w-4xl mx-auto w-full">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around z-40 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] safe-pb">
          {menuItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path === '/crops' && location.pathname.startsWith('/crop/'));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center gap-1.5 px-3 py-1 rounded-lg transition-all duration-200 ${
                  isActive ? 'text-brand-500 font-bold scale-105' : 'text-slate-400 font-medium'
                }`}
              >
                <Icon size={20} className={isActive ? 'stroke-[2.5px]' : ''} />
                <span className="text-[10px] tracking-tight">{item.label}</span>
              </Link>
            );
          })}
          {/* More options button redirecting to Settings (acting as expandable menu trigger) */}
          <Link
            to="/settings"
            className={`flex flex-col items-center gap-1.5 px-3 py-1 rounded-lg transition-all duration-200 ${
              location.pathname === '/settings' || location.pathname === '/schemes' || location.pathname === '/chatbot' || location.pathname === '/nearby'
                ? 'text-brand-500 font-bold' 
                : 'text-slate-400 font-medium'
            }`}
          >
            <Settings size={20} />
            <span className="text-[10px] tracking-tight">{t('nav_settings')}</span>
          </Link>
        </nav>

      </div>
    </div>
  );
};
