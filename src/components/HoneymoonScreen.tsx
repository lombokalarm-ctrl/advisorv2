import React from 'react';
import { HoneymoonPackage, PageTab } from '../types';
import { HONEYMOON_PACKAGES, WHATSAPP_DEFAULT_URL, WHATSAPP_NUMBER } from '../data/mockData';
import { 
  Heart, 
  Sparkles, 
  Check, 
  Calendar, 
  Clock, 
  Star, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  Camera, 
  Compass,
  Wine
} from 'lucide-react';

interface HoneymoonScreenProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenCustomBuilder: () => void;
  onOpenTourDetail: (pkg: HoneymoonPackage) => void;
}

export const HoneymoonScreen: React.FC<HoneymoonScreenProps> = ({
  onSelectTab,
  onOpenCustomBuilder,
  onOpenTourDetail
}) => {
  return (
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION (ROMANTIC THEME) */}
      <section className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 bg-[#071523] text-white shadow-2xl">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlzRJk3qUDb0mgcp4peiOeH0o23YyJlhXPT87nhvmrNS54ZtXUvPsFoSN1x4k1uLHPaK-e06YJ2kWqZyTDh9RuUQRZlnhiANF7Cv2mjdEHIZ9FJCYNfMYUOHh7aW0jT5hj3DXOHlArIgn2eYSVH-r_g_28i7ezXLFeCCK9fxdCJMZYerbbkRnGahs2-DNeEffxtKIwUVCWdIF1neL56R1fCwuujdww6mFOI2m1rRSrhzrPHQKoRycE"
          alt="Lombok Honeymoon beachfront romantic dinner"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071523] via-[#071523]/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Text & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e3597b]/20 border border-[#e3597b]/40 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#ff99b3]">
              <Heart className="w-4 h-4 fill-current text-[#e3597b]" />
              <span>MULAI RP2,7 JUTA / ORANG</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
              Paket Honeymoon Romantis <br />
              <span className="text-[#fece64]">di Pulau Lombok</span>
            </h1>

            <p className="text-base sm:text-lg text-[#d0d8e2] leading-relaxed max-w-xl">
              Ciptakan kenangan terindah bersama pasangan dengan paket bulan madu eksklusif. Private trip berdua, candle light dinner tepi pantai, dan penginapan bernuansa romantis tanpa gangguan tamu lain.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#honeymoon-packages-list"
                className="px-7 py-3.5 rounded-full font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white shadow-lg transition-all flex items-center gap-2"
              >
                <span>Lihat Pilihan Paket</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCustomBuilder}
                className="px-7 py-3.5 rounded-full font-bold text-sm bg-white/15 hover:bg-white/25 text-white backdrop-blur-md border border-white/20 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#fece64]" />
                <span>Custom Itinerary Berdua</span>
              </button>
            </div>
          </div>

          {/* Right Column: Floating Special Honeymoon Feature Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#e3597b] flex items-center justify-center text-white">
                    <Wine className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white font-['Plus_Jakarta_Sans',sans-serif]">
                      Spesial Honeymoon
                    </h3>
                    <span className="text-xs text-[#a0afbf]">Fasilitas Eksklusif Pasangan</span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#fece64] text-[#071523]">
                  VIP 100% Private
                </span>
              </div>

              <ul className="space-y-3.5 text-sm text-[#e0e8f0]">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#006765] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Private Trip Berdua</strong>
                    <span className="text-xs text-[#a0afbf]">Kendaraan & boat khusus berdua tanpa orang lain.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#006765] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Romantic Sunset & Dinner</strong>
                    <span className="text-xs text-[#a0afbf]">Candlelight dinner tepi pantai & spot sunset Merese.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#006765] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Luxury Stay & Bed Decor</strong>
                    <span className="text-xs text-[#a0afbf]">Dekorasi mawar & kue bulan madu spesial di kamar.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#006765] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <div>
                    <strong className="text-white block font-semibold">Free Foto Dokumentasi</strong>
                    <span className="text-xs text-[#a0afbf]">Dokumentasi momen indah berdua oleh kru kami.</span>
                  </div>
                </li>
              </ul>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Lombok%20Advisor%2C%20saya%20tertarik%20dengan%20Paket%20Honeymoon%20Lombok.%20Boleh%20minta%20pricelist%20dan%20pilihan%20hotelnya%3F`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl font-bold text-sm bg-[#fece64] hover:bg-[#e4b550] text-[#071523] flex items-center justify-center gap-2 transition-all shadow"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi Honeymoon via WA</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-base text-[#071523]">Respon Cepat</h4>
              <p className="text-sm text-[#5c6060] mt-1">
                Konsultasi via WhatsApp langsung dengan tim lokal kami tanpa menunggu lama.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-base text-[#071523]">Itinerary Fleksibel</h4>
              <p className="text-sm text-[#5c6060] mt-1">
                Bebas ubah destinasi, durasi santai di villa, dan jadwal kuliner sesuai ritme Anda berdua.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center shrink-0">
              <Star className="w-6 h-6 text-[#fece64] fill-current" />
            </div>
            <div>
              <h4 className="font-bold text-base text-[#071523]">Review Terpercaya</h4>
              <p className="text-sm text-[#5c6060] mt-1">
                Rating 4.9/5 dari ratusan pasangan yang telah mempercayakan bulan madunya pada kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HONEYMOON PACKAGES CATALOG */}
      <section id="honeymoon-packages-list" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#e3597b] bg-[#e3597b]/10 px-3.5 py-1.5 rounded-full inline-block">
            PILIHAN BULAN MADU
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Paket Honeymoon Lombok Terbaik
          </h2>
          <p className="text-base text-[#5c6060] max-w-xl mx-auto">
            Semua paket di bawah sudah mencakup mobil privat, tiket masuk, dokumentasi, dan makan malam romantis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {HONEYMOON_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              {/* Image & Badges */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={pkg.imageUrl}
                  alt={pkg.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071523]/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#e3597b] text-white shadow">
                    {pkg.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#071523]/80 text-white backdrop-blur-sm">
                    {pkg.durationLabel}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs text-[#fece64] font-bold uppercase block">Harga Paket</span>
                  <div className="text-2xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
                    {pkg.priceDisplay}
                  </div>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
                    {pkg.title}
                  </h3>
                  <p className="text-sm text-[#5c6060] leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Romantic Highlights list */}
                  <div className="space-y-2 pt-2 border-t border-[#f0ede6]">
                    <h4 className="text-xs font-bold text-[#006765] uppercase tracking-wider">
                      Termasuk dalam paket:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pkg.romanticPerks.map((perk, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#444848]">
                          <Heart className="w-3.5 h-3.5 text-[#e3597b] shrink-0 mt-0.5 fill-[#e3597b]" />
                          <span>{perk}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Hotel recommendations */}
                  <div className="pt-2">
                    <span className="text-xs text-[#747878] block">Pilihan Akomodasi Rekomendasi:</span>
                    <span className="text-xs font-bold text-[#071523]">{pkg.hotelOptions.join(' • ')}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#f0ede6] flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => onOpenTourDetail(pkg)}
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-sm bg-[#f0ede6] hover:bg-[#e4dfd5] text-[#071523] transition-colors text-center"
                  >
                    Lihat Detail Itinerary
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20LombokAdvisor%2C%20saya%20ingin%20tanya%20detail%20booking%20untuk%20*${encodeURIComponent(pkg.title)}*.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white transition-all text-center flex items-center justify-center gap-2 shadow"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Pesan via WA</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CUSTOM HONEYMOON PROMPT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#fff4f7] border border-[#fbd0dc] p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-[#b31b46] font-['Plus_Jakarta_Sans',sans-serif]">
              Punya Rencana atau Request Khusus?
            </h3>
            <p className="text-sm text-[#5d1729] leading-relaxed">
              Ingin upgrade ke villa dengan private pool, request buket bunga favorit pasangan, atau kombinasi pulau lain? Kami siap merancang bulan madu kustom sesuai impian Anda.
            </p>
          </div>

          <button
            onClick={onOpenCustomBuilder}
            className="px-8 py-3.5 rounded-full font-bold text-sm bg-[#b31b46] hover:bg-[#961237] text-white shadow-md transition-all shrink-0"
          >
            ✨ Request Honeymoon Kustom
          </button>
        </div>
      </section>
    </div>
  );
};
