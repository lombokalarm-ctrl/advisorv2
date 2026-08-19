import React, { useState } from 'react';
import { X, CheckCircle2, TrendingUp, Search, MapPin, Globe, Share2, Star, Sparkles, Copy, Check } from 'lucide-react';

interface LocalSeoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LocalSeoModal: React.FC<LocalSeoModalProps> = ({ isOpen, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const targetKeywords = [
    { kw: 'paket wisata lombok', vol: '18.100/bln', difficulty: 'Tinggi (Fokus On-Page & Backlink)' },
    { kw: 'sewa mobil lombok', vol: '22.200/bln', difficulty: 'Sangat Tinggi (Lokal Google Maps 3-Pack)' },
    { kw: 'paket honeymoon lombok', vol: '6.600/bln', difficulty: 'Sedang (High Conversion)' },
    { kw: 'rental mobil lombok lepas kunci', vol: '8.100/bln', difficulty: 'Sedang' },
    { kw: 'sewa innova reborn lombok', vol: '2.400/bln', difficulty: 'Rendah (Spesifik Armada)' },
    { kw: 'paket tour gili trawangan', vol: '4.400/bln', difficulty: 'Sedang' },
    { kw: 'sewa mobil bandara lombok', vol: '3.600/bln', difficulty: 'Lokal Bandara BIL' }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#fcf9f3] w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden border border-[#e4dfd5] max-h-[92vh] flex flex-col animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-[#006765] p-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
                Strategi Optimasi SEO Lokal & Google Maps
              </h3>
              <p className="text-xs text-[#a0dfdd]">
                Panduan On-Page, Off-Page & Google Bisnisku untuk Tembus Halaman 1 Google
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

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-[#1c1c18]">
          {/* Status Implementasi */}
          <div className="bg-[#e6f4f3] p-4 rounded-2xl border border-[#b2dfdb] space-y-2">
            <div className="flex items-center gap-2 text-[#006765] font-bold">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Optimasi On-Page & Schema Markup Sudah Aktif di Website Ini</span>
            </div>
            <p className="text-xs text-[#0a4846] leading-relaxed">
              Website sudah dilengkapi dengan <strong>JSON-LD Schema (TravelAgency, AutoRental, FAQPage, BreadcrumbList)</strong>, Geo Meta Tags (Lombok Barat NTB), Title & Meta Description teroptimasi kata kunci lokal, dan OpenGraph tag.
            </p>
          </div>

          {/* Keyword Target Matrix */}
          <div className="space-y-3">
            <h4 className="font-bold text-base text-[#071523] flex items-center gap-2 font-['Plus_Jakarta_Sans',sans-serif]">
              <Search className="w-4 h-4 text-[#006765]" />
              <span>Target Kata Kunci Utama (Lombok Local Search)</span>
            </h4>
            <div className="bg-white rounded-2xl border border-[#ded8cb] divide-y divide-[#eee8dc] overflow-hidden">
              {targetKeywords.map((item, idx) => (
                <div key={idx} className="p-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="font-bold text-[#071523] block text-sm">{item.kw}</span>
                    <span className="text-[#747878]">Volume Pencarian: {item.vol} • {item.difficulty}</span>
                  </div>
                  <button
                    onClick={() => handleCopy(item.kw, `kw-${idx}`)}
                    className="p-2 rounded-lg bg-[#f0ede6] hover:bg-[#ded8cb] text-[#071523] transition-colors"
                    title="Salin keyword"
                  >
                    {copiedKey === `kw-${idx}` ? <Check className="w-3.5 h-3.5 text-[#006765]" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Langkah Masuk Halaman 1 Google Maps */}
          <div className="space-y-3">
            <h4 className="font-bold text-base text-[#071523] flex items-center gap-2 font-['Plus_Jakarta_Sans',sans-serif]">
              <MapPin className="w-4 h-4 text-[#006765]" />
              <span>5 Langkah Menembus Google Maps 3-Pack (Halaman 1)</span>
            </h4>
            <div className="space-y-2.5">
              <div className="bg-white p-3.5 rounded-xl border border-[#ded8cb] flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#006765] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  1
                </div>
                <div>
                  <strong className="text-[#071523] block">Klaim & Verifikasi Google Business Profile (GBP)</strong>
                  <p className="text-xs text-[#5c6060] mt-0.5">
                    Buat akun Google Bisnisku dengan nama: <em>"Lombok Advisor - Paket Wisata & Sewa Mobil Lombok"</em>. Pastikan kategori utama: <strong>Travel agency</strong> dan kategori kedua: <strong>Car rental agency</strong>.
                  </p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-[#ded8cb] flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#006765] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  2
                </div>
                <div>
                  <strong className="text-[#071523] block">Konsistensi Data NAP (Name, Address, Phone)</strong>
                  <p className="text-xs text-[#5c6060] mt-0.5">
                    Pastikan penulisan Nama, Alamat di Senggigi, dan No. Telepon WhatsApp (+62 877-6611-6599) persis sama di website, Google Maps, Instagram, dan direktori online.
                  </p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-[#ded8cb] flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#006765] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  3
                </div>
                <div>
                  <strong className="text-[#071523] block">Kumpulkan Review Bintang 5 Berisi Keyword Lokal</strong>
                  <p className="text-xs text-[#5c6060] mt-0.5">
                    Minta tamu yang puas memberikan ulasan dengan menyebut nama lokasi (contoh: <em>"Sewa mobil Innova di Lombok Advisor sangat nyaman untuk tour ke Gili Trawangan dan Kuta Mandalika"</em>).
                  </p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-[#ded8cb] flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#006765] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  4
                </div>
                <div>
                  <strong className="text-[#071523] block">Upload Foto Geotagged Secara Rutin</strong>
                  <p className="text-xs text-[#5c6060] mt-0.5">
                    Posting foto armada mobil bersih dan foto dokumentasi tamu di destinasi wisata Lombok minimal 2-3 kali seminggu di profil Google Bisnisku.
                  </p>
                </div>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-[#ded8cb] flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#006765] text-white flex items-center justify-center font-bold text-xs shrink-0">
                  5
                </div>
                <div>
                  <strong className="text-[#071523] block">Daftarkan di Local Directory & Media Sosial</strong>
                  <p className="text-xs text-[#5c6060] mt-0.5">
                    Buat profil di TripAdvisor, Google Travel, Kompasiana, Facebook Page, dan Instagram dengan tautan balik (backlink) ke website.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-[#ded8cb] flex items-center justify-between">
          <span className="text-xs text-[#747878]">Lombok Advisor SEO Engine v2.0</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#006765] text-white font-bold text-xs hover:bg-[#085553] transition-colors"
          >
            Mengerti & Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
