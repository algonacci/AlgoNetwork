export const id = {
  name: "Bahasa Indonesia",
  code: "ID",
  locale: "id_ID",
  site: {
    description:
      "Algo Network Indonesia adalah perusahaan induk di Jakarta dengan unit usaha di bidang AI, software, ERP, cloud, managed IT, keamanan siber, dan pemasaran digital.",
    ogImageAlt: "Algo Network: satu perusahaan induk, tujuh unit bisnis",
    schemaDescription:
      "Perusahaan induk berbasis di Jakarta dengan unit usaha di bidang AI, pengembangan software, ERP, cloud, managed IT, keamanan siber, dan pemasaran digital.",
  },
  nav: {
    label: "Utama",
    menu: "Menu",
    home: "Beranda",
    units: "Unit usaha",
    about: "Tentang kami",
    expertise: "Bidang usaha",
    blog: "Blog",
    contact: "Hubungi grup",
  },
  privacy: {
    "title": "Kebijakan privasi",
    "description": "Cara Algo Network Indonesia mengukur kunjungan situs, menggunakan cookie Google Analytics, dan menerima pertanyaan melalui WhatsApp.",
    "intro": "PT Algonacci Sobat Nusantara mengelola algonetwork.id dengan nama Algo Network Indonesia.",
    "sections": [
      [
        "Apa yang kami ukur?",
        "Kami memakai Google Analytics melalui Google Tag Manager untuk menghitung kunjungan halaman, klik tombol kontak, dan pengiriman formulir. Kami tidak mengirim isi formulir, pesan WhatsApp, atau angka yang Anda masukkan ke kalkulator ke Google Analytics."
      ],
      [
        "Cookie dan penyimpanan data",
        "Google Analytics memakai cookie bernama _ga untuk membedakan kunjungan. Kami menyimpan data peristiwa selama 14 bulan dan menonaktifkan fitur iklan. Untuk pengunjung di Wilayah Ekonomi Eropa, Inggris Raya, dan Swiss, pengukuran berjalan tanpa cookie analitik."
      ],
      [
        "Cara menolak pengukuran",
        "Anda bisa memasang pengaya Google di browser untuk menghentikan pengiriman data ke Google Analytics."
      ],
      [
        "Kontak melalui WhatsApp",
        "Tombol WhatsApp membuka percakapan di WhatsApp. Pesan yang Anda kirim mengikuti kebijakan privasi WhatsApp. Jika ada pertanyaan tentang data Anda, hubungi tim kami."
      ]
    ],
    "optOut": "Unduh pengaya penonaktifan Google Analytics",
    "contact": "Hubungi Algo Network"
  },
  footer: {
    units: "Unit usaha",
    articles: "Artikel terbaru",
    allArticles: "Semua artikel",
  },
  home: {
    title: "Algo Network Indonesia | Grup Teknologi di Jakarta",
    heading: "Satu perusahaan induk, tujuh unit bisnis",
    intro:
      "Algo Network Indonesia adalah perusahaan induk teknologi yang berbasis di Jakarta. Tujuh unit bisnis kami bergerak di bidang AI, pengembangan software, ERP, infrastruktur cloud, managed IT, keamanan siber, dan pemasaran digital.",
    contact: "Hubungi kami",
    unitsTitle: "Unit bisnis kami",
    unitsIntro: "Baca profil tiap unit atau kunjungi situs resminya.",
    profile: (unit: string) => `Profil ${unit}`,
    clientsTitle: "Dipercaya oleh perusahaan dan organisasi berikut",
    aboutTitle: "Tentang Algo Network",
    aboutBefore: "Algo Network adalah nama dagang ",
    aboutAfter: ", perusahaan yang menaungi ketujuh unit. Setiap unit memiliki bidang dan situs webnya sendiri.",
    vision: "Visi",
    visionText: "Memelopori inovasi solusi teknologi untuk membangun masa depan yang lebih cerah dan lebih terhubung",
    mission: "Misi",
    missionText: "Memberdayakan bisnis lewat teknologi, menciptakan nilai melalui inovasi, dan bekerja dengan dedikasi",
    figures: { units: "Unit bisnis", projects: "Proyek", uptime: "Jaminan uptime", years: "Tahun" },
    fieldsTitle: "Bidang kami:",
    fields: [
      "solusi data dan AI/ML",
      "pemasaran digital",
      "rekayasa perangkat lunak",
      "konsultasi manajemen",
      "produksi media",
      "edukasi digital",
      "perencanaan sumber daya perusahaan",
    ],
    teamTitle: "Tim di balik Algo Network",
    portrait: (name: string) => `Potret ${name}`,
    contactTitle: "Hubungi Algo Network Indonesia",
    contactIntro: "Ceritakan kebutuhan Anda dan unit bisnis yang ingin Anda hubungi.",
    whatsapp: "Hubungi kami lewat WhatsApp",
    whatsappText: "Halo, dengan Algo Network? Saya ingin konsultasi perihal proyek saya",
  },
  unitPage: {
    breadcrumb: "Jejak halaman",
    home: "Beranda",
    visit: (host: string) => `Kunjungi ${host}`,
    others: "Unit lain",
    all: "Lihat semua unit Algo Network Indonesia",
    ogImageAlt: (unit: string) => `${unit}, unit bisnis Algo Network`,
  },
  units: {
    braincore: {
      field: "AI",
      profileField: "Proyek AI dan IoT",
      description: "Konsultasi AI, model machine learning, dan perangkat terhubung untuk bisnis dan tim riset.",
    },
    megalogic: {
      field: "Pengembangan software",
      profileField: "Aplikasi web dan mobile",
      description:
        "Aplikasi web dan mobile sesuai kebutuhan, landing page, serta integrasi dengan sistem CRM dan pengelolaan konten yang sudah dipakai.",
    },
    bizzagi: {
      field: "Pemasaran digital",
      profileField: "Pemasaran digital",
      description: "Pemasaran digital untuk bisnis, termasuk pengelolaan media sosial, iklan, produksi konten, dan SEO.",
    },
    omniflow: {
      field: "ERP",
      profileField: "Modul ERP bisnis",
      description: "Platform ERP untuk mengelola penjualan, pembelian, persediaan, akuntansi, kasir, dan data karyawan.",
    },
    revolta: {
      field: "Managed IT",
      profileField: "Managed IT services",
      description:
        "Managed IT services untuk kantor dan bisnis, mencakup jaringan, server, pemantauan, helpdesk, dan pemulihan data.",
    },
    orvix: {
      field: "Infrastruktur cloud",
      profileField: "Cloud dan AI Gateway",
      description: "AI Gateway dan API data untuk pengembang, serta migrasi cloud dan pengelolaan infrastruktur untuk perusahaan.",
    },
    ironline: {
      field: "Keamanan siber",
      profileField: "Layanan keamanan siber",
      description:
        "Keamanan siber menyeluruh yang independen, mencakup pengujian penetrasi, pemantauan ancaman, pengerasan cloud, serta kesiapan ISO 27001 atau UU PDP.",
    },
  },
};
