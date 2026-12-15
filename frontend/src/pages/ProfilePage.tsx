import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MapPin, Layers, Shrink, Droplet, Landmark, Calendar, Save } from 'lucide-react';
import { useAppStore, FarmerProfile } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { profile, setProfile, addToast } = useAppStore();

  const [formData, setFormData] = useState<FarmerProfile>({
    name: profile?.name || '',
    district: profile?.district || 'Mandya',
    soilType: profile?.soilType || 'Red Soil',
    landArea: profile?.landArea || '',
    irrigationType: profile?.irrigationType || 'Drip Irrigation',
    farmingType: profile?.farmingType || 'Mixed',
    plantingSeason: profile?.plantingSeason || 'Kharif'
  });

  const districts = ['Mandya', 'Mysore', 'Kalaburagi (Gulbarga)', 'Kolar', 'Davanagere', 'Belagavi', 'Bagalkot', 'Shimoga'];
  const soils = ['Red Soil', 'Black Soil', 'Alluvial Soil', 'Sandy Loam', 'Clayey Soil'];
  const irrigations = ['Drip Irrigation', 'Sprinkler', 'Rainfed', 'Canal Irrigation'];
  const farmTypes = ['Organic', 'Chemical', 'Mixed'];
  const seasons = ['Kharif', 'Rabi', 'Zaid'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.landArea) {
      addToast("Please fill in all mandatory fields.", "warning");
      return;
    }
    setProfile(formData);
    addToast(t('profile_success'), 'success');
    navigate('/dashboard');
  };

  return (
    <div className="py-4">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
        
        {/* Title */}
        <div className="mb-6">
          <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">{t('profile_title')}</h2>
          <p className="text-sm text-slate-500">{t('profile_desc')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Farmer Name */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <User size={14} className="text-brand-500" />
              <span>{t('name')} *</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ramesh Gowda"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium placeholder-slate-400 bg-slate-50/50"
            />
          </div>

          {/* District & Soil Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MapPin size={14} className="text-brand-500" />
                <span>{t('district')}</span>
              </label>
              <select
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium bg-slate-50/50 cursor-pointer"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Layers size={14} className="text-brand-500" />
                <span>{t('soil_type')}</span>
              </label>
              <select
                value={formData.soilType}
                onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium bg-slate-50/50 cursor-pointer"
              >
                {soils.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Land Area & Irrigation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Shrink size={14} className="text-brand-500" />
                <span>{t('land_area')} *</span>
              </label>
              <input
                type="number"
                step="0.1"
                required
                min="0.1"
                placeholder="e.g. 2.5"
                value={formData.landArea}
                onChange={(e) => setFormData({ ...formData, landArea: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium placeholder-slate-400 bg-slate-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Droplet size={14} className="text-brand-500" />
                <span>{t('irrigation_type')}</span>
              </label>
              <select
                value={formData.irrigationType}
                onChange={(e) => setFormData({ ...formData, irrigationType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium bg-slate-50/50 cursor-pointer"
              >
                {irrigations.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Farming Type & Season Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Landmark size={14} className="text-brand-500" />
                <span>{t('farming_type')}</span>
              </label>
              <select
                value={formData.farmingType}
                onChange={(e) => setFormData({ ...formData, farmingType: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium bg-slate-50/50 cursor-pointer"
              >
                {farmTypes.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Calendar size={14} className="text-brand-500" />
                <span>{t('planting_season')}</span>
              </label>
              <select
                value={formData.plantingSeason}
                onChange={(e) => setFormData({ ...formData, plantingSeason: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:outline-none text-slate-800 font-medium bg-slate-50/50 cursor-pointer"
              >
                {seasons.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 px-6 bg-brand-500 hover:bg-brand-600 text-white font-bold text-base rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20 transition-all duration-200"
          >
            <Save size={18} />
            <span>{t('save')} & {t('landing_get_started')}</span>
          </button>
        </form>

      </div>
    </div>
  );
};
