/* Madura Tourism Chain (MTC) - Core JavaScript Engine */

// Initialize Database structure
const DEFAULT_DB = {
  dbVersion: 6,
  users: [
    { id: 1, name: "Siti Aminah (Admin)", email: "admin@mtc.com", password: "admin", role: "Admin", hp: "08123456789" },
    { id: 2, name: "Budi Santoso (Pengelola Aeng Tong-tong)", email: "pengelola@mtc.com", password: "pengelola", role: "Pengelola Wisata", hp: "08234567890" },
    { id: 3, name: "Rahmat Hidayat (UMKM Keris & Souvenir)", email: "umkm@mtc.com", password: "umkm", role: "UMKM", hp: "08345678901" },
    { id: 4, name: "Andi Wijaya (Wisatawan Domestik)", email: "wisatawan@mtc.com", password: "wisatawan", role: "Wisatawan", hp: "08456789012" }
  ],
  wisata: [
    { 
      id: 1, 
      nama: "Desa Wisata Aeng Tong-tong", 
      lokasi: "Sumenep, Madura", 
      deskripsi: "Desa Wisata Aeng Tong-tong terkenal sebagai pusat pembuatan keris terbesar di Indonesia. Di sini, wisatawan dapat melihat langsung pengrajin keris (Empu) menempa besi menjadi keris pusaka yang bernilai seni tinggi.", 
      fasilitas: "Sentra Kerajinan, Homestay, Area Kuliner, Toilet Pemandu Wisata, Peta Digital", 
      foto: "/src/assets/images/aeng_tongtong_keris_1783003910133.jpg",
      verified: true
    },
    { 
      id: 2, 
      nama: "Pantai Sembilan", 
      lokasi: "Gili Genting, Sumenep, Madura", 
      deskripsi: "Pantai pasir putih eksotis dengan bentuk pantai menyerupai angka sembilan dari udara. Terkenal dengan keindahan bawah laut, air laut jernih biru, dan various wahana permainan air.", 
      fasilitas: "Water Sport, Gazebo, Warung Makan, Spot Foto Instagramable, Dermaga Wisata", 
      foto: "/src/assets/images/pantai_sembilan_aerial_1783003922390.jpg",
      verified: true
    },
    { 
      id: 3, 
      nama: "Bukit Jaddih & Gua Kapur", 
      lokasi: "Bangkalan, Madura", 
      deskripsi: "Kawasan penambangan batu kapur putih yang membentuk pemandangan tebing megah berarsitektur alami. Di tengah tebing terdapat kolam renang buatan 'Goa Pote' yang menyegarkan.", 
      fasilitas: "Kolam Renang, Warung Wisata, Parkir Luas, Spot Tebing, Penyewaan Rakit", 
      foto: "/src/assets/images/bukit_jaddih_cliffs_1783003934217.jpg",
      verified: true
    },
    { 
      id: 4, 
      nama: "Puncak Ratu", 
      lokasi: "Pamekasan, Madura", 
      deskripsi: "Puncak Ratu merupakan destinasi wisata alam perbukitan di Pamekasan yang menawarkan pemandangan alam perbukitan hijau yang asri dan sejuk. Terkenal dengan spot foto di atas pohon, gardu pandang, dan hamparan perkebunan pohon pinus serta pohon sengon yang instagramable.", 
      fasilitas: "Gardu Pandang, Gazebo, Warung Kopi, Area Parkir, Toilet Umum, Spot Foto Kreatif, Camping Ground", 
      foto: "/src/assets/images/puncak_ratu_camping_1783003946506.jpg",
      verified: true
    },
    { 
      id: 5, 
      nama: "Desa Wisata Bunder (Mangrove)", 
      lokasi: "Pamekasan, Madura", 
      deskripsi: "Desa Wisata Bunder menyajikan keindahan hutan bakau pesisir Pamekasan yang asri melalui Eco Wisata Mangrove Bunder. Pengunjung dapat menyusuri jembatan kayu di antara rimbunnya pohon mangrove, mengamati ekosistem pesisir, serta belajar budidaya garam rakyat khas Madura.", 
      fasilitas: "Jembatan Mangrove, Gazebo Edukasi, Pusat Pembibitan Mangrove, Sentra Garam Rakyat, Warung Kuliner Seafood, Toilet, Spot Foto Selfie", 
      foto: "/src/assets/images/mangrove_bunder_gate_1783003961225.jpg",
      verified: true
    },
    { 
      id: 6, 
      nama: "Air Terjun Toroan", 
      lokasi: "Sampang, Madura", 
      deskripsi: "Air Terjun Toroan adalah destinasi unik di Sampang di mana aliran air tawar terjun langsung jatuh ke pantai pasir laut selatan. Fenomena langka ini dikelilingi oleh tebing kapur dan pepohonan rindang yang menawarkan panorama alam yang sangat eksotis, terutama saat matahari terbenam.", 
      fasilitas: "Gardu Pandang, Warung Kuliner Lokal, Area Parkir, Toilet Umum, Pemandu Lokal, Spot Sunset", 
      foto: "/src/assets/images/toroan_waterfall_1783003878846.jpg",
      verified: true
    }
  ],
  umkm: [
    { id: 1, userId: 3, namaUsaha: "Galeri Keris Pusaka Madura", jenisProduk: "Kerajinan", deskripsi: "Menyediakan keris pusaka asli buatan Empu Aeng Tong-tong, aksesoris, warangka, dan miniatur pusaka.", verified: true },
    { id: 2, userId: 3, namaUsaha: "Garam Gunung & Souvenir Sumekar", jenisProduk: "Souvenir & Kuliner", deskripsi: "Garam spa premium organik khas Madura, kripik singkong, petis asli Madura, dan kaos khas karapan sapi.", verified: true },
    { id: 3, userId: 3, namaUsaha: "Batik Podhek Agung Pamekasan", jenisProduk: "Kerajinan", deskripsi: "Pusat kerajinan batik tulis klasik khas desa Podhek, Pamekasan dengan warna alami berkarakter kuat dan proses pembuatan tradisional.", verified: true },
    { id: 4, userId: 3, namaUsaha: "Sentra Olahan Garam & Mangrove Bunder", jenisProduk: "Souvenir & Kuliner", deskripsi: "Memproduksi garam mandi aromaterapi, garam meja berkualitas tinggi, serta sirup buah mangrove khas pesisir Bunder.", verified: true },
    { id: 5, userId: 3, namaUsaha: "Oleh-Oleh Bahari Toroan", jenisProduk: "Kuliner", deskripsi: "Menyediakan hasil laut olahan premium seperti kerupuk amplang ikan tenggiri, terasi udang super khas Sampang, dan petis madu.", verified: true }
  ],
  produk: [
    { id: 1, umkmId: 1, nama: "Keris Madura Ladrang", kategori: "Kerajinan", harga: 1500000, stok: 5, foto: "/src/assets/images/keris_madura_ladrang_1783003985788.jpg" },
    { id: 2, umkmId: 1, nama: "Pusaka Miniatur Kuningan", kategori: "Kerajinan", harga: 250000, stok: 15, foto: "/src/assets/images/miniatur_keris_kuningan_1783003998941.jpg" },
    { id: 3, umkmId: 2, nama: "Garam Spa Madura Lavender", kategori: "Kesehatan & Kecantikan", harga: 45000, stok: 50, foto: "/src/assets/images/garam_spa_lavender_1783004013145.jpg" },
    { id: 4, umkmId: 2, nama: "Petis Madura Premium (Cakalang)", kategori: "Kuliner", harga: 35000, stok: 40, foto: "/src/assets/images/petis_cakalang_madura_1783004025654.jpg" },
    { id: 5, umkmId: 3, nama: "Batik Tulis Podhek Klasik (Sutra)", kategori: "Kerajinan", harga: 850000, stok: 3, foto: "/src/assets/images/batik_podhek_sutra_1783004038819.jpg" },
    { id: 6, umkmId: 3, nama: "Kain Batik Gentongan Pamekasan", kategori: "Kerajinan", harga: 600000, stok: 5, foto: "/src/assets/images/batik_gentongan_green_1783004058259.jpg" },
    { id: 7, umkmId: 4, nama: "Sirup Buah Mangrove Sonneratia", kategori: "Kuliner", harga: 25000, stok: 30, foto: "/src/assets/images/sirup_buah_mangrove_1783004072628.jpg" },
    { id: 8, umkmId: 4, nama: "Garam Mandi Aromaterapi Premium", kategori: "Kesehatan & Kecantikan", harga: 55000, stok: 20, foto: "/src/assets/images/garam_mandi_aromatherapy_1783004083440.jpg" },
    { id: 9, umkmId: 5, nama: "Terasi Udang Super Sampang", kategori: "Kuliner", harga: 20000, stok: 100, foto: "/src/assets/images/terasi_udang_super_1783004097299.jpg" },
    { id: 10, umkmId: 5, nama: "Kerupuk Amplang Ikan Tenggiri", kategori: "Kuliner", harga: 30000, stok: 60, foto: "/src/assets/images/kerupuk_amplang_tenggiri_1783004110994.jpg" }
  ],
  paket: [
    { id: 1, wisataId: 1, nama: "Paket Edukasi Keris Aeng Tong-tong", harga: 250000, durasi: "1 Hari", deskripsi: "Eksplorasi sentra pembuatan keris, belajar menempa langsung bersama Empu lokal, makan siang menu Madura, dan cinderamata gantungan kunci keris." },
    { id: 2, wisataId: 2, nama: "Paket Wisata Bahari Pantai Sembilan", harga: 450000, durasi: "2 Hari 1 Malam", deskripsi: "Tiket kapal penyeberangan pp, menginap di homestay pantai, sewa alat snorkeling, 3x makan, dan BBQ ikan segar malam hari." },
    { id: 3, wisataId: 3, nama: "Tour Bukit Jaddih Heritage", harga: 150000, durasi: "Setengah Hari", deskripsi: "Eksplorasi tebing kapur Bukit Jaddih, tiket masuk Goa Pote, pemandu lokal, air kelapa muda segar, dan dokumentasi foto premium." },
    { id: 4, wisataId: 4, nama: "Paket Nature Adventure Puncak Ratu", harga: 120000, durasi: "1 Hari", deskripsi: "Paket petualangan alam di Puncak Ratu, termasuk tiket masuk, coffee break khas Pamekasan, sewa gardu pandang privat, dan foto sesi oleh fotografer lokal." },
    { id: 5, wisataId: 5, nama: "Paket Edu-Eco Mangrove & Garam Desa Bunder", harga: 180000, durasi: "1 Hari", deskripsi: "Belajar langsung proses pembibitan mangrove, menyusuri jembatan hutan bakau, melihat langsung proses kristalisasi garam tradisional, makan siang ikan bakar bumbu rujak khas Madura." },
    { id: 6, wisataId: 6, nama: "Paket Wisata Eksotis Air Terjun Toroan", harga: 200000, durasi: "Setengah Hari", deskripsi: "Eksplorasi panorama Air Terjun Toroan yang bermuara langsung ke laut, hunting sunset eksklusif, es kelapa muda, seafood bakar di tepi tebing." }
  ],
  reservasi: [
    { id: 101, userId: 4, paketId: 1, tanggal: "2026-07-15", pengunjung: 3, totalHarga: 750000, status: "Approved" },
    { id: 102, userId: 4, paketId: 2, tanggal: "2026-07-20", pengunjung: 2, totalHarga: 900000, status: "Pending" }
  ],
  orders: [
    { id: 501, userId: 4, produkId: 1, jumlah: 1, totalHarga: 1500000, tanggal: "2026-06-28", status: "Shipped" },
    { id: 502, userId: 4, produkId: 3, jumlah: 2, totalHarga: 90000, tanggal: "2026-06-30", status: "Pending" }
  ],
  feedback: [
    { id: 1, userId: 4, wisataId: 1, rating: 5, komentar: "Sangat edukatif sekali! Saya bisa melihat langsung keris ditempa dari besi panas menjadi karya seni yang luar biasa.", tanggal: "2026-06-25" },
    { id: 2, userId: 4, wisataId: 2, rating: 4, komentar: "Pantainya bersih, air lautnya sangat biru jernih. Sayang sekali kemarin pas ke sana agak mendung sedikit.", tanggal: "2026-06-27" },
    { id: 3, userId: 4, wisataId: 4, rating: 5, komentar: "Pemandangan indah sekali dari Puncak Ratu! Sangat sejuk dan cocok untuk melepaskan penat di akhir pekan.", tanggal: "2026-06-28" },
    { id: 4, userId: 4, wisataId: 5, rating: 5, komentar: "Sangat senang belajar ekosistem mangrove di Desa Bunder. Petis dan olahan garamnya juga lezat!", tanggal: "2026-06-29" },
    { id: 5, userId: 4, wisataId: 6, rating: 5, komentar: "Sangat takjub melihat air terjun yang langsung bermuara ke laut lepas. Sunsetnya luar biasa indah!", tanggal: "2026-06-30" }
  ],
  laporanFasilitas: [
    { id: 1, wisataId: 1, pelapor: "Pengelola", tipe: "Fasilitas Umum", keterangan: "Selesai perbaikan toilet utama dekat sentra kerajinan", status: "Selesai", tanggal: "2026-06-29" },
    { id: 2, wisataId: 1, pelapor: "Pengelola", tipe: "Sampah/Kebersihan", keterangan: "Pembersihan area spot foto bersama dinas lingkungan hidup setempat", status: "Proses", tanggal: "2026-06-30" }
  ],
  pengunjungHarian: [
    { id: 1, wisataId: 1, tanggal: "2026-06-29", jumlah: 124 },
    { id: 2, wisataId: 1, tanggal: "2026-06-30", jumlah: 150 },
    { id: 3, wisataId: 2, tanggal: "2026-06-30", jumlah: 280 },
    { id: 4, wisataId: 3, tanggal: "2026-06-30", jumlah: 95 },
    { id: 5, wisataId: 4, tanggal: "2026-06-30", jumlah: 140 },
    { id: 6, wisataId: 5, tanggal: "2026-06-30", jumlah: 110 },
    { id: 7, wisataId: 6, tanggal: "2026-06-30", jumlah: 175 }
  ]
};

// Database Access Helper
const MTC_DB = {
  get: () => {
    const data = localStorage.getItem("MTC_DB");
    if (!data) {
      localStorage.setItem("MTC_DB", JSON.stringify(DEFAULT_DB));
      return DEFAULT_DB;
    }
    const parsed = JSON.parse(data);
    // Auto-migrate if the database doesn't have version 6 or new destinations
    if (!parsed.dbVersion || parsed.dbVersion < 6 || !parsed.wisata || parsed.wisata.length < 6) {
      localStorage.setItem("MTC_DB", JSON.stringify(DEFAULT_DB));
      return DEFAULT_DB;
    }
    return parsed;
  },
  save: (data) => {
    localStorage.setItem("MTC_DB", JSON.stringify(data));
  },
  reset: () => {
    localStorage.setItem("MTC_DB", JSON.stringify(DEFAULT_DB));
    return DEFAULT_DB;
  }
};

// Active User Session Management
const MTC_Session = {
  getUser: () => {
    const u = localStorage.getItem("MTC_USER");
    return u ? JSON.parse(u) : null;
  },
  setUser: (user) => {
    localStorage.setItem("MTC_USER", JSON.stringify(user));
  },
  logout: () => {
    localStorage.removeItem("MTC_USER");
    window.location.href = "login.html";
  },
  login: (email, password) => {
    const db = MTC_DB.get();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      MTC_Session.setUser(user);
      return user;
    }
    return null;
  }
};

// Helper to Format Currency
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number);
}

// Generate unique ID
function generateId() {
  return Math.floor(Math.random() * 900000) + 100000;
}

// Common Top Navigation and Footer Generator
document.addEventListener("DOMContentLoaded", () => {
  // Initialize DB if not exists
  MTC_DB.get();

  const user = MTC_Session.getUser();
  
  // Find placeholder elements for global header/navbar
  const navbarContainer = document.getElementById("global-navbar");
  if (navbarContainer) {
    let authNav = "";
    if (user) {
      let dashboardPage = "";
      if (user.role === "Admin") dashboardPage = "dashboard-admin.html";
      else if (user.role === "Pengelola Wisata") dashboardPage = "dashboard-pengelola.html";
      else if (user.role === "UMKM") dashboardPage = "dashboard-umkm.html";
      else dashboardPage = "dashboard-wisatawan.html";

      authNav = `
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle text-dark fw-bold" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            <i class="fas fa-user-circle me-1 text-mtc-blue"></i> ${user.name}
          </a>
          <ul class="dropdown-menu dropdown-menu-end shadow border-0" aria-labelledby="navbarDropdown">
            <li><a class="dropdown-item" href="${dashboardPage}"><i class="fas fa-columns me-2 text-mtc-blue"></i>Dashboard Saya</a></li>
            <li><hr class="dropdown-divider"></li>
            <li><a class="dropdown-item text-danger" href="#" id="btn-logout-global"><i class="fas fa-sign-out-alt me-2"></i>Keluar</a></li>
          </ul>
        </li>
      `;
    } else {
      authNav = `
        <li class="nav-item">
          <a class="btn btn-outline-primary px-4 me-2" href="login.html"><i class="fas fa-sign-in-alt me-1"></i> Masuk</a>
        </li>
        <li class="nav-item">
          <a class="btn btn-mtc-primary px-4" href="login.html?register=true"><i class="fas fa-user-plus me-1"></i> Daftar</a>
        </li>
      `;
    }

    navbarContainer.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
        <div class="container">
          <a class="navbar-brand d-flex align-items-center" href="index.html">
            <div class="bg-mtc-blue text-white rounded p-2 me-2 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
              <i class="fas fa-link"></i>
            </div>
            <div>
              <span class="text-mtc-blue mb-0 h5 fw-bold d-block">Madura Tourism Chain</span>
              <small class="text-muted d-block" style="font-size: 10px; font-weight: 500;">Connecting Ecosystem Digitally</small>
            </div>
          </a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav mx-auto">
              <li class="nav-item"><a class="nav-link px-3 ${isActivePage('index.html')}" href="index.html"><i class="fas fa-home me-1"></i> Beranda</a></li>
              <li class="nav-item"><a class="nav-link px-3 ${isActivePage('wisata.html')}" href="wisata.html"><i class="fas fa-map-marked-alt me-1"></i> Wisata</a></li>
              <li class="nav-item"><a class="nav-link px-3 ${isActivePage('paket.html')}" href="paket.html"><i class="fas fa-box-open me-1"></i> Paket Wisata</a></li>
              <li class="nav-item"><a class="nav-link px-3 ${isActivePage('reservasi.html')}" href="reservasi.html"><i class="fas fa-calendar-check me-1"></i> Reservasi</a></li>
              <li class="nav-item"><a class="nav-link px-3 ${isActivePage('umkm.html')}" href="umkm.html"><i class="fas fa-store me-1"></i> Produk UMKM</a></li>
              <li class="nav-item"><a class="nav-link px-3 ${isActivePage('feedback.html')}" href="feedback.html"><i class="fas fa-comments me-1"></i> Feedback</a></li>
            </ul>
            <ul class="navbar-nav">
              ${authNav}
            </ul>
          </div>
        </div>
      </nav>
    `;

    // Hook logout button
    const logoutBtn = document.getElementById("btn-logout-global");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        MTC_Session.logout();
      });
    }
  }

  // Find placeholder for footer
  const footerContainer = document.getElementById("global-footer");
  if (footerContainer) {
    footerContainer.innerHTML = `
      <footer>
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-5">
              <div class="d-flex align-items-center mb-3">
                <div class="bg-mtc-green text-white rounded p-2 me-2 d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                  <i class="fas fa-link"></i>
                </div>
                <div>
                  <h5 class="text-white mb-0 fw-bold">Madura Tourism Chain (MTC)</h5>
                  <span class="text-muted" style="font-size: 11px;">Connecting Madura Tourism Ecosystem Digitally</span>
                </div>
              </div>
              <p class="text-white-50 mb-4" style="font-size: 14px;">
                Platform Supply Chain Pariwisata Digital yang mengintegrasikan pengelola desa wisata, masyarakat lokal, pelaku UMKM, dan wisatawan dalam satu ekosistem yang terintegrasi dan transparan.
              </p>
              <div class="d-flex gap-2">
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle" style="width: 36px; height: 36px; line-height: 24px; text-align: center;"><i class="fab fa-facebook-f"></i></a>
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle" style="width: 36px; height: 36px; line-height: 24px; text-align: center;"><i class="fab fa-instagram"></i></a>
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle" style="width: 36px; height: 36px; line-height: 24px; text-align: center;"><i class="fab fa-twitter"></i></a>
                <a href="#" class="btn btn-outline-light btn-sm rounded-circle" style="width: 36px; height: 36px; line-height: 24px; text-align: center;"><i class="fab fa-youtube"></i></a>
              </div>
            </div>
            <div class="col-lg-3 col-md-6">
              <h6 class="text-white fw-bold mb-3">Eksplorasi</h6>
              <ul class="list-unstyled d-flex flex-column gap-2" style="font-size: 14px;">
                <li><a href="index.html"><i class="fas fa-chevron-right me-1 text-mtc-green" style="font-size: 10px;"></i> Beranda Utama</a></li>
                <li><a href="wisata.html"><i class="fas fa-chevron-right me-1 text-mtc-green" style="font-size: 10px;"></i> Destinasi Wisata</a></li>
                <li><a href="paket.html"><i class="fas fa-chevron-right me-1 text-mtc-green" style="font-size: 10px;"></i> Paket Wisata Edukasi</a></li>
                <li><a href="umkm.html"><i class="fas fa-chevron-right me-1 text-mtc-green" style="font-size: 10px;"></i> Sentra UMKM Madura</a></li>
              </ul>
            </div>
            <div class="col-lg-4 col-md-6">
              <h6 class="text-white fw-bold mb-3">Digital Supply Chain Hub</h6>
              <div class="bg-dark bg-opacity-25 p-3 rounded border border-secondary border-opacity-25">
                <p class="text-white-50 mb-2" style="font-size: 12px;"><i class="fas fa-shield-alt text-mtc-green me-1"></i> Integrasi Transaksi Aman</p>
                <div class="d-flex flex-column gap-1 text-white" style="font-size: 12px;">
                  <div><span class="text-mtc-green fw-bold">Admin:</span> Verifikasi Usaha & Monitoring</div>
                  <div><span class="text-mtc-green fw-bold">Wisata:</span> Layanan Tiket & Homestay</div>
                  <div><span class="text-mtc-green fw-bold">UMKM:</span> Logistik Produk Kerajinan & Kuliner</div>
                  <div><span class="text-mtc-green fw-bold">Wisatawan:</span> One-Click Booking & Shopping</div>
                </div>
              </div>
            </div>
          </div>
          <hr class="my-4 border-secondary border-opacity-50">
          <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2" style="font-size: 13px;">
            <div class="text-white-50">&copy; 2026 Madura Tourism Chain (MTC). Kelompok KFUEI UAS Prototype.</div>
            <div class="text-white-50">Slogan: <i>Connecting Madura Tourism Ecosystem Digitally</i></div>
          </div>
        </div>
      </footer>
    `;
  }
});

// Help determine active navbar link
function isActivePage(pageName) {
  const currentPath = window.location.pathname;
  if (currentPath.endsWith(pageName)) {
    return "active text-mtc-blue fw-bold";
  }
  if (pageName === "index.html" && (currentPath === "/" || currentPath.endsWith("/index.html") || currentPath === "")) {
    return "active text-mtc-blue fw-bold";
  }
  return "";
}

// Global quick session switcher widget helper (useful for showcasing the prototype to lecturers/evaluators)
function injectRoleSwitcher() {
  const currentRole = MTC_Session.getUser();
  const switcher = document.createElement("div");
  switcher.style.position = "fixed";
  switcher.style.bottom = "20px";
  switcher.style.right = "20px";
  switcher.style.zIndex = "9999";
  
  let currentBadge = currentRole 
    ? `<span class="badge bg-success">${currentRole.role}</span>` 
    : `<span class="badge bg-secondary">Guest</span>`;
    
  switcher.innerHTML = `
    <div class="dropdown">
      <button class="btn btn-dark shadow-lg d-flex align-items-center gap-2" type="button" id="roleSwitcherBtn" data-bs-toggle="dropdown" aria-expanded="false" style="border-radius: 50px; padding: 10px 18px;">
        <i class="fas fa-user-cog text-warning"></i>
        <div class="text-start" style="font-size: 11px; line-height: 1.2;">
          <div class="fw-bold">UAS Quick Login</div>
          <div>${currentBadge}</div>
        </div>
      </button>
      <ul class="dropdown-menu dropdown-menu-end shadow-lg border-0 p-2" aria-labelledby="roleSwitcherBtn" style="min-width: 250px; border-radius: 12px;">
        <li class="dropdown-header fw-bold text-center border-bottom pb-2 mb-2">PILIH ROLE DEMO UAS</li>
        <li>
          <a class="dropdown-item rounded d-flex justify-content-between align-items-center py-2" href="#" onclick="quickLoginDemo('admin@mtc.com', 'admin')">
            <span><i class="fas fa-user-shield text-danger me-2"></i>Admin</span>
            <small class="text-muted">Siti Aminah</small>
          </a>
        </li>
        <li>
          <a class="dropdown-item rounded d-flex justify-content-between align-items-center py-2" href="#" onclick="quickLoginDemo('pengelola@mtc.com', 'pengelola')">
            <span><i class="fas fa-laptop-house text-primary me-2"></i>Pengelola Wisata</span>
            <small class="text-muted">Budi Santoso</small>
          </a>
        </li>
        <li>
          <a class="dropdown-item rounded d-flex justify-content-between align-items-center py-2" href="#" onclick="quickLoginDemo('umkm@mtc.com', 'umkm')">
            <span><i class="fas fa-store text-success me-2"></i>UMKM Madura</span>
            <small class="text-muted">Rahmat H.</small>
          </a>
        </li>
        <li>
          <a class="dropdown-item rounded d-flex justify-content-between align-items-center py-2" href="#" onclick="quickLoginDemo('wisatawan@mtc.com', 'wisatawan')">
            <span><i class="fas fa-hiking text-warning me-2"></i>Wisatawan</span>
            <small class="text-muted">Andi Wijaya</small>
          </a>
        </li>
        <li><hr class="dropdown-divider"></li>
        <li>
          <button class="dropdown-item text-danger text-center fw-bold py-2 rounded" onclick="localStorage.clear(); location.reload();">
            <i class="fas fa-trash-alt me-2"></i>Reset Semua Data Demo
          </button>
        </li>
      </ul>
    </div>
  `;
  document.body.appendChild(switcher);
}

// Global quick switch function
window.quickLoginDemo = function(email, pwd) {
  const user = MTC_Session.login(email, pwd);
  if (user) {
    if (user.role === "Admin") window.location.href = "dashboard-admin.html";
    else if (user.role === "Pengelola Wisata") window.location.href = "dashboard-pengelola.html";
    else if (user.role === "UMKM") window.location.href = "dashboard-umkm.html";
    else window.location.href = "dashboard-wisatawan.html";
  } else {
    alert("Login Demo gagal.");
  }
};

// Check page permissions
function checkPagePermission(allowedRoles) {
  const user = MTC_Session.getUser();
  if (!user) {
    alert("Silakan login terlebih dahulu untuk mengakses halaman ini!");
    window.location.href = "login.html";
    return false;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    alert("Anda tidak memiliki akses ke halaman ini!");
    window.location.href = "index.html";
    return false;
  }
  return true;
}

// Expose functions and helpers to global scope for HTML pages
window.MTC_DB = MTC_DB;
window.MTC_Session = MTC_Session;
window.formatRupiah = formatRupiah;
window.generateId = generateId;
window.checkPagePermission = checkPagePermission;

// Initialize role switcher on all pages
document.addEventListener("DOMContentLoaded", () => {
  injectRoleSwitcher();
});
