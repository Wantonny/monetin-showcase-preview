/* SATU-SATUNYA SUMBER DATA SHOWCASE.
   Tambah karya  : salin satu blok di "karya", ganti isinya, simpan.
   Tambah kreator: salin satu blok di "kreator".
   Tidak perlu menyentuh index.html, gaya.css, atau app.js.

   harga   : 0 = tampil "Gratis". Angka lain = tampil "Mulai dari Rp…"
   aksi    : "beli" | "demo" | "hubungi"  (menentukan tulisan tombol utama)
   link    : alamat milik member yang dibuka tombol utama
   dirilis : TTTT-BB-HH, menentukan urutan Baru Dirilis dan badge BARU
   video   : boleh dihapus kalau belum ada. Karya yang punya video otomatis masuk Video Demo
   gambar  : gambar pertama jadi thumbnail. Rasio 16:10. "kecil" = versi 600px, boleh dihapus */
window.SHOWCASE = {
  "sorotan": {
    "kipas": ["buku-kas-warung", "menulis-halaman-jualan", "resep-rumahan", "preset-warna-senja", "kemasan-kecil", "caption-pasar", "hitung-hpp"],
    "video": "preset-warna-senja"
  },

  "kategori": [
    { "id": "produk-digital", "nama": "Produk Digital", "deskripsi": "Berkas siap unduh yang bisa langsung dipakai hari ini." },
    { "id": "jasa", "nama": "Jasa", "deskripsi": "Dikerjakan langsung oleh kreatornya, sesuai kebutuhanmu." },
    { "id": "template", "nama": "Template", "deskripsi": "Kerangka yang sudah jadi. Tinggal salin dan isi." },
    { "id": "kelas-konten", "nama": "Kelas & Konten", "deskripsi": "Materi belajar singkat dengan hasil yang jelas." },
    { "id": "ai-tools", "nama": "AI Tools", "deskripsi": "Alat kecil berbasis AI untuk satu pekerjaan tertentu." }
  ],

  "kreator": [
    {
      "id": "rani-kusumawardhani", "nama": "Rani Kusumawardhani", "keahlian": "Perancang sistem kerja",
      "avatar": "assets/kreator/rani-kusumawardhani.webp",
      "bio": "Rani merapikan cara kerja tim kecil lewat template yang sederhana. Setiap template ia pakai sendiri dulu sebelum dibagikan.",
      "bidang": ["Notion", "Alur kerja", "Manajemen konten"],
      "email": "rani@example.com", "situs": "https://example.com/?kreator=rani"
    },
    {
      "id": "dimas-prakoso", "nama": "Dimas Prakoso", "keahlian": "Pembuat AI tools",
      "avatar": "assets/kreator/dimas-prakoso.webp",
      "bio": "Dimas membuat alat AI berukuran kecil yang menyelesaikan satu pekerjaan sampai tuntas. Fokusnya kebutuhan harian pemilik usaha.",
      "bidang": ["Web app", "Prompting", "Otomasi"],
      "email": "dimas@example.com", "situs": "https://example.com/?kreator=dimas"
    },
    {
      "id": "sekar-ayuningtyas", "nama": "Sekar Ayuningtyas", "keahlian": "Desainer kemasan dan buku",
      "avatar": "assets/kreator/sekar-ayuningtyas.webp",
      "bio": "Sekar merancang kemasan dan buku untuk usaha makanan rumahan. Ia selalu mulai dari pertanyaan sederhana: apakah ini mudah dibuka, dibaca, dan dikirim?",
      "bidang": ["Kemasan", "Tata letak buku", "Identitas merek"],
      "email": "sekar@example.com", "situs": "https://example.com/?kreator=sekar"
    },
    {
      "id": "yohanes-tandiono", "nama": "Yohanes Tandiono", "keahlian": "Spesialis spreadsheet keuangan",
      "avatar": "assets/kreator/yohanes-tandiono.webp",
      "bio": "Yohanes menyusun lembar kerja keuangan untuk orang yang tidak suka akuntansi. Rumusnya rapi, istilahnya sehari-hari.",
      "bidang": ["Google Sheets", "Arus kas", "Penentuan harga"],
      "email": "yohanes@example.com", "situs": "https://example.com/?kreator=yohanes"
    },
    {
      "id": "nadia-rahmah", "nama": "Nadia Rahmah", "keahlian": "Penulis halaman penjualan",
      "avatar": "assets/kreator/nadia-rahmah.webp",
      "bio": "Nadia menulis dan membedah halaman penjualan. Ia percaya kalimat yang jelas lebih laku daripada kalimat yang heboh.",
      "bidang": ["Copywriting", "Landing page", "Riset pembeli"],
      "email": "nadia@example.com", "situs": "https://example.com/?kreator=nadia"
    },
    {
      "id": "bagus-firmansyah", "nama": "Bagus Firmansyah", "keahlian": "Videografer produk",
      "avatar": "assets/kreator/bagus-firmansyah.webp",
      "bio": "Bagus merekam produk dengan alat seadanya: HP, jendela, dan selembar karton. Semua tekniknya bisa ditiru di rumah.",
      "bidang": ["Video pendek", "Tata cahaya", "Pewarnaan foto"],
      "email": "bagus@example.com", "situs": "https://example.com/?kreator=bagus"
    }
  ],

  "karya": [
    {
      "id": "buku-kas-warung", "nama": "Buku Kas Warung", "kategori": "template", "kreator": "yohanes-tandiono",
      "ringkas": "Catat kas, saldo terhitung sendiri.",
      "harga": 79000, "aksi": "beli", "link": "https://example.com/?karya=buku-kas-warung",
      "unggulan": true, "dirilis": "2026-10-14",
      "video": { "file": "assets/video/buku-kas-warung.mp4", "sampul": "assets/karya/buku-kas-warung-2-s.webp", "durasi": "0:12", "judul": "Mencatat kas empat hari dalam satu lembar" },
      "gambar": ["assets/karya/buku-kas-warung-1.webp", "assets/karya/buku-kas-warung-2.webp", "assets/karya/buku-kas-warung-4.webp"], "kecil": "assets/karya/buku-kas-warung-1-s.webp", "tegak": "assets/kartu/buku-kas-warung.webp",
      "masalah": "Uang warung dan uang pribadi sering tercampur, jadi sulit tahu hari ini untung atau tidak. Template ini memisahkan keduanya dan menghitung saldo setiap kali kamu mencatat.",
      "untuk": ["Pemilik warung dan usaha rumahan", "Penjual yang masih mencatat di buku tulis", "Siapa pun yang belum pernah pakai aplikasi kasir"],
      "dapat": ["Template Google Sheets dan Excel", "Grafik kas mingguan otomatis", "Lembar terpisah untuk uang pribadi", "Panduan pengisian 4 halaman"],
      "kata": ["keuangan", "spreadsheet", "umkm", "saldo", "excel"]
    },
    {
      "id": "caption-pasar", "nama": "Caption Pasar", "kategori": "ai-tools", "kreator": "dimas-prakoso",
      "ringkas": "Satu kalimat jadi tiga caption.",
      "harga": 0, "aksi": "demo", "link": "https://example.com/?karya=caption-pasar",
      "unggulan": true, "dirilis": "2026-11-02",
      "video": { "file": "assets/video/caption-pasar.mp4", "sampul": "assets/karya/caption-pasar-2-s.webp", "durasi": "0:12", "judul": "Tiga caption dari satu kalimat" },
      "gambar": ["assets/karya/caption-pasar-1.webp", "assets/karya/caption-pasar-2.webp"], "kecil": "assets/karya/caption-pasar-1-s.webp", "tegak": "assets/kartu/caption-pasar.webp",
      "masalah": "Foto produk sudah siap, tapi unggahan tertunda karena bingung menulis caption. Caption Pasar mengubah catatan singkat menjadi tiga pilihan dengan gaya bahasa yang kamu tentukan.",
      "untuk": ["Penjual yang mengelola akun sendiri", "Admin media sosial dengan banyak produk", "Reseller yang butuh variasi caption"],
      "dapat": ["Akses alat lewat browser", "Tiga gaya bahasa: santai, rapi, lucu", "Tiga pilihan caption setiap kali buat"],
      "kata": ["copywriting", "instagram", "media sosial", "jualan"]
    },
    {
      "id": "resep-rumahan", "nama": "Resep Rumahan", "kategori": "produk-digital", "kreator": "sekar-ayuningtyas",
      "ringkas": "Buku digital 24 resep Nusantara.",
      "harga": 99000, "aksi": "beli", "link": "https://example.com/?karya=resep-rumahan",
      "unggulan": true, "dirilis": "2026-09-21",
      "video": { "file": "assets/video/resep-rumahan.mp4", "sampul": "assets/karya/resep-rumahan-2-s.webp", "durasi": "0:12", "judul": "Membuka tiga resep pertama" },
      "gambar": ["assets/karya/resep-rumahan-1.webp", "assets/karya/resep-rumahan-2.webp", "assets/karya/resep-rumahan-3.webp"], "kecil": "assets/karya/resep-rumahan-1-s.webp", "tegak": "assets/kartu/resep-rumahan.webp",
      "masalah": "Resep di internet sering tanpa takaran atau memakai bahan yang sulit dicari. Buku ini memuat masakan daerah dengan takaran jelas dan bahan yang ada di pasar dekat rumah.",
      "untuk": ["Anak kos dan pasangan baru", "Pemilik katering rumahan", "Perantau yang rindu masakan daerah"],
      "dapat": ["Buku PDF 64 halaman", "24 resep dengan takaran", "Daftar belanja siap cetak"],
      "kata": ["masakan", "makanan", "ebook", "kuliner", "dapur"]
    },
    {
      "id": "kemasan-kecil", "nama": "Kemasan Kecil", "kategori": "jasa", "kreator": "sekar-ayuningtyas",
      "ringkas": "Kemasan ramah untuk usaha makanan.",
      "harga": 750000, "aksi": "hubungi", "link": "https://example.com/?karya=kemasan-kecil",
      "unggulan": true, "dirilis": "2026-08-30",
      "gambar": ["assets/karya/kemasan-kecil-1.webp", "assets/karya/kemasan-kecil-2.webp", "assets/karya/kemasan-kecil-3.webp"], "kecil": "assets/karya/kemasan-kecil-1-s.webp", "tegak": "assets/kartu/kemasan-kecil.webp",
      "masalah": "Makanannya enak, tapi sampai di pelanggan dalam plastik kresek dan sering tumpah. Sekar memilihkan bentuk kemasan yang pas, merancang tampilannya, dan mencarikan ukuran yang bisa dipesan dalam jumlah kecil.",
      "untuk": ["Katering dan dapur rumahan", "Kedai kopi dan makanan ringan", "Usaha yang mulai menerima pesanan antar"],
      "dapat": ["Desain untuk 3 jenis kemasan", "Dua kali revisi", "Berkas siap cetak", "Daftar ukuran dan bahan untuk dipesan"],
      "kata": ["packaging", "desain", "umkm", "box", "makanan"]
    },
    {
      "id": "menulis-halaman-jualan", "nama": "Menulis Halaman Jualan", "kategori": "kelas-konten", "kreator": "nadia-rahmah",
      "ringkas": "Lima pelajaran, satu halaman jadi.",
      "harga": 249000, "aksi": "beli", "link": "https://example.com/?karya=menulis-halaman-jualan",
      "unggulan": true, "dirilis": "2026-12-05",
      "gambar": ["assets/karya/menulis-halaman-jualan-1.webp"], "kecil": "assets/karya/menulis-halaman-jualan-1-s.webp", "tegak": "assets/kartu/menulis-halaman-jualan.webp",
      "masalah": "Banyak halaman penjualan menjelaskan produk, tapi tidak menjawab kenapa orang perlu membelinya. Kelas ini menuntunmu menulis satu bagian per pelajaran sampai halamannya jadi.",
      "untuk": ["Pemilik usaha yang menulis sendiri", "Penulis lepas yang mau masuk ke copywriting", "Kreator yang akan merilis produk digital"],
      "dapat": ["5 video pelajaran", "Lembar kerja untuk setiap bagian", "Contoh halaman sebelum dan sesudah"],
      "kata": ["copywriting", "landing page", "belajar", "kursus"]
    },
    {
      "id": "video-produk-dari-hp", "nama": "Video Produk dari HP", "kategori": "kelas-konten", "kreator": "bagus-firmansyah",
      "ringkas": "Video rapi dengan HP dan jendela.",
      "harga": 199000, "aksi": "beli", "link": "https://example.com/?karya=video-produk-dari-hp",
      "unggulan": true, "dirilis": "2026-10-28",
      "gambar": ["assets/karya/video-produk-dari-hp-1.webp", "assets/karya/video-produk-dari-hp-2.webp", "assets/karya/video-produk-dari-hp-3.webp"], "kecil": "assets/karya/video-produk-dari-hp-1-s.webp", "tegak": "assets/kartu/video-produk-dari-hp.webp",
      "masalah": "Video produk sering goyang, gelap, dan terlalu panjang. Kelas ini mengajarkan tiga gerakan kamera dan satu pengaturan cahaya yang cukup untuk hampir semua produk kecil.",
      "untuk": ["Penjual di marketplace dan media sosial", "Pemilik usaha tanpa tim konten", "Pemula yang baru punya HP dan tripod"],
      "dapat": ["8 video pelajaran singkat", "Daftar alat di bawah Rp200.000", "Template urutan adegan 15 detik"],
      "kata": ["videografi", "konten", "reels", "belajar", "kursus"]
    },
    {
      "id": "rapikan-notulen", "nama": "Rapikan Notulen", "kategori": "ai-tools", "kreator": "dimas-prakoso",
      "ringkas": "Rekaman rapat jadi daftar tugas.",
      "harga": 49000, "aksi": "demo", "link": "https://example.com/?karya=rapikan-notulen",
      "unggulan": false, "dirilis": "2026-12-20",
      "video": { "file": "assets/video/rapikan-notulen.mp4", "sampul": "assets/karya/rapikan-notulen-2-s.webp", "durasi": "0:12", "judul": "Rapat 42 menit menjadi tiga tugas" },
      "gambar": ["assets/karya/rapikan-notulen-1.webp", "assets/karya/rapikan-notulen-2.webp"], "kecil": "assets/karya/rapikan-notulen-1-s.webp", "tegak": "assets/kartu/rapikan-notulen.webp",
      "masalah": "Rapat selesai, tapi tidak ada yang ingat siapa mengerjakan apa. Unggah rekamannya, lalu alat ini menyusun transkrip dan daftar tugas lengkap dengan nama dan tenggat.",
      "untuk": ["Tim kecil tanpa notulis", "Pekerja lepas yang sering bertemu klien", "Pengurus komunitas"],
      "dapat": ["Transkrip bahasa Indonesia", "Daftar tugas dengan nama dan tenggat", "Ekspor ke dokumen teks"],
      "kata": ["rapat", "transkrip", "produktivitas", "meeting"]
    },
    {
      "id": "preset-warna-senja", "nama": "Preset Warna Senja", "kategori": "produk-digital", "kreator": "bagus-firmansyah",
      "ringkas": "Foto mendung jadi hangat seketika.",
      "harga": 45000, "aksi": "beli", "link": "https://example.com/?karya=preset-warna-senja",
      "unggulan": false, "dirilis": "2026-12-17",
      "video": { "file": "assets/video/preset-warna-senja.mp4", "sampul": "assets/karya/preset-warna-senja-2-s.webp", "durasi": "0:12", "judul": "Sebelum dan sesudah preset Senja" },
      "gambar": ["assets/karya/preset-warna-senja-1.webp", "assets/karya/preset-warna-senja-2.webp", "assets/karya/preset-warna-senja-3.webp"], "kecil": "assets/karya/preset-warna-senja-1-s.webp", "tegak": "assets/kartu/preset-warna-senja.webp",
      "masalah": "Foto perjalanan dan produk sering terlihat pucat karena cuaca. Preset ini memberi nada hangat yang seragam, jadi satu feed terlihat senada tanpa mengedit satu per satu.",
      "untuk": ["Fotografer pemula", "Pengelola akun wisata dan kafe", "Kreator yang mengedit di HP"],
      "dapat": ["10 preset untuk HP dan komputer", "Panduan pemasangan", "Video cara menyesuaikan warna kulit"],
      "kata": ["foto", "fotografi", "editing", "lightroom", "filter"]
    },
    {
      "id": "papan-konten-30-hari", "nama": "Papan Konten 30 Hari", "kategori": "template", "kreator": "rani-kusumawardhani",
      "ringkas": "Rencana konten untuk sebulan.",
      "harga": 59000, "aksi": "beli", "link": "https://example.com/?karya=papan-konten-30-hari",
      "unggulan": false, "dirilis": "2026-12-12",
      "video": { "file": "assets/video/papan-konten-30-hari.mp4", "sampul": "assets/karya/papan-konten-30-hari-2-s.webp", "durasi": "0:12", "judul": "Memindahkan ide sampai tayang" },
      "gambar": ["assets/karya/papan-konten-30-hari-1.webp", "assets/karya/papan-konten-30-hari-2.webp", "assets/karya/papan-konten-30-hari-3.webp"], "kecil": "assets/karya/papan-konten-30-hari-1-s.webp", "tegak": "assets/kartu/papan-konten-30-hari.webp",
      "masalah": "Ide konten tersebar di catatan HP, chat, dan kepala. Papan ini mengumpulkan semuanya, lalu menunjukkan mana yang masih ide, sedang digarap, dan sudah tayang.",
      "untuk": ["Kreator yang mengunggah rutin", "Pemilik usaha yang mengelola konten sendiri", "Admin dengan lebih dari satu akun"],
      "dapat": ["Template Notion siap salin", "30 ide konten awal", "Tampilan papan dan kalender"],
      "kata": ["notion", "kalender konten", "media sosial", "perencanaan"]
    },
    {
      "id": "hitung-hpp", "nama": "Hitung HPP", "kategori": "produk-digital", "kreator": "yohanes-tandiono",
      "ringkas": "Hitung biaya bahan dan harga jual.",
      "harga": 0, "aksi": "demo", "link": "https://example.com/?karya=hitung-hpp",
      "unggulan": false, "dirilis": "2026-12-08",
      "gambar": ["assets/karya/hitung-hpp-1.webp", "assets/karya/hitung-hpp-2.webp"], "kecil": "assets/karya/hitung-hpp-1-s.webp", "tegak": "assets/kartu/hitung-hpp.webp",
      "masalah": "Harga jual sering ditentukan dengan melihat tetangga. Masukkan bahan dan target margin, lalu kalkulator ini menunjukkan harga yang menutup biaya dan tetap memberi untung.",
      "untuk": ["Penjual makanan dan minuman", "Pembuat kerajinan", "Usaha baru yang belum punya daftar harga"],
      "dapat": ["Kalkulator di browser", "Contoh isian untuk kopi susu", "Penjelasan rumus margin"],
      "kata": ["harga pokok", "keuangan", "margin", "umkm", "kalkulator"]
    },
    {
      "id": "ruang-klien", "nama": "Ruang Klien", "kategori": "template", "kreator": "rani-kusumawardhani",
      "ringkas": "Berkas, tagihan, dan kabar proyek.",
      "harga": 129000, "aksi": "beli", "link": "https://example.com/?karya=ruang-klien",
      "unggulan": false, "dirilis": "2026-11-10",
      "gambar": ["assets/karya/ruang-klien-1.webp", "assets/karya/ruang-klien-2.webp", "assets/karya/ruang-klien-3.webp"], "kecil": "assets/karya/ruang-klien-1-s.webp", "tegak": "assets/kartu/ruang-klien.webp",
      "masalah": "Klien bertanya hal yang sama berulang kali karena berkas dan kabar proyek tercecer di chat. Ruang Klien menaruh semuanya di satu halaman yang bisa mereka buka kapan saja.",
      "untuk": ["Pekerja lepas", "Studio dan agensi kecil", "Konsultan dengan beberapa klien"],
      "dapat": ["Template Notion siap salin", "Halaman berkas, tagihan, dan pesan", "Contoh pesan pembuka untuk klien"],
      "kata": ["notion", "freelance", "proyek", "invoice"]
    },
    {
      "id": "audit-landing-page", "nama": "Audit Landing Page", "kategori": "jasa", "kreator": "nadia-rahmah",
      "ringkas": "Catatan perbaikan halaman jualanmu.",
      "harga": 350000, "aksi": "hubungi", "link": "https://example.com/?karya=audit-landing-page",
      "unggulan": false, "dirilis": "2026-09-08",
      "gambar": ["assets/karya/audit-landing-page-1.webp", "assets/karya/audit-landing-page-2.webp"], "kecil": "assets/karya/audit-landing-page-1-s.webp", "tegak": "assets/kartu/audit-landing-page.webp",
      "masalah": "Pengunjung datang, lalu pergi, dan kamu tidak tahu bagian mana yang membuat mereka ragu. Nadia menandai masalahnya langsung di halamanmu dan mengurutkan mana yang diperbaiki dulu.",
      "untuk": ["Pemilik produk digital", "Usaha yang sudah beriklan", "Kreator dengan halaman penjualan sendiri"],
      "dapat": ["Tangkapan layar dengan catatan", "Urutan prioritas perbaikan", "Contoh kalimat pengganti", "Satu sesi tanya jawab lewat chat"],
      "kata": ["copywriting", "konversi", "review", "website"]
    }
  ],

  "halaman": [
    {
      "id": "pajang-karya", "judul": "Pajang karyamu di sini",
      "pembuka": "Showcase ini terbuka untuk member Monetin yang punya karya siap pakai. Siapkan bahan berikut supaya kurasinya cepat.",
      "bagian": [
        { "judul": "Yang perlu disiapkan", "daftar": ["Nama karya dan deskripsi satu baris", "Dua sampai tiga gambar dengan rasio 16:10", "Video demo singkat, kalau ada", "Penjelasan masalah, target pengguna, dan isi yang didapat", "Harga dan link tujuan milikmu sendiri"] },
        { "judul": "Yang kami lihat saat kurasi", "daftar": ["Karya sudah bisa dipakai atau dipesan hari ini", "Gambar menampilkan karya yang sebenarnya", "Semua aset milik sendiri atau berlisensi"] }
      ],
      "tombol": { "teks": "Buka Monetin", "link": "https://monetin.ai/" }
    },
    {
      "id": "pedoman-kurasi", "judul": "Pedoman kurasi",
      "pembuka": "Kami memilih karya berdasarkan kejelasan manfaatnya, bukan jumlah penjualannya. Karena itu halaman ini tidak menampilkan rating atau angka pembeli.",
      "bagian": [
        { "judul": "Karya yang diterima", "daftar": ["Buatan member sendiri", "Menjelaskan masalah yang diselesaikan", "Punya harga dan link yang jelas"] },
        { "judul": "Karya yang ditolak", "daftar": ["Memakai aset orang lain tanpa izin", "Menjanjikan hasil yang tidak bisa dibuktikan", "Belum bisa dipakai saat diajukan"] }
      ]
    },
    {
      "id": "kebijakan-privasi", "judul": "Kebijakan privasi",
      "pembuka": "Showcase ini tidak meminta akun dan tidak memasang pelacak.",
      "bagian": [
        { "judul": "Data pengunjung", "teks": "Kata kunci yang kamu ketik diproses di perangkatmu dan tidak kami simpan. Tidak ada cookie dari halaman ini." },
        { "judul": "Link ke luar", "teks": "Tombol utama setiap karya membuka situs milik kreatornya. Setelah itu, kebijakan privasi situs tersebut yang berlaku." }
      ]
    },
    {
      "id": "kredit-foto", "judul": "Kredit foto",
      "pembuka": "Foto di halaman ini berasal dari Unsplash dan dipakai sesuai Lisensi Unsplash. Orang dan tempat di dalam foto tidak terkait dengan karya atau kreator contoh.",
      "bagian": [
        { "judul": "Fotografer", "daftar": ["Aldino Hartan Putra", "Bench Accounting", "Brian Fathurohman", "Caramel", "Clair", "Compagnons", "Dane Deaner", "Demi DeHerrera", "Falaq Lazuardi", "Hannah Olinger", "Haryo Setyadi", "Hà Nguyễn", "Inna Safa", "Jakub Żerdzicki", "Jay", "Jonathan Borba", "Juan Encalada", "kimia kazemi", "Luke Southern", "Muhammad Ruqi Yaddin", "Narendra Dinata", "Nate Johnston", "Olya P", "Russell Barrientos", "Umar ben"] }
      ]
    },
    {
      "id": "ketentuan", "judul": "Ketentuan penggunaan",
      "pembuka": "Showcase ini mempertemukan pengunjung dengan karya member. Transaksi terjadi langsung antara kamu dan kreatornya.",
      "bagian": [
        { "judul": "Pembelian dan layanan", "teks": "Pembayaran, pengiriman, revisi, dan pengembalian dana mengikuti ketentuan masing-masing kreator. Tanyakan sebelum membeli kalau ada yang belum jelas." },
        { "judul": "Hak cipta", "teks": "Hak atas setiap karya tetap milik kreatornya. Lisensi pemakaian tertulis di halaman kreator tersebut." }
      ]
    }
  ],

  "catatan": "Semua karya, kreator, harga, dan kontak di halaman ini adalah data contoh."
};
