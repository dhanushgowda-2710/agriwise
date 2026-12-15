import React, { useState } from 'react';
import { IndianRupee, TrendingUp, TrendingDown, RefreshCw, BarChart2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockMandiPrices } from '../mock/data';

export const MarketPricePage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useAppStore();
  const [filter, setFilter] = useState<'all' | 'ragi' | 'paddy' | 'tomato' | 'tur_dal'>('all');
  const [selectedTrend, setSelectedTrend] = useState<'ragi' | 'tomato' | 'paddy' | 'tur_dal'>('ragi');

  const filteredMandis = mockMandiPrices.filter((m) => {
    if (filter === 'all') return true;
    const nameLower = m.cropName.en.toLowerCase();
    if (filter === 'ragi' && nameLower.includes('ragi')) return true;
    if (filter === 'paddy' && nameLower.includes('paddy')) return true;
    if (filter === 'tomato' && nameLower.includes('tomato')) return true;
    if (filter === 'tur_dal' && (nameLower.includes('tur') || nameLower.includes('pigeon'))) return true;
    return false;
  });

  const trendData = {
    ragi: {
      path: "M0,80 Q50,65 100,55 T200,60 T300,30 T400,10",
      color: "#2e7d32",
      label: "Ragi Index - Upward (Steady Rainfed Demand)",
      desc: "Upward trend driven by millet health awareness rallies."
    },
    tomato: {
      path: "M0,40 Q50,90 100,20 T200,85 T300,15 T400,90",
      color: "#d32f2f",
      label: "Tomato Index - High Volatility (Kolar Market Swings)",
      desc: "Heavy summer fluctuations due to rapid perishable arrivals."
    },
    paddy: {
      path: "M0,60 Q50,62 100,58 T200,60 T300,59 T400,61",
      color: "#0288d1",
      label: "Paddy Index - Stable Flat MSP (Mysore Region)",
      desc: "Steady prices locked under government procurement caps."
    },
    tur_dal: {
      path: "M0,95 Q50,80 100,60 T200,45 T300,30 T400,5",
      color: "#f57c00",
      label: "Tur Dal Index - Strong Bullish Rally (Gulbarga APMC)",
      desc: "Record-high pricing caused by late monsoon pod-borer crop gaps."
    }
  };

  const activeTrend = trendData[selectedTrend];

  return (
    <div className="space-y-6 py-2">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('market_title')}</h2>
          <p className="text-sm text-slate-500">{t('market_desc')}</p>
        </div>
        
        {/* Mock Refresh Button */}
        <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 bg-white border border-slate-200 rounded-xl transition-all duration-200 shadow-sm w-fit self-end sm:self-auto">
          <RefreshCw size={12} />
          <span>Refresh Rates</span>
        </button>
      </div>

      {/* Interactive Crop Price Chart */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4">
        
        {/* Judge presets shortcut */}
        <div className="bg-brand-50 border border-brand-100 p-3 rounded-2xl">
          <span className="text-[9px] text-brand-900 font-extrabold uppercase tracking-wider block mb-2">
            📊 Judge Demo: Simulated Live Price Trends (Click to Morph Chart)
          </span>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setSelectedTrend('ragi')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                selectedTrend === 'ragi' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              🌾 Ragi (Steady Up)
            </button>
            <button 
              onClick={() => setSelectedTrend('tomato')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                selectedTrend === 'tomato' ? 'bg-red-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              🍅 Tomato (Highly Volatile)
            </button>
            <button 
              onClick={() => setSelectedTrend('paddy')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                selectedTrend === 'paddy' ? 'bg-sky-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              🌾 Paddy (Flat MSP)
            </button>
            <button 
              onClick={() => setSelectedTrend('tur_dal')}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-200 ${
                selectedTrend === 'tur_dal' ? 'bg-amber-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              🐛 Tur Dal (Strong Rally)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5">
            <BarChart2 size={16} className="text-brand-500" />
            <span>Monthly Price Trend (APMC Karnataka)</span>
          </h3>
          <span 
            className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded transition-all duration-300"
            style={{ backgroundColor: `${activeTrend.color}15`, color: activeTrend.color }}
          >
            {activeTrend.label}
          </span>
        </div>

        <p className="text-[11px] text-slate-400 font-medium italic mt-1">{activeTrend.desc}</p>

        {/* SVG Price Line Graph Mock */}
        <div className="h-44 w-full relative pt-4">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 400 100" preserveAspectRatio="none">
            {/* Grid Lines */}
            <line x1="0" y1="20" x2="400" y2="20" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="50" x2="400" y2="50" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="80" x2="400" y2="80" stroke="#f1f5f9" strokeWidth="1" />
            
            {/* Area under graph */}
            <path
              d={`${activeTrend.path} L400,100 L0,100 Z`}
              fill="url(#gradient-active)"
              opacity="0.15"
              className="transition-all duration-500 ease-in-out"
            />
            {/* Price Line */}
            <path
              d={activeTrend.path}
              fill="none"
              stroke={activeTrend.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              className="transition-all duration-500 ease-in-out"
            />
            
            {/* Gradient definition */}
            <defs>
              <linearGradient id="gradient-active" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={activeTrend.color} />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>

          {/* Timeline labels */}
          <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase mt-2 pt-2 border-t border-slate-100">
            <span>Aug 25</span>
            <span>Oct 25</span>
            <span>Dec 25</span>
            <span>Feb 26</span>
            <span>Apr 26</span>
            <span>Current (May 26)</span>
          </div>
        </div>
      </div>

      {/* Filter Toggles */}
      <div className="flex gap-2 overflow-x-auto p-1 bg-white border border-slate-200 rounded-2xl w-fit">
        {(['all', 'ragi', 'paddy', 'tomato', 'tur_dal'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize shrink-0 transition-all duration-200 ${
              filter === tab
                ? 'bg-brand-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-brand-500 hover:bg-brand-50/50'
            }`}
          >
            {tab === 'all' ? t('category_all') : tab === 'tur_dal' ? 'Tur Dal' : tab}
          </button>
        ))}
      </div>

      {/* Price Listing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredMandis.map((price) => {
          const isUp = price.trend === 'up';
          const isDown = price.trend === 'down';
          const localizedCrop = price.cropName[language] || price.cropName.en;
          const localizedMandi = price.mandi[language] || price.mandi.en;
          const localizedWindow = price.bestSellingWindow[language] || price.bestSellingWindow.en;

          return (
            <div 
              key={price.id}
              className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="font-outfit font-extrabold text-slate-800 text-sm leading-snug">
                    {localizedCrop}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium">{localizedMandi}</p>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-1 text-slate-800 font-extrabold text-sm justify-end">
                    <IndianRupee size={14} className="text-brand-500 shrink-0" />
                    <span>{price.pricePerQuintal} / Qtl</span>
                  </div>
                  
                  <span className={`inline-flex items-center gap-0.5 text-[9px] font-bold ${
                    isUp ? 'text-emerald-500' : isDown ? 'text-red-500' : 'text-slate-400'
                  }`}>
                    {isUp ? <TrendingUp size={10} /> : isDown ? <TrendingDown size={10} /> : null}
                    <span>{price.trend.toUpperCase()}</span>
                  </span>
                </div>
              </div>

              {/* Best window selling recommendation tag */}
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl text-[11px] text-slate-500 leading-relaxed">
                <span className="text-[9px] text-brand-900 font-extrabold uppercase block mb-0.5">
                  {t('best_sell_window')}
                </span>
                <p>{localizedWindow}</p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
