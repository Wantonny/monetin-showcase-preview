/* Tampilan Monetin Showcase — Obsidian Precision (Preview). Semua isi datang dari data.js. */
(() => {
  const D = window.SHOWCASE, $ = s => document.querySelector(s);
  const aman = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const tautan = u => /^(https?:|mailto:)/i.test(u || '') ? aman(u) : '#beranda';
  const kreator = id => D.kreator.find(k => k.id === id) || { id: '', nama: 'Kreator Monetin' };
  const kategori = id => D.kategori.find(k => k.id === id) || { id: '', nama: id };
  const milik = id => D.karya.filter(k => k.kreator === id);
  const harga = n => n ? 'Mulai dari Rp' + Number(n).toLocaleString('id-ID') : 'Gratis';
  const hargaRingkas = n => n ? 'Rp' + Number(n).toLocaleString('id-ID') : 'GRATIS';
  const terbaru = [...D.karya].sort((a, b) => b.dirilis.localeCompare(a.dirilis));
  const unggulan = D.karya.filter(k => k.unggulan);
  const batasBaru = Date.parse(terbaru[0]?.dirilis) - 21 * 864e5;
  const ikon = {
    kiri: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
    luar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    main: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>',
    tag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21m8-18-2 18"/></svg>',
    kilat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></svg>'
  };
  const AKSI = { beli: 'Beli Karya', demo: 'Coba Demo', hubungi: 'Hubungi Kreator' };
  const tenang = matchMedia('not screen, (prefers-reduced-motion:reduce), (min-height:2001px)');
  const bisaHover = matchMedia('(hover:hover) and (pointer:fine)');

  /* Tema gelap / terang */
  const terapkanTema = t => {
    const tema = t === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = tema;
    try { localStorage.setItem('monetin-theme', tema); } catch {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = tema === 'light' ? '#f6f8f7' : '#090c0b';
    const tombol = $('#ganti-tema');
    if (tombol) tombol.setAttribute('aria-label', tema === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
  };
  terapkanTema(document.documentElement.dataset.theme || 'dark');
  $('#ganti-tema')?.addEventListener('click', () => {
    terapkanTema(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  /* Shortcut platform label (⌘K di Mac, Ctrl K di lainnya) */
  const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
  const labelKunci = isMac ? '⌘K' : 'Ctrl K';
  document.querySelectorAll('.kunci').forEach(el => {
    if (el.textContent.trim() === '⌘K') el.textContent = labelKunci;
  });

  /* Komponen UI */
  const depan = id => aman(kreator(id).nama.split(' ')[0]);
  const gambar = (k, lebar = '30vw') => `<img src="${aman(k.kecil || k.gambar[0])}" ${k.kecil ? `srcset="${aman(k.kecil)} 600w, ${aman(k.gambar[0])} 1200w" sizes="(max-width:690px) 92vw, (max-width:1080px) ${lebar === '60vw' ? '92vw' : '46vw'}, ${lebar}"` : ''} width="600" height="375" alt="" loading="lazy" decoding="async">`;

  const kartu = (k, i = 0) => `<article class="kartu ungkap" style="--d:${(i % 3) * 65}ms">
      <div class="gbr">
        ${gambar(k)}
        <span class="harga-tag${k.harga ? '' : ' gratis'}">${hargaRingkas(k.harga)}</span>
      </div>
      <div class="ket">
        <p class="jenis">${aman(kategori(k.kategori).nama)}${Date.parse(k.dirilis) >= batasBaru ? '<span class="baru">BARU</span>' : ''}</p>
        <h3><a href="#karya-${aman(k.id)}">${aman(k.nama)}</a></h3>
        <p class="satu" title="${aman(k.ringkas)}">${aman(k.ringkas)}</p>
        <div class="kartu-bawah">
          <p class="oleh">oleh <a href="#kreator-${aman(k.kreator)}">${aman(kreator(k.kreator).nama)}</a></p>
          <span class="panah-kartu" aria-hidden="true">${ikon.luar}</span>
        </div>
      </div>
    </article>`;

  const kartuVideo = (k, i = 0) => `<article class="kartu tonton ungkap" style="--d:${(i % 4) * 55}ms">
      <div class="gbr">
        <img src="${aman(k.video.sampul || k.gambar[0])}" width="600" height="375" alt="" loading="lazy" decoding="async">
        <span class="putar">${ikon.main}</span>
        <span class="durasi">${aman(k.video.durasi)}</span>
        <span class="vid-bar" aria-hidden="true"><i></i></span>
      </div>
      <div class="ket">
        <h3><button type="button" data-video="${aman(k.id)}"><span class="sr">Putar video: </span>${aman(k.video.judul)}</button></h3>
        <p class="oleh">oleh <a href="#kreator-${aman(k.kreator)}">${aman(kreator(k.kreator).nama)}</a></p>
      </div>
    </article>`;

  const potret = o => `<a class="potret" style="--i:${D.kreator.indexOf(o) + 1}" href="#kreator-${aman(o.id)}"><img src="${aman(o.avatar)}" alt="" width="560" height="560" loading="lazy" decoding="async"><div><h3>${aman(o.nama)}</h3><p>${aman(o.keahlian)}</p><span class="karya-jml">${milik(o.id).length} karya</span></div></a>`;
  const kartuOrang = o => `<a class="orang" href="#kreator-${aman(o.id)}"><img src="${aman(o.avatar)}" alt="" width="88" height="88" loading="lazy">
      <div><h3>${aman(o.nama)}</h3><p>${aman(o.keahlian)}</p><p>${milik(o.id).length} karya</p></div></a>`;
  const grid = (list, buat = kartu, kelas = '') => `<div class="grid ${kelas}">${list.map((x, i) => buat(x, i)).join('')}</div>`;

  // Baru Dirilis: segmented kinetic switcher per bulan rilis
  const bulan = [...new Set(terbaru.map(k => k.dirilis.slice(0, 7)))].slice(0, 3);
  let bulanAktif = bulan[0];
  const namaBulan = b => new Date(b + '-15').toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const namaBulanSingkat = b => new Date(b + '-15').toLocaleDateString('id-ID', { month: 'long' });

  const map = () => {
    const jumlahAktif = terbaru.filter(k => k.dirilis.startsWith(bulanAktif)).length;
    return `<div class="map">
      <div class="map-atas">
        <div class="tab" role="tablist" aria-label="Bulan rilis">${bulan.map(b => `<button type="button" role="tab" id="tab-${b}" aria-controls="isi-${b}" aria-selected="${b === bulanAktif}" ${b === bulanAktif ? '' : 'tabindex="-1"'}>${namaBulanSingkat(b)}</button>`).join('')}</div>
        <p class="map-hitung" id="map-hitung">${namaBulan(bulanAktif)} · ${jumlahAktif} rilis</p>
      </div>
      ${bulan.map(b => `<div class="lembar" role="tabpanel" id="isi-${b}" aria-labelledby="tab-${b}" ${b === bulanAktif ? '' : 'hidden'}><div class="grid">${terbaru.filter(k => k.dirilis.startsWith(b)).slice(0, 5).map((k, i) => kartu(k, i)).join('')}<a class="semua" href="#kategori-semua">${ikon.luar}<span>Lihat semua karya</span><small>${D.karya.length} karya tersedia</small></a></div></div>`).join('')}
    </div>`;
  };

  const gelombang = () => {
    const item = [...D.karya, ...D.karya].map((k, i) => `<img src="${aman(k.tegak || k.gambar[0])}" alt="" width="96" height="96" loading="lazy" style="--g:${Math.sin(i * .9).toFixed(2)}">`).join('');
    return `<div class="deret" aria-hidden="true"><div class="deret-track">${item}${item}</div></div>`;
  };

  const kepala = (judul, teks = '', lanjut = '', h = 'h2', idx = '') => `<div class="kepala"><div>${idx ? `<span class="indeks">${idx}</span>` : ''}<${h}${h === 'h1' ? ' tabindex="-1"' : ''}>${aman(judul)}</${h}>${teks ? `<p>${teks}</p>` : ''}</div>${lanjut}</div>`;
  const jejak = (isi = '') => `<nav class="jejak" aria-label="Kembali"><a href="#beranda">${ikon.kiri}Halaman utama</a>${isi}</nav>`;
  const daftar = a => `<ul>${(a || []).map(x => `<li>${aman(x)}</li>`).join('')}</ul>`;

  /* Halaman */
  const beranda = () => {
    const video = D.karya.filter(k => k.video), utama = video.find(k => k.id === D.sorotan?.video) || video[0];
    return `
    <section data-seksi="unggulan" class="lebar">${kepala('Karya Unggulan', 'Pilihan terkurasi yang manfaatnya jelas dan siap langsung dipakai.', `<a class="lanjut" href="#kategori-semua">Semua karya${ikon.luar}</a>`, 'h2', '01 // KURASI PILIHAN')}${grid(unggulan.slice(0, 6), kartu, 'tangga')}</section>
    <section data-seksi="baru" class="lebar">${kepala('Baru Dirilis', 'Karya terbaru yang baru masuk ke etalase Monetin.', '', 'h2', '02 // RILIS TERKINI')}${map()}</section>
    <section data-seksi="video" class="lebar">${kepala('Video Demo', 'Arahkan kursor untuk pratinjau langsung, atau klik untuk layar penuh.', '', 'h2', '03 // PRATINJAU LANGSUNG')}${grid([utama, ...video.filter(k => k !== utama)].slice(0, 5), kartuVideo, 'layar-utama')}</section>
    <section data-seksi="kreator" class="orang-orang">${gelombang()}<div class="lebar">${kepala('Kenalan dengan Kreator', 'Para builder dan kreator di balik setiap karya di etalase ini.', '', 'h2', '04 // PEMBUAT KARYA')}${grid(D.kreator, potret, 'enam')}</div></section>`;
  };

  const cocok = q => {
    const kata = q.toLowerCase().split(/\s+/).filter(Boolean);
    return D.karya.filter(k => {
      const o = kreator(k.kreator);
      const teks = [k.nama, k.ringkas, k.masalah, o.nama, o.keahlian, kategori(k.kategori).nama, k.harga ? '' : 'gratis', ...(k.kata || [])].join(' ').toLowerCase();
      const awal = ' ' + teks.replace(/[^\p{L}\p{N}]+/gu, ' ');
      return kata.every(w => w.length < 4 ? awal.includes(' ' + w) || (/[^\p{L}\p{N}]/u.test(w) && teks.includes(w)) : teks.includes(w) || teks.includes(w.replace(/-/g, '')));
    });
  };

  const hasil = q => {
    const h = cocok(q);
    $('#kabar').textContent = h.length ? `${h.length} karya ditemukan` : 'Tidak ada karya yang cocok';
    return `<section class="lebar">` + (h.length
      ? kepala(`Hasil untuk “${q}”`, `${h.length} karya cocok dengan pencarianmu.`, '', 'h2', 'PENCARIAN') + grid(h)
      : `<div class="kosong"><h2>Belum ada karya untuk “${aman(q)}”</h2><p>Coba kata kunci yang lebih umum, atau mulai dari salah satu topik populer ini.</p><div class="usul">${['AI', 'Notion', 'keuangan', 'desain', 'copywriting', 'gratis'].map(x => `<button type="button" data-usul="${x}">${x}</button>`).join('')}</div></div>`) + `</section>`;
  };

  const halKategori = id => {
    const k = id === 'semua' ? { nama: 'Semua karya', deskripsi: 'Seluruh isi etalase, diurutkan dari yang paling baru.' }
      : id === 'unggulan' ? { nama: 'Unggulan', deskripsi: 'Pilihan terkurasi yang manfaatnya jelas dan siap dipakai.' } : D.kategori.find(x => x.id === id);
    if (!k) return;
    const list = id === 'semua' ? terbaru : id === 'unggulan' ? unggulan : terbaru.filter(x => x.kategori === id);
    return [k.nama, `<section class="lebar">${kepala(k.nama, aman(k.deskripsi), `<a class="lanjut" href="#beranda">${ikon.kiri}Beranda</a>`, 'h1', `KATEGORI // ${list.length} KARYA`)}<h2 class="sr">Daftar karya</h2>${list.length ? grid(list) : '<p>Belum ada karya di kategori ini.</p>'}</section>`];
  };

  const vid = (k, putar) => `<video src="${aman(k.video.file)}" poster="${aman(k.gambar[0])}" controls muted playsinline preload="${putar ? 'auto' : 'metadata'}" ${putar ? 'autoplay' : ''} aria-label="${aman(k.video.judul)}"></video>`;
  const halKarya = id => {
    const k = D.karya.find(x => x.id === id);
    if (!k) return;
    const o = kreator(k.kreator), kat = kategori(k.kategori), lain = milik(k.kreator).filter(x => x !== k);
    const besar = i => `<img src="${aman(k.gambar[i])}" alt="${aman(k.nama)}, tampilan ${i + 1}" width="1200" height="750">`;
    const media = [...(k.video ? [{ v: 1 }] : []), ...k.gambar.map((_, i) => ({ i }))];
    return [k.nama, `${jejak(`<a href="#kategori-${aman(kat.id)}">${aman(kat.nama)}</a>`)}
      <section class="detail">
        <div>
          <div class="panggung" id="panggung">${k.video ? vid(k) : besar(0)}</div>
          ${media.length > 1 ? `<div class="pilih">${media.map((m, n) => `<button type="button" data-m="${n}" aria-pressed="${!n}" aria-label="${m.v ? 'Video demo' : 'Gambar ' + (m.i + 1)}"><img src="${aman(m.i ? k.gambar[m.i] : k.kecil || k.gambar[0])}" alt="" width="240" height="150">${m.v ? `<span>${ikon.main}</span>` : ''}</button>`).join('')}</div>` : ''}
        </div>
        <div class="info">
          <p class="jenis">${aman(kat.nama)}${Date.parse(k.dirilis) >= batasBaru ? ' <span class="baru">BARU</span>' : ''}</p>
          <h1 tabindex="-1">${aman(k.nama)}</h1>
          <p>${aman(k.ringkas)}</p>
          <p class="harga">${harga(k.harga)}</p>
          <a class="tombol" href="${tautan(k.link)}" target="_blank" rel="noopener">${AKSI[k.aksi] || 'Lihat karya'}${ikon.luar}</a>
          <small>Membuka situs milik ${aman(o.nama)} di tab baru.</small>
          <h2 class="sr">Kreator</h2>${kartuOrang(o)}
        </div>
      </section>
      <section class="lebar merah"><div class="uraian">
        <div class="uraian-kolom"><span class="indeks">01 // MASALAH</span><h2>Masalah yang diselesaikan</h2><p>${aman(k.masalah)}</p></div>
        <div class="uraian-kolom"><span class="indeks">02 // TARGET</span><h2>Untuk siapa</h2>${daftar(k.untuk)}</div>
        <div class="uraian-kolom"><span class="indeks">03 // ISI PAKET</span><h2>Yang kamu dapat</h2>${daftar(k.dapat)}</div>
      </div></section>
      ${lain.length ? `<section class="lebar">${kepala('Karya lain dari ' + o.nama, '', '', 'h2', 'LAINNYA')}${grid(lain)}</section>` : ''}`,
      () => $('.pilih')?.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) return;
        const m = media[b.dataset.m];
        $('#panggung').innerHTML = m.v ? vid(k, true) : besar(m.i);
        document.querySelectorAll('.pilih button').forEach(x => x.setAttribute('aria-pressed', x === b));
      })];
  };

  const halKreator = id => {
    const o = D.kreator.find(x => x.id === id);
    if (!o) return;
    return [o.nama, `${jejak()}
      <section class="profil">
        <img src="${aman(o.avatar)}" alt="" width="560" height="560">
        <div>
          <span class="indeks">KREATOR TERVERIFIKASI</span>
          <h1 tabindex="-1">${aman(o.nama)}</h1>
          <p class="ahli">${aman(o.keahlian)}</p>
          <p class="bio">${aman(o.bio)}</p>
        </div>
        <div class="sisi">
          <h2>Keahlian</h2>
          <ul class="bidang">${o.bidang.map(x => `<li>${aman(x)}</li>`).join('')}</ul>
          <h2>Kontak</h2>
          <div class="kontak"><a href="mailto:${aman(o.email)}">${aman(o.email)}</a><br><a href="${tautan(o.situs)}" target="_blank" rel="noopener">Buka situs kreator</a></div>
        </div>
      </section>
      <section class="lebar">${kepala('Karya ' + o.nama.split(' ')[0], milik(id).length + ' karya tersedia di etalase', '', 'h2', 'PORTOFOLIO')}${grid(milik(id))}</section>`];
  };

  const halTeks = id => {
    const h = D.halaman.find(x => x.id === id);
    if (!h) return;
    return [h.judul, `${jejak()}<section class="lebar"><div class="teks"><span class="indeks">INFORMASI</span><h1 tabindex="-1">${aman(h.judul)}</h1><p>${aman(h.pembuka)}</p>
      ${h.bagian.map(b => `<h2>${aman(b.judul)}</h2>${b.teks ? `<p>${aman(b.teks)}</p>` : daftar(b.daftar)}`).join('')}
      ${h.tombol ? `<a class="tombol" href="${tautan(h.tombol.link)}" target="_blank" rel="noopener">${aman(h.tombol.teks)}${ikon.luar}</a>` : ''}</div></section>`];
  };

  const hilang = () => ['Tidak ditemukan', `${jejak()}<section class="lebar"><div class="teks"><span class="indeks">404</span><h1 tabindex="-1">Halaman ini tidak ada</h1><p>Karyanya mungkin sudah dipindahkan. Semua karya yang masih dipajang ada di halaman utama.</p><a class="tombol" href="#kategori-semua">Lihat semua karya</a></div></section>`];

  /* Animasi pegas mengikuti gulir (Kreator) */
  const PEGAS = 11;
  const batas = x => Math.min(1, Math.max(0, x));
  const ikutGulir = ({ pilih, ukur, sasaran, gambar }) => {
    let g, kini = 0, laju = 0, waktu = 0, jalan = 0;
    const tujuan = () => g.querySelector(':focus-visible') ? 1 : batas(sasaran(g));
    const langkah = t => {
      jalan = 0;
      if (!g?.isConnected) return;
      const tuju = tujuan(), dt = waktu ? Math.min(.034, (t - waktu) / 1000) : .016;
      waktu = t;
      laju += (PEGAS * PEGAS * (tuju - kini) - 2 * PEGAS * laju) * dt;
      kini = batas(kini + laju * dt);
      if (Math.abs(tuju - kini) < .0005 && Math.abs(laju) < .01) { kini = tuju; laju = 0; }
      gambar(g, kini);
      if (kini !== tuju) jalan = requestAnimationFrame(langkah); else waktu = 0;
    };
    const minta = () => { if (g && !jalan) jalan = requestAnimationFrame(langkah); };
    addEventListener('scroll', minta, { passive: true });
    addEventListener('resize', () => { if (g?.isConnected) { ukur(g); minta(); } });
    document.addEventListener('focusin', minta);
    const siap = () => {
      if (tenang.matches) { if (g?.isConnected) gambar(g, 1); g = null; return; }
      g = $(pilih);
      if (!g) return;
      ukur(g); kini = tujuan(); laju = 0; gambar(g, kini);
    };
    tenang.addEventListener('change', siap);
    return siap;
  };

  let foto = [];
  const gerakKreator = ikutGulir({
    pilih: '.enam',
    ukur: g => {
      const kartuEl = [...g.children], pusat = (kartuEl[0].offsetLeft + Math.max(...kartuEl.map(k => k.offsetLeft + k.offsetWidth))) / 2;
      foto = kartuEl.map((k, i) => ({
        img: k.querySelector('img'), teks: k.querySelector('div'), j: i - (kartuEl.length - 1) / 2,
        x: pusat - k.offsetLeft - k.offsetWidth / 2,
        y: kartuEl[0].offsetTop - k.offsetTop - new DOMMatrix(getComputedStyle(k).transform).f,
      }));
    },
    sasaran: g => {
      if (innerWidth <= 690) return 1;
      const atas = g.getBoundingClientRect().top, mulai = innerHeight - foto[0].img.offsetHeight * .5;
      const sisa = document.documentElement.scrollHeight - innerHeight - scrollY;
      const akhir = Math.max(innerHeight * .28, atas - sisa + 20);
      return (mulai - atas) / Math.max(160, mulai - akhir);
    },
    gambar: (g, val) => {
      const e = val * val * (3 - 2 * val), s = 1 - (e + val) / 2;
      foto.forEach(({ img, teks, j, x, y }) => {
        img.style.transform = s < .001 ? '' : `translate(${((x + j * 14) * s).toFixed(2)}px,${(y * s).toFixed(2)}px) rotate(${(j * 6 * s).toFixed(2)}deg)`;
        teks.style.opacity = batas((val - .7) / .25).toFixed(3);
      });
      g.classList.toggle('menumpuk', val < .9);
    },
  });

  /* Posisi kapsul aktif di tab Baru Dirilis */
  const selaraskanTab = () => {
    const tab = $('.tab');
    const aktif = tab?.querySelector('[aria-selected="true"]');
    if (!tab || !aktif) return;
    tab.style.setProperty('--tx', aktif.offsetLeft + 'px');
    tab.style.setProperty('--tw', aktif.offsetWidth + 'px');
  };

  /* Scroll-triggered stagger reveal */
  let pengamat;
  const pasangReveal = () => {
    pengamat?.disconnect();
    const daftarEl = [...document.querySelectorAll('.ungkap')];
    if (tenang.matches || !('IntersectionObserver' in window)) {
      daftarEl.forEach(el => el.classList.add('tampil'));
      return;
    }
    pengamat = new IntersectionObserver(entries => {
      entries.forEach(ent => {
        if (ent.isIntersecting) {
          ent.target.classList.add('tampil');
          pengamat.unobserve(ent.target);
        }
      });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    daftarEl.forEach(el => pengamat.observe(el));
  };

  /* Header, progress bar, dan active nav pill */
  const kepalaSitus = $('#bilah'), menu = $('#bagian'), progres = $('#progres');
  const bilah = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const rasio = batas(scrollY / maxScroll);
    progres.style.setProperty('--gulir', rasio.toFixed(4));
    progres.style.setProperty('--ada-gulir', scrollY > 12 ? 1 : 0);
    kepalaSitus.classList.toggle('tergulir', scrollY > 24);

    const rumah = kini === 'beranda';
    const dibaca = rumah ? [...document.querySelectorAll('[data-seksi]')].filter(s => s.querySelector('h2').getBoundingClientRect().top < innerHeight * .45).pop()?.dataset.seksi : '';
    let garis;
    menu.querySelectorAll('a').forEach(a => {
      if (a.dataset.bagian === dibaca) { a.setAttribute('aria-current', 'true'); garis = a; } else a.removeAttribute('aria-current');
    });
    menu.style.setProperty('--ada', garis ? 1 : 0);
    if (garis) { menu.style.setProperty('--kiri', garis.offsetLeft + 'px'); menu.style.setProperty('--lebar', garis.offsetWidth + 'px'); }
  };
  addEventListener('scroll', bilah, { passive: true });
  addEventListener('resize', () => { bilah(); selaraskanTab(); });
  document.fonts?.ready.then(() => { bilah(); selaraskanTab(); });

  /* Routing & render halaman */
  const cari = $('#cari'), posisi = {};
  let kini = null, mundur = false, klik = false, asal = null;
  const rute = () => location.hash.slice(1) || 'beranda';
  try { history.scrollRestoration = 'manual'; } catch {}
  addEventListener('scroll', () => { if (rute() === kini) posisi[kini] = scrollY; }, { passive: true });

  const isiBeranda = () => {
    const q = cari.value.trim();
    $('#hero').classList.toggle('ringkas', !!q);
    $('#hapus-cari').hidden = !cari.value;
    if (!q) $('#kabar').textContent = '';
    $('#isi').innerHTML = q ? hasil(q) : beranda();
    pasangReveal();
    selaraskanTab();
    gerakKreator();
    bilah();
  };

  const tampil = () => {
    const r = rute(), awal = kini === null;
    if (r === kini) return;
    if ($('#pemutar').open) $('#pemutar').close();
    if ($('#palet').open) $('#palet').close();
    kini = r;
    const [, jenis, id] = r.match(/^(kategori|karya|kreator)-(.+)$/) || [];
    const rumah = r === 'beranda';
    document.documentElement.classList.toggle('rumah', rumah);
    $('#hero').hidden = !rumah;
    $('#kategori').hidden = !(rumah || jenis === 'kategori');
    const aktif = rumah ? '' : id;
    if (rumah) $('#kategori').scrollLeft = 0;
    document.querySelectorAll('#kategori a').forEach(a => {
      const ya = !rumah && a.dataset.id === aktif;
      ya ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
      if (ya) { const n = $('#kategori'); n.scrollLeft = a.offsetLeft - (n.clientWidth - a.offsetWidth) / 2; }
    });
    let pasang;
    if (rumah) { document.title = 'Monetin Showcase'; isiBeranda(); }
    else {
      const h = (jenis === 'kategori' ? halKategori(id) : jenis === 'karya' ? halKarya(id) : jenis === 'kreator' ? halKreator(id) : halTeks(r)) || hilang();
      document.title = h[0] + ' · Monetin Showcase';
      $('#isi').innerHTML = h[1];
      pasang = h[2];
      pasangReveal();
    }
    pasang?.();
    if (!awal) $(rumah ? '#hero h1' : '#isi h1')?.focus({ preventScroll: true });
    scrollTo(0, mundur ? posisi[r] || 0 : 0);
    if (rumah) { gerakKreator(); selaraskanTab(); }
    mundur = false;
    bilah();
  };

  addEventListener('hashchange', () => {
    mundur = !klik; klik = false;
    const g = asal; asal = null;
    if (mundur || !g?.isConnected || !document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) return tampil();
    g.style.viewTransitionName = 'karya';
    const t = document.startViewTransition(() => { g.style.viewTransitionName = ''; tampil(); const p = $('#panggung'); if (p) p.style.viewTransitionName = 'karya'; });
    t.finished.finally(() => { const p = $('#panggung'); if (p) p.style.viewTransitionName = ''; });
  });

  /* Bagian tetap: telemetri, kategori dengan hitungan, hero H1 kinetic, kipas 3D, footer */
  const jmlVideo = D.karya.filter(k => k.video).length;
  $('#telemetri').innerHTML = `<span><b>${D.karya.length}</b> KARYA TERKURASI</span><span class="pisah" aria-hidden="true">/</span><span><b>${D.kreator.length}</b> KREATOR</span><span class="pisah" aria-hidden="true">/</span><span><b>${jmlVideo}</b> VIDEO DEMO</span><span class="pisah" aria-hidden="true">/</span><span><b>0</b> PELACAK</span>`;

  const hitungKat = id => id === 'semua' ? D.karya.length : id === 'unggulan' ? unggulan.length : D.karya.filter(k => k.kategori === id).length;
  $('#kategori').innerHTML = [['semua', 'Semua'], ['unggulan', 'Unggulan'], ...D.kategori.map(k => [k.id, k.nama])]
    .map(([id, nama]) => `<a href="#kategori-${aman(id)}" data-id="${aman(id)}">${aman(nama)}<span class="jml">${hitungKat(id)}</span></a>`).join('');

  let n = 0;
  [...$('#hero h1').childNodes].forEach(e => {
    const isi = e.textContent.replace(/\S+/g, x => `<span class="k-wrap"><span class="k" style="--n:${n++}">${aman(x)}</span></span>`);
    if (e.nodeType === 1) e.innerHTML = isi; else e.replaceWith(document.createRange().createContextualFragment(isi));
  });

  const kipasData = (D.sorotan?.kipas || []).map(id => D.karya.find(k => k.id === id)).filter(Boolean);
  $('#kipas').innerHTML = kipasData.map((k, i) => {
    const x = i - (kipasData.length - 1) / 2;
    return `<li style="--i:${x};--j:${Math.abs(x)}" data-sisi="${x > 0 ? 'kanan' : 'kiri'}">
      <a href="#karya-${aman(k.id)}" aria-label="${aman(k.nama)}, oleh ${aman(kreator(k.kreator).nama)}">
        <img src="${aman(k.tegak || k.gambar[0])}" alt="" width="480" height="600">
        <div class="kipas-hud" aria-hidden="true"><strong>${aman(k.nama)}</strong><span>${hargaRingkas(k.harga)} · ${depan(k.kreator)}</span></div>
      </a>
      ${Math.abs(x) === 2 ? `<span class="nama" aria-hidden="true">@${depan(k.kreator).toLowerCase()}</span>` : ''}
    </li>`;
  }).join('');

  // Interaksi 3D parallax halus pada kipas hero
  if (bisaHover.matches && !tenang.matches) {
    const panggungKipas = $('.kipas-panggung'), deck = $('#kipas');
    panggungKipas?.addEventListener('pointermove', e => {
      const r = panggungKipas.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - .5) * 2;
      const ny = ((e.clientY - r.top) / r.height - .5) * 2;
      deck.style.setProperty('--deck-ry', `${(nx * 4.5).toFixed(2)}deg`);
      deck.style.setProperty('--deck-rx', `${(-ny * 3.5).toFixed(2)}deg`);
    }, { passive: true });
    panggungKipas?.addEventListener('pointerleave', () => {
      deck.style.setProperty('--deck-ry', '0deg');
      deck.style.setProperty('--deck-rx', '0deg');
    });
  }

  $('#kaki').innerHTML = `<section class="undang">
      <div class="tumpuk" aria-hidden="true">${kipasData.slice(1, 4).map((k, i) => `<img src="${aman(k.tegak || k.gambar[0])}" alt="" width="480" height="600" loading="lazy" style="--i:${i - 1}">`).join('')}</div>
      <div><span class="indeks">TERBUKA UNTUK MEMBER</span><h2>Pajang karyamu di sini</h2><p>Punya template, jasa, atau AI tool yang sudah jadi? Tunjukkan ke calon pembeli pertamamu di Monetin Showcase.</p></div>
      <a class="tombol" href="#pajang-karya">Lihat cara memajang${ikon.luar}</a>
    </section>
    <div class="dasar">
      <a class="merek" href="#beranda"><span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 18V6l7 8.5L19 6v12"/></svg></span><span class="merek-teks">Monetin <i>Showcase</i></span></a>
      <nav aria-label="Kebijakan">${D.halaman.filter(h => h.id !== 'pajang-karya').map(h => `<a href="#${aman(h.id)}">${aman(h.judul)}</a>`).join('')}</nav>
      <p>${aman(D.catatan)}</p>
    </div>`;

  /* Command Palette (⌘K / Ctrl+K / /) */
  const palet = $('#palet'), paletInput = $('#palet-cari'), paletHasil = $('#palet-hasil');
  let itemPalet = [], indeksPalet = 0;

  const bangunItemPalet = q => {
    const teks = q.trim().toLowerCase();
    const grup = [];
    const cocokKarya = teks ? cocok(teks).slice(0, 6) : unggulan.slice(0, 4);
    if (cocokKarya.length) {
      grup.push({
        nama: teks ? 'Karya cocok' : 'Karya unggulan',
        isi: cocokKarya.map(k => ({
          jenis: 'karya', judul: k.nama, sub: `${kategori(k.kategori).nama} · ${kreator(k.kreator).nama}`,
          meta: hargaRingkas(k.harga), img: k.kecil || k.gambar[0], aksi: () => { klik = true; location.hash = 'karya-' + k.id; }
        }))
      });
    }
    const cocokKreator = D.kreator.filter(o => !teks || [o.nama, o.keahlian, ...o.bidang].join(' ').toLowerCase().includes(teks)).slice(0, 3);
    if (cocokKreator.length) {
      grup.push({
        nama: 'Kreator',
        isi: cocokKreator.map(o => ({
          jenis: 'kreator', bulat: true, judul: o.nama, sub: o.keahlian,
          meta: `${milik(o.id).length} karya`, img: o.avatar, aksi: () => { klik = true; location.hash = 'kreator-' + o.id; }
        }))
      });
    }
    const cocokKat = D.kategori.filter(k => !teks || (k.nama + ' ' + k.deskripsi).toLowerCase().includes(teks));
    if (cocokKat.length) {
      grup.push({
        nama: 'Kategori',
        isi: cocokKat.map(k => ({
          jenis: 'kategori', ikon: ikon.tag, judul: k.nama, sub: k.deskripsi,
          meta: `${hitungKat(k.id)}`, aksi: () => { klik = true; location.hash = 'kategori-' + k.id; }
        }))
      });
    }
    const aksiCepat = [
      {
        jenis: 'aksi', ikon: ikon.kilat,
        judul: document.documentElement.dataset.theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap',
        sub: 'Ubah atmosfer tampilan seketika', meta: 'TEMA',
        aksi: () => terapkanTema(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
      },
      {
        jenis: 'aksi', ikon: ikon.luar, judul: 'Lihat semua karya', sub: `Jelajahi seluruh ${D.karya.length} karya di etalase`, meta: 'ETALASE',
        aksi: () => { klik = true; location.hash = 'kategori-semua'; }
      },
      {
        jenis: 'aksi', ikon: ikon.luar, judul: 'Pajang karyamu di Monetin Showcase', sub: 'Panduan kurasi dan persyaratan member', meta: 'PANDUAN',
        aksi: () => { klik = true; location.hash = 'pajang-karya'; }
      }
    ].filter(a => !teks || (a.judul + ' ' + a.sub + ' ' + a.meta).toLowerCase().includes(teks));
    if (aksiCepat.length) grup.push({ nama: 'Aksi cepat', isi: aksiCepat });

    itemPalet = [];
    if (!grup.length) {
      paletHasil.innerHTML = `<div class="palet-kosong">Tidak ada hasil untuk “${aman(q)}”. Coba kata kunci lain seperti <b>AI</b>, <b>Notion</b>, atau <b>keuangan</b>.</div>`;
      return;
    }
    let idx = 0;
    paletHasil.innerHTML = grup.map(g => {
      const baris = g.isi.map(it => {
        const i = idx++;
        itemPalet.push(it);
        const visual = it.img
          ? `<img src="${aman(it.img)}" alt="" loading="lazy">`
          : `<span class="palet-ikon" aria-hidden="true">${it.ikon}</span>`;
        return `<button type="button" class="palet-item${it.bulat ? ' bulat' : ''}" role="option" data-idx="${i}" aria-selected="${i === 0}">${visual}<span class="palet-teks"><strong>${aman(it.judul)}</strong><span>${aman(it.sub)}</span></span><span class="palet-meta">${aman(it.meta)}</span></button>`;
      }).join('');
      return `<div class="palet-grup">${aman(g.nama)}</div>${baris}`;
    }).join('');
    indeksPalet = 0;
  };

  const sorotPalet = i => {
    if (!itemPalet.length) return;
    indeksPalet = (i + itemPalet.length) % itemPalet.length;
    paletHasil.querySelectorAll('.palet-item').forEach((el, n) => {
      const ya = n === indeksPalet;
      el.setAttribute('aria-selected', ya);
      if (ya) el.scrollIntoView({ block: 'nearest' });
    });
  };

  const bukaPalet = () => {
    if (palet.open) return;
    paletInput.value = '';
    bangunItemPalet('');
    palet.showModal();
    paletInput.focus();
  };
  const tutupPalet = () => { if (palet.open) palet.close(); };

  $('#buka-cari').addEventListener('click', bukaPalet);
  $('#hero-palet')?.addEventListener('click', bukaPalet);
  $('#palet-tutup').addEventListener('click', tutupPalet);
  palet.addEventListener('click', e => { if (e.target === palet) tutupPalet(); });
  paletInput.addEventListener('input', () => bangunItemPalet(paletInput.value));
  paletHasil.addEventListener('mousemove', e => {
    const btn = e.target.closest('.palet-item');
    if (btn) sorotPalet(Number(btn.dataset.idx));
  });
  paletHasil.addEventListener('click', e => {
    const btn = e.target.closest('.palet-item');
    if (!btn) return;
    const it = itemPalet[Number(btn.dataset.idx)];
    tutupPalet();
    it?.aksi();
  });
  paletInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); tutupPalet(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sorotPalet(indeksPalet + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sorotPalet(indeksPalet - 1); }
    else if (e.key === 'Enter' && itemPalet[indeksPalet]) {
      e.preventDefault();
      const it = itemPalet[indeksPalet];
      tutupPalet();
      it.aksi();
    }
  });

  // Global keyboard shortcuts: ⌘K / Ctrl+K untuk Command Palette, '/' untuk fokus cepat
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palet.open ? tutupPalet() : bukaPalet();
      return;
    }
    const fokusInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if (e.key === '/' && !fokusInput && !palet.open && !$('#pemutar').open) {
      e.preventDefault();
      bukaPalet();
      return;
    }
    if (e.code === 'Space' && $('#pemutar').open) {
      const v = $('#pemutar video');
      if (v && document.activeElement?.tagName !== 'A' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault();
        v.paused ? v.play() : v.pause();
      }
    }
  });

  /* Interaksi pencarian hero, navigasi, tab, video, dan 3D tilt */
  cari.addEventListener('input', () => { isiBeranda(); });
  $('#form-cari').addEventListener('submit', e => { e.preventDefault(); cari.blur(); });
  $('#hapus-cari').addEventListener('click', () => { cari.value = ''; isiBeranda(); cari.focus(); });
  $('#pintasan-cari')?.addEventListener('click', e => {
    const b = e.target.closest('[data-cepat]');
    if (!b) return;
    cari.value = b.dataset.cepat;
    isiBeranda();
    cari.focus();
  });

  const pulangDulu = () => { if (kini !== 'beranda') { klik = true; location.hash = 'beranda'; kini = null; tampil(); } };
  menu.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    const dariLuar = kini !== 'beranda';
    posisi[kini] = scrollY;
    if (cari.value) { cari.value = ''; if (!dariLuar) isiBeranda(); }
    pulangDulu();
    const h = $(`[data-seksi=${a.dataset.bagian}] h2`);
    scrollTo({ top: h.getBoundingClientRect().top + scrollY - kepalaSitus.offsetHeight - 24, behavior: dariLuar || tenang.matches ? 'instant' : 'smooth' });
  });

  const main = $('#pemutar'), tutup = () => main.close();
  main.addEventListener('close', () => { main.querySelector('.layar').innerHTML = ''; });
  main.addEventListener('click', e => { if (e.target === main || e.target.closest('.tutup')) tutup(); });

  document.addEventListener('click', e => {
    posisi[kini] = scrollY;
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      if (a.id === 'lewati') { e.preventDefault(); $('#isi').tabIndex = -1; $('#isi').focus(); return; }
      const pulang = a.getAttribute('href') === '#beranda' && !a.classList.contains('merek');
      klik = !pulang && a.getAttribute('href').slice(1) !== kini;
      asal = /^#karya-/.test(a.getAttribute('href')) ? a.closest('.kartu')?.querySelector('.gbr') || a.closest('.kipas a') : null;
      if (a.getAttribute('href') === '#beranda' && a.classList.contains('merek')) {
        cari.value = ''; bulanAktif = bulan[0];
        if (kini === 'beranda') { e.preventDefault(); isiBeranda(); scrollTo({ top: 0, behavior: tenang.matches ? 'instant' : 'smooth' }); }
      }
      if (main.open) tutup();
      return;
    }
    const u = e.target.closest('[data-usul]');
    if (u) { cari.value = u.dataset.usul; isiBeranda(); return; }
    const v = e.target.closest('[data-video]');
    if (v) {
      const k = D.karya.find(x => x.id === v.dataset.video);
      main.querySelector('.layar').innerHTML = vid(k, true);
      main.querySelector('h2').textContent = k.video.judul;
      main.querySelector('.modal-sub').textContent = `${k.nama}, oleh ${kreator(k.kreator).nama}`;
      main.querySelector('.bawah a').href = '#karya-' + k.id;
      main.showModal();
    }
  });

  const pilihTab = t => {
    const semua = [...t.parentNode.children], dari = semua.findIndex(x => x.ariaSelected === 'true'), ke = semua.indexOf(t);
    if (dari === ke) return;
    bulanAktif = bulan[ke];
    t.parentNode.querySelectorAll('[role=tab]').forEach(x => {
      const ya = x === t;
      x.setAttribute('aria-selected', ya); x.tabIndex = ya ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !ya;
    });
    selaraskanTab();
    const jumlahAktif = terbaru.filter(k => k.dirilis.startsWith(bulanAktif)).length;
    const hit = $('#map-hitung');
    if (hit) hit.textContent = `${namaBulan(bulanAktif)} · ${jumlahAktif} rilis`;
    const lembar = document.getElementById(t.getAttribute('aria-controls'));
    lembar.style.setProperty('--arah', Math.sign(ke - dari));
    lembar.classList.remove('ganti');
    void lembar.offsetWidth;
    lembar.classList.add('ganti');
    pasangReveal();
    gerakKreator();
  };
  $('#isi').addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) pilihTab(t); });
  $('#isi').addEventListener('keydown', e => {
    const t = e.target.closest('[role=tab]'), arah = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!t || !arah) return;
    const s = [...t.parentNode.children], b = s[(s.indexOf(t) + arah + s.length) % s.length];
    pilihTab(b); b.focus(); e.preventDefault();
  });

  // 3D magnetic tilt + specular spotlight pada kartu karya
  if (bisaHover.matches && !tenang.matches) {
    let kartuAktif = null;
    const resetKartu = k => {
      if (!k) return;
      k.style.setProperty('--rx', '0deg');
      k.style.setProperty('--ry', '0deg');
    };
    $('#isi').addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const k = e.target.closest('.kartu');
      if (kartuAktif && kartuAktif !== k) resetKartu(kartuAktif);
      kartuAktif = k;
      if (!k) return;
      const r = k.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      k.style.setProperty('--sx', `${(e.clientX - r.left).toFixed(1)}px`);
      k.style.setProperty('--sy', `${(e.clientY - r.top).toFixed(1)}px`);
      k.style.setProperty('--ry', `${((px - .5) * 6.5).toFixed(2)}deg`);
      k.style.setProperty('--rx', `${((.5 - py) * 5.5).toFixed(2)}deg`);
    }, { passive: true });
    $('#isi').addEventListener('pointerleave', () => { resetKartu(kartuAktif); kartuAktif = null; });
  }

  // Hover pratinjau video demo + live progress bar tipis
  if (bisaHover.matches && !tenang.matches) {
    let cuplikan, kartuVid, rafVid;
    const stop = () => {
      cancelAnimationFrame(rafVid);
      if (kartuVid) {
        kartuVid.classList.remove('memutar');
        kartuVid.style.setProperty('--vp', '0');
      }
      cuplikan?.remove();
      cuplikan = null; kartuVid = null;
    };
    const tickBar = () => {
      if (!cuplikan || !kartuVid) return;
      if (cuplikan.duration > 0) {
        kartuVid.style.setProperty('--vp', (cuplikan.currentTime / cuplikan.duration).toFixed(4));
      }
      rafVid = requestAnimationFrame(tickBar);
    };
    $('#isi').addEventListener('mouseover', e => {
      const c = e.target.closest('.tonton');
      if (c && cuplikan && c.contains(cuplikan)) return;
      stop();
      const btn = c?.querySelector('[data-video]');
      const k = btn && D.karya.find(x => x.id === btn.dataset.video);
      if (!k) return;
      kartuVid = c;
      cuplikan = Object.assign(document.createElement('video'), { src: k.video.file, muted: true, loop: true, playsInline: true });
      cuplikan.setAttribute('aria-hidden', 'true');
      c.querySelector('.gbr img').after(cuplikan);
      cuplikan.play().then(() => {
        if (kartuVid === c) {
          c.classList.add('memutar');
          rafVid = requestAnimationFrame(tickBar);
        }
      }).catch(() => {});
    });
    $('#isi').addEventListener('mouseleave', stop);
  }

  tampil();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.classList.add('siap');
    selaraskanTab();
  }));
})();
