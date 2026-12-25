# PRD Website Masjid AN NUR

Status: Draf, menunggu persetujuan · Versi 1 · 25 Des 2026

## Ringkasan

Website informasi untuk Masjid AN NUR di Dusun Kendal, Desa Wareng, Kecamatan Punung, Kabupaten Pacitan. Website ini membantu musafir menemukan tempat salat dan istirahat, serta membantu jamaah mengecek jadwal salat dan menghubungi takmir.

Versi pertama tayang Jumat, 1 Januari 2027, dengan fitur inti. Bagian lain seperti tim ulama, berita, dan acara menyusul setelah isinya siap.

## Latar belakang dan masalah

Klien ingin musafir dalam perjalanan jauh mudah menemukan tempat salat dan istirahat di Masjid AN NUR. Belum ada data yang menunjukkan berapa banyak musafir singgah saat ini, sehingga angka dasar dicatat selama bulan pertama.

Pengunjung perlu tiga jawaban dengan cepat: di mana lokasinya, fasilitas apa yang tersedia, dan kapan waktu salat.

## Tujuan dan KPI

Tujuan utama: musafir dapat menemukan dan menuju Masjid AN NUR untuk salat dan istirahat.

| Indikator | Cara ukur | Target |
| --- | --- | --- |
| Klik tombol “Petunjuk arah” | Analitik website | Dicatat bulan pertama, target ditetapkan setelahnya |
| Kunjungan dari ponsel | Analitik website | Dicatat bulan pertama, target ditetapkan setelahnya |
| Kecepatan muat halaman utama | Uji di ponsel dengan koneksi 4G | Di bawah 3 detik |
| Akurasi jadwal salat | Cek silang beberapa tanggal dengan jadwal resmi Kemenag | Sesuai untuk tanggal yang dicek |

## Pengguna dan perjalanan utama

Pengguna utama adalah musafir yang membuka website dari ponsel di perjalanan, sering dengan koneksi tidak stabil. Pengguna kedua adalah jamaah sekitar yang mengecek jadwal salat atau ingin berdonasi.

Perjalanan utama musafir:

1. Mencari masjid di sepanjang jalur perjalanan.
2. Membuka website dan melihat fasilitas.
3. Melihat jadwal salat hari ini.
4. Menekan “Petunjuk arah” dan membuka Google Maps.
5. Tiba di masjid.

Perjalanan jamaah: membuka website, mengecek jadwal salat, lalu menghubungi takmir untuk donasi.

## Ruang lingkup

Versi pertama memuat fitur inti. Bagian lain ditunda sampai isinya siap.

**Termasuk di versi pertama:**

- Beranda, jadwal salat, fasilitas, lokasi dan kontak, donasi, dan galeri
- Tombol petunjuk arah ke Google Maps
- Bahasa Indonesia

**Tidak termasuk (ditunda):**

- Tim ulama, berita, acara, dan blog
- Layanan lain seperti pendidikan Islam dan bantuan zakat
- Newsletter
- Pembayaran donasi online dan bilah progres donasi
- Pilihan lokasi, karena masjid hanya memiliki satu lokasi
- Kegiatan dan kajian rutin, yang bisa ditambahkan nanti

## Fitur dan halaman

| Bagian | Isi | Prioritas |
| --- | --- | --- |
| Beranda | Foto masjid, nama, pesan utama, tombol “Petunjuk arah”, dan jadwal salat hari ini | Must |
| Jadwal salat | Subuh, Dzuhur, Ashar, Maghrib, Isya, dan Jumat (tampil pada hari Jumat) | Must |
| Fasilitas | Parkir motor dan mobil, kamar mandi putra dan putri, Wi-Fi gratis, air minum, tempat cas HP, dan kamar istirahat | Must |
| Lokasi dan kontak | Alamat lengkap, kode pos 63553, peta, tombol petunjuk arah, dan kontak takmir | Must |
| Donasi | Nama dan kontak Imam Muazin (takmir), nomor menyusul. Tanpa rekening dan tanpa pembayaran online | Must |
| Galeri | Foto masjid yang sudah ada | Must |

## Persyaratan non-fungsional

- **Perangkat:** mobile-first. Diuji pada layar ponsel dengan lebar sekitar 360 px sebelum tablet dan desktop.
- **Kecepatan:** halaman utama terbuka dalam waktu di bawah 3 detik pada jaringan 4G.
- **Ukuran gambar:** foto dikompres agar ringan. Ukuran per foto ditetapkan saat pengerjaan.
- **Aksesibilitas:** kontras teks minimal 4,5:1, target sentuh minimal sekitar 44 px, dan alt text pada setiap foto.
- **SEO lokal:** judul dan deskripsi halaman memuat “Masjid AN NUR Punung Pacitan”. Alamat harus sama dengan data di Google Maps.
- **Keamanan:** website diakses lewat HTTPS.
- **Bahasa:** Bahasa Indonesia.

## Sumber jadwal salat

Jadwal salat diambil dari layanan pihak ketiga, api.myquran.com, yang menyajikan data Kemenag Bimas Islam per kabupaten. Layanan ini bukan situs resmi Kemenag. Data untuk Kabupaten Pacitan sudah tersedia.

Contoh jadwal untuk Jumat, 1 Januari 2027, Kabupaten Pacitan:

| Waktu | Jam |
| --- | --- |
| Subuh | 03.58 |
| Dzuhur | 11.42 |
| Ashar | 15.08 |
| Maghrib | 18.00 |
| Isya | 19.16 |

Karena data bersifat per kabupaten, koordinat pin tidak dipakai untuk jadwal. Koordinat hanya dipakai untuk tombol petunjuk arah.

Usulan teknis:

1. Website menyimpan jadwal setahun lebih dulu, tidak memanggil layanan setiap kali dibuka.
2. Jika layanan gagal, website tetap menampilkan jadwal terakhir yang tersimpan.
3. Sebelum tayang, beberapa tanggal dicek silang dengan jadwal resmi Kemenag, termasuk 1 Januari 2027.

## Konten dan aset

| Konten | Status | Penanggung jawab | Tenggat |
| --- | --- | --- | --- |
| Logo | Sudah ada di folder asset, belum diterima di chat | Klien | 27 Desember 2026 |
| Foto masjid | Sudah ada di folder asset, belum diterima. Hak pakai perlu dipastikan | Klien | 27 Desember 2026 |
| Nama dan kontak Imam Muazin | Nomor menyusul | Klien | Sebelum 31 Desember 2026 |
| Nama domain | Belum ditentukan | Klien | 27 Desember 2026 |
| Hosting | Belum ada | Klien | 27 Desember 2026 |
| Teks website | Disusun dari data klien, lalu dikonfirmasi ke takmir | Perancang | 28 Desember 2026 |

Foto dari internet tidak dipakai.

## Arah visual

Klien menyukai semua bagian pada desain referensi. Susunannya dipakai sebagai acuan: jadwal salat dalam bentuk kartu, blok donasi, dan footer dengan alamat.

- Tampilan tidak boleh terkesan generik atau dibuat secara otomatis, sesuai permintaan klien.
- Foto asli masjid menjadi pusat visual. Gambar dari desain referensi tidak dipakai.
- Tidak menyalin teks, gambar, atau aset dari desain referensi.
- Tidak menampilkan bilah progres donasi atau angka donasi palsu.
- Ikon emoji tidak dipakai.
- Warna dan tipografi diusulkan pada tahap rancangan final, berdasarkan logo masjid.

## Teknis, pengelolaan, dan domain

- **Pengelola konten:** Alwi Musyafa’ (remaja masjid). Ia harus bisa mengganti foto, fasilitas, kontak, dan teks tanpa bantuan perancang.
- **Sistem pengelolaan:** dipilih pada tahap rancangan final. Syaratnya, editornya sederhana dan bisa dipakai dari ponsel.
- **Domain dan hosting:** disiapkan oleh klien. Nama domain belum ditentukan.
- **Analitik:** Google Analytics dipasang untuk mencatat klik “Petunjuk arah” dan kunjungan dari ponsel. Ini usulan yang perlu disetujui.
- **Jadwal salat:** disimpan setahun di dalam sistem, sesuai bagian sumber jadwal salat.

## Jadwal dan tanggung jawab

| Tanggal | Kegiatan | Penanggung jawab |
| --- | --- | --- |
| Jumat 25 dan Sabtu 26 Desember 2026 | Persetujuan PRD dan brief | Imam Muazin (takmir) |
| Sabtu 26 dan Ahad 27 Desember 2026 | Rancangan sitemap dan tampilan | Perancang |
| Paling lambat Ahad 27 Desember 2026 | Logo, foto, nama domain, dan kontak takmir | Klien |
| Senin 28 sampai Rabu 30 Desember 2026 | Pembangunan dan pengisian konten | Perancang |
| Kamis 31 Desember 2026 | Uji dan serah terima ke pengelola | Perancang bersama Alwi Musyafa’ |
| Jumat 1 Januari 2027 | Tayang | Perancang bersama klien |

Jadwal ini hanya bisa dipenuhi jika logo, foto, dan domain sudah diterima paling lambat 27 Desember 2026.

## Risiko dan dependensi

| Risiko | Dampak | Penanganan |
| --- | --- | --- |
| Logo atau foto belum diterima sampai 27 Desember | Identitas dan galeri tertunda | Logo wajib sebelum 28 Desember. Jika foto terlambat, galeri ditunda ke versi berikutnya |
| Domain belum aktif menjelang 1 Januari | Website belum bisa diakses lewat domain | Domain didaftarkan segera. Jika belum aktif, website diuji di alamat sementara |
| Layanan jadwal salat tidak tersedia | Jadwal kosong atau keliru | Jadwal setahun disimpan lebih dulu. Pengelola bisa mengisi jadwal manual |
| Kontak takmir belum diterima | Bagian donasi tidak lengkap | Bagian donasi tayang setelah kontak diterima |
| Waktu terlalu singkat | Fitur tidak selesai tepat waktu | Hanya fitur Must yang dikerjakan. Sisanya ditunda |
| Persetujuan takmir belum ada | Pekerjaan harus diulang | PRD disetujui sebelum rancangan dimulai |

## Asumsi dan pertanyaan terbuka

**Asumsi yang dipakai sementara:**

- Donasi hanya menampilkan nama dan kontak takmir, tanpa nomor rekening.
- Pengelolaan konten dilakukan Alwi Musyafa’ tanpa keahlian teknis khusus.
- Analitik memakai Google Analytics.

**Pertanyaan terbuka:**

- [ ] Nama domain yang diinginkan.
- [ ] Logo dan foto masjid dikirim ke chat. Folder asset belum bisa diakses dari percakapan ini.
- [ ] Nomor kontak Imam Muazin.
- [ ] Konfirmasi bahwa rekening bank tidak ditampilkan.
- [ ] Konfirmasi penggunaan Google Analytics.
- [ ] Konfirmasi jadwal salat disimpan setahun dan dicek silang.

## Kriteria penerimaan

- [ ] Website dapat diakses lewat domain dengan HTTPS.
- [ ] Jadwal salat tampil untuk hari ini dan sesuai dengan jadwal resmi pada tanggal yang dicek.
- [ ] Tombol “Petunjuk arah” membuka lokasi yang benar di Google Maps.
- [ ] Halaman utama terbuka dalam waktu di bawah 3 detik di ponsel dengan koneksi 4G.
- [ ] Enam fasilitas tampil di halaman fasilitas.
- [ ] Nama dan kontak Imam Muazin tampil di bagian donasi.
- [ ] Alwi Musyafa’ dapat mengganti foto dan fasilitas tanpa bantuan perancang.
- [ ] Teks memiliki kontras minimal 4,5:1.
- [ ] Tidak ada gambar, teks, atau aset dari desain referensi.
- [ ] Tidak ada angka atau klaim yang tidak bersumber.

## Persetujuan dan riwayat versi

| Peran | Nama | Status | Tanggal |
| --- | --- | --- | --- |
| Takmir (pengambil keputusan) | Imam Muazin | Belum disetujui | Belum ada |
| Pengelola konten | Alwi Musyafa’ | Belum disetujui | Belum ada |
| Perancang | Perancang | Draf | 25 Desember 2026 |

**Riwayat versi**

- Versi 1, 25 Desember 2026: draf awal dari brief versi 2.
