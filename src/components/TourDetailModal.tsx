import React, { useState } from 'react';
import { TourPackage, HoneymoonPackage } from '../types';
import { X, Check, Calendar, Users, MapPin, Sparkles, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/mockData';

interface TourDetailModalProps {
  tour: TourPackage | HoneymoonPackage | null;
  onClose: () => void;
}

export const TourDetailModal: React.FC<TourDetailModalProps> = ({ tour, onClose }) => {
  const [guestCount, setGuestCount] = useState(2);

  if (!tour) return null;

  const isHoneymoon = 'romanticPerks' in tour;
  const isTourPackage = 'durationCategory' in tour;

  const handleBookWhatsApp = () => {
    const message = `Halo Lombok Advisor, saya tertarik memesan paket *${tour.title}* untuk ${guestCount} orang. Mohon info ketersediaan tanggal dan detail penawarannya. Terima kasih!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#fcf9f3] w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-[#e4dfd5] flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        {/* Modal Header with Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden shrink-0">
          <img
            src={tour.imageUrl}
            alt={tour.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Badges & Title */}
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#fece64] text-[#071523]">
                {tour.durationLabel}
              </span>
              {isTourPackage && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#006765] text-white">
                  {(tour as TourPackage).tagCategory}
                </span>
              )}
              {isHoneymoon && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#e3597b] text-white">
                  {(tour as HoneymoonPackage).badge}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans',sans-serif]">
              {tour.title}
            </h2>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Quick Stats & Price Bar */}
          <div className="bg-white p-5 rounded-2xl border border-[#e4dfd5] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <span className="text-xs font-semibold text-[#747878] uppercase tracking-wider block">Harga Paket</span>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#006765] font-['Plus_Jakarta_Sans',sans-serif]">
                {tour.priceDisplay}
              </div>
              <span className="text-xs text-[#747878]">Private Trip • Tidak digabung tamu lain</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#444848]">Peserta:</span>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="bg-[#f0ede6] text-sm font-bold text-[#071523] px-3 py-2 rounded-xl border border-[#ded8cb] focus:outline-none focus:border-[#006765]"
                >
                  {[2, 3, 4, 5, 6, 7, 8, 10, 15, 20].map((num) => (
                    <option key={num} value={num}>
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleBookWhatsApp}
                className="px-5 py-3 bg-[#006765] hover:bg-[#085553] text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-md hover:shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Pesan via WA</span>
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
              Deskripsi Perjalanan
            </h3>
            <p className="text-[#444848] text-base leading-relaxed">
              {'fullDescription' in tour ? (tour as TourPackage).fullDescription : tour.description}
            </p>
          </div>

          {/* Romantic Perks (if honeymoon) */}
          {isHoneymoon && (
            <div className="bg-[#fff4f7] border border-[#fbd0dc] p-5 rounded-2xl space-y-3">
              <div className="flex items-center gap-2 text-[#b31b46] font-bold text-base">
                <Sparkles className="w-5 h-5" />
                <span>Fasilitas Spesial Honeymoon</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(tour as HoneymoonPackage).romanticPerks.map((perk, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-[#5d1729]">
                    <Check className="w-4 h-4 text-[#e3597b] shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Day by Day Itinerary */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#006765]" />
              <span>Rencana Perjalanan (Itinerary)</span>
            </h3>

            <div className="space-y-4 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#ded8cb]">
              {tour.itinerary.map((item) => (
                <div key={item.day} className="relative pl-10 space-y-2">
                  <div className="absolute left-2 top-0 -translate-x-1/2 w-5 h-5 rounded-full bg-[#006765] text-white flex items-center justify-center text-xs font-bold shadow">
                    {item.day}
                  </div>
                  <h4 className="font-bold text-base text-[#071523]">
                    Hari {item.day}: {item.title}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#444848]">
                    {item.activities.map((act, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <ArrowRight className="w-3.5 h-3.5 text-[#006765] shrink-0 mt-1" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Included / Excluded (if available) */}
          {isTourPackage && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#e4dfd5]">
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-[#006765] uppercase tracking-wider">
                  Sudah Termasuk (Included)
                </h4>
                <ul className="space-y-2 text-sm text-[#444848]">
                  {(tour as TourPackage).included.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#006765] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-sm text-[#b31b46] uppercase tracking-wider">
                  Belum Termasuk (Excluded)
                </h4>
                <ul className="space-y-2 text-sm text-[#444848]">
                  {(tour as TourPackage).excluded.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <X className="w-4 h-4 text-[#b31b46] shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-white border-t border-[#e4dfd5] flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-bold text-[#444848] hover:bg-[#f0ede6] transition-colors"
          >
            Tutup
          </button>
          <button
            onClick={handleBookWhatsApp}
            className="px-6 py-3 rounded-xl text-sm font-bold bg-[#006765] text-white hover:bg-[#085553] flex items-center gap-2 shadow-md transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Booking Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
};
