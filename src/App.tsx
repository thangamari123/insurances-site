/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from '../components/Header';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import PlansPage from './pages/PlansPage';
import { SupportPage } from './pages/SupportPage';
import { ClaimsPage } from './pages/ClaimsPage';
import AboutPage from './pages/AboutPage';
import { Routes, Route } from 'react-router-dom';
import AppPreloader from '../components/AppPreloader';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900 pb-[68px] md:pb-0">
      <AppPreloader />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/services/:serviceId" element={<ServicePage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/claims" element={<ClaimsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
