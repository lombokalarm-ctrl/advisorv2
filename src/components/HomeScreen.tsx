import React, { useState } from 'react';
import { PageTab, TourPackage, HoneymoonPackage } from '../types';
import { 
  ArrowRight, 
  Heart, 
  MapPin, 
  Car, 
  ShieldCheck, 
  Clock, 
  Award, 
  Sparkles, 
  Star, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare,
  Compass,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { WHATSAPP_DEFAULT_URL, TESTIMONIALS, FAQS } from '../data/mockData';
import { LocalAreaCoverage } from './LocalAreaCoverage';

interface HomeScreenProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenCustomBuilder: () => void;
  onOpenTourDetail: (tour: TourPackage | HoneymoonPackage) => void;
  onOpenLocalSeoGuide?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onSelectTab,
  onOpenCustomBuilder,
  onOpenLocalSeoGuide
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[580px] sm:min-h-[640px] flex items-center justify-center overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4 shadow-2xl">
        {/* Background Image with Gradient Overlay */}
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmxyS4g_sZKH6JlZ_n3ayWWUGkKp53XMn-ExRPkf-Ypy2ogrN8_5kETkrOW80XiPfCraVgotS2SxGUr-oS1o5si1q3_KdVEQDvOGPJL8Iyt6hk1a5XaI9MwWVIuvb-MgaLgzJxATnHk1FhuDK7WxIUArqYQKRgxCFi2d-Po10j8OQBlZQNEqyujHozsqLbQMbJE72wvM_O8u5Sx6W4si-TXod8d21IB6scIZyIQOTD5bCllRBstg43"
          alt="Lombok scenic coast and turquoise water"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/60 to-[#071523]/30" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 text-center text-white space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#fece64]">
            <Sparkles className="w-4 h-4 text-[#fece64]" />
            <span>Paket Wisata & Rental Mobil Resmi Lombok</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-['Plus_Jakarta_Sans',sans-serif] text-shadow">
            Paket Wisata & Sewa Mobil <br />
            <span className="text-[#3cd5d1]">Terbaik di Lombok</span>
          </h1>

          <p className="text-base sm:text-xl text-[#f0ede6] max-w-2xl mx-auto leading-relaxed text-shadow-sm font-normal">
            Jelajahi keindahan Lombok bersama pemandu lokal profesional. Dari pantai tersembunyi, keajaiban 3 Gili, hingga petualangan air terjun, kami siapkan perjalanan tak terlupakan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              id="hero-wa-btn"
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-base bg-[#006765] hover:bg-[#085553] text-white shadow-xl shadow-[#006765]/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Konsultasi Gratis (WhatsApp)</span>
            </a>

            <button
              id="hero-view-tours-btn"
              onClick={() => onSelectTab('tours')}
              className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-base bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border border-white/30 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Lihat Semua Paket</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Quick highlights bar */}
          <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto border-t border-white/15 text-xs sm:text-sm font-medium text-[#e0dad0]">
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3cd5d1]" />
              <span>Private Trip</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3cd5d1]" />
              <span>Driver Ramah</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3cd5d1]" />
              <span>Armada Terawat</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#3cd5d1]" />
              <span>Respon Cepat 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LAYANAN UTAMA (BENTO GRID CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#006765] bg-[#006765]/10 px-3.5 py-1.5 rounded-full inline-block">
            PILIHAN TERBAIK
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Layanan Utama Kami
          </h2>
          <p className="text-base text-[#5c6060] max-w-xl mx-auto">
            Pilihan layanan terlengkap untuk liburan yang nyaman, privat, dan penuh kesan mendalam di Pulau Lombok.
          </p>
        </div>

        {/* 3 Main Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Honeymoon */}
          <div
            id="card-honeymoon-service"
            onClick={() => onSelectTab('honeymoon')}
            className="group relative bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlzRJk3qUDb0mgcp4peiOeH0o23YyJlhXPT87nhvmrNS54ZtXUvPsFoSN1x4k1uLHPaK-e06YJ2kWqZyTDh9RuUQRZlnhiANF7Cv2mjdEHIZ9FJCYNfMYUOHh7aW0jT5hj3DXOHlArIgn2eYSVH-r_g_28i7ezXLFeCCK9fxdCJMZYerbbkRnGahs2-DNeEffxtKIwUVCWdIF1neL56R1fCwuujdww6mFOI2m1rRSrhzrPHQKoRycE"
                alt="Paket Honeymoon Lombok sunset dinner"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#e3597b] text-white shadow">
                  MULAI RP2,7 JUTA / ORANG
                </span>
              </div>
              <div className="absolute bottom-4 left-4 text-white flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#e3597b] fill-[#e3597b]" />
                <span className="font-bold text-sm tracking-wide">Romantic Experience</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl font-bold text-[#071523] group-hover:text-[#006765] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                  Paket Honeymoon Lombok
                </h3>
                <p className="text-sm text-[#5c6060] mt-2 leading-relaxed">
                  Momen romantis tak terlupakan dengan paket honeymoon eksklusif. Penginapan tepi pantai, candle light dinner, dan private trip berdua.
                </p>
              </div>

              <div className="pt-2 border-t border-[#f0ede6] flex items-center justify-between text-sm font-bold text-[#006765]">
                <span>Lihat Detail Paket</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Card 2: Paket Wisata */}
          <div
            id="card-tour-service"
            onClick={() => onSelectTab('tours')}
            className="group relative bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0cuuk8bwVQmC6OQNaMruejCzAvGSC0pTUOpimZ11Eu-tLjuh_iKv0d889efWFbKIVrPT6eRKISMGiGaV_eOrk-WCZbl5Lzjo9J0pJoiiZnN0-S1BdRgwLQEdyQEDtlhzteKYVgEIZFo_gg8IBOZgvO1kZyJ7ik4bnO7O1a0IVF2qzFcTMufALyc6nIGdm57rie-JpAEylO7zJr8rAirTIKLJk5iXf298JY8WVvS_M1xeFfFk6pqjn"
                alt="Paket Wisata Lombok boat on turquoise sea"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#006765] text-white shadow">
                  MULAI RP1 JUTA / ORANG
                </span>
              </div>
              <div className="absolute bottom-4 left-4 text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#3cd5d1]" />
                <span className="font-bold text-sm tracking-wide">Tour & Island Hopping</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl font-bold text-[#071523] group-hover:text-[#006765] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                  Paket Wisata Lombok
                </h3>
                <p className="text-sm text-[#5c6060] mt-2 leading-relaxed">
                  Jelajahi destinasi terbaik Lombok mulai dari Gili Trawangan, Pantai Pink, hingga Air Terjun Sendang Gile dengan itinerary fleksibel.
                </p>
              </div>

              <div className="pt-2 border-t border-[#f0ede6] flex items-center justify-between text-sm font-bold text-[#006765]">
                <span>Lihat Detail Paket</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          {/* Card 3: Sewa Mobil */}
          <div
            id="card-car-service"
            onClick={() => onSelectTab('cars')}
            className="group relative bg-white rounded-3xl overflow-hidden border border-[#e4dfd5] shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col cursor-pointer transform hover:-translate-y-1.5"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcVfJZUiDc_C2ollbLMTaTH3vXm_rDQmxooVpJZ_QUXA4ul1oF64OvAYrAiY2gL4CEZjMEGgfItN1f3GXaQYotYNosZuPxkwnilPjv3WrdWccRvL6LoMFzV1WAK17qc9ZKnF06F6GaTS6fk0mrruEa2QlGecmvCT8nfsO0LBogAERSRKrKQ1oOcaHdHrFJapWL90DWCeB-O14suNvHWICGAZwnILkN0A0QlIo_JFEgLb1IuunpmBY-"
                alt="Sewa Mobil Lombok scenic highway"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#fece64] text-[#071523] shadow">
                  MULAI RP350 RIBU / HARI
                </span>
              </div>
              <div className="absolute bottom-4 left-4 text-white flex items-center gap-2">
                <Car className="w-5 h-5 text-[#fece64]" />
                <span className="font-bold text-sm tracking-wide">Rental Mobil & Driver</span>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="text-xl font-bold text-[#071523] group-hover:text-[#006765] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                  Sewa Mobil Lombok
                </h3>
                <p className="text-sm text-[#5c6060] mt-2 leading-relaxed">
                  Armada bersih dan terawat dengan driver profesional dan ramah. Siap mengantar Anda menjelajahi setiap sudut pulau Lombok.
                </p>
              </div>

              <div className="pt-2 border-t border-[#f0ede6] flex items-center justify-between text-sm font-bold text-[#006765]">
                <span>Lihat Pilihan Mobil</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DESTINASI FAVORIT QUICK HIGHLIGHT */}
      <section className="bg-[#071523] text-white py-16 px-4 sm:px-6 lg:px-8 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#3cd5d1] block mb-2">
                EXPLORE SURGA TROPIS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-['Plus_Jakarta_Sans',sans-serif]">
                Destinasi Ikonik Lombok
              </h2>
            </div>
            <button
              onClick={() => onSelectTab('destinations')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#3cd5d1] hover:text-white transition-colors"
            >
              <span>Pelajari Semua Panduan Destinasi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              onClick={() => onSelectTab('destinations')}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBr1UjAU7tZveM3LYRE1ncMZ4b4A4l0reySdlrFBCJ1ecbLKgTyJt1hCTFKsDlaviRL8LywGk2IlnMtbfwuqGquUGTYLbawJAuUlxXA0tZ060LpfwhW9FYr5FDQQi3JzSFACgmucoRvtiNaYda9LqV4C_7QjcSMJHBN7Y6sLejIeKCsIo5DVBbaA4Xha0jdEtg6R8oSk0tvxE6SmLaBSrEPMI59NEPwDmQE49byTDBGpas2cWJ-PY6V"
                alt="Gili Trawangan"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 space-y-1">
                <span className="text-xs font-bold text-[#3cd5d1] uppercase">ISLAND ESCAPE</span>
                <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  Gili Trawangan
                </h3>
                <p className="text-xs text-[#a0afbf] line-clamp-2">
                  Bebas polusi kendaraan, berenang dengan penyu, dan sunset pantai spektakuler.
                </p>
              </div>
            </div>

            <div
              onClick={() => onSelectTab('destinations')}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1q5Sg8Me88p0rxDlQ_MY3bv2yBXgikUFizYM220LEwQZy6ooLaQXjcIP4uwt5jp2xSLlhzOECAe3ISki1YX4J2z7Y8cKlAHWSYn2XAYoyZk-9-kp5L06jKkCfKnsAwECT7D9vCY7JlTUNnoJjFzvpQD065c3GiCvyDP3mjIpehtnphWpHbiq87POfL3Vbu3MH69H7BrnQeiws7ujNSSZ3Yl7bvnbknq5AIc5Cpef6vldzS2ar_e5i"
                alt="Bukit Merese"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 space-y-1">
                <span className="text-xs font-bold text-[#fece64] uppercase">ROMANTIC SUNSET</span>
                <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  Bukit Merese & Tanjung Aan
                </h3>
                <p className="text-xs text-[#a0afbf] line-clamp-2">
                  Tebing hijau dengan pemandangan 360 derajat Samudra Hindia dan pasir merica.
                </p>
              </div>
            </div>

            <div
              onClick={() => onSelectTab('destinations')}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg sm:col-span-2 lg:col-span-1"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwjeU5NFolErtOMQNzie5mTyKzd7AZmo2kcR7V6-YfHy7KpimlXWizFLiFf8f0UrvKtM_h4XjJBxJGghV3ZaGev8UjlIZ0hCE-JYd4f_BTTlNRp4i1kv_lOyZ7GvMbooB8-KFTDt0K8ms1xhSVsveI4BkJhWBL5ucxhjB3qAua0h3ZfSLF-bv5JG6gU9VmaV6UnYSHFNVOPRHq7IB6J0FZ4Y84RlC_CReWA341nuRGfzUYFS556ZJa"
                alt="Air Terjun Sendang Gile"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 space-y-1">
                <span className="text-xs font-bold text-[#3cd5d1] uppercase">NATURE & TREKKING</span>
                <h3 className="text-xl font-bold text-white font-['Plus_Jakarta_Sans',sans-serif]">
                  Air Terjun Sendang Gile & Tiu Kelep
                </h3>
                <p className="text-xs text-[#a0afbf] line-clamp-2">
                  Gemericik air jernih dari mata air Gunung Rinjani di tengah hutan tropis rindang.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRUST FACTORS (KENAPA KAMI?) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#006765] bg-[#006765]/10 px-3.5 py-1.5 rounded-full inline-block">
            KEUNGGULAN KAMI
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Mengapa Memilih Lombok Advisor?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#071523]">Driver Lokal Berpengalaman</h4>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Driver kami bukan sekadar supir, tetapi juga tour guide yang ramah dan paham spot foto terbaik.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#071523]">Harga Transparan</h4>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Semua biaya tercantum jelas tanpa ada biaya tersembunyi. DP ringan dan pelunasan saat tiba di Lombok.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <Car className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#071523]">Armada Bersih & Nyaman</h4>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Unit mobil selalu diservis berkala, wangi, ber-AC dingin, dan nyaman untuk perjalanan jauh.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#006765]/10 text-[#006765] flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#071523]">Itinerary Fleksibel</h4>
            <p className="text-sm text-[#5c6060] leading-relaxed">
              Bebas menyesuaikan jadwal penjemputan, durasi di tempat wisata, dan rute kuliner lokal favorit Anda.
            </p>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f0ede6] p-8 sm:p-12 rounded-3xl border border-[#e4dfd5] space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold text-[#006765] uppercase tracking-wider">
              ULASAN PELANGGAN
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
              Cerita Bahagia dari Wisatawan Kami
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-[#e4dfd5] shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex text-[#fece64]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#444848] italic leading-relaxed">
                    "{t.comment}"
                  </p>
                </div>
                <div className="pt-3 border-t border-[#f0ede6]">
                  <h4 className="font-bold text-sm text-[#071523]">{t.name}</h4>
                  <span className="text-xs text-[#747878]">{t.from} • {t.package}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WILAYAH LAYANAN LOKAL (LOCAL SEO COVERAGE & GOOGLE MAPS) */}
      <LocalAreaCoverage />

      {/* 7. LOCAL SEO AUDIT & RANKING BANNER */}
      {onOpenLocalSeoGuide && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#e6f4f3] p-5 sm:p-6 rounded-3xl border border-[#b2dfdb] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#006765] text-white flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#071523]">
                  Optimasi SEO Lokal & Google Maps Aktif
                </h4>
                <p className="text-xs text-[#0a4846]">
                  Struktur Schema JSON-LD, Geo Meta Tags, dan Kata Kunci Lokal telah dikonfigurasi untuk pencarian Google Page 1.
                </p>
              </div>
            </div>
            <button
              onClick={onOpenLocalSeoGuide}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#006765] text-white hover:bg-[#085553] transition-colors shrink-0 shadow-sm"
            >
              Lihat Checklist SEO Lokal
            </button>
          </div>
        </section>
      )}

      {/* 8. FAQ SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-[#006765] uppercase tracking-wider">
            PERTANYAAN UMUM
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
            Sering Ditanyakan (FAQ)
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-[#e4dfd5] overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-base text-[#071523] hover:text-[#006765] transition-colors"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#006765] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#747878] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-[#5c6060] leading-relaxed border-t border-[#f0ede6] pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. BOTTOM CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#006765] to-[#071523] text-white p-8 sm:p-14 rounded-3xl shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-2xl sm:text-4xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
              Rencanakan Liburan Impian Anda di Lombok Sekarang
            </h2>
            <p className="text-[#d8f3f2] text-sm sm:text-base leading-relaxed">
              Hubungi kami untuk konsultasi gratis, penawaran harga spesial, atau rancang itinerary khusus sesuai budget Anda.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
            <button
              onClick={onOpenCustomBuilder}
              className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-sm bg-white text-[#006765] hover:bg-[#f0ede6] shadow-lg transition-all"
            >
              ✨ Rancang Custom Itinerary
            </button>
            <a
              href={WHATSAPP_DEFAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-sm bg-[#25D366] text-white hover:bg-[#20ba59] shadow-lg transition-all flex items-center justify-center gap-2"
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
