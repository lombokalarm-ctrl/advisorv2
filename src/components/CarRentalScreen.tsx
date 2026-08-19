import React, { useState } from 'react';
import { PageTab, RentalCar } from '../types';
import { RENTAL_CARS, WHATSAPP_DEFAULT_URL, WHATSAPP_NUMBER } from '../data/mockData';
import { 
  Car, 
  ShieldCheck, 
  Users, 
  Settings, 
  Check, 
  ArrowRight, 
  MessageSquare, 
  Calculator, 
  MapPin, 
  Calendar,
  Sparkles,
  PhoneCall
} from 'lucide-react';

interface CarRentalScreenProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenCustomBuilder: () => void;
}

export const CarRentalScreen: React.FC<CarRentalScreenProps> = ({
  onSelectTab,
  onOpenCustomBuilder
}) => {
  // Rental Simulator State
  const [selectedCarId, setSelectedCarId] = useState<string>('avanza-veloz');
  const [rentalDays, setRentalDays] = useState<number>(2);
  const [includeFuel, setIncludeFuel] = useState<boolean>(true);
  const [pickupLocation, setPickupLocation] = useState<string>('Bandara Internasional Lombok (BIL)');
  const [rentalDate, setRentalDate] = useState<string>('');

  const activeCar = RENTAL_CARS.find((c) => c.id === selectedCarId) || RENTAL_CARS[0];

  // Base price per day + optional fuel package (+150k/day for standard, +250k/day for luxury/hiace)
  const fuelRatePerDay = activeCar.id === 'fortuner-gr' || activeCar.id === 'hiace-premio' ? 250000 : 150000;
  const pricePerDayTotal = activeCar.pricePerDay + (includeFuel ? fuelRatePerDay : 0);
  const estimatedTotal = pricePerDayTotal * rentalDays;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedDate = rentalDate ? `📅 Tanggal: ${rentalDate}\n` : '';
    const message = `*BOOKING SEWA MOBIL LOMBOK*
🚗 *Armada:* ${activeCar.name}
⏱️ *Durasi:* ${rentalDays} Hari
⚙️ *Paket:* ${includeFuel ? 'Mobil + Driver + BBM (All-In)' : 'Mobil + Driver (BBM Beli Sendiri)'}
📍 *Lokasi Jemput:* ${pickupLocation}
${formattedDate}💰 *Estimasi Total:* Rp ${estimatedTotal.toLocaleString('id-ID')}

Mohon konfirmasi ketersediaan unit dan jadwal driver. Terima kasih Lombok Advisor!`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="space-y-16 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 bg-[#071523] text-white shadow-2xl">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcVfJZUiDc_C2ollbLMTaTH3vXm_rDQmxooVpJZ_QUXA4ul1oF64OvAYrAiY2gL4CEZjMEGgfItN1f3GXaQYotYNosZuPxkwnilPjv3WrdWccRvL6LoMFzV1WAK17qc9ZKnF06F6GaTS6fk0mrruEa2QlGecmvCT8nfsO0LBogAERSRKrKQ1oOcaHdHrFJapWL90DWCeB-O14suNvHWICGAZwnILkN0A0QlIo_JFEgLb1IuunpmBY-"
          alt="Rental mobil Lombok jalanan pesisir"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/70 to-[#071523]/30" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 sm:py-20 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fece64]/20 border border-[#fece64]/30 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#fece64]">
            <Car className="w-4 h-4 text-[#fece64]" />
            <span>RENTAL MOBIL RESMI & TERPERCAYA DI LOMBOK</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Plus_Jakarta_Sans',sans-serif]">
            Sewa Mobil Lombok <br />
            <span className="text-[#3cd5d1]">+ Driver Ramah & Profesional</span>
          </h1>

          <p className="text-base sm:text-lg text-[#d0d8e2] max-w-2xl mx-auto leading-relaxed">
            Jelajahi Lombok dengan armada yang bersih, driver lokal profesional, dan rute fleksibel. Pilihan terbaik untuk liburan keluarga, perjalanan bisnis, dan rombongan wisata.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="#armada-section"
              className="px-7 py-3.5 rounded-full font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white shadow-lg transition-all flex items-center gap-2"
            >
              <span>Lihat Daftar Armada</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20Lombok%20Advisor%2C%20saya%20butuh%20sewa%20mobil%20di%20Lombok.%20Boleh%20minta%20info%20ketersediaan%20unit%3F`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full font-bold text-sm bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/25 transition-all flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#fece64]" />
              <span>Konsultasi WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. KENAPA MEMILIH KAMI? */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold text-[#006765] uppercase tracking-wider">
            KEUNGGULAN SEWA MOBIL KAMI
          </span>
          <h2 className="text-3xl font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Kenapa Memilih Sewa Mobil di Lombok Advisor?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
              Armada Terawat & Bersih
            </h3>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Unit selalu diservis rutin di bengkel resmi, AC super dingin, dan interior dibersihkan sebelum menjemput Anda.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
              Driver Profesional & Ramah
            </h3>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Driver lokal berpengalaman, tidak ugal-ugalan, paham jalur alternatif tercepat, dan siap bantu dokumentasi foto.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <Settings className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
              Rute Wisata Bebas & Fleksibel
            </h3>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Bebas atur destinasi wisata harian Anda. Dari pantai selatan, Sembalun kaki Rinjani, hingga penyeberangan ke Gili.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ARMADA CATALOG */}
      <section id="armada-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#006765] bg-[#006765]/10 px-3.5 py-1.5 rounded-full inline-block">
            PILIHAN ARMADA
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Pilihan Mobil & Tarif Harian
          </h2>
          <p className="text-base text-[#5c6060] max-w-xl mx-auto">
            Tarif sudah termasuk unit mobil dan driver ramah berdurasi 12 jam / hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {RENTAL_CARS.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              {/* Image & Price */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={car.imageUrl}
                  alt={car.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071523]/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#006765] text-white">
                    {car.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
                      {car.name}
                    </h3>
                    <span className="text-xs text-[#a0dfdd]">Cocok untuk: {car.popularFor}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#fece64] font-bold block">Tarif Mulai</span>
                    <span className="text-lg font-bold text-white">
                      Rp {car.pricePerDay.toLocaleString('id-ID')}
                      <span className="text-xs font-normal text-[#d0d8e2]">/hari</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Specs & Features */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#444848] bg-[#f8f6f0] p-3 rounded-xl border border-[#ded8cb]">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#006765]" />
                      <span>{car.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Settings className="w-4 h-4 text-[#006765]" />
                      <span>Transmisi: {car.transmission}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold text-[#747878] uppercase tracking-wider block">
                      Fasilitas Unit:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {car.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-[#444848]">
                          <Check className="w-3.5 h-3.5 text-[#006765] shrink-0" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#f0ede6] flex items-center gap-3">
                  <button
                    onClick={() => {
                      setSelectedCarId(car.id);
                      const sim = document.getElementById('rental-simulator');
                      if (sim) sim.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl font-bold text-xs bg-[#f0ede6] hover:bg-[#e4dfd5] text-[#071523] transition-colors text-center"
                  >
                    Hitung Biaya
                  </button>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20LombokAdvisor%2C%20saya%20ingin%20sewa%20mobil%20*${encodeURIComponent(car.name)}*.%20Boleh%20cek%20ketersediaan%20untuk%20tanggal%20perjalanan%20saya%3F`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-4 rounded-xl font-bold text-xs bg-[#006765] hover:bg-[#085553] text-white transition-all text-center flex items-center justify-center gap-1.5 shadow"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Pesan Mobil Ini</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE RENTAL CALCULATOR & DIRECT BOOKING */}
      <section id="rental-simulator" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#e4dfd5] shadow-xl overflow-hidden">
          <div className="bg-[#006765] p-6 text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xl font-['Plus_Jakarta_Sans',sans-serif]">
                Kalkulator & Booking Sewa Mobil Instan
              </h3>
              <p className="text-xs text-[#a0dfdd]">
                Pilih armada dan durasi untuk menghitung estimasi biaya secara otomatis
              </p>
            </div>
          </div>

          <form onSubmit={handleBookingSubmit} className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#747878] mb-1">
                  Pilih Mobil
                </label>
                <select
                  value={selectedCarId}
                  onChange={(e) => setSelectedCarId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f8f6f0] border border-[#ded8cb] font-bold text-sm text-[#071523] focus:border-[#006765] focus:outline-none"
                >
                  {RENTAL_CARS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.capacity})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#747878] mb-1">
                  Durasi Sewa (Hari)
                </label>
                <select
                  value={rentalDays}
                  onChange={(e) => setRentalDays(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f8f6f0] border border-[#ded8cb] font-bold text-sm text-[#071523] focus:border-[#006765] focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 10, 14].map((d) => (
                    <option key={d} value={d}>
                      {d} Hari ({d * 12} Jam Layanan)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#747878] mb-1">
                  Pilihan Paket BBM
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIncludeFuel(true)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      includeFuel
                        ? 'bg-[#006765] text-white border-[#006765]'
                        : 'bg-[#f8f6f0] text-[#444848] border-[#ded8cb]'
                    }`}
                  >
                    All-In (Termasuk BBM)
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeFuel(false)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                      !includeFuel
                        ? 'bg-[#006765] text-white border-[#006765]'
                        : 'bg-[#f8f6f0] text-[#444848] border-[#ded8cb]'
                    }`}
                  >
                    Hanya Mobil + Driver
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#747878] mb-1">
                  Lokasi Penjemputan
                </label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#f8f6f0] border border-[#ded8cb] font-medium text-sm text-[#071523] focus:border-[#006765] focus:outline-none"
                >
                  <option value="Bandara Internasional Lombok (BIL)">Bandara Lombok (BIL) / Airport</option>
                  <option value="Hotel Area Senggigi / Mangsit">Hotel Area Senggigi / Mangsit</option>
                  <option value="Hotel Area Mataram Kota">Hotel Area Mataram Kota</option>
                  <option value="Hotel Area Kuta Mandalika">Hotel Area Kuta Mandalika</option>
                  <option value="Pelabuhan Teluk Nare / Bangsal">Pelabuhan Teluk Nare / Bangsal</option>
                  <option value="Pelabuhan Lembar">Pelabuhan Lembar</option>
                </select>
              </div>
            </div>

            {/* Price Estimation Bar */}
            <div className="bg-[#f0ede6] p-5 rounded-2xl border border-[#ded8cb] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#747878] uppercase">Estimasi Total Biaya</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#006765] font-['Plus_Jakarta_Sans',sans-serif]">
                  Rp {estimatedTotal.toLocaleString('id-ID')}
                </div>
                <span className="text-xs text-[#5c6060]">
                  {activeCar.name} • {rentalDays} Hari • {includeFuel ? 'All-In (BBM + Driver)' : 'Mobil + Driver'}
                </span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white shadow-lg flex items-center justify-center gap-2 transition-all shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Pesan Sekarang via WA</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
