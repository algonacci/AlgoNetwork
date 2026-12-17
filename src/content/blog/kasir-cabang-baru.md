---
title: "Uji Kasir Sebelum Cabang Baru Buka"
description: "Jalankan simulasi satu giliran kerja di toko roti. Cocokkan struk, stok, dan catatan pusat saat kasir berganti atau koneksi terputus."
date: 2026-12-17
keyword: "uji kasir cabang baru"
cover_query: "bakery shop counter"
cover: https://images.unsplash.com/photo-1764147385187-d7604ca37010?crop=center
cover_alt: "Pelanggan di depan etalase toko roti"
cover_author: "Nate Holland"
cover_author_url: https://unsplash.com/@nateh0lland?utm_source=algonetwork&utm_medium=referral
cover_source_url: https://unsplash.com/photos/people-at-a-modern-bakery-counter-with-bread-lxXsuMLuXhg?utm_source=algonetwork&utm_medium=referral
---

Lakukan uji kasir cabang baru dengan menjalankan satu giliran kerja lengkap, mulai dari menerima barang sampai menyerahkan laporan kepada kepala toko. Cocokkan isi rak dengan catatan transaksi dan persediaan di kantor pusat. Di Algo Network Indonesia, pembahasan ini bisa melibatkan Omniflow untuk alur kasir dan inventaris serta Revolta untuk perangkat dan jaringan toko.

Pada simulasi berikut, sebuah toko roti akan membuka cabang kedua. Semua label produk sudah ditempel dan staf berhasil mencetak struk percobaan. Pemilik ingin mengetahui satu hal sebelum mengundang pelanggan. Kalau kasir pagi pulang lebih awal, bisakah penggantinya menjelaskan berapa roti yang tersisa dan mengapa jumlahnya begitu?

Siapkan beberapa kartu kertas sebagai pengganti roti. Gunakan akun latihan, data rekaan, dan metode pembayaran uji agar percobaan tidak masuk ke laporan penjualan sebenarnya. Minta satu orang menjadi kasir, satu lagi menjaga etalase, dan seorang rekan melihat laporan dari sisi pusat.

## Mulai dengan dua roti yang mudah tertukar

Letakkan dua belas kartu roti keju dan delapan kartu roti susu di baki berbeda. Buat label yang menyerupai label yang akan dipakai toko. Anggap pengiriman pagi sudah diterima di cabang baru dan belum ada penjualan.

Minta staf memindai masing-masing label. Perhatikan nama yang tampil, satuan penjualan, dan lokasi yang sedang aktif. Apakah kasir dapat melihat bahwa ia bekerja di cabang kedua tanpa membuka halaman pengaturan? Apakah staf pusat bisa menunjukkan stok cabang yang sama?

Sekarang coba lakukan penjualan dua roti keju dan satu roti susu. Serahkan tiga kartu kepada orang yang memerankan pembeli. Minta kasir membaca isi struk dan petugas etalase menghitung sisa kartu secara terpisah. Semestinya ada sepuluh roti keju dan tujuh roti susu.

Jangan beri tahu petugas pusat hasil hitungan tadi. Minta ia mencari jumlah sisa dari catatan persediaan. Jika ia menyebut jumlah yang lebih besar, periksa apakah ia sedang melihat gabungan seluruh cabang. Simpan contoh tampilan yang membuatnya keliru memilih lokasi.

## Ikuti roti yang meninggalkan rak tanpa terjual

Menjelang siang, kepala toko memutuskan memakai satu roti keju untuk contoh rasa. Petugas membaginya menjadi potongan kecil. Tidak ada pembeli yang membayar roti tersebut, tetapi kartu produknya harus dikeluarkan dari baki.

Di toko Anda, siapa yang biasanya mencatat penggunaan seperti ini? Apakah kasir perlu memanggil kepala toko? Apakah catatannya baru dibuat ketika toko tutup? Peragakan cara yang selama ini dipakai di cabang lama, lalu lihat apa yang dibaca staf pusat sebelum dan sesudah pencatatan.

Dalam contoh ini, sesudah penggunaan dicatat, roti keju tinggal sembilan dan roti susu masih tujuh. Struk pelanggan pertama tetap memuat tiga roti. Bila staf perlu mengubah isi struk tadi supaya jumlah barang sesuai, bawa kasus tersebut ke pembahasan [modul kasir dan inventaris Omniflow](/unit/omniflow).

Coba variasi lain memakai kartu terpisah. Satu produk diminta kembali oleh dapur, sedangkan produk lain dipindahkan ke cabang sebelah. Kedua kartu sama-sama hilang dari rak. Tanyakan apakah orang di pusat dapat membedakan ke mana setiap barang pergi dan siapa yang menerima pemindahan itu.

## Periksa cetakan kedua dari transaksi yang sama

Seorang pembeli meminta salinan karena struk pertama sulit dibaca. Gunakan transaksi pembelian pagi tadi. Beri waktu kepada staf untuk mencari transaksi dan mencoba prosedur cetak ulang yang disepakati tim.

Setelah dua lembar kertas berada di meja, minta kasir pengganti menunjukkan jumlah transaksi yang sebenarnya. Cocokkan nomor transaksi pada kedua lembar dan periksa catatan stok. Jumlah roti seharusnya tetap sama setelah salinan dicetak.

Bagaimana bila kertas habis tepat ketika pelanggan menunggu? Minta staf menunjukkan cara ia memeriksa apakah transaksi sudah tercatat sebelum mencoba tindakan lain. Letakkan petunjuk tersebut di tempat yang bisa ditemukan oleh staf baru. Pada hari pembukaan, orang yang biasa mengatasi masalah printer mungkin sedang melayani antrean di meja lain.

Untuk membahas [dukungan perangkat toko dengan Revolta](/unit/revolta), bawa catatan tentang meja yang digunakan, jenis sambungan printer, serta keterangan yang muncul di layar. Tulis juga apakah kasir lain bisa mencetak pada waktu yang sama. Informasi ini membantu tim menentukan pemeriksaan awal yang dapat dilakukan dari jauh.

## Jalankan satu transaksi saat koneksi uji terputus

Bersama pengelola sistem, gunakan lingkungan latihan yang terpisah dari transaksi toko. Minta mereka memperagakan kondisi ketika perangkat kasir kehilangan koneksi. Tentukan dulu apakah konfigurasi yang akan dipakai cabang mendukung pencatatan dalam keadaan tersebut dan metode pembayaran apa yang bisa dicoba.

Dalam latihan ini, anggap penjualan satu roti susu berhasil dicatat di perangkat dan masih menunggu pengiriman ke pusat. Keluarkan satu kartu dari baki. Petugas etalase kini menghitung enam roti susu, sementara layar pusat mungkin masih menunjukkan tujuh.

Minta ketiga petugas mencatat apa yang mereka lihat pada saat yang sama. Ketika koneksi pulih, tunggu sampai tim bisa menjelaskan status transaksi tadi. Periksa apakah pusat menerima satu penjualan dan apakah kasir bisa melihat bahwa tidak ada lagi kiriman yang menunggu.

Bila konfigurasi toko mengharuskan koneksi aktif, jalankan latihan yang berbeda. Mintalah staf memperagakan cara memberi tahu pelanggan, menghentikan transaksi dengan jelas, dan melanjutkan pelayanan ketika sistem kembali tersedia. Catat siapa yang memutuskan kapan prosedur cadangan boleh dipakai.

## Beri kasir berikutnya waktu untuk memeriksa selisih

Untuk skenario utama dengan penjualan saat koneksi terputus, sediakan catatan berikut sebelum pergantian giliran.

- Roti keju berawal dari dua belas buah. Dua terjual dan satu dipakai sebagai contoh rasa. Sisa akhirnya sembilan.
- Roti susu berawal dari delapan buah. Satu terjual pagi hari dan satu lagi saat koneksi uji terputus. Sisa akhirnya enam.
- Ada dua transaksi penjualan. Salah satu struk pernah dicetak ulang.

Singkirkan kartu dari latihan tambahan agar pemindahan antarcabang tidak tercampur ke hasil utama. Minta kasir pengganti menemukan bukti untuk setiap keterangan di atas. Tanyakan kepada siapa ia harus melapor bila pusat masih melihat tujuh roti susu setelah semua kiriman dinyatakan selesai.

Panduan [membedakan pekerjaan cloud dan managed IT](/blog/cloud-dan-managed-it) dapat membantu Anda menentukan siapa yang menerima laporan pertama. Simpan hasil latihan bersama petunjuk membuka kasir dan menutup giliran. Saat staf baru mulai bekerja, gunakan kembali kartu yang sama dan lihat apakah ia bisa menjelaskan selisih tanpa bantuan orang yang menyiapkan simulasi.
