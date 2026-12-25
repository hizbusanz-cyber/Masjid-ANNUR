# Website Masjid AN NUR

Website statis untuk informasi Masjid AN NUR di Punung, Pacitan. Halaman menampilkan jadwal salat, fasilitas, lokasi, informasi donasi, dan foto masjid.

## Pratinjau lokal

Pastikan Node.js terpasang, lalu jalankan dari folder proyek:

```powershell
node scripts/serve.mjs
```

Buka `http://127.0.0.1:4173` di browser. Situs tidak memerlukan proses build atau paket npm.

## Data

- Isi halaman: [data/site-content.json](./data/site-content.json)
- Jadwal tersimpan: [data/prayer-times-2026.json](./data/prayer-times-2026.json) dan [data/prayer-times-2027.json](./data/prayer-times-2027.json)
- Panduan pengelola: [PANDUAN-PENGELOLAAN-KONTEN.md](./PANDUAN-PENGELOLAAN-KONTEN.md)

Situs tidak memanggil API jadwal dari browser. Pembaruan data jadwal dilakukan lebih dulu dari terminal, lalu hasilnya disimpan sebagai JSON lokal.

## Sebelum tayang

Nomor takmir, hak pakai foto, domain, hosting, CMS, dan persetujuan Google Analytics masih perlu dipastikan. Tautan Maps yang diberikan pengguna menampilkan alamat yang sama dengan PRD dan koordinat `-8.1175112, 110.9956094`.
