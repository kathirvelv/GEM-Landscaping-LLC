import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { DrainagePage } from './pages/DrainagePage';
import { GalleryConsultationPage } from './pages/GalleryConsultationPage';
import { HardscapingPage } from './pages/HardscapingPage';
import { HomePage } from './pages/HomePage';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hardscaping" element={<HardscapingPage />} />
            <Route path="/drainage" element={<DrainagePage />} />
            <Route path="/gallery" element={<GalleryConsultationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
