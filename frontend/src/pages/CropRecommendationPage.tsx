import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, TrendingUp, Droplet, Clock, Landmark, ArrowRight, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockCrops } from '../mock/data';

export const CropRecommendationPage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { profile, language } = useAppStore();
  const [soilPreset, setSoilPreset] = React.useState<'all' | 'red' | 'black' | 'clay' | 'sandy'>('all');

  if (!profile) return null;

  // Dynamically filter matching crops for demo/judge presets:
  const recommendedList = mockCrops.filter((crop) => {
    if (soilPreset === 'all') return true;
    if (soilPreset === 'red' && crop.id === 'ragi') return true;
    if (soilPreset === 'clay' && crop.id === 'paddy') return true;
    if (soilPreset === 'black' && crop.id === 'tur_dal') return true;
    if (soilPreset === 'sandy' && crop.id === 'tomato') return true;
    return false;
  });

  const soilNames = {
    all: profile.soilType,
    red: "Red Soil (Semi-Arid)",
    black: "Black Cotton Soil",
    clay: "Clayey Soil (Canal Fed)",
    sandy: "Sandy Loam Soil"
  };

  const waterColorMap = {
    Low: 'text-emerald-500 bg-emerald-50 border-emerald-100',
    Medium: 'text-amber-500 bg-amber-50 border-amber-100',
    High: 'text-sky-500 bg-sky-50 border-sky-100'
  };

  return (
    <div className="space-y-6 py-2">
      
      {/* Header */}
      <div>
        <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('crop_rec_title')}</h2>
        <p className="text-sm text-slate-500">{t('crop_rec_desc')}</p>
      </div>

      {/* Judge presets shortcut */}
      <div className="bg-brand-50 border border-brand-100 p-3.5 rounded-2xl shadow-sm">
        <span className="text-[9px] text-brand-900 font-extrabold uppercase tracking-wider block mb-2">
          🌱 Judge Demo: Simulated Soil Profiles (Click to Filter Matches)
        </span>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setSoilPreset('all')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
              soilPreset === 'all' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            All Soil Types
          </button>
          <button 
            onClick={() => setSoilPreset('red')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
              soilPreset === 'red' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            🔴 Red Soil (Ragi)
          </button>
          <button 
            onClick={() => setSoilPreset('black')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
              soilPreset === 'black' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            ⚫ Black Cotton (Tur Dal)
          </button>
          <button 
            onClick={() => setSoilPreset('clay')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
              soilPreset === 'clay' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            🟤 Clay Soil (Paddy)
          </button>
          <button 
            onClick={() => setSoilPreset('sandy')}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
              soilPreset === 'sandy' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            🟡 Sandy Loam (Tomato)
          </button>
        </div>
      </div>

      {/* active Soil Setup info */}
      <div className="bg-brand-50 border border-brand-100 p-4 rounded-2xl flex items-center justify-between">
        <div>
          <span className="text-xs text-brand-900/60 font-bold uppercase tracking-wider">Matched Soil Profile</span>
          <h4 className="font-outfit font-extrabold text-brand-900 text-sm">{soilNames[soilPreset]} • {profile.irrigationType}</h4>
        </div>
        <div className="text-right">
          <span className="text-xs text-brand-900/60 font-bold uppercase tracking-wider">District Location</span>
          <h4 className="font-outfit font-extrabold text-brand-900 text-sm">{profile.district}</h4>
        </div>
      </div>

      {/* Recommendations List Grid */}
      <div className="space-y-4">
        {recommendedList.map((crop) => {
          const localizedName = crop.name[language] || crop.name.en;
          const localizedSuitability = crop.suitability[language] || crop.suitability.en;
          const localizedWhy = crop.whyRecommended[language] || crop.whyRecommended.en;
          
          return (
            <div 
              key={crop.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col md:flex-row"
            >
              {/* Crop Image Banner */}
              <div className="h-48 md:h-auto md:w-64 relative shrink-0">
                <img 
                  src={crop.imageUrl} 
                  alt={localizedName}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-bold text-slate-800 shadow-sm uppercase tracking-wide">
                  {crop.category}
                </span>
              </div>

              {/* Crop Recommendation Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Name and suitability tag */}
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-outfit font-extrabold text-slate-800 text-lg leading-tight">
                        {localizedName}
                      </h3>
                      <p className="text-xs text-brand-500 font-semibold mt-1 flex items-center gap-1">
                        <Sprout size={12} />
                        <span>{localizedSuitability}</span>
                      </p>
                    </div>
                    
                    <span className={`px-2.5 py-1 text-[10px] font-bold border rounded-lg uppercase ${waterColorMap[crop.waterNeed]}`}>
                      Water: {crop.waterNeed}
                    </span>
                  </div>

                  {/* Why recommended bubble */}
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl mb-4 text-xs text-slate-600 leading-relaxed flex gap-2 items-start">
                    <ShieldAlert size={14} className="text-brand-500 shrink-0 mt-0.5" />
                    <p>{localizedWhy}</p>
                  </div>

                  {/* Metric Indexes */}
                  <div className="grid grid-cols-3 gap-2 text-center mb-6">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">{t('expected_profit')}</span>
                      <strong className="text-xs font-extrabold text-emerald-600">₹{crop.expectedProfit.toLocaleString()}/Ac</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">{t('investment')}</span>
                      <strong className="text-xs font-extrabold text-slate-700">₹{crop.investment.toLocaleString()}/Ac</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-100">
                      <span className="text-[9px] text-slate-400 font-bold uppercase block">{t('duration')}</span>
                      <strong className="text-xs font-extrabold text-slate-700">{crop.durationMonths} Months</strong>
                    </div>
                  </div>
                </div>

                {/* Navigation CTA button */}
                <button
                  onClick={() => navigate(`/crop/${crop.id}`)}
                  className="w-full py-3 px-4 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-1.5 shadow-md shadow-brand-500/10 transition-all duration-200"
                >
                  <span>Manage {localizedName.split(' (')[0]} Crop</span>
                  <ArrowRight size={14} />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
