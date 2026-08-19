import React from 'react';
import { PageTab } from '../types';
import { Compass, Phone, Mail, MapPin, ShieldCheck, Heart, Car, Star } from 'lucide-react';
import { WHATSAPP_DEFAULT_URL, WHATSAPP_NUMBER } from '../data/mockData';

interface FooterProps {
  onSelectTab: (tab: PageTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  return (
    <footer className="bg-[#071523] text-white pt-16 pb-12 border-t border-[#13283f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#006765] flex items-center justify-center text-white">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans',sans-serif]">
                Lombok<span className="text-[#3cd5d1]">Advisor</span>
              </span>
            </div>
            <p className="text-[#a0afbf] text-sm leading-relaxed">
              Penyedia paket wisata Lombok, paket honeymoon romantis, dan rental mobil resmi terbaik dengan driver lokal ramah, profesional, dan berpengalaman.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[#fece64] text-sm font-semibold">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-white">4.9 / 5.0 (500+ Ulasan Puas)</span>
            </div>
          </div>

          {/* Col 2: Layanan Utama */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider font-['Plus_Jakarta_Sans',sans-serif]">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-sm text-[#a0afbf]">
              <li>
                <button
                  onClick={() => onSelectTab('tours')}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#3cd5d1]" />
                  Paket Wisata Lombok (1D - 4D3N)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('honeymoon')}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <Heart className="w-3.5 h-3.5 text-[#e3597b]" />
                  Paket Honeymoon Romantis
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('cars')}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <Car className="w-3.5 h-3.5 text-[#fece64]" />
                  Sewa Mobil + Driver / All-in
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('destinations')}
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3cd5d1]" />
                  Gili Trawangan Island Escape
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Destinasi Terpopuler */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider font-['Plus_Jakarta_Sans',sans-serif]">
              Destinasi Pilihan
            </h4>
            <ul className="space-y-2 text-sm text-[#a0afbf]">
              <li className="hover:text-white cursor-pointer" onClick={() => onSelectTab('destinations')}>
                🏝️ Gili Trawangan, Meno & Air
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => onSelectTab('destinations')}>
                🌸 Pantai Pink & Secret Gili
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => onSelectTab('destinations')}>
                🌅 Bukit Merese & Pantai Tanjung Aan
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => onSelectTab('destinations')}>
                🌊 Air Terjun Sendang Gile & Tiu Kelep
              </li>
              <li className="hover:text-white cursor-pointer" onClick={() => onSelectTab('destinations')}>
                🛖 Desa Adat Sasak Sade & Sukarara
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak & Kantor */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider font-['Plus_Jakarta_Sans',sans-serif]">
              Kontak & Operasional
            </h4>
            <div className="space-y-3 text-sm text-[#a0afbf]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#3cd5d1] shrink-0 mt-0.5" />
                <span>Jl. Raya Senggigi, Batu Layar, Lombok Barat, NTB 83355</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#3cd5d1] shrink-0" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-white">
                  +62 877-6611-6599
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#3cd5d1] shrink-0" />
                <span>info@lombokadvisor.com</span>
              </div>
              <div className="pt-2">
                <a
                  href={WHATSAPP_DEFAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#25D366] text-white hover:bg-[#20ba59] transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Live Chat WhatsApp (24/7)
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#788899] gap-4">
          <p>© {new Date().getFullYear()} Lombok Advisor. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Syarat & Ketentuan</span>
            <span className="hover:text-white cursor-pointer">Kebijakan Privasi</span>
            <span className="hover:text-white cursor-pointer">Panduan Wisata Lombok</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
