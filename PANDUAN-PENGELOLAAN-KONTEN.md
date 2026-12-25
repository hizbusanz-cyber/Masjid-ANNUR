# Panduan pengelolaan konten

## Mengubah informasi masjid

Edit [data/site-content.json](./data/site-content.json). Berkas itu memuat alamat, nama takmir, daftar fasilitas, dan foto galeri.

Untuk foto baru:

1. Simpan berkas di folder `assets/`.
2. Tambahkan objek foto pada daftar `photos` di `data/site-content.json`.
3. Isi `src`, `alt`, `caption`, `category`, `width`, dan `height` sesuai foto yang dipakai.
4. Gunakan `category` bernilai `masjid` untuk foto bangunan atau suasana masjid, atau `fasilitas` untuk foto parkir, wudu, dan kamar mandi.
5. Gunakan salinan foto yang sudah diperkecil untuk gambar besar. Jangan hapus foto asli.

Kontak donasi disimpan dalam daftar `contacts` pada `data/site-content.json`. Setiap kontak memuat `name` dan `phone`. Tambahkan atau hapus objek kontak sesuai informasi yang sudah dikonfirmasi. Situs tidak menampilkan nomor contoh.

## Memperbarui jadwal salat

Perintah ini mengambil jadwal setahun dari MyQuran API untuk Kabupaten Pacitan dan menyimpannya di folder `data/`:

```powershell
node scripts/update-prayer-times.mjs 2028
```

Untuk mengambil bulan tertentu saja, tambahkan angka bulan setelah tahun. Contoh untuk Januari dan Februari 2028:

```powershell
node scripts/update-prayer-times.mjs 2028 1 2
```

Situs menampilkan data yang sudah tersimpan meskipun API sedang tidak tersedia. Sebelum tayang, cocokkan beberapa tanggal dengan jadwal resmi Kemenag. MyQuran adalah layanan pihak ketiga.

## Batasan pengelolaan saat ini

PRD meminta Alwi dapat memperbarui konten dari ponsel, tetapi belum menentukan CMS, hosting, atau repositori. Situs ini memisahkan konten dari tampilan agar mudah dipindah ke CMS, tetapi editor ponsel belum terpasang. Pengelola tetap perlu mengubah berkas JSON melalui alat yang dapat mengakses proyek sampai platform CMS dipilih.

Domain dan HTTPS juga belum dapat dikonfigurasi sebelum penyedia hosting dipilih. Google Analytics belum dipasang karena PRD menandainya sebagai usulan yang menunggu persetujuan.
