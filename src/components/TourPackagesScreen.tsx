import React, { useState, useMemo } from 'react';
import { TourPackage, PageTab } from '../types';
import { TOUR_PACKAGES, WHATSAPP_NUMBER } from '../data/mockData';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  MessageSquare, 
  Check, 
  SlidersHorizontal,
  Compass
} from 'lucide-react';

interface TourPackagesScreenProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenCustomBuilder: () => void;
  onOpenTourDetail: (tour: TourPackage) => void;
}

export const TourPackagesScreen: React.FC<TourPackagesScreenProps> = ({
  onSelectTab,
  onOpenCustomBuilder,
  onOpenTourDetail
}) => {
  const [selectedDuration, setSelectedDuration] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTours = useMemo(() => {
    return TOUR_PACKAGES.filter((tour) => {
      // Duration filter
      if (selectedDuration !== 'all') {
        if (selectedDuration === 'one-day' && tour.durationCategory !== 'one-day') return false;
        if (selectedDuration === '2d1n' && tour.durationCategory !== '2d1n') return false;
        if (selectedDuration === '3d2n' && tour.durationCategory !== '3d2n') return false;
        if (selectedDuration === '4d3n' && tour.durationCategory !== '4d3n') return false;
      }

      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'honeymoon' && tour.type !== 'honeymoon') return false;
        if (selectedCategory === 'family' && tour.type !== 'family') return false;
        if (selectedCategory === 'adventure' && tour.type !== 'adventure') return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = tour.title.toLowerCase().includes(q);
        const matchesDesc = tour.shortDescription.toLowerCase().includes(q);
        const matchesTag = tour.tagCategory.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesTag) return false;
      }

      return true;
    });
  }, [selectedDuration, selectedCategory, searchQuery]);

  return (
    <div className="space-y-12 pb-20">
      {/* 1. HEADER SECTION */}
      <section className="text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#006765]/10 text-xs font-bold uppercase tracking-wider text-[#006765]">
          <Compass className="w-3.5 h-3.5" />
          <span>KATALOG WISATA RESMI LOMBOK</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
          Paket Wisata Lombok
        </h1>

        <p className="text-base sm:text-lg text-[#5c6060] leading-relaxed">
          Temukan paket wisata untuk one day tour, 2D1N, 3D2N, dan 4D3N dengan itinerary fleksibel, pemandu lokal ramah, dan harga terjangkau.
        </p>
      </section>

      {/* 2. FILTER & SEARCH BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-[#e4dfd5] shadow-sm space-y-4">
          {/* Top Row: Search and Quick reset */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[#747878] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari paket: Gili Trawangan, Honeymoon, Air Terjun..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f8f6f0] border border-[#ded8cb] text-sm text-[#071523] focus:border-[#006765] focus:outline-none"
              />
            </div>

            {(selectedDuration !== 'all' || selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedDuration('all');
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[#b31b46] hover:underline px-2 py-1 shrink-0"
              >
                Reset Filter
              </button>
            )}
          </div>

          {/* Bottom Row: Duration & Category Chips */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 border-t border-[#f0ede6]">
            {/* Duration Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-xs font-bold text-[#747878] uppercase mr-1 shrink-0 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Durasi:
              </span>
              {[
                { id: 'all', label: 'Semua' },
                { id: 'one-day', label: '1 Hari' },
                { id: '2d1n', label: '2D1N' },
                { id: '3d2n', label: '3D2N' },
                { id: '4d3n', label: '4D3N' }
              ].map((dur) => (
                <button
                  key={dur.id}
                  onClick={() => setSelectedDuration(dur.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedDuration === dur.id
                      ? 'bg-[#006765] text-white shadow-sm'
                      : 'bg-[#f8f6f0] text-[#444848] hover:bg-[#ded8cb]'
                  }`}
                >
                  {dur.label}
                </button>
              ))}
            </div>

            {/* Category Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              <span className="text-xs font-bold text-[#747878] uppercase mr-1 shrink-0 flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3" />
                Tipe:
              </span>
              {[
                { id: 'all', label: 'Semua' },
                { id: 'honeymoon', label: 'Honeymoon' },
                { id: 'family', label: 'Keluarga' },
                { id: 'adventure', label: 'Petualangan' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-[#071523] text-white shadow-sm'
                      : 'bg-[#f8f6f0] text-[#444848] hover:bg-[#ded8cb]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. TOURS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredTours.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#e4dfd5] space-y-4">
            <p className="text-lg font-bold text-[#071523]">Tidak ada paket yang sesuai dengan filter.</p>
            <button
              onClick={() => {
                setSelectedDuration('all');
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#006765] text-white text-sm font-bold"
            >
              Lihat Semua Paket
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <div
                key={tour.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image & Price Badges */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={tour.imageUrl}
                    alt={tour.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071523]/80 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#fece64] text-[#071523] shadow">
                      {tour.priceDisplay}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#071523]/80 text-white backdrop-blur-sm">
                      {tour.durationLabel}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white/20 backdrop-blur-md text-white border border-white/20">
                      {tour.tagCategory}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-[#071523] group-hover:text-[#006765] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                      {tour.title}
                    </h3>
                    <p className="text-sm text-[#5c6060] leading-relaxed line-clamp-3">
                      {tour.shortDescription}
                    </p>
                  </div>

                  {/* Highlights list */}
                  <div className="space-y-1.5 pt-2 border-t border-[#f0ede6]">
                    {tour.highlights.slice(0, 2).map((hl, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#444848]">
                        <Check className="w-3.5 h-3.5 text-[#006765] shrink-0 mt-0.5" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions Buttons */}
                  <div className="pt-4 border-t border-[#f0ede6] flex items-center gap-2">
                    <button
                      onClick={() => onOpenTourDetail(tour)}
                      className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs bg-[#f0ede6] hover:bg-[#ded8cb] text-[#071523] transition-colors text-center"
                    >
                      Lihat Detail
                    </button>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20LombokAdvisor%2C%20saya%20tertarik%20dengan%20paket%20*${encodeURIComponent(tour.title)}*.%20Boleh%20minta%20info%20ketersediaan%20dan%20harga%20terbarunya%3F`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3 rounded-xl font-bold text-xs bg-[#006765] hover:bg-[#085553] text-white transition-all text-center flex items-center justify-center gap-1.5 shadow"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Pesan via WA</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. CUSTOM ITINERARY REQUEST BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f0ede6] border border-[#e4dfd5] p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
              Belum Menemukan Paket yang Sesuai?
            </h3>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Konsultasikan rencana liburan Anda dengan tim kami. Kami siap membuatkan custom itinerary khusus sesuai preferensi destinasi, waktu, dan anggaran Anda.
            </p>
          </div>

          <button
            onClick={onOpenCustomBuilder}
            className="px-8 py-3.5 rounded-full font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white shadow-lg transition-all shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#fece64]" />
            <span>Buat Custom Itinerary Gratis</span>
          </button>
        </div>
      </section>
    </div>
  );
};
