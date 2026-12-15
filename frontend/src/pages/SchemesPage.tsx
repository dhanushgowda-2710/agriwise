import React from 'react';
import { FileText, Gift, HelpCircle, CheckCircle2, Bell } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockSchemes } from '../mock/data';

export const SchemesPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useAppStore();

  const mockNotifications = [
    { id: 1, text: "Your PM-Kisan 17th instalment of ₹2,000 was successfully processed and credited to your linked Bank Account (Aadhaar Seeded).", date: "May 15, 2026" },
    { id: 2, text: "New applications are open for Krishi Bhagya farm pond lining subsidies at your local Raitha Samparka Kendra (RSK) until June 10.", date: "May 18, 2026" }
  ];

  return (
    <div className="space-y-6 py-2">
      
      {/* Header */}
      <div>
        <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('schemes_title')}</h2>
        <p className="text-sm text-slate-500">{t('schemes_desc')}</p>
      </div>

      {/* Notifications Panel */}
      <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm">
        <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-4">
          <Bell size={16} className="text-brand-500" />
          <span>{t('notifications')}</span>
        </h3>
        
        <div className="space-y-3">
          {mockNotifications.map((notif) => (
            <div key={notif.id} className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl flex gap-3 text-xs leading-relaxed text-slate-600">
              <div className="shrink-0 h-5 w-5 bg-brand-500/10 text-brand-900 rounded-full flex items-center justify-center font-bold">
                i
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-700">{notif.text}</p>
                <span className="text-[10px] text-slate-400 font-bold block mt-1">{notif.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="space-y-4">
        {mockSchemes.map((scheme) => {
          const localizedName = scheme.name[language] || scheme.name.en;
          const localizedEligibility = scheme.eligibility[language] || scheme.eligibility.en;
          const localizedBenefits = scheme.benefits[language] || scheme.benefits.en;
          const localizedApply = scheme.applyGuide[language] || scheme.applyGuide.en;

          return (
            <div 
              key={scheme.id}
              className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <h3 className="font-outfit font-extrabold text-slate-800 text-base leading-snug">
                  {localizedName}
                </h3>
                <span className="text-[9px] bg-brand-50 text-brand-900 border border-brand-100 font-bold px-2 py-0.5 rounded uppercase shrink-0">
                  State Sponsored
                </span>
              </div>

              {/* Grid sections for info cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Eligibility */}
                <div className="flex gap-2.5 items-start text-slate-600">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block mb-0.5">{t('eligibility')}</strong>
                    <p className="leading-relaxed">{localizedEligibility}</p>
                  </div>
                </div>

                {/* Benefits */}
                <div className="flex gap-2.5 items-start text-slate-600">
                  <Gift size={16} className="text-brand-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block mb-0.5">{t('benefits')}</strong>
                    <p className="leading-relaxed">{localizedBenefits}</p>
                  </div>
                </div>
              </div>

              {/* How to Apply full banner */}
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-xs text-slate-600 flex gap-3 items-start">
                <HelpCircle size={16} className="text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-800 block mb-0.5">{t('apply_guide')}</strong>
                  <p className="leading-relaxed">{localizedApply}</p>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
