import React from 'react';
import { MapPin, Navigation, CheckCircle2, Plane, Ship, Building2, Palmtree, Mountain, ShieldCheck, Star } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/mockData';

export const LocalAreaCoverage: React.FC = () => {
  const areas = [
    {
      name: 'Bandara Internasional Lombok (BIL / LOP)',
      category: 'Airport Transfer 24 Jam',
      icon: <Plane className="w-5 h-5 text-[#006765]" />,
      desc: 'Layanan antar jemput tepat waktu saat penerbangan tiba di Praya, Lombok Tengah. Driver standby dengan nameboard.',
      points: ['Gratis Antar Jemput Tour', 'Standby 24 Jam', 'Flight Tracking']
    },
    {
      name: 'Senggigi & Lombok Barat',
      category: 'Resort & Beach Area',
      icon: <Palmtree className="w-5 h-5 text-[#006765]" />,
      desc: 'Area hotel tepi pantai, villa romantis, Pantai Senggigi, Batu Layar, Malimbu, dan Pelabuhan Lembar.',
      points: ['Penjemputan Seluruh Hotel', 'Rute Sunset Senggigi', 'Dekat Kantor Kami']
    },
    {
      name: 'Kuta Mandalika & Lombok Tengah',
      category: 'Kawasan Ekonomi Khusus & Pantai',
      icon: <Building2 className="w-5 h-5 text-[#006765]" />,
      desc: 'Sirkuit Mandalika, Pantai Tanjung Aan, Bukit Merese, Pantai Selong Belanak, dan Desa Adat Sade.',
      points: ['Akses Dekat Bandara', 'Spot Sunset Terbaik', 'Wisata Pantai Merica']
    },
    {
      name: 'Pelabuhan Bangsal & Teluk Nare (Lombok Utara)',
      category: 'Gerbang Wisata 3 Gili',
      icon: <Ship className="w-5 h-5 text-[#006765]" />,
      desc: 'Pusat penyeberangan private speedboat dan fastboat menuju Gili Trawangan, Gili Meno, dan Gili Air.',
      points: ['Private Speedboat Standby', 'Titik Temu Mudah', 'Parkir Mobil Aman']
    },
    {
      name: 'Kota Mataram & Cakranegara',
      category: 'Pusat Bisnis & Wisata Kuliner',
      icon: <Navigation className="w-5 h-5 text-[#006765]" />,
      desc: 'Pusat belanja mutiara Lombok, souvenir tenun Sasak, kuliner Ayam Taliwang, dan hotel dinas/kantor.',
      points: ['Antar Jemput Hotel Kota', 'Wisata Belanja Oleh-Oleh', 'Rental Mobil Dinas']
    },
    {
      name: 'Sembalun, Senaru & Lombok Timur',
      category: 'Wisata Alam & Kaki Rinjani',
      icon: <Mountain className="w-5 h-5 text-[#006765]" />,
      desc: 'Air Terjun Sendang Gile & Tiu Kelep, Bukit Selong, perkebunan stroberi Sembalun, dan Pantai Pink (Tanjung Luar).',
      points: ['Driver Paham Medan Bukit', 'Armada Prima & Bertenaga', 'Pemandangan Spektakuler']
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Title & Local SEO Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#006765]/10 border border-[#006765]/20 text-xs font-bold text-[#006765] uppercase tracking-wider">
          <MapPin className="w-4 h-4" />
          <span>Area Jangkauan Layanan Lokal</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071523] font-['Plus_Jakarta_Sans',sans-serif]">
          Wilayah Layanan Tour & Rental Mobil di Lombok
        </h2>
        <p className="text-base text-[#5c6060]">
          Lombok Advisor melayani penjemputan dan pengantaran di seluruh destinasi utama, bandara, pelabuhan, dan hotel di Pulau Lombok tanpa ribet.
        </p>
      </div>

      {/* Grid of Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {areas.map((area, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-3xl border border-[#e4dfd5] shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#006765]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {area.icon}
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#f8f6f0] text-[#747878] border border-[#ded8cb]">
                  {area.category}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#071523] font-['Plus_Jakarta_Sans',sans-serif] group-hover:text-[#006765] transition-colors">
                  {area.name}
                </h3>
                <p className="text-sm text-[#5c6060] mt-1.5 leading-relaxed">
                  {area.desc}
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[#f0ede6]">
              {area.points.map((pt, i) => (
                <div key={i} className="flex items-center gap-2 text-xs font-medium text-[#444848]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#006765] shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Google Local Business Card & Direct Directions */}
      <div className="bg-[#071523] text-white rounded-3xl p-8 sm:p-10 border border-[#13283f] shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fece64]/20 border border-[#fece64]/30 text-xs font-bold text-[#fece64]">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>Terdaftar Resmi di Google Maps & Google Bisnisku (GBP)</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold font-['Plus_Jakarta_Sans',sans-serif]">
            Kantor Pusat & Garasi Lombok Advisor
          </h3>

          <p className="text-sm sm:text-base text-[#a0afbf] leading-relaxed">
            📍 <strong>Alamat:</strong> Jl. Raya Senggigi, Batu Layar, Kabupaten Lombok Barat, Nusa Tenggara Barat 83355, Indonesia.
            <br />
            🕒 <strong>Jam Operasional:</strong> Buka 24 Jam (Senin - Minggu)
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-medium text-[#3cd5d1]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> Izin Usaha Pariwisata Resmi (NIB)
            </span>
            <span>•</span>
            <span>500+ Review Bintang 5 di Google</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
          <a
            href="https://maps.google.com/?q=Lombok+Advisor+Senggigi+Lombok+Barat"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl font-bold text-sm bg-[#fece64] hover:bg-[#e4b550] text-[#071523] shadow-lg flex items-center justify-center gap-2 transition-all"
          >
            <Navigation className="w-4 h-4" />
            <span>Petunjuk Arah Google Maps</span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20LombokAdvisor%2C%20saya%20ingin%20jadwal%20penjemputan%20di%20Lombok.`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl font-bold text-sm bg-[#006765] hover:bg-[#085553] text-white shadow-lg flex items-center justify-center gap-2 transition-all"
          >
            <MapPin className="w-4 h-4" />
            <span>Atur Lokasi Penjemputan via WA</span>
          </a>
        </div>
      </div>
    </section>
  );
};
