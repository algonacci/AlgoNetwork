# AlgoNetwork
The source code of AlgoNetwork's website

test

## Bahasa

Beranda dan profil unit tersedia dalam bahasa Indonesia (`/`, `/unit/<unit>`) dan Inggris (`/en`, `/en/unit/<unit>`). Blog hanya berbahasa Indonesia.

- Teks antarmuka ada di `src/i18n/id.ts` dan `src/i18n/en.ts`. Kunci yang hilang atau kosong di salah satu bahasa membuat build gagal.
- Profil unit Indonesia di `src/content/unit/`, versi Inggris di `src/content/en/unit/` dengan nama berkas yang sama. Profil tanpa pasangan membuat build gagal.
- `/sitemap.xml` dibuat saat build oleh `src/pages/sitemap.xml.ts`. Tanggalnya dari `updated` di profil unit dan artikel, jadi ubah `updated` saat isinya berubah; tanggal beranda ada di `homeUpdated`. Halaman yang belum masuk sitemap membuat build gagal.

## Hosting

Situs disajikan Cloudflare Workers Static Assets lewat Worker `algonetwork-id`. Merge ke `main` sengaja tidak otomatis tayang: owner memicu deploy sendiri dari `main` dengan perintah di bawah.

```sh
npm run build && bunx wrangler deploy    # sama dengan npm run deploy
```

Tidak ada skrip Worker, cron, D1, KV, atau R2: permintaan ke aset statis gratis dan tidak dihitung ke batas 100.000 permintaan per hari. Alamat `workers.dev` diberi `X-Robots-Tag: noindex` lewat `public/_headers`.
