import { Destination, HoneymoonPackage, RentalCar, TourPackage } from '../types';

export const WHATSAPP_NUMBER = '6287766116599';
export const WHATSAPP_DEFAULT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Halo%20LombokAdvisor%2C%20saya%20ingin%20konsultasi%20paket%20wisata%20atau%20sewa%20mobil%20di%20Lombok.`;

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'gili-trawangan-explorer',
    title: 'Gili Trawangan Explorer',
    durationLabel: '1 Hari',
    durationDays: 1,
    durationCategory: 'one-day',
    priceStartingFrom: 500000,
    priceDisplay: 'MULAI RP 500K',
    tagCategory: 'One Day Tour',
    type: 'general',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0cuuk8bwVQmC6OQNaMruejCzAvGSC0pTUOpimZ11Eu-tLjuh_iKv0d889efWFbKIVrPT6eRKISMGiGaV_eOrk-WCZbl5Lzjo9J0pJoiiZnN0-S1BdRgwLQEdyQEDtlhzteKYVgEIZFo_gg8IBOZgvO1kZyJ7ik4bnO7O1a0IVF2qzFcTMufALyc6nIGdm57rie-JpAEylO7zJr8rAirTIKLJk5iXf298JY8WVvS_M1xeFfFk6pqjn',
    imageAlt: 'Pristine beach in Gili Trawangan with clear turquoise water and small traditional boat',
    shortDescription: 'Jelajahi keindahan bawah laut Gili Trawangan dengan aktivitas snorkeling dan bersantai di pantai berpasir putih.',
    fullDescription: 'Paket one day tour terfavorit untuk menjelajahi keindahan 3 Gili (Gili Air, Gili Meno, Gili Trawangan). Anda akan diajak snorkeling berenang bersama penyu liar, melihat patung bawah laut Nest karya Jason deCaires Taylor di Gili Meno, serta menikmati santap siang tepi pantai di Gili Trawangan.',
    highlights: [
      'Snorkeling di 3 spot utama (Turtle Point, Underwater Statues, Fish Garden)',
      'Keliling Gili Trawangan dengan sepeda atau santai di beach club',
      'Private glass-bottom boat & perlengkapan snorkeling lengkap',
      'Pemandu lokal profesional & dokumentasi underwater GoPro'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Full Day 3 Gili Snorkeling & Island Hopping',
        activities: [
          '08:00 - Penjemputan di hotel (Mataram / Senggigi) menuju Pelabuhan Teluk Nare',
          '09:00 - Boarding private glass bottom boat menuju spot snorkeling Gili Meno (Underwater Statues & Coral Garden)',
          '10:30 - Snorkeling di Turtle Point Gili Trawangan melihat penyu laut di habitat alami',
          '12:30 - Mendarat di Gili Trawangan, makan siang di restoran pinggir pantai',
          '14:00 - Waktu santai: bersepeda keliling pulau, foto di ayunan pantai, atau nongkrong di beach club',
          '16:30 - Kembali ke Lombok via Teluk Nare dan drop off ke hotel / airport'
        ]
      }
    ],
    included: [
      'Transportasi AC private antar-jemput hotel',
      'Private Glass Bottom Boat ke 3 Gili',
      'Peralatan snorkeling (masker, snorkel, life jacket, fin)',
      'Dokumentasi underwater GoPro',
      'Tiket masuk objek wisata & retribusi pelabuhan',
      'Air mineral selama trip'
    ],
    excluded: [
      'Tiket pesawat ke/dari Lombok',
      'Makan siang pribadi',
      'Sewa sepeda / Cidomo di Gili Trawangan',
      'Pengeluaran pribadi & tips driver/boatman'
    ]
  },
  {
    id: 'romantic-short-escape',
    title: 'Romantic Short Escape',
    durationLabel: '2 Hari 1 Malam',
    durationDays: 2,
    durationCategory: '2d1n',
    priceStartingFrom: 1200000,
    priceDisplay: 'MULAI RP 1.2M',
    tagCategory: 'Honeymoon',
    type: 'honeymoon',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1q5Sg8Me88p0rxDlQ_MY3bv2yBXgikUFizYM220LEwQZy6ooLaQXjcIP4uwt5jp2xSLlhzOECAe3ISki1YX4J2z7Y8cKlAHWSYn2XAYoyZk-9-kp5L06jKkCfKnsAwECT7D9vCY7JlTUNnoJjFzvpQD065c3GiCvyDP3mjIpehtnphWpHbiq87POfL3Vbu3MH69H7BrnQeiws7ujNSSZ3Yl7bvnbknq5AIc5Cpef6vldzS2ar_e5i',
    imageAlt: 'Couple enjoying sunset view over coastal cliff in Lombok',
    shortDescription: 'Paket liburan singkat romantis ke pantai selatan Lombok, menikmati sunset dan makan malam di pinggir pantai.',
    fullDescription: 'Dirancang spesial untuk pasangan yang ingin melepaskan penat dalam liburan akhir pekan romantis di Lombok. Menyusuri pantai berpasir merica di Kuta Mandalika, menikmati sunset magis di Bukit Merese, dan santap malam candlelight dinner tepi laut yang intim.',
    highlights: [
      'Romantic Candlelight Beachfront Dinner',
      'Golden sunset viewing di Bukit Merese & Tanjung Aan',
      'Kunjungan ke Desa Adat Sasak Sade / Ende',
      'Akomodasi resort bintang pilihan bernuansa tropis'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Sasak Culture & South Coast Romantic Sunset',
        activities: [
          'Jemput di Bandara Internasional Lombok (BIL)',
          'Mengunjungi Desa Adat Sade/Ende mengenal tenun khas Lombok',
          'Eksplorasi Pantai Kuta Mandalika & Sirkuit Mandalika',
          'Menikmati keindahan Tanjung Aan & Sunset di Bukit Merese',
          'Romantic Candlelight Dinner di resto tepi pantai Kuta',
          'Check-in hotel resort dan istirahat'
        ]
      },
      {
        day: 2,
        title: 'City Tour, Pusat Oleh-oleh & Drop Off',
        activities: [
          'Sarapan pagi di resort',
          'Shopping oleh-oleh khas Lombok (Mutiara, Kaos Lombok, Madu & Camilan Sasak)',
          'Wisata sejarah Desa Sukarara (pusat kerajinan tenun songket)',
          'Pengantaran kembali ke Bandara Internasional Lombok'
        ]
      }
    ],
    included: [
      'Akomodasi 1 malam di hotel / resort pilihan + breakfast',
      'Private transport full AC + driver ramah',
      '1x Romantic Candlelight Dinner untuk 2 orang',
      'Semua tiket masuk destinasi wisata & donasi desa adat',
      'Air mineral & welcome snack'
    ],
    excluded: [
      'Tiket pesawat PP',
      'Pengeluaran pribadi (laundry, minibar, spa)',
      'Tipping driver'
    ]
  },
  {
    id: 'lombok-classic-highlights',
    title: 'Lombok Classic Highlights',
    durationLabel: '3 Hari 2 Malam',
    durationDays: 3,
    durationCategory: '3d2n',
    priceStartingFrom: 1800000,
    priceDisplay: 'MULAI RP 1.8M',
    tagCategory: 'Family',
    type: 'family',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqPWibTI1duU-EpY2E8o_1vNvnZlvbQUqol-StGX4BkQkV9qgdkN0m_N_uCu23Q9e7CGAiNIGNgJsjMtipyn70ExNEDWfyYCZ3MqDK__1mdCNaswSCE0gnWbMqE2_xVuMj77p8KdVtkkgO5AtqcEgAhB7o-oUtMuU7OpjZLxjKMjqNQS-aLiRJAvNaBUO0VilvIcfYRLNPbmgbrSJg-JRBVhFiQ0vP_IJpv48ODZslnSdXzFHyMRsN',
    imageAlt: 'Wide landscape of green rolling hills in Lombok leading down to beach',
    shortDescription: 'Kombinasi sempurna antara wisata budaya, air terjun, dan pantai-pantai ikonik di pesisir selatan Lombok.',
    fullDescription: 'Paket liburan keluarga dan rombongan terpopuler dengan durasi 3 hari 2 malam. Menyajikan kombinasi terlengkap: Gili Trawangan island trip, pesona air terjun Benang Stokel & Kelambu yang asri, serta eksotisme budaya Sasak dan pantai selatan Mandalika.',
    highlights: [
      'Gili Trawangan Island Hopping & Snorkeling',
      'Eksplorasi Air Terjun Benang Stokel & Kelambu yang segar',
      'Pantai Kuta Mandalika, Bukit Merese, & Desa Sade',
      'Fleksibel untuk keluarga dengan anak-anak dan lansia'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Sasak Traditional Tour & Pantai Selatan',
        activities: [
          'Penjemputan di Bandara / Hotel',
          'Desa Tenun Sukarara & Desa Adat Sade',
          'Makan siang lokal (Ayam Taliwang)',
          'Pantai Kuta Mandalika & Bukit Seger (view Sirkuit)',
          'Sunset di Bukit Merese, check-in hotel'
        ]
      },
      {
        day: 2,
        title: 'Exotic Gili Trawangan Day Trip',
        activities: [
          'Sarapan di hotel, berangkat ke Pelabuhan Teluk Nare',
          'Private boat ke Gili Trawangan, Gili Meno & Gili Air',
          'Snorkeling dengan penyu & patung bawah laut',
          'Makan siang di Gili Trawangan & santai keliling pulau',
          'Kembali ke Lombok sore hari, makan malam di Senggigi'
        ]
      },
      {
        day: 3,
        title: 'Air Terjun Sejuk / City Shopping & Drop Off',
        activities: [
          'Sarapan & check-out hotel',
          'Kunjungan ke Air Terjun Benang Stokel & Kelambu / Mataram City Tour',
          'Belanja oleh-oleh mutiara & kaos Lombok',
          'Transfer ke Bandara Lombok'
        ]
      }
    ],
    included: [
      'Akomodasi 2 malam di hotel pilihan + sarapan pagi',
      'Private Transport AC + Driver + BBM',
      'Private Boat ke Gili Trawangan PP',
      'Alat snorkeling & live vest',
      'Tiket masuk seluruh objek wisata & parkir',
      'Air mineral setiap hari'
    ],
    excluded: [
      'Tiket pesawat PP',
      'Makan siang & malam di luar paket',
      'Tips driver & guide'
    ]
  },
  {
    id: 'ultimate-lombok-adventure',
    title: 'Ultimate Lombok Adventure',
    durationLabel: '4 Hari 3 Malam',
    durationDays: 4,
    durationCategory: '4d3n',
    priceStartingFrom: 2500000,
    priceDisplay: 'MULAI RP 2.5M',
    tagCategory: 'Complete',
    type: 'adventure',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwjeU5NFolErtOMQNzie5mTyKzd7AZmo2kcR7V6-YfHy7KpimlXWizFLiFf8f0UrvKtM_h4XjJBxJGghV3ZaGev8UjlIZ0hCE-JYd4f_BTTlNRp4i1kv_lOyZ7GvMbooB8-KFTDt0K8ms1xhSVsveI4BkJhWBL5ucxhjB3qAua0h3ZfSLF-bv5JG6gU9VmaV6UnYSHFNVOPRHq7IB6J0FZ4Y84RlC_CReWA341nuRGfzUYFS556ZJa',
    imageAlt: 'Lush green waterfall in tropical jungle in Lombok with sun rays',
    shortDescription: 'Pengalaman komprehensif mengelilingi Lombok, dari Gili Trawangan hingga air terjun Sendang Gile dan desa tradisional.',
    fullDescription: 'Petualangan 4 hari 3 malam terlengkap untuk menjelajahi setiap sudut pulau Lombok. Menikmati eksotisme 3 Gili, keagungan Gunung Rinjani dan air terjun magis Sendang Gile & Tiu Kelep di Senaru, keindahan Bukit Selong Sembalun, dan surga pantai selatan.',
    highlights: [
      'Air Terjun Sendang Gile & Tiu Kelep di Kaki Gunung Rinjani',
      'Pemandangan alam Sembalun & Bukit Selong yang memukau',
      '3 Gili Snorkeling Experience (Trawangan, Meno, Air)',
      'Pantai Kuta Mandalika, Bukit Merese, dan Desa Adat Sasak'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Sasak Heritage & South Coast Beaches',
        activities: [
          'Penjemputan di Bandara Internasional Lombok',
          'Kunjungan ke Desa Tenun Sukarara & Desa Adat Sasak Sade',
          'Makan siang kuliner khas Lombok',
          'Eksplorasi Pantai Tanjung Aan, Bukit Merese & Pantai Kuta',
          'Check-in hotel di area Senggigi/Mataram'
        ]
      },
      {
        day: 2,
        title: 'North Lombok Nature & Sendang Gile Waterfall',
        activities: [
          'Sarapan di hotel, perjalanan menuju Lombok Utara',
          'Trekking ringan melewati hutan tropis menuju Air Terjun Sendang Gile & Tiu Kelep',
          'Makan siang di Senaru dengan view perbukitan Rinjani',
          'Singgah di Bukit Malimbu untuk sunset dan panorama 3 Gili dari kejauhan',
          'Makan malam di Mataram'
        ]
      },
      {
        day: 3,
        title: 'Gili Islands Snorkeling & Leisure',
        activities: [
          'Berangkat ke Pelabuhan Teluk Nare',
          'Private boat snorkeling ke Gili Meno (patung bawah laut) & Gili Air (ikan hias)',
          'Mendarat di Gili Trawangan untuk makan siang dan explore pulau dengan sepeda',
          'Kembali ke Lombok sore hari, menikmati sunset di pantai Senggigi'
        ]
      },
      {
        day: 4,
        title: 'Oleh-Oleh Tour & Airport Transfer',
        activities: [
          'Sarapan dan check out hotel',
          'Pusat mutiara lombok, madu sumbawa, dan souvenir khas Lombok',
          'Kuliner legendaris Nasi Balap Puyung',
          'Pengantaran kembali ke Bandara Lombok'
        ]
      }
    ],
    included: [
      'Akomodasi 3 malam di hotel berbintang + sarapan',
      'Private Transport Full AC + Driver + BBM',
      'Private Speedboat / Glassbottom boat ke Gili Islands',
      'Local guide di Air Terjun Tiu Kelep & Desa Sade',
      'Semua tiket masuk wisata, donasi, dan parkir',
      'Peralatan snorkeling & air mineral harian'
    ],
    excluded: [
      'Tiket pesawat PP ke Lombok',
      'Makan siang dan malam personal',
      'Sewa sepeda / cidomo di Gili',
      'Tips driver & guide'
    ]
  }
];

export const HONEYMOON_PACKAGES: HoneymoonPackage[] = [
  {
    id: 'honeymoon-3d2n-romantic',
    title: '3D2N Sweet Honeymoon Escape',
    durationLabel: '3 Hari 2 Malam',
    pricePerPerson: 2700000,
    priceDisplay: 'Rp2,7 Juta / Orang',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlzRJk3qUDb0mgcp4peiOeH0o23YyJlhXPT87nhvmrNS54ZtXUvPsFoSN1x4k1uLHPaK-e06YJ2kWqZyTDh9RuUQRZlnhiANF7Cv2mjdEHIZ9FJCYNfMYUOHh7aW0jT5hj3DXOHlArIgn2eYSVH-r_g_28i7ezXLFeCCK9fxdCJMZYerbbkRnGahs2-DNeEffxtKIwUVCWdIF1neL56R1fCwuujdww6mFOI2m1rRSrhzrPHQKoRycE',
    imageAlt: 'Romantic beachfront dinner setup at sunset in Lombok',
    badge: 'Paling Populer',
    description: 'Paket honeymoon romantis dengan kombinasi akomodasi villa tepi pantai, private trip berdua ke Gili Trawangan, dan makan malam romantis di bawah gemerlap bintang.',
    romanticPerks: [
      'Dekorasi Honeymoon Bed & Bath Tub dengan taburan kelopak mawar',
      '1x Romantic Candlelight Dinner di pantai dengan set menu eksklusif',
      'Private Boat ke Gili Trawangan berdua tanpa tamu lain',
      'Dokumentasi foto berdua oleh tim fotografer kami'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kedatangan, Romantic Sunset & Candlelight Dinner',
        activities: [
          'Penyambutan dengan kalungan bunga di Bandara Lombok',
          'Perjalanan menuju Kuta Mandalika & Bukit Merese menikmati golden sunset berdua',
          'Romantic Candlelight Dinner di tepi pantai dengan taburan bunga & lilin',
          'Check-in di Honeymoon Villa / Resort dengan dekorasi kamar spesial'
        ]
      },
      {
        day: 2,
        title: 'Private 3 Gili Snorkeling & Sunset Cruise',
        activities: [
          'Sarapan santai di villa',
          'Menuju pelabuhan untuk naik Private Glass Bottom Boat ke 3 Gili',
          'Snorkeling berdua di spot penyu & patung bawah laut',
          'Makan siang di beachfront resort Gili Trawangan',
          'Menikmati suasana sore dan sunset romantis di Senggigi'
        ]
      },
      {
        day: 3,
        title: 'Spa Relaksasi Pasangan & Kepulangan',
        activities: [
          'Sarapan pagi dan waktu santai di private pool villa',
          '1 Jam Couple Traditional Spa Treatment untuk menyegarkan tubuh',
          'Belanja cinderamata mutiara Lombok & kain songket',
          'Transfer ke Bandara Internasional Lombok'
        ]
      }
    ],
    hotelOptions: ['Living Asia Resort Senggigi', 'Sudamala Resort Senggigi', 'Katamaran Luxury Resort']
  },
  {
    id: 'honeymoon-4d3n-luxury',
    title: '4D3N Luxury Romance & Private Island',
    durationLabel: '4 Hari 3 Malam',
    pricePerPerson: 3800000,
    priceDisplay: 'Rp3,8 Juta / Orang',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRrQcrolUuU8gpOq-QUhBWyigqpkZL2xDYAYkR5ljojxGT2fnF1_bh63mviY5uweddBNAvSp1ZLYubbWyOYCR0h0jWA_FoHBRdtZm5rLik9ocHGONGh7r7RwcjnlKuJijiwiRRZ6XthBXwapgy5axp5HK-vsDo4ln6hG-0RVI3kb563dI7jdfmXmJ2ASV8jX-c5UTsY7vtZkPdcGUr1ZzodErvzOoLgLhwwKQY-GDXFhmtHYB2Exue',
    imageAlt: 'Sunset view over calm tropical ocean with luxury villa deck in Lombok',
    badge: 'Luxury Romance',
    description: 'Bulan madu mewah 4 hari 3 malam yang menggabungkan kemewahan resort bintang 5, menginap 1 malam di villa privat Gili Trawangan, dan sunset cruise.',
    romanticPerks: [
      '1 Malam menginap di Luxury Beachfront Villa Gili Trawangan',
      'Floating Breakfast di private pool villa',
      'Sunset Cruise eksklusif berdua di Selat Lombok',
      '2x Romantic Dinner (1x Beachfront & 1x Villa Garden)'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Welcome to Paradise & Romantic Sunset',
        activities: [
          'Penjemputan VIP di Bandara Lombok',
          'Kunjungan santai ke Desa Sasak Sade & Pantai Tanjung Aan',
          'Check-in Luxury Resort Senggigi & Room decoration',
          'Romantic Dinner di tepi pantai'
        ]
      },
      {
        day: 2,
        title: 'Island Escape ke Gili Trawangan',
        activities: [
          'Floating breakfast di kolam renang villa',
          'Private boat transfer ke Gili Trawangan',
          'Snorkeling private melihat penyu & karang biru',
          'Check-in di Private Pool Villa Gili Trawangan',
          'Sunset riding sepeda dan makan malam di resto fine dining tepi pantai'
        ]
      },
      {
        day: 3,
        title: 'Nature Romance & Air Terjun Sejuk',
        activities: [
          'Sarapan pagi menikmati suasana pagi pulau tanpa kendaraan',
          'Boat kembali ke Lombok daratan',
          'Wisata ke Air Terjun Benang Kelambu yang romantis',
          'Makan malam di atas bukit dengan pemandangan kota dan laut'
        ]
      },
      {
        day: 4,
        title: 'Souvenir Shopping & Departure',
        activities: [
          'Sarapan pagi santai & Spa treatment',
          'Belanja oleh-oleh mutiara dan songket',
          'Transfer ke Bandara Internasional Lombok'
        ]
      }
    ],
    hotelOptions: ['The Oberoi Beach Resort', 'Qunci Villas Senggigi', 'Royal Regantris Villa Gili Trawangan']
  }
];

export const RENTAL_CARS: RentalCar[] = [
  {
    id: 'avanza-veloz',
    name: 'Toyota All New Avanza / Veloz',
    category: 'MPV Nyaman',
    capacity: '5-6 Penumpang',
    transmission: 'Manual / Matic',
    pricePerDay: 350000,
    priceDisplay: 'Mulai Rp350 ribu / hari',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcVfJZUiDc_C2ollbLMTaTH3vXm_rDQmxooVpJZ_QUXA4ul1oF64OvAYrAiY2gL4CEZjMEGgfItN1f3GXaQYotYNosZuPxkwnilPjv3WrdWccRvL6LoMFzV1WAK17qc9ZKnF06F6GaTS6fk0mrruEa2QlGecmvCT8nfsO0LBogAERSRKrKQ1oOcaHdHrFJapWL90DWCeB-O14suNvHWICGAZwnILkN0A0QlIo_JFEgLb1IuunpmBY-',
    imageAlt: 'Modern SUV car parked on scenic coastal road in Lombok',
    popularFor: 'Keluarga kecil & pasangan',
    features: ['AC Double Blower', 'Audio Bluetooth & USB', 'Kabin Bersih & Wangi', 'Bagasi Luas untuk 3 Koper'],
    includes: ['Mobil Bersih & Terawat', 'Driver Lokal Berpengalaman', 'BBM (Opsional)', 'Durasi 12 Jam / Full Day']
  },
  {
    id: 'innova-reborn',
    name: 'Toyota Innova Reborn',
    category: 'Medium MPV Premium',
    capacity: '6-7 Penumpang',
    transmission: 'Automatic',
    pricePerDay: 550000,
    priceDisplay: 'Mulai Rp550 ribu / hari',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASxJWA4OtNn0_1Wt3MoLJChcU8kJ0ku2UH2_u8xjk2WQhScLwLkKjb3FO4znyk_Ve342LBYXPcGPdDMEjoy2tZXG3-O3__IMNoirzQL8I2n2NSdD-6zVFYGjO3gKu_snGqqT492PH4Xjl_zdX1z96JQ9ulea2kaufjolc2oo1WLPgH_uYNNI-OTcTWgA8tlZ6M3LmtoL1r2tdBVO6DZizFMCsyvRh02lv_Gvqo0w5NByza7wIi3aHk',
    imageAlt: 'Toyota Innova car driving along coastal road in Lombok',
    popularFor: 'Keluarga, Bisnis & Wisata Santai',
    features: ['Suspensi Sangat Nyaman', 'Captain Seat Baris Kedua', 'AC Sangat Dingin', 'Tenaga Kuat untuk Jalur Tanjakan Sembalun'],
    includes: ['Mobil + Driver Ramah', 'Bebas Rute Wisata Lombok', 'Support 24/7', 'Air Mineral di Mobil']
  },
  {
    id: 'fortuner-gr',
    name: 'Toyota Fortuner VRZ / GR Sport',
    category: 'Luxury SUV',
    capacity: '5-7 Penumpang',
    transmission: 'Automatic 4x2',
    pricePerDay: 1200000,
    priceDisplay: 'Mulai Rp1,2 juta / hari',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcVfJZUiDc_C2ollbLMTaTH3vXm_rDQmxooVpJZ_QUXA4ul1oF64OvAYrAiY2gL4CEZjMEGgfItN1f3GXaQYotYNosZuPxkwnilPjv3WrdWccRvL6LoMFzV1WAK17qc9ZKnF06F6GaTS6fk0mrruEa2QlGecmvCT8nfsO0LBogAERSRKrKQ1oOcaHdHrFJapWL90DWCeB-O14suNvHWICGAZwnILkN0A0QlIo_JFEgLb1IuunpmBY-',
    imageAlt: 'Premium SUV Fortuner parked on scenic coastal highway',
    popularFor: 'VIP Guest, Honeymoon & Event Resmi',
    features: ['Interior Kulit Mewah', 'Tampilan Gagah & Prestisius', 'Cocok untuk Semua Medan Jalan', 'Privasi & Kenyamanan Maksimal'],
    includes: ['Driver Berpakaian Rapi & Profesional', 'Jemput Bandara VIP', 'BBM Sudah Termasuk (Paket All In)']
  },
  {
    id: 'hiace-premio',
    name: 'Toyota HiAce Premio / Commuter',
    category: 'Minibus Rombongan',
    capacity: '12-14 Penumpang',
    transmission: 'Manual',
    pricePerDay: 1100000,
    priceDisplay: 'Mulai Rp1,1 juta / hari',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASxJWA4OtNn0_1Wt3MoLJChcU8kJ0ku2UH2_u8xjk2WQhScLwLkKjb3FO4znyk_Ve342LBYXPcGPdDMEjoy2tZXG3-O3__IMNoirzQL8I2n2NSdD-6zVFYGjO3gKu_snGqqT492PH4Xjl_zdX1z96JQ9ulea2kaufjolc2oo1WLPgH_uYNNI-OTcTWgA8tlZ6M3LmtoL1r2tdBVO6DZizFMCsyvRh02lv_Gvqo0w5NByza7wIi3aHk',
    imageAlt: 'Hiace touring van on scenic Lombok route',
    popularFor: 'Rombongan Kantor, Tour Grup & Keluarga Besar',
    features: ['Kabin Luas & Headroom Tinggi', 'Kursi Reclining Nyaman', 'AC Dingin Merata Tiap Baris', 'Audio Karaoke / Multimedia'],
    includes: ['Driver Berpengalaman Rombongan', 'BBM & Tol/Parkir (Paket Tour)', 'Pendampingan Itinerary']
  }
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'gili-trawangan',
    name: 'Gili Trawangan',
    tagline: 'Surga tropis tanpa kendaraan bermotor, sempurna untuk snorkeling, sunset, dan liburan santai.',
    badge: 'ISLAND ESCAPE',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBr1UjAU7tZveM3LYRE1ncMZ4b4A4l0reySdlrFBCJ1ecbLKgTyJt1hCTFKsDlaviRL8LywGk2IlnMtbfwuqGquUGTYLbawJAuUlxXA0tZ060LpfwhW9FYr5FDQQi3JzSFACgmucoRvtiNaYda9LqV4C_7QjcSMJHBN7Y6sLejIeKCsIo5DVBbaA4Xha0jdEtg6R8oSk0tvxE6SmLaBSrEPMI59NEPwDmQE49byTDBGpas2cWJ-PY6V',
    heroImageAlt: 'Drone shot of Gili Trawangan island in Lombok with crystal clear turquoise waters',
    introTitle: 'Pesona Pulau Tanpa Asap Kendaraan',
    introDescription: 'Gili Trawangan menawarkan pengalaman liburan yang unik. Di sini, Anda tidak akan menemukan kendaraan bermotor. Transportasi utama adalah sepeda, kereta kuda (cidomo), atau sekadar berjalan kaki menyusuri pantai berpasir putih.',
    introDescription2: 'Nikmati suasana santai dengan angin laut yang segar, air laut yang jernih untuk snorkeling, dan pemandangan matahari terbenam yang memukau setiap sorenya. Cocok untuk Anda yang mencari pelarian dari hiruk-pikuk kota.',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAaa5-B_5G6fWFIwM-Db6R-skPr7ICAk1dzYmtIadvGqYPgI2EBA0l4OYMPTQvmilhMdh36rf-2PEliitE0w9HCK-HNdtN-UCYO2jF_Bpr5IEdCWQ8bbvzmGl90GgG3XYBRGu4wE6r-aiVyChnthleK95fdLz-BdthHZP0uJe0JGD7uNGlun9xw7Nbhy_iXZSx2AHRm-MeMuO7MfJO3b1osO17yZHdGn5l_A8nQYiTuXAKKPZdAVjd',
    secondaryImageAlt: 'Quiet dirt path on Gili Trawangan lined with palm trees and couple riding bicycles',
    activities: [
      {
        title: 'Snorkeling with Turtles',
        icon: 'sailing',
        description: 'Jelajahi keindahan bawah laut Gili Trawangan. Berenang bersama penyu laut dan ribuan ikan tropis warna-warni di terumbu karang yang terjaga.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMHz952tPKMb2_I7_YMSWjEUQA-zD9ZsvKMmdqHRv4PreQuW7ZdJnQhDSYdvqpALV7GyIeZB1NLkNUPLxyu44MV7nDxSyILGUpQj6E2dKirRWGhiPX3LWB2h8--dpPb828gi1cs0IPhLHBgjNOHQQQ9TNY4SLtZ_TEWSrnqAmzHFbDlwcTa90wBN2jnyX90MHXy2GN8Ot7tQlAwR_5EsQmoS5PSDHI-ML_EBgQIEP1dDod937Kf6cX',
        imageAlt: 'Underwater photography person snorkeling alongside sea turtle near Gili Trawangan'
      },
      {
        title: 'Cycling Around',
        icon: 'pedal_bike',
        description: 'Kelilingi pulau dengan sepeda. Rasakan angin laut dan temukan spot-spot tersembunyi yang indah di sepanjang pesisir pantai.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAP5DoiMb0enH0ttk9C8D_foULmxnZnBWMpiQYhm4J8gv7tbZZYjiFc1OVhOASi4yVjXGV3BuP_2I7N8eCZHY5-LIN58Kj5fkE-lt8o2uFXcJ-A6hrRIt71MSqobHLION9o4JzbofhbhgUP-C5_fnHArTrRS8aPHzDU5haUKSh2BdoNqMxy8mplKbfHtnANM-dztRIEdnEc8ahhP19Dd70wGz60iSTM-ayOUqYX_bLSFSDSH9o5wmCJ',
        imageAlt: 'Person riding vintage bicycle along beach trail at sunset on Gili Trawangan'
      },
      {
        title: 'Beach Club Relaxation',
        icon: 'beach_access',
        description: 'Bersantai di beach club yang tersebar di sepanjang pantai. Nikmati minuman segar sambil menunggu pemandangan sunset yang legendaris.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLPCK3pmxfs7VLLHzenINXuYAM6jM3XTEEAaz8Gqy-d7brbdTMoXfy0-JC8WIeGamZO7AOzrC-z_Fw___0cq5I6QnCpBVn_hU-_iNWKgl5Qp6YLReu2M0czCPA7-ViFNFFOslmLb5bZPhnXgDiLqFinf58gw6ttaJk_1PW4zWNWOOSSvBa3kJb1nz4LlFIzM_9fOjf-MZnn4MFWnixPXQm4P70UhpYqg5Kb5BuLdkNhnz1Ihe3F-dR',
        imageAlt: 'Stylish beach club setup on Gili Trawangan with sunbeds and sea view'
      }
    ],
    transportInfo: {
      fromBali: 'Tersedia banyak pilihan fast boat dari pelabuhan Padangbai, Sanur, atau Serangan langsung menuju Gili Trawangan (sekitar 1.5 - 2 jam perjalanan).',
      fromLombok: 'Jika Anda sudah di Lombok, gunakan public boat atau private speed boat dari Pelabuhan Teluk Nare, Bangsal atau Senggigi (sekitar 15-25 menit).'
    },
    tips: [
      'Bawa uang tunai secukupnya meskipun banyak ATM tersedia di jalan utama',
      'Sewa sepeda untuk 24 jam agar bebas menikmati sunrise di sisi timur dan sunset di sisi barat',
      'Gunakan reef-safe sunscreen untuk melindungi terumbu karang saat snorkeling',
      'Spot sunset terbaik ada di sisi barat (Ombak Sunset & Aston Sunset Beach)'
    ]
  },
  {
    id: 'pantai-pink',
    name: 'Pantai Pink & Secret Gili',
    tagline: 'Keajaiban pasir merah muda alami dan keheningan pulau tak berpenghuni di Lombok Timur.',
    badge: 'HIDDEN GEM',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqPWibTI1duU-EpY2E8o_1vNvnZlvbQUqol-StGX4BkQkV9qgdkN0m_N_uCu23Q9e7CGAiNIGNgJsjMtipyn70ExNEDWfyYCZ3MqDK__1mdCNaswSCE0gnWbMqE2_xVuMj77p8KdVtkkgO5AtqcEgAhB7o-oUtMuU7OpjZLxjKMjqNQS-aLiRJAvNaBUO0VilvIcfYRLNPbmgbrSJg-JRBVhFiQ0vP_IJpv48ODZslnSdXzFHyMRsN',
    heroImageAlt: 'Pink Beach Lombok coastal views',
    introTitle: 'Keindahan Eksotis Pasir Merona Merah Muda',
    introDescription: 'Pantai Tangsi atau lebih dikenal sebagai Pantai Pink memiliki warna pasir unik yang dihasilkan dari pecahan karang merah mikroskopis yang bercampur dengan pasir putih lembut.',
    introDescription2: 'Disertai dengan eksplorasi pulau-pulau rahasia seperti Gili Pasir yang hanya muncul saat air surut, Gili Petelu dengan taman karang penuh bintang laut, dan Gili Gambir yang masih sangat alami.',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0cuuk8bwVQmC6OQNaMruejCzAvGSC0pTUOpimZ11Eu-tLjuh_iKv0d889efWFbKIVrPT6eRKISMGiGaV_eOrk-WCZbl5Lzjo9J0pJoiiZnN0-S1BdRgwLQEdyQEDtlhzteKYVgEIZFo_gg8IBOZgvO1kZyJ7ik4bnO7O1a0IVF2qzFcTMufALyc6nIGdm57rie-JpAEylO7zJr8rAirTIKLJk5iXf298JY8WVvS_M1xeFfFk6pqjn',
    secondaryImageAlt: 'Boat at Pink beach Lombok',
    activities: [
      {
        title: 'Island Hopping Gili Pasir',
        icon: 'water',
        description: 'Mendarat di gundukan pasir putih yang muncul di tengah laut lepas, spot foto spektakuler dengan latar bukit hijau.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0cuuk8bwVQmC6OQNaMruejCzAvGSC0pTUOpimZ11Eu-tLjuh_iKv0d889efWFbKIVrPT6eRKISMGiGaV_eOrk-WCZbl5Lzjo9J0pJoiiZnN0-S1BdRgwLQEdyQEDtlhzteKYVgEIZFo_gg8IBOZgvO1kZyJ7ik4bnO7O1a0IVF2qzFcTMufALyc6nIGdm57rie-JpAEylO7zJr8rAirTIKLJk5iXf298JY8WVvS_M1xeFfFk6pqjn',
        imageAlt: 'Gili Pasir sandbank'
      },
      {
        title: 'Snorkeling Gili Petelu',
        icon: 'sailing',
        description: 'Melihat terumbu karang warna-warni dan bintang laut biru (blue sea star) di perairan yang sangat tenang.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMHz952tPKMb2_I7_YMSWjEUQA-zD9ZsvKMmdqHRv4PreQuW7ZdJnQhDSYdvqpALV7GyIeZB1NLkNUPLxyu44MV7nDxSyILGUpQj6E2dKirRWGhiPX3LWB2h8--dpPb828gi1cs0IPhLHBgjNOHQQQ9TNY4SLtZ_TEWSrnqAmzHFbDlwcTa90wBN2jnyX90MHXy2GN8Ot7tQlAwR_5EsQmoS5PSDHI-ML_EBgQIEP1dDod937Kf6cX',
        imageAlt: 'Snorkeling at Gili Petelu'
      },
      {
        title: 'Bukit Tangsi Viewpoint',
        icon: 'landscape',
        description: 'Mendaki bukit kecil di tepi Pantai Pink untuk melihat lekukan teluk dan gradasi warna laut toska yang menakjubkan.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqPWibTI1duU-EpY2E8o_1vNvnZlvbQUqol-StGX4BkQkV9qgdkN0m_N_uCu23Q9e7CGAiNIGNgJsjMtipyn70ExNEDWfyYCZ3MqDK__1mdCNaswSCE0gnWbMqE2_xVuMj77p8KdVtkkgO5AtqcEgAhB7o-oUtMuU7OpjZLxjKMjqNQS-aLiRJAvNaBUO0VilvIcfYRLNPbmgbrSJg-JRBVhFiQ0vP_IJpv48ODZslnSdXzFHyMRsN',
        imageAlt: 'Bukit Tangsi overlooking pink beach'
      }
    ],
    transportInfo: {
      fromBali: 'Paling nyaman terbang ke Bandara Internasional Lombok (BIL), lalu perjalanan darat ke Pelabuhan Tanjung Luar.',
      fromLombok: 'Dari Mataram / Kuta Lombok sekitar 1.5 - 2 jam perjalanan mobil menuju Pelabuhan Tanjung Luar, kemudian naik private boat 25 menit.'
    },
    tips: [
      'Waktu terbaik melihat warna pink adalah saat pagi hingga siang hari (09:00 - 14:00) saat matahari bersinar terik',
      'Disarankan menggunakan perahu sewa privat agar waktu di pulau tidak terburu-buru',
      'Bawa kamera waterproof atau action cam untuk merekam bintang laut di Gili Petelu'
    ]
  },
  {
    id: 'kuta-mandalika',
    name: 'Kuta Mandalika & Bukit Merese',
    tagline: 'Pantai berpasir merica, tebing dramatis, dan panorama sirkuit balap kelas dunia.',
    badge: 'ICONIC SOUTH',
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmxyS4g_sZKH6JlZ_n3ayWWUGkKp53XMn-ExRPkf-Ypy2ogrN8_5kETkrOW80XiPfCraVgotS2SxGUr-oS1o5si1q3_KdVEQDvOGPJL8Iyt6hk1a5XaI9MwWVIuvb-MgaLgzJxATnHk1FhuDK7WxIUArqYQKRgxCFi2d-Po10j8OQBlZQNEqyujHozsqLbQMbJE72wvM_O8u5Sx6W4si-TXod8d21IB6scIZyIQOTD5bCllRBstg43',
    heroImageAlt: 'Scenic beach in Kuta Lombok with pristine sand and clear water',
    introTitle: 'Ikon Wisata Bahari & Pemandangan Sunset Spektakuler',
    introDescription: 'Kawasan Mandalika di pesisir selatan Lombok terkenal dengan bentangan pantainya yang masih sangat asri dengan tekstur butiran pasir seperti butiran merica. Di sekitarnya terdapat deretan bukit savana hijau yang menghadap langsung ke Samudra Hindia.',
    introDescription2: 'Bukit Merese dan Pantai Tanjung Aan adalah spot favorit para wisatawan untuk menikmati detik-detik matahari terbenam paling memukau di Indonesia.',
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1q5Sg8Me88p0rxDlQ_MY3bv2yBXgikUFizYM220LEwQZy6ooLaQXjcIP4uwt5jp2xSLlhzOECAe3ISki1YX4J2z7Y8cKlAHWSYn2XAYoyZk-9-kp5L06jKkCfKnsAwECT7D9vCY7JlTUNnoJjFzvpQD065c3GiCvyDP3mjIpehtnphWpHbiq87POfL3Vbu3MH69H7BrnQeiws7ujNSSZ3Yl7bvnbknq5AIc5Cpef6vldzS2ar_e5i',
    secondaryImageAlt: 'Couple enjoying sunset at Bukit Merese Lombok',
    activities: [
      {
        title: 'Sunset Hunt di Bukit Merese',
        icon: 'wb_twilight',
        description: 'Trekking santai 10 menit ke puncak bukit untuk melihat panorama 360 derajat teluk Tanjung Aan dan Samudra Hindia.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1q5Sg8Me88p0rxDlQ_MY3bv2yBXgikUFizYM220LEwQZy6ooLaQXjcIP4uwt5jp2xSLlhzOECAe3ISki1YX4J2z7Y8cKlAHWSYn2XAYoyZk-9-kp5L06jKkCfKnsAwECT7D9vCY7JlTUNnoJjFzvpQD065c3GiCvyDP3mjIpehtnphWpHbiq87POfL3Vbu3MH69H7BrnQeiws7ujNSSZ3Yl7bvnbknq5AIc5Cpef6vldzS2ar_e5i',
        imageAlt: 'Bukit Merese sunset'
      },
      {
        title: 'Santai di Pantai Tanjung Aan',
        icon: 'beach_access',
        description: 'Berenang di air laut yang tenang terlindung teluk, bermain ayunan di pantai, atau menikmati kelapa muda segar.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmxyS4g_sZKH6JlZ_n3ayWWUGkKp53XMn-ExRPkf-Ypy2ogrN8_5kETkrOW80XiPfCraVgotS2SxGUr-oS1o5si1q3_KdVEQDvOGPJL8Iyt6hk1a5XaI9MwWVIuvb-MgaLgzJxATnHk1FhuDK7WxIUArqYQKRgxCFi2d-Po10j8OQBlZQNEqyujHozsqLbQMbJE72wvM_O8u5Sx6W4si-TXod8d21IB6scIZyIQOTD5bCllRBstg43',
        imageAlt: 'Tanjung Aan Beach'
      },
      {
        title: 'Wisata Budaya Desa Sade',
        icon: 'account_balance',
        description: 'Melihat rumah tradisional suku Sasak beratap alang-alang, menyaksikan demonstrasi menenun kain songket asli.',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAaa5-B_5G6fWFIwM-Db6R-skPr7ICAk1dzYmtIadvGqYPgI2EBA0l4OYMPTQvmilhMdh36rf-2PEliitE0w9HCK-HNdtN-UCYO2jF_Bpr5IEdCWQ8bbvzmGl90GgG3XYBRGu4wE6r-aiVyChnthleK95fdLz-BdthHZP0uJe0JGD7uNGlun9xw7Nbhy_iXZSx2AHRm-MeMuO7MfJO3b1osO17yZHdGn5l_A8nQYiTuXAKKPZdAVjd',
        imageAlt: 'Desa Sade Lombok'
      }
    ],
    transportInfo: {
      fromBali: 'Penerbangan 30 menit ke Bandara Internasional Lombok (BIL), Mandalika hanya berjarak 20 menit dari bandara.',
      fromLombok: 'Akses jalan by-pass mulus berstandar internasional dari Bandara Lombok atau 1 jam perjalanan dari Kota Mataram.'
    },
    tips: [
      'Gunakan sandal atau sepatu yang nyaman untuk berjalan di Bukit Merese',
      'Kunjungi Desa Sade dalam perjalanan dari atau menuju bandara karena searah',
      'Bawa uang tunai untuk membeli souvenir tenun langsung dari pengrajin Sasak'
    ]
  }
];

export const TESTIMONIALS = [
  {
    name: 'Dimas & Anisa',
    from: 'Jakarta',
    package: 'Paket Honeymoon 3D2N',
    rating: 5,
    comment: 'Pelayanan Mas Driver dan tim Lombok Advisor bener-bener luar biasa. Candlelight dinner di Kuta sangat romantis, villa-nya bersih banget. Recommended!',
    date: 'Januari 2026'
  },
  {
    name: 'Keluarga Budi Santoso',
    from: 'Surabaya',
    package: 'Sewa Mobil Innova & Tour 4D3N',
    rating: 5,
    comment: 'Sangat puas sewa mobil 4 hari dengan driver Pak Wayan. Mobil bersih wangi, paham spot foto tersembunyi, anak-anak dan orang tua sangat nyaman.',
    date: 'Februari 2026'
  },
  {
    name: 'Sarah & Friends',
    from: 'Bandung',
    package: 'Gili Trawangan Explorer',
    rating: 5,
    comment: 'Trip snorkeling 3 Gili the best! Guide-nya ramah, dibantu foto-foto pakai GoPro sampai dapet video bareng penyu. Terima kasih Lombok Advisor!',
    date: 'Februari 2026'
  }
];

export const FAQS = [
  {
    question: 'Apakah paket wisata bisa di-custom sesuai keinginan kami?',
    answer: 'Tentu saja! Semua paket wisata dan honeymoon kami bersifat fleksibel (Private Trip). Anda dapat menyesuaikan destinasi, durasi trip, tipe hotel, maupun jadwal penjemputan sesuai kebutuhan.'
  },
  {
    question: 'Apakah sewa mobil sudah termasuk driver dan BBM?',
    answer: 'Kami menyediakan pilihan paket Sewa Mobil + Driver serta paket All-In (Mobil + Driver + BBM). Anda bebas memilih sesuai kenyamanan rencana perjalanan Anda.'
  },
  {
    question: 'Bagaimana cara melakukan pemesanan dan pembayaran?',
    answer: 'Sangat mudah! Anda cukup menghubungi kami via WhatsApp. Tim kami akan menyiapkan invoice resmi dan detail itinerary. DP ringan 30%, pelunasan dapat dilakukan saat tiba di Lombok.'
  },
  {
    question: 'Apakah trip ini privat atau digabung dengan peserta lain?',
    answer: 'Semua paket tour dan honeymoon kami adalah PRIVATE TRIP. Kendaraan dan perahu tidak akan digabung dengan orang lain sehingga liburan Anda lebih intim, nyaman, dan fleksibel.'
  }
];
