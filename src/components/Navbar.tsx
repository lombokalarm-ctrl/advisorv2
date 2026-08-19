import React, { useState } from 'react';
import { PageTab } from '../types';
import { Compass, Menu, X, Phone, Heart, Car, MapPin, Sparkles, MessageSquare } from 'lucide-react';
import { WHATSAPP_DEFAULT_URL } from '../data/mockData';

interface NavbarProps {
  activeTab: PageTab;
  onSelectTab: (tab: PageTab) => void;
  onOpenCustomBuilder: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab, onOpenCustomBuilder }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { tab: PageTab; label: string; icon: React.ReactNode }[] = [
    { tab: 'home', label: 'Beranda', icon: <Compass className="w-4 h-4" /> },
    { tab: 'tours', label: 'Paket Wisata', icon: <MapPin className="w-4 h-4" /> },
    { tab: 'honeymoon', label: 'Honeymoon', icon: <Heart className="w-4 h-4" /> },
    { tab: 'cars', label: 'Sewa Mobil', icon: <Car className="w-4 h-4" /> },
    { tab: 'destinations', label: 'Destinasi', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-[#e6e2da] transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            id="nav-brand-logo"
            onClick={() => onSelectTab('home')}
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#006765] to-[#0a4846] flex items-center justify-center text-white shadow-md shadow-[#006765]/20 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#071523] block leading-none font-['Plus_Jakarta_Sans',sans-serif]">
                Lombok<span className="text-[#006765]">Advisor</span>
              </span>
              <span className="text-xs font-medium text-[#747878] tracking-wider uppercase block mt-1">
                Wisata & Rental Mobil
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#f0ede6]/70 p-1.5 rounded-full border border-[#e4dfd5]">
            {navItems.map((item) => {
              const isActive = activeTab === item.tab;
              return (
                <button
                  key={item.tab}
                  id={`nav-link-${item.tab}`}
                  onClick={() => onSelectTab(item.tab)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#006765] text-white shadow-sm'
                      : 'text-[#444848] hover:text-[#071523] hover:bg-white/60'
                  }`}
                >
                  {item.label}
                  {item.tab === 'honeymoon' && (
                    <span className="w-2 h-2 rounded-full bg-[#e3597b] animate-ping inline-block" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="nav-custom-trip-btn"
              onClick={onOpenCustomBuilder}
              className="px-4 py-2.5 rounded-full text-sm font-semibold text-[#006765] bg-[#006765]/10 hover:bg-[#006765]/20 transition-all border border-[#006765]/20"
            >
              Custom Itinerary
            </button>
            <a
              id="nav-whatsapp-cta"
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold bg-[#006765] text-white hover:bg-[#085553] shadow-md shadow-[#006765]/20 hover:shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Konsultasi WA</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#006765] text-white shadow-sm"
              aria-label="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              id="nav-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-[#e4dfd5] text-[#1c1c18] hover:bg-[#f6f3ec] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fcf9f3] border-b border-[#e4dfd5] px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                id={`mobile-nav-${item.tab}`}
                onClick={() => {
                  onSelectTab(item.tab);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold ${
                  isActive
                    ? 'bg-[#006765] text-white'
                    : 'text-[#1c1c18] hover:bg-[#f0ede6]'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {item.tab === 'honeymoon' && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#fbe7ee] text-[#b31b46] font-bold">
                    Romantic
                  </span>
                )}
              </button>
            );
          })}
          <div className="pt-3 border-t border-[#e4dfd5] space-y-2">
            <button
              id="mobile-nav-custom-builder"
              onClick={() => {
                onOpenCustomBuilder();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl text-center font-bold text-[#006765] bg-[#006765]/10"
            >
              ✨ Buat Custom Itinerary
            </button>
            <a
              id="mobile-nav-whatsapp"
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white bg-[#006765]"
            >
              <MessageSquare className="w-5 h-5" />
              Chat WhatsApp (Fast Response)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
