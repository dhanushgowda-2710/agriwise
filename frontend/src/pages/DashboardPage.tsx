import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, SunDim, Sprout, Droplets, Image, 
  IndianRupee, FileText, MessageSquare, MapPin, 
  TrendingUp, AlertTriangle, ArrowRight
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockMandiPrices } from '../mock/data';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { profile } = useAppStore();

  useEffect(() => {
    // If user profile is not configured, redirect to setup profile
    if (!profile) {
      navigate('/profile');
    }
  }, [profile, navigate]);

  if (!profile) return null;

  const quickTools = [
    { label: t('recommended_crops'), path: '/crops', icon: Sprout, color: 'bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20' },
    { label: t('water_optimized'), path: '/water', icon: Droplets, color: 'bg-sky-500/10 text-sky-700 hover:bg-sky-500/20' },
    { label: t('disease_detector'), path: '/disease', icon: Image, color: 'bg-amber-500/10 text-amber-700 hover:bg-amber-500/20' },
    { label: t('current_mandi'), path: '/market', icon: IndianRupee, color: 'bg-violet-500/10 text-violet-700 hover:bg-violet-500/20' },
    { label: t('nav_schemes'), path: '/schemes', icon: FileText, color: 'bg-rose-500/10 text-rose-700 hover:bg-rose-500/20' },
    { label: t('nav_chatbot'), path: '/chatbot', icon: MessageSquare, color: 'bg-indigo-500/10 text-indigo-700 hover:bg-indigo-500/20' },
    { label: t('nav_nearby'), path: '/nearby', icon: MapPin, color: 'bg-teal-500/10 text-teal-700 hover:bg-teal-500/20' }
  ];

  // Pick some live mandi updates
  const topMandis = mockMandiPrices.slice(0, 3);

  return (
    <div className="space-y-6 py-2">
      
      {/* Dynamic Farmer Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-brand-500/10 flex items-center justify-center text-brand-900">
            <User size={24} />
          </div>
          <div>
            <h2 className="font-outfit text-xl font-bold text-slate-800 leading-tight">
              {t('welcome')}, {profile.name}
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              {profile.district} • {profile.soilType} • {profile.landArea} {t('land_area').split(' (')[0]}
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate('/settings')}
          className="text-xs font-bold text-brand-500 hover:text-brand-600 bg-brand-50 px-4 py-2 rounded-xl transition-all duration-200 w-fit self-end sm:self-auto"
        >
          Edit Farm Setup
        </button>
      </div>

      {/* Climate Alert Panel */}
      <div className="bg-amber-50 border border-amber-200 p-5 rounded-3xl flex gap-3.5 items-start">
        <div className="p-2 bg-amber-500/10 text-amber-700 rounded-xl mt-0.5">
          <AlertTriangle size={20} className="animate-pulse" />
        </div>
        <div>
          <h4 className="font-outfit font-bold text-amber-800 text-sm">{t('dash_weather')}</h4>
          <p className="text-xs text-amber-700 leading-relaxed mt-0.5">{t('dash_weather_desc')}</p>
        </div>
      </div>

      {/* Dashboard Metrics (Soil NPK Analytics) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* NPK Readings Card */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-outfit font-bold text-slate-800 text-sm">{t('dash_soil_npk')}</h3>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Last Tested: April 2026</span>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center mb-4">
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Nitrogen (N)</span>
              <p className="text-xl font-extrabold text-brand-500 font-outfit mt-1">54</p>
              <span className="text-[9px] font-bold text-emerald-500">Medium</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Phosphor (P)</span>
              <p className="text-xl font-extrabold text-brand-500 font-outfit mt-1">32</p>
              <span className="text-[9px] font-bold text-amber-500">Moderate</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Potash (K)</span>
              <p className="text-xl font-extrabold text-brand-500 font-outfit mt-1">48</p>
              <span className="text-[9px] font-bold text-emerald-500">High</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 pt-2 border-t border-slate-100">
            <span>Soil pH Index: <strong className="text-brand-900">6.8 (Neutral)</strong></span>
            <span>Moisture: <strong className="text-accent-sky">42%</strong></span>
          </div>
        </div>

        {/* Local Mandi Prices Widget */}
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5">
              <TrendingUp size={16} className="text-violet-500" />
              <span>{t('current_mandi')}</span>
            </h3>
            <button 
              onClick={() => navigate('/market')}
              className="text-[10px] font-bold text-violet-600 uppercase flex items-center gap-0.5 hover:underline"
            >
              <span>View All</span>
              <ArrowRight size={10} />
            </button>
          </div>
          
          <div className="space-y-2.5">
            {topMandis.map((m) => (
              <div key={m.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="text-xs font-bold text-slate-700">{m.cropName.en}</span>
                  <p className="text-[9px] text-slate-400 font-medium">{m.mandi.en}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-extrabold text-slate-800">₹{m.pricePerQuintal}/Qtl</span>
                  <span className={`block text-[9px] font-bold ${
                    m.trend === 'up' ? 'text-emerald-500' : m.trend === 'down' ? 'text-red-500' : 'text-slate-400'
                  }`}>
                    {m.trend.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Quick Tools Grid Navigation */}
      <div>
        <h3 className="font-outfit font-bold text-slate-800 text-sm mb-4">{t('dash_quick_actions')}</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.path}
                onClick={() => navigate(tool.path)}
                className={`flex flex-col items-center justify-center p-4 rounded-3xl border border-slate-100 shadow-sm transition-all duration-200 transform active:scale-95 text-center gap-2 ${tool.color}`}
              >
                <div className="p-3 bg-white/80 rounded-2xl shadow-sm">
                  <Icon size={22} className="stroke-[2.2px]" />
                </div>
                <span className="text-xs font-bold font-outfit tracking-tight">{tool.label}</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
