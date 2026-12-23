---
title: "SLA Adalah: Arti, Contoh, dan Cara Hitungnya"
description: "SLA adalah perjanjian tingkat layanan. Pelajari contoh untuk vendor IT, hitungan waktu mati, uptime gabungan beberapa vendor, dan klausul siap salin."
date: 2026-12-24
keyword: "SLA adalah"
cover_query: "server room technician laptop"
cover: https://images.unsplash.com/photo-1691435828932-911a7801adfb?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHw0fHxzZXJ2ZXIlMjByb29tJTIwdGVjaG5pY2lhbiUyMGxhcHRvcHxlbnwxfDB8fHwxNzk4MDUxODU5fDA&ixlib=rb-4.1.0
cover_alt: "Kabel jaringan terpasang pada perangkat router di ruang server"
cover_author: "Albert Stoynov"
cover_author_url: https://unsplash.com/@albertstoynov?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

SLA adalah perjanjian tingkat layanan antara penyedia dan penggunanya. Kepanjangannya *service level agreement*. Isinya menyebut apa yang diukur, berapa targetnya, dan apa yang terjadi bila target itu meleset. Dalam kontrak IT, contohnya batas waktu mati per bulan, waktu respons saat ada gangguan, dan potongan tagihan ketika layanan tidak memenuhi janji.

## Bedakan SLA, SLO, dan SLI

Tiga singkatan ini bisa muncul dalam satu proposal. Buku [Site Reliability Engineering dari Google](https://sre.google/sre-book/service-level-objectives/) membedakannya seperti berikut.

| Istilah | Artinya | Contoh |
| --- | --- | --- |
| SLI | Ukuran yang diamati | Persentase waktu aplikasi kasir bisa diakses |
| SLO | Target untuk ukuran itu | Paling sedikit 99,9% per bulan |
| SLA | Perjanjian yang memuat target beserta akibatnya | Tagihan dipotong 10% bila di bawah 99,9% |

Buku itu juga memberi cara mudah untuk memeriksanya. Tanyakan apa yang terjadi bila target tidak tercapai. Kalau tidak ada akibat yang tertulis, yang Anda pegang hampir pasti baru sebuah target.

## Contoh SLA untuk vendor IT

Contoh berikut dibuat untuk perusahaan rekaan dengan aplikasi pesanan yang dipakai di tiga cabang. Jam layanannya Senin sampai Jumat, pukul 08.00 sampai 17.00.

| Prioritas | Contoh kejadian | Respons | Pulih atau ada jalan sementara |
| --- | --- | --- | --- |
| 1 | Semua cabang tidak bisa menyimpan pesanan | 30 menit | 4 jam layanan |
| 2 | Satu cabang tidak bisa mencetak surat jalan | 1 jam layanan | 8 jam layanan |
| 3 | Kolom laporan salah urutan | 1 hari kerja | Rilis berikutnya |

Kolom "contoh kejadian" sama pentingnya dengan kolom angka. Tanpa contoh, vendor bisa menilai gangguan sebagai prioritas 3 sementara Anda menganggapnya prioritas 1. Pakai kejadian dari usaha Anda sendiri, lalu tentukan siapa yang berhak menetapkan prioritas ketika kedua pihak tidak sepakat.

Pisahkan respons dari pemulihan. Balasan "laporan sudah kami terima" bisa memenuhi target 30 menit, padahal pesanan masih belum bisa disimpan.

## Hitung waktu mati yang diizinkan

Persentase uptime lebih mudah dinilai setelah diubah menjadi menit.

```text
waktu mati yang diizinkan = (100% − target) × total menit dalam periode

Contoh 99,9% dalam 30 hari:
0,1% × 43.200 menit = 43,2 menit
```

| Target | Waktu mati dalam 30 hari |
| --- | --- |
| 99% | 7,2 jam |
| 99,5% | 3,6 jam |
| 99,9% | 43,2 menit |
| 99,95% | 21,6 menit |
| 99,99% | 4,32 menit |

Angka tersebut sesuai dengan [tabel ketersediaan Google SRE](https://sre.google/sre-book/availability-table/). Periksa periode yang dipakai vendor. Target 99,9% per tahun mengizinkan 8,76 jam, dan seluruhnya bisa habis dalam satu hari kerja tanpa melanggar perjanjian. Tanyakan juga apakah pemeliharaan terjadwal ikut dihitung sebagai waktu mati.

## Uptime gabungan ketika vendornya beberapa

Aplikasi pesanan di contoh tadi membutuhkan internet kantor, server, dan aplikasinya sendiri. Bila salah satunya mati, staf tidak bisa bekerja. [Panduan ketersediaan AWS](https://docs.aws.amazon.com/whitepapers/latest/availability-and-beyond-improving-resilience/availability-with-dependencies.html) menghitung ketersediaan maksimum teoretis dengan mengalikan ketersediaan semua komponen yang wajib hidup.

| Komponen | Pihak yang menangani | Target |
| --- | --- | --- |
| Internet kantor | Penyedia internet | 99,5% |
| Server | Vendor infrastruktur | 99,9% |
| Aplikasi pesanan | Vendor aplikasi | 99,9% |
| Gabungan | Tidak ada | 99,5% × 99,9% × 99,9% = 99,30% |

Gabungan 99,30% mengizinkan sekitar 302 menit waktu mati dalam 30 hari, atau 5 jam lebih. Setiap vendor bisa memenuhi SLA masing-masing sementara staf Anda berhenti bekerja selama 5 jam. AWS mengingatkan bahwa hitungan ini hanya perkiraan kasar, karena layanan bisa berjalan lebih baik daripada targetnya. Gunakan hasilnya untuk mencari komponen terlemah. Pada contoh ini, menambah koneksi internet cadangan lebih berguna daripada meminta vendor aplikasi menaikkan target.

Baris "Tidak ada" di tabel menunjukkan celah lain. Tidak satu pun kontrak menyebut siapa yang mencari sumber gangguan. Tunjuk orangnya dengan [matriks RACI untuk proyek multi vendor](/blog/contoh-matriks-raci).

## Tentukan kapan jam mulai dan berhenti

Dua orang bisa menghitung tiket yang sama dan mendapat hasil berbeda. Misalnya, gangguan prioritas 2 dilaporkan hari Jumat pukul 16.30. Targetnya pulih dalam 8 jam layanan.

- Jumat pukul 16.30 sampai 17.00 terhitung 0,5 jam.
- Sabtu dan Minggu berada di luar jam layanan.
- Senin mulai pukul 08.00, sisa 7,5 jam habis pada pukul 15.30.

Bila perjanjian memakai jam kalender, batasnya jatuh pada Sabtu pukul 00.30. Selisihnya lebih dari dua hari untuk kalimat yang sama, "pulih dalam 8 jam". Tulis juga apakah jam istirahat dan hari libur nasional ikut dihitung. Contoh di atas menganggap layanan berjalan tanpa jeda istirahat.

Sepakati pula kejadian yang menghentikan hitungan sementara, misalnya saat vendor menunggu Anda memberi akses. Catat jam berhenti dan jam berjalannya kembali di tiket.

Setiap bulan, hitung pencapaiannya dengan membagi tiket yang memenuhi target dengan seluruh tiket. Bila 18 dari 20 tiket memenuhi target, pencapaiannya 18 / 20 × 100 = 90%. Minta daftar dua tiket yang meleset. Dua keterlambatan pada prioritas 3 berbeda dampaknya dari dua keterlambatan pada prioritas 1.

## Baca kompensasinya sampai habis

[SLA Amazon EC2](https://aws.amazon.com/compute/sla/) bisa dijadikan contoh cara membaca kompensasi. Untuk satu server virtual, target bulanannya 99,5%. Ketersediaan di bawah 99,5% sampai 99,0% menghasilkan kredit 10%, di bawah 99,0% sampai 95,0% menghasilkan 30%, dan di bawah 95,0% menghasilkan 100%.

Terapkan skema itu pada tagihan rekaan sebesar Rp10 juta. Server mati 5 jam dari 720 jam, sehingga ketersediaannya (720 − 5) / 720 = 99,31%. Kreditnya 10%, yaitu Rp1 juta. Kerugian akibat pesanan yang hilang selama 5 jam tidak ikut dihitung.

Kredit itu harus diminta oleh pelanggan, disertai waktu kejadian dan log pendukung, paling lambat pada akhir siklus tagihan kedua setelah kejadian. Bentuknya potongan untuk tagihan EC2 berikutnya. Gangguan akibat perangkat atau tindakan pelanggan dikecualikan. Cari empat hal yang sama dalam perjanjian Anda, yaitu besar potongan, cara mengklaim, batas waktu, dan pengecualiannya.

## Klausul SLA yang bisa disalin

```text
1. Layanan yang diukur : [nama aplikasi atau layanan]
2. Jam layanan         : [hari dan jam], [termasuk/tidak] libur nasional
3. Ketersediaan        : minimal [..]% per bulan kalender
4. Alat ukur           : [nama alat], diperiksa setiap [..] menit dari
                         [lokasi], dan bisa dibuka oleh kedua pihak
5. Waktu mati          : [kondisi yang dianggap mati]
6. Tidak dihitung      : pemeliharaan yang diberitahukan [..] hari
                         sebelumnya, maksimal [..] jam per bulan
7. Prioritas gangguan  : lihat tabel, ditetapkan oleh [jabatan]
8. Jam mulai           : saat laporan masuk ke [saluran]
9. Jam dijeda          : saat vendor menunggu [akses/keputusan] klien
10. Jam selesai        : saat [jabatan] menyatakan layanan pulih
11. Laporan            : dikirim setiap tanggal [..], memuat semua tiket
12. Kompensasi         : [..]% dari tagihan bulanan bila [kondisi]
13. Pelanggaran ulang  : klien boleh mengakhiri kontrak bila target
                         meleset [..] bulan berturut-turut
```

Nomor 4 sebaiknya tidak hanya bergantung pada catatan vendor. Pemantauan bisa dijalankan pihak lain. [Layanan pemantauan Revolta](/unit/revolta), misalnya, mencakup koneksi internet, server, aplikasi, dan perangkat jaringan. Untuk server dan cloud, [Orvix](/unit/orvix) menyepakati ruang lingkup per proyek, jadi butir di atas dapat dibawa saat membahas proposal.

Nomor 13 menyangkut pengakhiran kontrak. Minta penasihat hukum menyelaraskannya dengan pasal lain. Tulisan ini bukan nasihat hukum.

## Kapan SLA perlu diminta

Minta SLA sejak permintaan proposal, sebelum harga disepakati. Target yang lebih ketat membutuhkan petugas jaga atau perangkat cadangan, dan biayanya masuk ke penawaran. Butirnya bisa ditambahkan ke [contoh RFP sistem informasi](/blog/contoh-rfp-sistem-informasi), lalu dibandingkan antar vendor.

Mulailah dari dampaknya. Tanyakan kepada kepala operasional berapa lama cabang bisa bekerja dengan catatan kertas. Kalau jawabannya dua jam, target pemulihan 8 jam terlalu longgar. Kalau jawabannya dua hari, Anda tidak perlu membayar petugas jaga malam untuk aplikasi itu.
