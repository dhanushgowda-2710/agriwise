import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Droplet, Layers, Leaf, 
  AlertTriangle, Calendar, TrendingUp, Info
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockCrops } from '../mock/data';

export const CropDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { language } = useAppStore();
  const [activeTab, setActiveTab] = useState<'water' | 'fertilizer' | 'pesticide' | 'harvest'>('water');

  const crop = mockCrops.find((c) => c.id === id);

  if (!crop) {
    return (
      <div className="text-center py-12">
        <h3 className="font-outfit text-lg font-bold text-slate-700">Crop not found</h3>
        <button onClick={() => navigate('/crops')} className="mt-4 px-4 py-2 bg-brand-500 text-white rounded-xl">
          {t('back')}
        </button>
      </div>
    );
  }

  const localizedName = crop.name[language] || crop.name.en;
  const localizedWeeklyWater = crop.weeklyWaterPlan[language] || crop.weeklyWaterPlan.en;
  const localizedFertilizer = crop.fertilizerSuggestions[language] || crop.fertilizerSuggestions.en;
  const localizedGobar = crop.organicManure[language] || crop.organicManure.en;
  const localizedPesticide = crop.pesticideAlerts[language] || crop.pesticideAlerts.en;
  const localizedHarvest = crop.harvestTimeline[language] || crop.harvestTimeline.en;
  const localizedSelling = crop.sellingRecommendation[language] || crop.sellingRecommendation.en;

  const tabButtons = [
    { id: 'water', label: 'Irrigation', icon: Droplet },
    { id: 'fertilizer', label: 'Nutrients', icon: Layers },
    { id: 'pesticide', label: 'Crop Shield', icon: AlertTriangle },
    { id: 'harvest', label: 'Harvesting', icon: Calendar }
  ] as const;

  return (
    <div className="space-y-6 py-2">
      
      {/* Header and Back navigation */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/crops')}
          className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all duration-200"
          aria-label="Go Back"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="font-outfit text-2xl font-bold text-brand-900 leading-tight">{localizedName} Management</h2>
          <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">{crop.category} crop guidelines</p>
        </div>
      </div>

      {/* Main Crop Poster Card */}
      <div className="relative rounded-3xl overflow-hidden h-48 md:h-64 shadow-md">
        <img 
          src={crop.imageUrl} 
          alt={localizedName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent flex flex-col justify-end p-6">
          <div className="flex items-end justify-between gap-4 text-white">
            <div>
              <span className="text-[10px] bg-accent-amber text-brand-900 font-extrabold uppercase px-2.5 py-0.5 rounded-md">
                Estimated Net Yield
              </span>
              <h3 className="font-outfit font-extrabold text-2xl mt-1">₹{crop.expectedProfit.toLocaleString()} / Acre</h3>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-200 block">Growth Phase</span>
              <strong className="text-sm font-bold">{crop.durationMonths} Months</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Management Tabs Switcher */}
      <div className="flex border-b border-slate-200 overflow-x-auto gap-2 p-1 bg-white rounded-2xl border">
        {tabButtons.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold shrink-0 flex-1 transition-all duration-200 ${
                isActive 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-500 hover:text-brand-500 hover:bg-brand-50/50'
              }`}
            >
              <Icon size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        
        {/* Tab 1: Water Planning */}
        {activeTab === 'water' && (
          <div className="space-y-4">
            <h4 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Droplet size={16} className="text-sky-500" />
              <span>{t('weekly_water')}</span>
            </h4>
            <ul className="space-y-3">
              {localizedWeeklyWater.map((plan, idx) => (
                <li key={idx} className="flex gap-3 items-start text-xs text-slate-600 leading-relaxed">
                  <div className="h-5 w-5 rounded-full bg-sky-50 border border-sky-100 text-accent-sky font-bold text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </div>
                  <p>{plan}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tab 2: Fertilizer suggestions */}
        {activeTab === 'fertilizer' && (
          <div className="space-y-5">
            <div>
              <h4 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2 mb-3">
                <Layers size={16} className="text-emerald-500" />
                <span>{t('fertilizer_suggestions')}</span>
              </h4>
              <ul className="space-y-3">
                {localizedFertilizer.map((fert, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-xs text-slate-600 leading-relaxed">
                    <div className="h-5 w-5 rounded-full bg-emerald-50 border border-emerald-100 text-brand-500 font-bold text-[10px] flex items-center justify-center shrink-0">
                      •
                    </div>
                    <p>{fert}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-brand-50 border border-brand-100 rounded-2xl">
              <h5 className="font-outfit font-bold text-brand-900 text-xs flex items-center gap-1.5 mb-1.5">
                <Leaf size={14} className="text-brand-500" />
                <span>{t('organic_manure')}</span>
              </h5>
              <p className="text-xs text-brand-700 leading-relaxed">{localizedGobar}</p>
            </div>
          </div>
        )}

        {/* Tab 3: Pesticide Alerts */}
        {activeTab === 'pesticide' && (
          <div className="space-y-4">
            <h4 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <AlertTriangle size={16} className="text-amber-500" />
              <span>{t('pesticide_alerts')}</span>
            </h4>
            <div className="space-y-3">
              {localizedPesticide.map((pest, idx) => (
                <div key={idx} className="p-3 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3 items-start text-xs text-amber-800 leading-relaxed">
                  <Info size={14} className="text-accent-amber shrink-0 mt-0.5" />
                  <p>{pest}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Harvesting & Selling timeline */}
        {activeTab === 'harvest' && (
          <div className="space-y-5">
            <div>
              <h4 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2 mb-3">
                <Calendar size={16} className="text-violet-500" />
                <span>{t('harvest_timeline')}</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                {localizedHarvest}
              </p>
            </div>

            <div>
              <h4 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 border-b border-slate-100 pb-2 mb-3">
                <TrendingUp size={16} className="text-violet-500" />
                <span>{t('selling_reco')}</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                {localizedSelling}
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
