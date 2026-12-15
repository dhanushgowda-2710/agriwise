import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Toast } from './components/Toast';
import { LandingPage } from './pages/LandingPage';
import { ProfilePage } from './pages/ProfilePage';
import { DashboardPage } from './pages/DashboardPage';
import { CropRecommendationPage } from './pages/CropRecommendationPage';
import { CropDetailPage } from './pages/CropDetailPage';
import { WaterOptimizationPage } from './pages/WaterOptimizationPage';
import { DiseaseDetectionPage } from './pages/DiseaseDetectionPage';
import { MarketPricePage } from './pages/MarketPricePage';
import { SchemesPage } from './pages/SchemesPage';
import { ChatbotPage } from './pages/ChatbotPage';
import { NearbyResourcesPage } from './pages/NearbyResourcesPage';
import { SettingsPage } from './pages/SettingsPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/crops" element={<CropRecommendationPage />} />
          <Route path="/crop/:id" element={<CropDetailPage />} />
          <Route path="/water" element={<WaterOptimizationPage />} />
          <Route path="/disease" element={<DiseaseDetectionPage />} />
          <Route path="/market" element={<MarketPricePage />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/chatbot" element={<ChatbotPage />} />
          <Route path="/nearby" element={<NearbyResourcesPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Layout>
      <Toast />
    </BrowserRouter>
  );
};

export default App;
