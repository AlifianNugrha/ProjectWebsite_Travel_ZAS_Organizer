export interface TourPackage {
  id: string;
  title: string;
  category: "domestik" | "internasional" | "city-tour";
  destination: string;
  duration: string;
  price: number;
  priceLabel: string;
  image: string;
  description: string;
  highlights: string[];
  itinerary: { day: string; title: string; description: string }[];
  include: string[];
  exclude: string[];
  terms: string[];
}

export const tourPackages: TourPackage[] = [
  {
    id: "city-tour-solo-2d1n",
    title: "City Tour Solo 2D1N",
    category: "city-tour",
    destination: "Solo, Jawa Tengah",
    duration: "2 Hari 1 Malam",
    price: 850000,
    priceLabel: "Rp 850.000",
    image: "dest-solo",
    description: "Jelajahi keindahan dan budaya Kota Solo, dari Keraton Kasunanan hingga kuliner legendaris.",
    highlights: ["Keraton Kasunanan", "Pasar Klewer", "Kampung Batik Laweyan", "Kuliner Khas Solo"],
    itinerary: [
      { day: "Hari 1", title: "Wisata Budaya", description: "Penjemputan di stasiun/bandara, kunjungi Keraton Kasunanan, Pasar Klewer, makan siang di Sate Buntel, sore ke Kampung Batik Laweyan, check-in hotel." },
      { day: "Hari 2", title: "Kuliner & Belanja", description: "Sarapan Nasi Liwet, kunjungi The Heritage Palace, belanja oleh-oleh di Pusat Oleh-oleh, antar ke stasiun/bandara." },
    ],
    include: ["Hotel bintang 3", "Transport AC", "Makan 3x", "Tiket masuk wisata", "Guide lokal"],
    exclude: ["Tiket pesawat/kereta", "Pengeluaran pribadi", "Tips guide"],
    terms: ["Minimal 2 peserta", "DP 50% saat booking", "Pembatalan H-7 full refund"],
  },
  {
    id: "bromo-sunrise-3d2n",
    title: "Bromo Sunrise Tour 3D2N",
    category: "domestik",
    destination: "Malang - Bromo, Jawa Timur",
    duration: "3 Hari 2 Malam",
    price: 1500000,
    priceLabel: "Rp 1.500.000",
    image: "dest-bromo",
    description: "Saksikan keindahan sunrise dari puncak Penanjakan dan jelajahi lautan pasir Bromo yang ikonik.",
    highlights: ["Sunrise Penanjakan", "Kawah Bromo", "Savana Teletubbies", "Coban Pelangi"],
    itinerary: [
      { day: "Hari 1", title: "Perjalanan ke Malang", description: "Penjemputan, perjalanan ke Malang, makan siang, explore kota Malang, check-in hotel." },
      { day: "Hari 2", title: "Bromo Sunrise", description: "Berangkat jam 2 pagi ke Penanjakan, sunrise, Kawah Bromo, Savana Teletubbies, kembali ke hotel." },
      { day: "Hari 3", title: "Coban Pelangi", description: "Check out, wisata Coban Pelangi, makan siang, perjalanan pulang." },
    ],
    include: ["Hotel 2 malam", "Jeep Bromo", "Transport AC", "Makan 5x", "Tiket wisata", "Guide"],
    exclude: ["Tiket pesawat/kereta", "Pengeluaran pribadi"],
    terms: ["Minimal 4 peserta", "DP 50%", "Bawa jaket tebal untuk sunrise"],
  },
  {
    id: "bali-paradise-4d3n",
    title: "Bali Paradise 4D3N",
    category: "domestik",
    destination: "Bali",
    duration: "4 Hari 3 Malam",
    price: 3200000,
    priceLabel: "Rp 3.200.000",
    image: "dest-bali",
    description: "Nikmati keindahan pulau Dewata dari pura ikonik, sawah terasering, hingga sunset di pantai.",
    highlights: ["Tanah Lot", "Tegallalang", "Uluwatu", "Kuta Beach", "Ubud"],
    itinerary: [
      { day: "Hari 1", title: "Arrival & South Bali", description: "Penjemputan di bandara, Pantai Kuta, check-in hotel, free time." },
      { day: "Hari 2", title: "Ubud Tour", description: "Tegallalang Rice Terrace, Monkey Forest, Ubud Market, Tegenungan Waterfall." },
      { day: "Hari 3", title: "Tanah Lot & Uluwatu", description: "Pura Tanah Lot, Garuda Wisnu Kencana, Sunset di Uluwatu, Tari Kecak." },
      { day: "Hari 4", title: "Departure", description: "Free shopping, antar ke bandara." },
    ],
    include: ["Hotel bintang 4", "Transport AC", "Makan 6x", "Tiket wisata", "Guide"],
    exclude: ["Tiket pesawat", "Pengeluaran pribadi", "Optional tour"],
    terms: ["Minimal 2 peserta", "DP 50%", "High season surcharge berlaku"],
  },
  {
    id: "raja-ampat-5d4n",
    title: "Raja Ampat Explorer 5D4N",
    category: "domestik",
    destination: "Raja Ampat, Papua Barat",
    duration: "5 Hari 4 Malam",
    price: 8500000,
    priceLabel: "Rp 8.500.000",
    image: "dest-raja-ampat",
    description: "Eksplorasi surga bawah laut terindah di dunia dengan snorkeling, island hopping, dan homestay.",
    highlights: ["Pianemo", "Wayag", "Snorkeling", "Island Hopping", "Homestay"],
    itinerary: [
      { day: "Hari 1", title: "Sorong - Waisai", description: "Tiba di Sorong, ferry ke Waisai, check-in homestay." },
      { day: "Hari 2", title: "Pianemo", description: "Island hopping ke Pianemo, snorkeling, foto dari viewpoint." },
      { day: "Hari 3", title: "Wayag", description: "Full day ke Wayag, trekking ke viewpoint, snorkeling." },
      { day: "Hari 4", title: "Arborek & Sawandarek", description: "Kunjungi desa Arborek, snorkeling di Sawandarek Jetty." },
      { day: "Hari 5", title: "Departure", description: "Kembali ke Sorong, transfer bandara." },
    ],
    include: ["Homestay 4 malam", "Speedboat", "Makan 3x/hari", "Alat snorkeling", "Pin Raja Ampat", "Guide lokal"],
    exclude: ["Tiket pesawat", "Pengeluaran pribadi", "Diving equipment"],
    terms: ["Minimal 4 peserta", "DP 50%", "Kondisi cuaca dapat mengubah jadwal"],
  },
  {
    id: "borobudur-culture-2d1n",
    title: "Borobudur Cultural Trip 2D1N",
    category: "domestik",
    destination: "Yogyakarta - Magelang",
    duration: "2 Hari 1 Malam",
    price: 1200000,
    priceLabel: "Rp 1.200.000",
    image: "dest-borobudur",
    description: "Kunjungi keajaiban dunia Candi Borobudur dan jelajahi kekayaan budaya Yogyakarta.",
    highlights: ["Candi Borobudur", "Candi Prambanan", "Malioboro", "Keraton Yogya"],
    itinerary: [
      { day: "Hari 1", title: "Yogyakarta City Tour", description: "Keraton, Taman Sari, Malioboro, makan gudeg, check-in hotel." },
      { day: "Hari 2", title: "Borobudur & Prambanan", description: "Sunrise Borobudur, Candi Prambanan, oleh-oleh bakpia, transfer pulang." },
    ],
    include: ["Hotel bintang 3", "Transport AC", "Makan 3x", "Tiket masuk", "Guide"],
    exclude: ["Tiket pesawat/kereta", "Pengeluaran pribadi"],
    terms: ["Minimal 2 peserta", "DP 50%"],
  },
  {
    id: "labuan-bajo-4d3n",
    title: "Labuan Bajo & Komodo 4D3N",
    category: "domestik",
    destination: "Labuan Bajo, NTT",
    duration: "4 Hari 3 Malam",
    price: 5500000,
    priceLabel: "Rp 5.500.000",
    image: "dest-labuan-bajo",
    description: "Bertemu Komodo dragon, snorkeling di Pink Beach, dan nikmati sunset dari bukit Padar.",
    highlights: ["Pulau Komodo", "Padar Island", "Pink Beach", "Manta Point"],
    itinerary: [
      { day: "Hari 1", title: "Arrival", description: "Tiba di Labuan Bajo, check-in hotel, sunset di Puncak Waringin." },
      { day: "Hari 2", title: "Pulau Padar & Komodo", description: "Trekking Padar Island, Komodo Island, Pink Beach, Manta Point." },
      { day: "Hari 3", title: "Kanawa & Kelor", description: "Pulau Kanawa, snorkeling, Pulau Kelor, sunset cruise." },
      { day: "Hari 4", title: "Departure", description: "Free time, transfer bandara." },
    ],
    include: ["Hotel 3 malam", "Kapal phinisi 1 hari", "Makan 3x/hari", "Alat snorkeling", "Tiket TNK", "Guide"],
    exclude: ["Tiket pesawat", "Pengeluaran pribadi", "Diving"],
    terms: ["Minimal 4 peserta", "DP 50%", "Cuaca dapat mempengaruhi rute"],
  },
  {
    id: "singapore-3d2n",
    title: "Singapore City Break 3D2N",
    category: "internasional",
    destination: "Singapore",
    duration: "3 Hari 2 Malam",
    price: 4500000,
    priceLabel: "Rp 4.500.000",
    image: "dest-raja-ampat",
    description: "Jelajahi kota singa dengan Marina Bay, Sentosa Island, dan wisata kuliner hawker centre.",
    highlights: ["Marina Bay Sands", "Sentosa Island", "Gardens by the Bay", "Orchard Road"],
    itinerary: [
      { day: "Hari 1", title: "Arrival & City Tour", description: "Merlion Park, Marina Bay Sands, Gardens by the Bay, Light Show." },
      { day: "Hari 2", title: "Sentosa Island", description: "Universal Studios atau S.E.A Aquarium, Siloso Beach." },
      { day: "Hari 3", title: "Shopping & Departure", description: "Orchard Road, Bugis Street, transfer bandara." },
    ],
    include: ["Hotel bintang 3", "Transport", "City tour", "Guide"],
    exclude: ["Tiket pesawat", "Makan", "Tiket wahana", "Visa (jika diperlukan)"],
    terms: ["Minimal 2 peserta", "DP 50%", "Paspor aktif minimal 6 bulan"],
  },
];

export const getPackagesByCategory = (category: TourPackage["category"]) =>
  tourPackages.filter((p) => p.category === category);

export const getPackageById = (id: string) =>
  tourPackages.find((p) => p.id === id);
