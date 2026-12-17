---
title: "Saat Alamat di ERP Sulit Ditemukan"
description: "Pakai contoh dua kelurahan bernama sama untuk menguji pencarian alamat, mencocokkan data wilayah, dan menjaga riwayat kiriman."
date: 2026-12-17
keyword: "ERP dan API wilayah"
cover_query: "warehouse shelves boxes"
cover: https://images.unsplash.com/photo-1627309366653-2dedc084cdf1?crop=center
cover_alt: "Deretan rak berisi paket kardus di gudang"
cover_author: "Jacques Dillies"
cover_author_url: https://unsplash.com/@jacques_dillies?utm_source=algonetwork&utm_medium=referral
cover_source_url: https://unsplash.com/photos/warehouse-shelving-with-cardboard-boxes-jcav1COVvOc?utm_source=algonetwork&utm_medium=referral
---

Untuk mencocokkan alamat antara ERP dan API wilayah, mulai dari satu kiriman yang pernah membuat petugas gudang ragu. Periksa nama kelurahan bersama kecamatan dan kota atau kabupatennya, lalu cari tahu bagaimana sistem menyimpan pilihan tersebut. Di Algo Network Indonesia, Omniflow menyediakan ERP untuk operasional bisnis, sedangkan Orvix menyediakan API data Indonesia untuk pengembang.

Bayangkan ada dua pesanan dengan tujuan tertulis “Sukamaju”. Keduanya memakai nama jalan yang sama. Saat mengetik nama kelurahan di formulir, staf menemukan beberapa pilihan. Ia memilih baris pertama karena nama yang dicari sudah terlihat. Masalahnya baru muncul saat petugas pengiriman membaca nama kota pada label paket.

Contoh berikut memakai wilayah rekaan untuk memperlihatkan cara menguji rancangan. Anda dapat mencobanya di lembar kerja sebelum memutuskan apakah tim perlu menghubungkan dua sistem.

## Perlihatkan pilihan yang membingungkan

Buat dua kartu tujuan dengan tulisan yang bisa dibaca dari ponsel. Di kartu pertama, tulis Kelurahan Sukamaju, Kecamatan Utara, Kota Pesisir. Pada kartu kedua, tulis Kelurahan Sukamaju, Kecamatan Timur, Kabupaten Bukit. Gunakan nama jalan dan nomor bangunan yang sama pada keduanya.

Minta seorang petugas memerankan pelanggan yang tinggal di Kabupaten Bukit. Berikan tugas kepada rekannya untuk menemukan alamat itu dari nama kelurahan. Tunjukkan dua baris bertuliskan “Sukamaju” tanpa keterangan tambahan. Informasi apa yang ia minta sebelum berani memilih?

Ulangi dengan menampilkan kecamatan serta kota atau kabupaten di bawah nama kelurahan. Sekarang perhatikan tampilan setelah petugas menekan salah satu baris. Ada formulir yang memberi banyak keterangan saat pencarian tetapi hanya menyisakan nama pendek setelah pilihan disimpan. Petugas yang melanjutkan pekerjaan pada sore hari menghadapi kebingungan yang sama.

Sebagai bahan latihan tambahan, lihat [cara pengembang aplikasi dan pengelola ERP membagi pekerjaan](/blog/pengembangan-aplikasi-dan-erp). Pilihan yang mudah dipahami oleh orang yang mengisi formulir juga perlu bisa diperiksa oleh orang yang menerima hasilnya.

## Temukan asal setiap bagian alamat

Ambil satu contoh pesanan dari lingkungan uji. Tutup kolom yang tidak dipakai untuk mengirim barang. Sisakan alamat yang dimasukkan pemesan, data wilayah yang dipilih, catatan petugas, dan teks yang akhirnya tercetak di label.

Beri tanda pada informasi yang berasal dari sumber berbeda.

- **Keterangan pelanggan** mencakup nama jalan, nomor bangunan, dan petunjuk seperti pintu penerimaan barang di sisi belakang.
- **Pilihan wilayah** menghubungkan nama kelurahan dengan daerah yang menaunginya. Periksa pengenal dan jenjang wilayah yang benar-benar tersedia pada sumber data pilihan Anda.
- **Keterangan operasional** memuat hal yang hanya diperlukan tim sendiri, misalnya loket pengiriman yang perlu menyiapkan paket.
- **Alamat pada pesanan** menunjukkan tujuan yang disepakati untuk kiriman tertentu. Sebuah perusahaan bisa memesan barang untuk beberapa gudang meski kontak pembeliannya sama.

Dalam pembahasan dengan [tim ERP Omniflow](/unit/omniflow), minta contoh perjalanan pesanan dari penjualan sampai penyiapan barang. Tandai saat alamat masih bisa dikoreksi dan siapa yang perlu memberi tahu petugas gudang apabila label sudah dicetak.

Untuk bagian pencarian, lihat [profil Orvix dan layanan API data Indonesia](/unit/orvix). Pengembang bisa memeriksa dokumentasi sumber wilayah yang dipilih, lalu membandingkan contoh jawaban layanan dengan kolom tujuan di aplikasi. Ketersediaan dua layanan dalam satu grup belum memastikan adanya sambungan siap pakai untuk proses perusahaan Anda.

## Bagaimana jika katalog lama memakai kode sendiri?

Di gudang rekaan ini, staf sudah lama memakai kode UT untuk rute utara dan TM untuk rute timur. Seorang pengembang mengusulkan agar kode lama langsung diganti dengan kode kecamatan. Sebelum menyetujui perubahan, mintalah petugas menggambar wilayah pengantaran sehari-hari.

Bisa jadi rute utara mencakup sebagian Kecamatan Timur karena kendaraan harus melewati jembatan yang sama. Kalau demikian, kode rute menjawab pertanyaan tentang kendaraan yang membawa paket. Kode wilayah menjawab pertanyaan tentang letak alamat. Staf membutuhkan keduanya untuk menyelesaikan pekerjaan.

Buat contoh pemetaan yang menyisakan tempat untuk kasus yang belum terjawab. Satu baris memuat nama lama, kemungkinan wilayah yang sesuai, alasan pemilihan, dan siapa yang memeriksa hasilnya. Jika ada dua kemungkinan yang sama kuat, minta petugas menandainya untuk diperiksa kembali sebelum label dibuat.

Pilih juga satu tujuan yang namanya sering disingkat. Uji apakah staf bisa menemukan “Kec. Utara” ketika mengetik “Utara”. Minta mereka mengulangi pencarian dari perangkat yang biasa dipakai di meja penerimaan. Catat ejaan yang mereka gunakan secara alami sebelum menambahkan bantuan pencarian.

## Pindahkan pelanggan tanpa memindahkan paket kemarin

Simpan pesanan pertama dengan alamat Kota Pesisir. Dalam latihan ini, barang sudah diterima. Beberapa hari kemudian, pelanggan memberi tahu bahwa seluruh pesanan berikutnya perlu dikirim ke gudang baru di Kabupaten Bukit.

Perbarui alamat pilihan untuk pesanan selanjutnya. Buat satu pesanan baru, lalu buka kembali riwayat pesanan pertama. Minta dua petugas menjawab pertanyaan berikut secara terpisah.

1. Ke mana barang pertama dikirim?
2. Alamat mana yang akan dipakai jika staf membuat pesanan hari ini?
3. Kalau pelanggan meminta salinan bukti pengiriman pertama, alamat mana yang akan tercetak?
4. Apa yang terjadi pada pesanan lain yang sudah dibuat tetapi masih berada di meja pengepakan?

Pertanyaan terakhir membutuhkan keputusan usaha. Sebagian pelanggan mungkin ingin seluruh paket yang belum berangkat ikut dipindahkan. Yang lain hanya ingin memakai alamat baru untuk pembelian mendatang. Tulis bagaimana staf meminta persetujuan dan di mana mereka menyimpan jawabannya.

## Siapkan satu latihan ketika pencarian berhenti

Minta pengembang menyiapkan simulasi saat pilihan wilayah tidak dapat dimuat. Coba isi alamat sampai bagian terakhir. Periksa apakah petugas bisa membedakan nama yang tidak ditemukan dari pencarian yang masih menunggu jawaban. Ulangi setelah layanan tersedia dan pastikan catatan jalan yang sudah diketik tetap bisa digunakan.

Tentukan bersama kepala gudang pekerjaan mana yang boleh diteruskan dalam kondisi itu. Misalnya, petugas bisa menyimpan pesanan sementara dan menyiapkan barang, tetapi menunggu konfirmasi tujuan sebelum mencetak label. Beri tahu petugas berikutnya di mana ia bisa menemukan pesanan yang masih tertunda.

Sebagai hasil akhir, simpan dua kartu Sukamaju, satu contoh pelanggan yang pindah gudang, dan daftar keputusan ketika pencarian tertunda. Ketika tim menunjukkan versi baru formulir, serahkan ketiga latihan tersebut kepada orang yang biasa mencetak label. Keberhasilan paling mudah dilihat saat ia bisa menunjukkan paket mana yang menuju Kota Pesisir beserta alasan paket lainnya perlu dikirim ke Kabupaten Bukit.
