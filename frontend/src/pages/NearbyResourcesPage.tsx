import React, { useState } from 'react';
import { MapPin, Phone, Compass, ShieldAlert, Award, Grid } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockResources } from '../mock/data';

export const NearbyResourcesPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<'all' | 'shop' | 'rental' | 'storage'>('all');

  const filteredResources = mockResources.filter((r) => {
    if (activeCategory === 'all') return true;
    return r.type === activeCategory;
  });

  const iconMap = {
    shop: <Compass className="text-emerald-600 h-5 w-5" />,
    rental: <Compass className="text-amber-600 h-5 w-5" />,
    storage: <Compass className="text-sky-600 h-5 w-5" />
  };

  const badgeMap = {
    shop: "bg-emerald-50 text-emerald-700 border-emerald-100",
    rental: "bg-amber-50 text-amber-700 border-amber-100",
    storage: "bg-sky-50 text-sky-700 border-sky-100"
  };

  const getLabel = (type: string) => {
    if (type === 'shop') return t('category_shops');
    if (type === 'rental') return t('category_rentals');
    return t('category_storage');
  };

  return (
    <div className="space-y-6 py-2">
      
      {/* Header */}
      <div>
        <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('nearby_title')}</h2>
        <p className="text-sm text-slate-500">{t('nearby_desc')}</p>
      </div>

      {/* Category Selection Filter row */}
      <div className="flex gap-2 overflow-x-auto p-1 bg-white border border-slate-200 rounded-2xl w-fit">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeCategory === 'all'
              ? 'bg-brand-500 text-white shadow-sm'
              : 'text-slate-500 hover:text-brand-500 hover:bg-brand-50/50'
          }`}
        >
          {t('category_all')}
        </button>
        <button
          onClick={() => setActiveCategory('shop')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeCategory === 'shop'
              ? 'bg-brand-500 text-white shadow-sm'
              : 'text-slate-500 hover:text-brand-500 hover:bg-brand-50/50'
          }`}
        >
          {t('category_shops')}
        </button>
        <button
          onClick={() => setActiveCategory('rental')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeCategory === 'rental'
              ? 'bg-brand-500 text-white shadow-sm'
              : 'text-slate-500 hover:text-brand-500 hover:bg-brand-50/50'
          }`}
        >
          {t('category_rentals')}
        </button>
        <button
          onClick={() => setActiveCategory('storage')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
            activeCategory === 'storage'
              ? 'bg-brand-500 text-white shadow-sm'
              : 'text-slate-500 hover:text-brand-500 hover:bg-brand-50/50'
          }`}
        >
          {t('category_storage')}
        </button>
      </div>

      {/* Resource Listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredResources.map((res) => {
          const localizedName = res.name[language] || res.name.en;
          const localizedAddress = res.address[language] || res.address.en;

          return (
            <div 
              key={res.id}
              className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 shrink-0">
                    {iconMap[res.type]}
                  </div>
                  <div className="flex-1">
                    <span className={`px-2 py-0.5 border rounded-lg text-[9px] font-extrabold uppercase ${badgeMap[res.type]}`}>
                      {getLabel(res.type)}
                    </span>
                    <h4 className="font-outfit font-extrabold text-slate-800 text-sm mt-1 leading-snug">
                      {localizedName}
                    </h4>
                  </div>
                  
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-brand-500 font-extrabold flex items-center gap-0.5 justify-end">
                      <MapPin size={10} />
                      <span>{res.distanceKm} Km</span>
                    </span>
                  </div>
                </div>

                {/* Address block */}
                <p className="text-xs text-slate-500 leading-relaxed pl-1 mb-4 flex items-start gap-1.5">
                  <MapPin size={12} className="text-slate-400 shrink-0 mt-0.5" />
                  <span>{localizedAddress}</span>
                </p>
              </div>

              {/* Call CTA Button */}
              <a 
                href={`tel:${res.phone}`}
                className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-2xl flex items-center justify-center gap-1.5 shadow-sm transition-all duration-200"
              >
                <Phone size={14} className="text-brand-500" />
                <span>{t('call_service')}: {res.phone}</span>
              </a>

            </div>
          );
        })}
      </div>

    </div>
  );
};
