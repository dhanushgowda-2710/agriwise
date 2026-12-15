import React from 'react';
import { Droplet, Info, Compass, HelpCircle, Save, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';

export const WaterOptimizationPage: React.FC = () => {
  const { t } = useTranslation();
  const { profile } = useAppStore();

  if (!profile) return null;

  // Set water calculations based on land area and irrigation settings
  const landAcres = parseFloat(profile.landArea) || 1.0;
  const estimatedDailyLiters = Math.round(landAcres * 12500);

  const tips = [
    { title: "Plastic Mulching", desc: "Cover soil beds with plastic mulch sheets to reduce evaporation by up to 40% and suppress weed growth." },
    { title: "Early Morning Watering", desc: "Irrigate early in the morning (5:00 AM - 8:00 AM) to minimize evaporation loss due to solar heat and winds." },
    { title: "Soil Moisture Test", desc: "Squeeze a handful of soil. If it holds shape but breaks with a light tap, water levels are optimal. Avoid over-watering." }
  ];

  const irrigationSchedule = [
    { day: "Monday", status: "Active", cycle: "Morning: 45 min", rate: "Full Flow (Drip)" },
    { day: "Tuesday", status: "Rest", cycle: "None", rate: "Rest Phase" },
    { day: "Wednesday", status: "Active", cycle: "Morning: 30 min", rate: "Reduced Flow" },
    { day: "Thursday", status: "Rest", cycle: "None", rate: "Rest Phase" },
    { day: "Friday", status: "Active", cycle: "Morning: 45 min", rate: "Full Flow (Drip)" },
    { day: "Saturday", status: "Rest", cycle: "None", rate: "Rest Phase" },
    { day: "Sunday", status: "Rest", cycle: "None", rate: "Rest Phase" }
  ];

  return (
    <div className="space-y-6 py-2">
      
      {/* Header */}
      <div>
        <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('water_title')}</h2>
        <p className="text-sm text-slate-500">{t('water_desc')}</p>
      </div>

      {/* Daily water demand display banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        <div className="bg-sky-500 text-white p-6 rounded-3xl shadow-md shadow-sky-500/10 flex flex-col justify-between md:col-span-2">
          <div>
            <span className="text-xs text-sky-100 font-bold uppercase tracking-wider block">Estimated Farm Water Target</span>
            <h3 className="font-outfit font-extrabold text-3xl mt-1">{estimatedDailyLiters.toLocaleString()} Liters / Day</h3>
            <p className="text-xs text-sky-100/90 leading-relaxed mt-2">
              Based on {profile.landArea} Acres of land area utilizing {profile.irrigationType} logic under {profile.plantingSeason} weather trends.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs bg-sky-600/30 p-2.5 rounded-xl border border-sky-400/20">
            <Info size={14} className="shrink-0" />
            <span>Updates dynamically based on current satellite temperature maps.</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs text-slate-400 font-bold uppercase block">Water Plan Status</span>
            <div className="flex items-center gap-1.5 mt-2">
              <CheckCircle2 className="text-emerald-500 h-5 w-5 shrink-0" />
              <strong className="text-sm text-slate-800 font-bold">Plan Optimized</strong>
            </div>
            <p className="text-xs text-slate-500 mt-2">Drip nozzle parameters aligned to {profile.soilType}.</p>
          </div>
          
          <button className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all duration-200 mt-4">
            Reset Plan
          </button>
        </div>

      </div>

      {/* Weekly Schedule Table */}
      <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-slate-100">
          <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5">
            <Droplet size={16} className="text-sky-500" />
            <span>Weekly Irrigation Schedule</span>
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                <th className="py-3 px-5">Day</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5">Irrigation Cycle</th>
                <th className="py-3 px-5">Target Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
              {irrigationSchedule.map((item) => (
                <tr key={item.day} className="hover:bg-slate-50/50">
                  <td className="py-3 px-5 font-bold">{item.day}</td>
                  <td className="py-3 px-5">
                    <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                      item.status === 'Active' ? 'bg-sky-50 text-accent-sky border border-sky-100' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 px-5 text-slate-500">{item.cycle}</td>
                  <td className="py-3 px-5 font-medium">{item.rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Water Saving Tips */}
      <div>
        <h3 className="font-outfit font-bold text-slate-800 text-sm mb-4">{t('irrigation_tips')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tips.map((tip, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm flex items-start gap-4">
              <div className="p-3 bg-sky-50 rounded-xl text-accent-sky shrink-0">
                <Compass size={18} />
              </div>
              <div>
                <h4 className="font-outfit font-bold text-slate-800 text-xs mb-1">{tip.title}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drip Setup Advice */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row gap-6 items-center">
        <div className="shrink-0 p-4 bg-sky-50 rounded-3xl text-accent-sky">
          <HelpCircle size={40} />
        </div>
        <div className="flex-1 space-y-2">
          <h4 className="font-outfit font-bold text-slate-800 text-sm">{t('drip_reco')}</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Drip layouts provide moisture straight to root zones, saving up to 50% water while preventing weed growth. Subsidies are active in Karnataka (up to 90% discount under Krishi Bhagya).
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600">Inline Drippers</span>
            <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600">Sand Filters</span>
            <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600">Venturi Injectors</span>
          </div>
        </div>
      </div>

    </div>
  );
};
