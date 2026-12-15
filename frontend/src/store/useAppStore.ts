import { create } from 'zustand';

export type Language = 'en' | 'hi' | 'kn';

export interface FarmerProfile {
  name: string;
  district: string;
  soilType: string;
  landArea: string;
  irrigationType: string;
  farmingType: string;
  plantingSeason: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

export interface DiseaseReport {
  id: string;
  cropName: string;
  diseaseName: string;
  confidence: number;
  treatment: string;
  date: string;
  imageUrl?: string;
}

interface AppState {
  language: Language;
  setLanguage: (lang: Language) => void;
  profile: FarmerProfile | null;
  setProfile: (profile: FarmerProfile) => void;
  clearProfile: () => void;
  isOnline: boolean;
  setOnline: (online: boolean) => void;
  toasts: ToastMessage[];
  addToast: (message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  diseaseHistory: DiseaseReport[];
  addDiseaseReport: (report: DiseaseReport) => void;
}

export const useAppStore = create<AppState>((set) => ({
  language: (localStorage.getItem('agriwise_lang') as Language) || 'en',
  setLanguage: (lang) => {
    localStorage.setItem('agriwise_lang', lang);
    set({ language: lang });
  },
  profile: JSON.parse(localStorage.getItem('agriwise_profile') || 'null'),
  setProfile: (profile) => {
    localStorage.setItem('agriwise_profile', JSON.stringify(profile));
    set({ profile });
  },
  clearProfile: () => {
    localStorage.removeItem('agriwise_profile');
    set({ profile: null });
  },
  isOnline: navigator.onLine,
  setOnline: (online) => set({ isOnline: online }),
  toasts: [],
  addToast: (message, type = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { id, type, message }]
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id)
      }));
    }, 4000);
  },
  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  })),
  diseaseHistory: JSON.parse(localStorage.getItem('agriwise_diseases') || '[]'),
  addDiseaseReport: (report) => set((state) => {
    const updated = [report, ...state.diseaseHistory];
    localStorage.setItem('agriwise_diseases', JSON.stringify(updated));
    return { diseaseHistory: updated };
  })
}));
