import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutUsPage from './pages/AboutUsPage.jsx';
import BusinessSectorsPage from './pages/BusinessSectorsPage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import SustainabilityPage from './pages/SustainabilityPage.jsx';
import LeadershipDetailPage from "@/pages/LeadershipDetailPage";
import InvestorsPartnersPage from './pages/InvestorsPartnersPage.jsx';
import NewsInsightsPage from './pages/NewsInsightsPage.jsx';
import NewsDetailPage from './pages/NewsDetailPage.jsx';
import CareersPage from './pages/CareersPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import { Toaster } from 'sonner';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/business-sectors" element={<BusinessSectorsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/sustainability" element={<SustainabilityPage />} />
        <Route path="/investors-partners" element={<InvestorsPartnersPage />} />
        <Route path="/news" element={<NewsInsightsPage />} />
        <Route path="/news/:slug" element={<NewsDetailPage />} />
        <Route
  path="/leadership/:slug"
  element={<LeadershipDetailPage />}
/>
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        
        {/* Catch-all */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
              <p className="text-muted-foreground">The page you are looking for does not exist.</p>
              <a href="/" className="text-primary hover:underline mt-4 inline-block">Return Home</a>
            </div>
          </div>
        } />
      </Routes>
      <Toaster position="bottom-right" />
    </Router>
  );
}

export default App;