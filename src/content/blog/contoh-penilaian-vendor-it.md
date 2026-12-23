---
title: "Contoh Penilaian Vendor IT dengan Skor Bobot"
description: "Hitungan lengkap penilaian vendor IT: syarat gugur, bobot, rumus skor harga, dan cara melihat apakah pemenangnya berubah ketika bobot digeser."
date: 2026-12-24
keyword: "contoh penilaian vendor"
cover_query: "team reviewing spreadsheet laptop"
cover: https://images.unsplash.com/photo-1633114128814-11fac33f707b?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHw0fHx0ZWFtJTIwcmV2aWV3aW5nJTIwc3ByZWFkc2hlZXQlMjBsYXB0b3B8ZW58MXwwfHx8MTc5ODA1MTg1N3ww&ixlib=rb-4.1.0
cover_alt: "Tim membandingkan data di laptop dan buku catatan"
cover_author: "Windows"
cover_author_url: https://unsplash.com/@windows?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

Contoh penilaian vendor ini memakai dua tahap. Tahap pertama memeriksa syarat yang tidak bisa ditawar, misalnya badan hukum yang jelas dan kesediaan menyerahkan kode sumber. Tahap kedua memberi skor berbobot kepada vendor yang lolos. Di bawah ada hitungan tiga vendor rekaan yang bisa Anda tiru di spreadsheet.

## Tahap pertama, periksa syarat gugur

Syarat gugur dijawab lolos atau tidak. Vendor yang tidak lolos berhenti di sini, seberapa pun bagusnya demo mereka. Pilih sedikit saja, dan pastikan setiap syarat punya cara pemeriksaan.

| Syarat | Cara memeriksa |
| --- | --- |
| Badan hukum di proposal terdaftar | Cari namanya di [data perseroan Ditjen AHU](https://ahu.go.id/pencarian/profil-pt) |
| Punya nomor induk berusaha | Minta NIB, lalu cocokkan lewat pencarian NIB di [situs OSS](https://oss.go.id/id) |
| Layanan daring vendor terdaftar sebagai PSE, bila wajib | Cari di [daftar PSE lingkup privat Komdigi](https://pse.komdigi.go.id/pse) |
| Sertifikat ISO masih berlaku, bila vendor mengklaimnya | Cari di [IAF CertSearch](https://www.iafcertsearch.org/), lalu baca ruang lingkup sertifikatnya |
| Mau menyerahkan kode sumber dan data saat kontrak berakhir | Minta jawaban tertulis dan contoh pasalnya |

Organisasi ISO sendiri tidak menerbitkan sertifikat, dan [halaman bantuannya](https://help.iso.org/en/articles/424922-how-to-verify-an-accredited-certification) menyarankan pemeriksaan lewat IAF CertSearch atau langsung ke lembaga sertifikasinya. Basis data itu hanya memuat sertifikat dari lembaga yang terakreditasi. Bila namanya tidak muncul, tanyakan lembaga penerbitnya sebelum menarik kesimpulan.

Nama badan hukum juga perlu dicocokkan dengan penerbit invoice. Vendor yang menjadi bagian dari grup bisa memakai nama merek di proposal dan nama perseroan lain di kontrak. Cara membacanya ada di [perbedaan holding dan anak perusahaan](/blog/perbedaan-holding-dan-anak-perusahaan).

## Tahap kedua, tentukan bobot sebelum membuka harga

Bobot ditetapkan sebelum proposal dibuka. Kalau diputuskan setelah semua orang tahu siapa yang termurah, bobotnya mudah disesuaikan dengan vendor favorit.

Sebagai pembanding, pengadaan jasa konsultansi konstruksi pemerintah dengan metode kualitas dan biaya memberi bobot 60 sampai 80 persen untuk kualitas teknis dan 20 sampai 40 persen untuk harga. Rentang itu tertulis di Lampiran II [Peraturan LKPP Nomor 12 Tahun 2021](https://peraturan.bpk.go.id/Details/169565/peraturan-lkpp-no-12-tahun-2021). Perusahaan swasta tidak terikat aturan tersebut, tetapi cara hitungnya bisa dipinjam. Contoh di bawah memakai 80 persen kualitas dan 20 persen harga.

| Kriteria | Bobot | Bukti yang dinilai |
| --- | --- | --- |
| Kesesuaian dengan kebutuhan | 30 | Jawaban per kebutuhan dan demo dengan data contoh |
| Tim pelaksana | 20 | Nama, peran, dan waktu yang benar-benar dialokasikan |
| Rencana kerja dan serah terima | 15 | Jadwal, contoh dokumen, uji pemulihan |
| Keamanan dan data | 15 | Pengaturan akses, cadangan, daftar pihak yang memproses data |
| Harga | 20 | Total biaya tiga tahun |

Tetapkan juga nilai terendah untuk kriteria kualitas. Dalam contoh ini batasnya 60. Vendor dengan nilai di bawah itu pada salah satu kriteria gugur, sehingga harga murah tidak bisa menutupi kelemahan di bidang keamanan.

## Samakan arti angkanya

Empat penilai memberi nilai sendiri-sendiri sebelum rapat, lalu nilainya dirata-rata. Supaya angka 80 berarti hal yang sama bagi semua orang, sepakati patokan berikut.

| Nilai | Artinya |
| --- | --- |
| 100 | Diperagakan dengan data contoh kita dan tertulis di proposal |
| 80 | Tertulis jelas dan disertai bukti dari pekerjaan lain |
| 60 | Dijanjikan dengan penjelasan, belum ada bukti |
| 40 | Dijawab umum atau hanya sebagian |
| 0 | Tidak dijawab |

Bila dua penilai berbeda 40 angka atau lebih, minta keduanya menunjukkan halaman proposal yang mereka baca. Perbedaannya bisa berasal dari bukti yang terlewat.

## Hitungan untuk tiga vendor

Nilai kualitas di tabel ini adalah rata-rata empat penilai. Total biaya vendor A dan B diambil dari simulasi pada [contoh RFP sistem informasi](/blog/contoh-rfp-sistem-informasi).

| | Vendor A | Vendor B | Vendor C |
| --- | --- | --- | --- |
| Kesesuaian dengan kebutuhan | 85 | 90 | 65 |
| Tim pelaksana | 80 | 85 | 70 |
| Rencana kerja dan serah terima | 75 | 85 | 60 |
| Keamanan dan data | 80 | 90 | 55 |
| Biaya tiga tahun | Rp372 juta | Rp414 juta | Rp300 juta |

Vendor C termurah, tetapi nilai keamanannya 55. Ia gugur karena batas terendahnya 60. Skor harga kemudian dihitung hanya untuk A dan B.

```text
skor harga = harga terendah / harga vendor × 100

Vendor A = 372 / 372 × 100 = 100
Vendor B = 372 / 414 × 100 = 89,86
```

Kalikan setiap nilai dengan bobotnya, lalu jumlahkan.

| Kriteria | Bobot | Vendor A | Vendor B |
| --- | --- | --- | --- |
| Kesesuaian dengan kebutuhan | 30% | 25,50 | 27,00 |
| Tim pelaksana | 20% | 16,00 | 17,00 |
| Rencana kerja dan serah terima | 15% | 11,25 | 12,75 |
| Keamanan dan data | 15% | 12,00 | 13,50 |
| Harga | 20% | 20,00 | 17,97 |
| Total | 100% | 84,75 | 88,22 |

Vendor B unggul 3,47 angka walaupun lebih mahal Rp42 juta. Pertanyaan untuk rapat menjadi lebih jelas: apakah kelebihan B pada kebutuhan, tim, serah terima, dan keamanan sepadan dengan Rp42 juta dalam tiga tahun?

## Geser bobot untuk menguji hasilnya

Keunggulan yang tipis bisa muncul hanya karena pilihan bobot. Hitung ulang dengan bobot harga yang lebih besar, sementara perbandingan antar kriteria kualitas dipertahankan.

| Bobot harga | Vendor A | Vendor B | Peringkat pertama |
| --- | --- | --- | --- |
| 20% | 84,75 | 88,22 | B |
| 30% | 86,66 | 88,43 | B |
| 40% | 88,56 | 88,63 | B, selisih 0,07 |
| 50% | 90,47 | 88,83 | A |

Pada bobot harga 40 persen, keduanya praktis seri. Tim yang menganggap harga separuh dari keputusan akan memilih A. Cantumkan tabel seperti ini dalam catatan keputusan, supaya direksi tahu seberapa kuat hasilnya.

Bila selisihnya kecil, jangan menambah angka desimal. Cari bukti baru. Anda bisa meminta kedua vendor mengerjakan satu bagian kecil dengan bayaran yang disepakati, atau meminta anggota tim yang akan ditugaskan ikut dalam wawancara.

## Salin ke spreadsheet

Tempel tabel ini mulai dari sel A1. Kolom B berisi bobot, sedangkan kolom C dan D berisi nilai vendor.

```text
Kriteria,Bobot,Vendor A,Vendor B
Kesesuaian,30,85,90
Tim pelaksana,20,80,85
Rencana kerja,15,75,85
Keamanan,15,80,90
Harga,20,=MIN($C$8:$D$8)/C8*100,=MIN($C$8:$D$8)/D8*100
Total,,"=SUMPRODUCT($B$2:$B$6,C2:C6)/100","=SUMPRODUCT($B$2:$B$6,D2:D6)/100"
Biaya tiga tahun,,372,414
```

[SUMPRODUCT](https://support.microsoft.com/id-id/office/sumproduct-fungsi-sumproduct-16753e75-9f68-4874-94ac-4d2145a2fd2e) mengalikan bobot dengan nilai di baris yang sama, lalu menjumlahkannya. Kedua rentang harus sama panjang. Bila spreadsheet Anda memakai titik koma sebagai pemisah argumen, ganti koma di dalam rumus. Periksa jumlah bobot di B2 sampai B6. Nilainya harus 100.

## Pakai lembar yang sama setelah kontrak berjalan

Simpan lembar penilaian bersama kontrak. Setelah aplikasi dipakai, nilai lagi vendor terpilih dengan kriteria yang sama dan bandingkan dengan janji di proposal. Orang yang dijanjikan masuk tim, misalnya, bisa dicek dari siapa yang hadir di rapat mingguan.

Unit di grup kami juga bisa Anda nilai dengan lembar ini. Bila kriteria keamanan membutuhkan pemeriksaan lebih dalam, [Ironline](/unit/ironline) menangani pengujian penetrasi dan persiapan ISO/IEC 27001. Untuk pembelian barang yang rutin, [modul pembelian Omniflow](/unit/omniflow) mendukung pengiriman permintaan penawaran ke pemasok dan perbandingan tanggapannya. Setelah vendor terpilih, bagi tugasnya dengan [contoh matriks RACI](/blog/contoh-matriks-raci).
