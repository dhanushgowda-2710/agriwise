import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, ShieldAlert, Award, CloudSun, ArrowRight, Download } from 'lucide-react';
import { useAppStore, Language } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language, setLanguage, profile, addToast } = useAppStore();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
  }, []);

  const handleStart = () => {
    if (profile) {
      addToast(t('welcome') + `, ${profile.name}!`, 'success');
      navigate('/dashboard');
    } else {
      navigate('/profile');
    }
  };

  const handleInstall = async () => {
    if (!deferredPrompt) {
      addToast("AgriWise is already installed or your browser doesn't support PWA installations.", "info");
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      addToast("Thank you for installing AgriWise!", "success");
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col justify-between py-6">
      
      {/* Brand & Language Selection Panel */}
      <div className="flex flex-col items-center text-center mt-4">
        <div className="p-4 bg-brand-500 rounded-3xl text-white shadow-xl shadow-brand-500/20 mb-6 animate-bounce">
          <Sprout size={48} />
        </div>
        <h1 className="font-outfit text-4xl md:text-5xl font-extrabold text-brand-900 tracking-tight leading-none mb-2">
          {t('app_title')}
        </h1>
        <p className="text-sm font-semibold text-brand-500 uppercase tracking-widest mb-6">
          {t('landing_tagline')}
        </p>

        {/* Localized Language Switcher */}
        <div className="w-full max-w-sm bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-8">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            {t('landing_select_language')}
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['en', 'hi', 'kn'] as Language[]).map((lang) => {
              const names = { en: 'English', hi: 'हिन्दी', kn: 'ಕನ್ನಡ' };
              return (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`py-2 px-1 rounded-xl text-sm font-bold border transition-all duration-200 ${
                    language === lang
                      ? 'border-brand-500 bg-brand-50 text-brand-900 shadow-sm'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {names[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-brand-50 rounded-xl text-brand-500 shrink-0">
            <Sprout size={24} />
          </div>
          <div>
            <h3 className="font-outfit font-bold text-slate-800 mb-1">Crop Advisor</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Match soil parameters to recommended regional grains for maximum crop density.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-amber-50 rounded-xl text-accent-amber shrink-0">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h3 className="font-outfit font-bold text-slate-800 mb-1">Leaf Disease Scanner</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Detect symptoms on infected leaves and fetch organic treatment protocols instantly.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-sky-50 rounded-xl text-accent-sky shrink-0">
            <CloudSun size={24} />
          </div>
          <div>
            <h3 className="font-outfit font-bold text-slate-800 mb-1">Agro-Weather Planner</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Receive localized weather advisories and configure drip/irrigation water targets.</p>
          </div>
        </div>
      </div>

      {/* App CTA Panel */}
      <div className="flex flex-col gap-4 max-w-sm mx-auto w-full">
        <button
          onClick={handleStart}
          className="w-full py-4 px-6 bg-brand-500 hover:bg-brand-600 text-white font-bold text-lg rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20 transition-all duration-200 transform active:scale-95"
        >
          <span>{t('landing_get_started')}</span>
          <ArrowRight size={20} />
        </button>

        {deferredPrompt && (
          <button
            onClick={handleInstall}
            className="w-full py-3.5 px-6 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-sm rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all duration-200"
          >
            <Download size={18} className="text-accent-amber" />
            <span>{t('pwa_install')}</span>
          </button>
        )}
      </div>

    </div>
  );
};
