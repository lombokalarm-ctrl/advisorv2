import React, { useState } from 'react';
import { X, Send, Sparkles, Calendar, Users, MapPin, Check } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/mockData';

interface CustomItineraryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomItineraryModal: React.FC<CustomItineraryModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('3D2N');
  const [guests, setGuests] = useState('2 Orang (Pasangan)');
  const [travelType, setTravelType] = useState('Honeymoon / Romantis');
  const [selectedSpots, setSelectedSpots] = useState<string[]>([
    'Gili Trawangan',
    'Bukit Merese & Tanjung Aan'
  ]);
  const [hotelPref, setHotelPref] = useState('Resort Tepi Pantai (Bintang 4/5)');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const spotOptions = [
    'Gili Trawangan, Meno & Air',
    'Pantai Pink & Secret Gili',
    'Kuta Mandalika & Sirkuit',
    'Bukit Merese & Tanjung Aan',
    'Air Terjun Sendang Gile & Tiu Kelep',
    'Sembalun & Kaki Gunung Rinjani',
    'Desa Adat Sasak Sade',
    'Air Terjun Benang Kelambu'
  ];

  const toggleSpot = (spot: string) => {
    if (selectedSpots.includes(spot)) {
      setSelectedSpots(selectedSpots.filter((s) => s !== spot));
    } else {
      setSelectedSpots([...selectedSpots, spot]);
    }
  };

  const handleGenerateWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*REQUEST CUSTOM ITINERARY LOMBOK*
👤 *Nama:* ${name || 'Tamu Terhormat'}
⏱️ *Durasi:* ${duration}
👥 *Jumlah Peserta:* ${guests}
✨ *Tipe Perjalanan:* ${travelType}
🏨 *Preferensi Hotel:* ${hotelPref}
📍 *Destinasi Impian:*
${selectedSpots.map((s) => ` • ${s}`).join('\n')}
📝 *Catatan Tambahan:* ${notes || 'Mohon buatkan rekomendasi terbaik dan estimasi biaya terjangkau.'}

Mohon bantuannya untuk dibuatkan draft itinerary & penawaran harganya. Terima kasih Lombok Advisor!`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#fcf9f3] w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-[#e4dfd5] max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#006765] p-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
                Rancang Custom Itinerary
              </h3>
              <p className="text-xs text-[#a0dfdd]">
                Bebas atur destinasi, durasi, dan budget sesuai impian Anda
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleGenerateWhatsApp} className="p-6 overflow-y-auto space-y-5 flex-1 text-sm text-[#1c1c18]">
          <div>
            <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-1">
              Nama Anda
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Sarah & Dimas"
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#ded8cb] focus:border-[#006765] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-1">
                Estimasi Durasi
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#ded8cb] focus:border-[#006765] focus:outline-none font-medium"
              >
                <option value="One Day Trip (1 Hari)">One Day Trip (1 Hari)</option>
                <option value="2D1N (2 Hari 1 Malam)">2D1N (2 Hari 1 Malam)</option>
                <option value="3D2N (3 Hari 2 Malam)">3D2N (3 Hari 2 Malam)</option>
                <option value="4D3N (4 Hari 3 Malam)">4D3N (4 Hari 3 Malam)</option>
                <option value="5D4N ke Atas">5D4N ke Atas (Long Trip)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-1">
                Jumlah Peserta
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#ded8cb] focus:border-[#006765] focus:outline-none font-medium"
              >
                <option value="2 Orang (Pasangan / Honeymoon)">2 Orang (Pasangan / Honeymoon)</option>
                <option value="3-5 Orang (Keluarga Kecil / Teman)">3-5 Orang (Keluarga Kecil / Teman)</option>
                <option value="6-10 Orang (Grup Sedang)">6-10 Orang (Grup Sedang)</option>
                <option value="11-20+ Orang (Rombongan Perusahaan)">11-20+ Orang (Rombongan Perusahaan)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-1">
                Tipe Perjalanan
              </label>
              <select
                value={travelType}
                onChange={(e) => setTravelType(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#ded8cb] focus:border-[#006765] focus:outline-none font-medium"
              >
                <option value="Honeymoon / Romantis">Honeymoon / Romantis</option>
                <option value="Liburan Santai Keluarga">Liburan Santai Keluarga</option>
                <option value="Petualangan & Snorkeling">Petualangan & Snorkeling</option>
                <option value="Study / Company Outing">Study / Company Outing</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-1">
                Preferensi Penginapan
              </label>
              <select
                value={hotelPref}
                onChange={(e) => setHotelPref(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#ded8cb] focus:border-[#006765] focus:outline-none font-medium"
              >
                <option value="Resort Tepi Pantai (Bintang 4/5)">Resort Tepi Pantai (Bintang 4/5)</option>
                <option value="Private Pool Villa">Private Pool Villa Romantis</option>
                <option value="Hotel Bintang 3 Nyaman & Bersih">Hotel Bintang 3 Nyaman & Bersih</option>
                <option value="Tanpa Hotel (Hanya Tour & Transport)">Tanpa Hotel (Hanya Tour & Transport)</option>
              </select>
            </div>
          </div>

          {/* Destination checkboxes */}
          <div>
            <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-2">
              Pilih Destinasi yang Ingin Dikunjungi
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {spotOptions.map((spot) => {
                const isSelected = selectedSpots.includes(spot);
                return (
                  <button
                    type="button"
                    key={spot}
                    onClick={() => toggleSpot(spot)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl text-left text-xs font-semibold transition-all border ${
                      isSelected
                        ? 'bg-[#006765] text-white border-[#006765]'
                        : 'bg-white text-[#444848] border-[#ded8cb] hover:bg-[#f6f3ec]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border ${
                        isSelected ? 'bg-white text-[#006765] border-white' : 'border-[#b5b0a4]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="truncate">{spot}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block font-bold text-xs uppercase tracking-wider text-[#747878] mb-1">
              Catatan / Permintaan Khusus
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Ingin ada romantic dinner di hari pertama, bawa anak usia 3 tahun..."
              className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#ded8cb] focus:border-[#006765] focus:outline-none"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-[#006765] hover:bg-[#085553] shadow-lg shadow-[#006765]/20 flex items-center justify-center gap-2 transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Kirim & Konsultasi via WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
