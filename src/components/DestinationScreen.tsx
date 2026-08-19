import React, { useState } from 'react';
import { PageTab, Destination } from '../types';
import { DESTINATIONS, WHATSAPP_DEFAULT_URL, WHATSAPP_NUMBER } from '../data/mockData';
import { 
  Compass, 
  MapPin, 
  Sparkles, 
  Ship, 
  ArrowRight, 
  CheckCircle2, 
  Info, 
  MessageSquare,
  Bike,
  Waves,
  Sun,
  Camera
} from 'lucide-react';

interface DestinationScreenProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenCustomBuilder: () => void;
}

export const DestinationScreen: React.FC<DestinationScreenProps> = ({
  onSelectTab,
  onOpenCustomBuilder
}) => {
  const [selectedDestId, setSelectedDestId] = useState<string>('gili-trawangan');

  const currentDest = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];

  return (
    <div className="space-y-16 pb-20">
      {/* 1. DESTINATION SELECTOR BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="bg-white p-2 rounded-2xl border border-[#e4dfd5] shadow-sm flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-[#747878] uppercase px-3 shrink-0 hidden sm:inline-block">
            Pilih Destinasi:
          </span>
          {DESTINATIONS.map((dest) => {
            const isSelected = dest.id === selectedDestId;
            return (
              <button
                key={dest.id}
                onClick={() => setSelectedDestId(dest.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#006765] text-white shadow-sm'
                    : 'text-[#444848] hover:bg-[#f0ede6]'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{dest.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. HERO BANNER OF ACTIVE DESTINATION */}
      <section className="relative min-h-[480px] sm:min-h-[540px] flex items-end overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 shadow-2xl">
        <img
          src={currentDest.heroImage}
          alt={currentDest.heroImageAlt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/50 to-transparent" />

        <div className="relative z-10 max-w-4xl p-6 sm:p-12 text-white space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-extrabold uppercase tracking-widest text-[#fece64] border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{currentDest.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-['Plus_Jakarta_Sans',sans-serif]">
            {currentDest.name}
          </h1>

          <p className="text-base sm:text-lg text-[#e0dad0] max-w-2xl leading-relaxed">
            {currentDest.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Lombok%20Advisor%2C%20saya%20tertarik%20trip%20ke%20*${encodeURIComponent(currentDest.name)}*.%20Boleh%20minta%20info%20paket%20dan%20biayanya%3F`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white shadow-lg transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Konsultasi Trip {currentDest.name}</span>
            </a>

            <button
              onClick={() => onSelectTab('tours')}
              className="px-7 py-3.5 rounded-full font-bold text-sm bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/25 transition-all"
            >
              Lihat Paket Terkait
            </button>
          </div>
        </div>
      </section>

      {/* 3. STORY / DESCRIPTION SECTION WITH IMAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#006765] uppercase tracking-widest block">
                TENTANG DESTINASI
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
                {currentDest.introTitle}
              </h2>
            </div>

            <p className="text-[#444848] text-base sm:text-lg leading-relaxed">
              {currentDest.introDescription}
            </p>

            {currentDest.introDescription2 && (
              <p className="text-[#5c6060] text-base leading-relaxed">
                {currentDest.introDescription2}
              </p>
            )}

            <div className="pt-2">
              <button
                onClick={onOpenCustomBuilder}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#006765] hover:underline"
              >
                <span>Tambahkan {currentDest.name} ke rencana liburan Anda</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-[#e4dfd5]">
              <img
                src={currentDest.secondaryImage}
                alt={currentDest.secondaryImageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-xs bg-black/40 backdrop-blur-md p-3 rounded-xl">
                📍 {currentDest.name} - Pengalaman eksotis tak terlupakan bersama Lombok Advisor
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AKTIVITAS MENARIK (BENTO ACTIVITIES CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#006765] bg-[#006765]/10 px-3.5 py-1.5 rounded-full inline-block">
            PENGALAMAN SERU
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Aktivitas Menarik di {currentDest.name}
          </h2>
          <p className="text-base text-[#5c6060] max-w-xl mx-auto">
            Berbagai hal seru yang wajib Anda nikmati selama berada di kawasan ini.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {currentDest.activities.map((act, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={act.imageUrl}
                  alt={act.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white font-bold text-lg font-['Plus_Jakarta_Sans',sans-serif]">
                  {act.title}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <p className="text-sm text-[#5c6060] leading-relaxed">
                  {act.description}
                </p>

                <div className="pt-2 flex items-center gap-1.5 text-xs font-bold text-[#006765]">
                  <CheckCircle2 className="w-4 h-4 text-[#006765]" />
                  <span>Tersedia dalam Paket Wisata kami</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TRANSPORTATION & TIPS GUIDE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* How to get there */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#e4dfd5] shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-[#f0ede6] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
                <Ship className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
                  Cara Menuju {currentDest.name}
                </h3>
                <span className="text-xs text-[#747878]">Panduan Transportasi Lengkap</span>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#444848]">
              <div className="p-4 bg-[#f8f6f0] rounded-2xl space-y-1">
                <strong className="text-[#071523] block">Dari Pulau Bali:</strong>
                <p>{currentDest.transportInfo.fromBali}</p>
              </div>

              <div className="p-4 bg-[#f8f6f0] rounded-2xl space-y-1">
                <strong className="text-[#071523] block">Dari Daratan Lombok:</strong>
                <p>{currentDest.transportInfo.fromLombok}</p>
              </div>
            </div>

            <div className="p-3 bg-[#e6f4f3] rounded-xl text-xs text-[#006765] font-semibold flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              <span>Tim kami menyediakan layanan antar-jemput pelabuhan & tiket fast boat resmi.</span>
            </div>
          </div>

          {/* Practical Tips */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#e4dfd5] shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-[#f0ede6] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#fece64]/20 text-[#795900] flex items-center justify-center">
                <Sun className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
                  Tips Liburan Penting
                </h3>
                <span className="text-xs text-[#747878]">Rekomendasi dari Tour Guide Lokal</span>
              </div>
            </div>

            <ul className="space-y-3 text-sm text-[#444848]">
              {currentDest.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#006765]/10 text-[#006765] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href={WHATSAPP_DEFAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#006765] hover:bg-[#085553] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Konsultasi Rute dengan Driver Kami</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071523] text-white p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
              Rencanakan Perjalanan Anda Sekarang
            </h3>
            <p className="text-sm text-[#a0afbf] leading-relaxed">
              Jadikan liburan Anda di {currentDest.name} bebas repot. Kami siapkan transportasi, boat privat, hingga fotografer.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onOpenCustomBuilder}
              className="px-6 py-3 rounded-full font-bold text-sm bg-[#fece64] hover:bg-[#e4b550] text-[#071523] transition-all"
            >
              Custom Itinerary
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20LombokAdvisor%2C%20saya%20ingin%20tanya%20paket%20tour%20ke%20${encodeURIComponent(currentDest.name)}.`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
