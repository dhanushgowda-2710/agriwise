import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Globe, Sun, User, Bell, ShieldAlert, 
  Trash2, Edit, ChevronRight, CheckCircle2 
} from 'lucide-react';
import { useAppStore, Language } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language, setLanguage, profile, clearProfile, addToast } = useAppStore();

  const [alerts, setAlerts] = useState({
    weather: true,
    mandi: true,
    schemes: false
  });

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear all AgriWise offline data? This will reset your profile and diagnostic scan history.")) {
      clearProfile();
      localStorage.removeItem('agriwise_diseases');
      addToast("App cache cleared successfully.", "info");
      navigate('/');
    }
  };

  const toggleAlert = (key: keyof typeof alerts) => {
    setAlerts((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      addToast("Notification preferences updated.", "success");
      return updated;
    });
  };

  const langNames = {
    en: 'English',
    hi: 'हिन्दी (Hindi)',
    kn: 'ಕನ್ನಡ (Kannada)'
  };

  return (
    <div className="space-y-6 py-2">
      
      {/* Header */}
      <div>
        <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('nav_settings')}</h2>
        <p className="text-sm text-slate-500">Configure language, profile parameters and notifications.</p>
      </div>

      {/* Language Section */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-3 mb-4">
          <Globe size={16} className="text-brand-500" />
          <span>App Language / ಭಾಷೆ</span>
        </h3>
        
        <div className="space-y-2">
          {(['en', 'hi', 'kn'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-xs font-bold transition-all duration-200 ${
                language === lang
                  ? 'border-brand-500 bg-brand-50 text-brand-900 shadow-sm'
                  : 'border-slate-100 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{langNames[lang]}</span>
              {language === lang && <CheckCircle2 size={16} className="text-brand-500" />}
            </button>
          ))}
        </div>
      </div>

      {/* Profile summary Section */}
      {profile && (
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <User size={16} className="text-brand-500" />
              <span>{t('welcome')} Profile Data</span>
            </h3>
            <button 
              onClick={() => navigate('/profile')}
              className="text-[10px] font-bold text-brand-500 hover:text-brand-600 flex items-center gap-0.5 hover:underline"
            >
              <Edit size={12} />
              <span>Edit</span>
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-600">
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block mb-0.5">Name</span>
              <p className="text-slate-800">{profile.name}</p>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block mb-0.5">Location</span>
              <p className="text-slate-800">{profile.district}</p>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block mb-0.5">Soil Configuration</span>
              <p className="text-slate-800">{profile.soilType}</p>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 font-bold uppercase block mb-0.5">Land Area</span>
              <p className="text-slate-800">{profile.landArea} Acres ({profile.irrigationType})</p>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Section */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-3 mb-4">
          <Bell size={16} className="text-brand-500" />
          <span>Notification Alerts</span>
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-700 block">Climate Weather Alerts</span>
              <p className="text-[10px] text-slate-400">Receive SMS notifications before heavy rains.</p>
            </div>
            <input 
              type="checkbox" 
              checked={alerts.weather} 
              onChange={() => toggleAlert('weather')}
              className="accent-brand-500 h-4 w-4 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-700 block">Mandi Price Updates</span>
              <p className="text-[10px] text-slate-400">Daily summaries of Yeshwanthpur/Davanagere markets.</p>
            </div>
            <input 
              type="checkbox" 
              checked={alerts.mandi} 
              onChange={() => toggleAlert('mandi')}
              className="accent-brand-500 h-4 w-4 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-700 block">DBT Schemes Reminders</span>
              <p className="text-[10px] text-slate-400">Alerts when new subsidy application portals open.</p>
            </div>
            <input 
              type="checkbox" 
              checked={alerts.schemes} 
              onChange={() => toggleAlert('schemes')}
              className="accent-brand-500 h-4 w-4 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Outdoor Visibility Theme Info */}
      <div className="bg-amber-50 border border-amber-200 p-5 rounded-3xl flex gap-3.5 items-start">
        <div className="p-2 bg-amber-500/10 text-amber-700 rounded-xl mt-0.5">
          <Sun size={20} />
        </div>
        <div>
          <h4 className="font-outfit font-bold text-amber-800 text-sm">Outdoor High-Contrast Theme</h4>
          <p className="text-xs text-amber-700 leading-relaxed mt-0.5">
            AgriWise is built with high-contrast text and warm backgrounds specifically adjusted for visibility under bright sunlight in farm fields.
          </p>
        </div>
      </div>

      {/* Reset Panel */}
      <div className="bg-red-50/50 border border-red-200 p-6 rounded-3xl shadow-sm space-y-4">
        <div>
          <h4 className="font-outfit font-bold text-red-800 text-sm flex items-center gap-1.5">
            <Trash2 size={16} />
            <span>Danger Zone</span>
          </h4>
          <p className="text-xs text-red-700/80 leading-relaxed mt-1">
            Clearing cache will delete your stored farmer profile, offline diagnostics history and reset language settings.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-1.5 shadow-sm transition-all duration-200"
        >
          <Trash2 size={14} />
          <span>Clear All App Data</span>
        </button>
      </div>

    </div>
  );
};
