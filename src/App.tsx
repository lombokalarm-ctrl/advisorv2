/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageTab, TourPackage, HoneymoonPackage } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeScreen } from './components/HomeScreen';
import { HoneymoonScreen } from './components/HoneymoonScreen';
import { DestinationScreen } from './components/DestinationScreen';
import { CarRentalScreen } from './components/CarRentalScreen';
import { TourPackagesScreen } from './components/TourPackagesScreen';
import { TourDetailModal } from './components/TourDetailModal';
import { CustomItineraryModal } from './components/CustomItineraryModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LocalSeoModal } from './components/LocalSeoModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('home');
  const [selectedTourForDetail, setSelectedTourForDetail] = useState<TourPackage | HoneymoonPackage | null>(null);
  const [customBuilderOpen, setCustomBuilderOpen] = useState(false);
  const [seoModalOpen, setSeoModalOpen] = useState(false);

  const handleSelectTab = (tab: PageTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcf9f3] text-[#1c1c18] font-['Hanken_Grotesk',sans-serif]">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenCustomBuilder={() => setCustomBuilderOpen(true)}
      />

      {/* Main Screen Content */}
      <main className="flex-1 w-full">
        {activeTab === 'home' && (
          <HomeScreen
            onSelectTab={handleSelectTab}
            onOpenCustomBuilder={() => setCustomBuilderOpen(true)}
            onOpenTourDetail={(tour) => setSelectedTourForDetail(tour)}
            onOpenLocalSeoGuide={() => setSeoModalOpen(true)}
          />
        )}

        {activeTab === 'tours' && (
          <TourPackagesScreen
            onSelectTab={handleSelectTab}
            onOpenCustomBuilder={() => setCustomBuilderOpen(true)}
            onOpenTourDetail={(tour) => setSelectedTourForDetail(tour)}
          />
        )}

        {activeTab === 'honeymoon' && (
          <HoneymoonScreen
            onSelectTab={handleSelectTab}
            onOpenCustomBuilder={() => setCustomBuilderOpen(true)}
            onOpenTourDetail={(pkg) => setSelectedTourForDetail(pkg)}
          />
        )}

        {activeTab === 'cars' && (
          <CarRentalScreen
            onSelectTab={handleSelectTab}
            onOpenCustomBuilder={() => setCustomBuilderOpen(true)}
          />
        )}

        {activeTab === 'destinations' && (
          <DestinationScreen
            onSelectTab={handleSelectTab}
            onOpenCustomBuilder={() => setCustomBuilderOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onSelectTab={handleSelectTab} />

      {/* Floating WhatsApp Quick Action Button */}
      <FloatingWhatsApp />

      {/* Interactive Detail Modal for Tours / Honeymoon */}
      <TourDetailModal
        tour={selectedTourForDetail}
        onClose={() => setSelectedTourForDetail(null)}
      />

      {/* Interactive Custom Itinerary Builder Modal */}
      <CustomItineraryModal
        isOpen={customBuilderOpen}
        onClose={() => setCustomBuilderOpen(false)}
      />

      {/* Interactive Local SEO Checklist & Ranking Strategy Modal */}
      <LocalSeoModal
        isOpen={seoModalOpen}
        onClose={() => setSeoModalOpen(false)}
      />
    </div>
  );
}

