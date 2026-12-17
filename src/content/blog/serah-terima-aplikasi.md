---
title: "Serah Terima Aplikasi Lewat Uji Mandiri"
description: "Coba minta staf baru mengubah jadwal layanan dari awal sampai selesai. Catat langkah yang masih membutuhkan bantuan pengembang."
date: 2026-12-17
keyword: "serah terima aplikasi"
cover_query: "colleagues laptop desk"
cover: https://images.unsplash.com/photo-1758873268379-39301764793f?crop=center
cover_alt: "Dua rekan kerja meninjau dokumen bersama di depan laptop"
cover_author: "Vitaly Gariev"
cover_author_url: https://unsplash.com/@silverkblack?utm_source=algonetwork&utm_medium=referral
cover_source_url: https://unsplash.com/photos/two-colleagues-collaborating-on-a-laptop-at-a-desk-JvnJ5IP1mGA?utm_source=algonetwork&utm_medium=referral
---

Saat serah terima aplikasi, minta staf yang akan menggunakannya menyelesaikan satu pekerjaan dari awal sampai akhir dengan panduan yang diberikan. Biarkan pengembang mengamati dan mencatat kapan staf membutuhkan bantuan. Untuk aplikasi yang dipakai di kantor, Algo Network Indonesia memiliki Megalogic di bidang pengembangan aplikasi dan Revolta di bidang dukungan TI.

Bayangkan pengelola tempat kursus menerima aplikasi untuk mengatur jadwal kelas. Dalam presentasi, pengembang bisa memindahkan kelas ke ruangan lain dalam beberapa langkah. Staf di meja depan melihat perubahan itu dan merasa sudah mengerti. Keesokan harinya, ia harus melakukan hal yang sama saat pengajar sedang dalam perjalanan dan peserta mulai berdatangan.

Ada perbedaan penting antara kedua situasi tersebut. Dalam presentasi, pengembang tahu kelas mana yang perlu dibuka, akun apa yang punya izin, dan layar mana yang harus diperiksa sesudahnya. Staf baru perlu menemukan semua itu dari informasi yang diterimanya saat bertugas.

## Berikan tugas seperti yang biasa diterima petugas

Gunakan contoh rekaan berikut untuk percobaan pertama. Siapkan dua kelas dengan nama yang sama di lingkungan uji dan pastikan pesan latihan tidak terkirim ke peserta sungguhan.

> Ruang Melati dipakai untuk pertemuan mendadak. Pindahkan kelas percakapan bahasa Inggris hari Rabu sore ke ruang Kenanga. Kelas pagi dan pertemuan minggu depan tetap di ruang semula.

Serahkan pesan tersebut kepada staf yang belum pernah mencoba fitur perubahan jadwal. Berikan panduan yang nantinya akan tersedia di meja depan. Minta ia menjelaskan apa yang sedang dicari sambil bekerja. Tahan keinginan untuk langsung menunjuk tombol yang benar saat ia berhenti.

Perhatikan kata pertama yang ia ketik. Mungkin ia mencari “ruang” karena pesan datang dari pengelola gedung, sementara panduan menyimpan petunjuk di bagian “pertemuan”. Jika ia berhasil menemukan fitur itu setelah bertanya kepada rekan, catat istilah yang akhirnya membantu. Tambahkan istilah tersebut ke judul atau indeks panduan agar staf berikutnya dapat menemukannya sendiri.

Minta pengamat membedakan bantuan yang diberikan selama percobaan. Memberi tahu lokasi panduan berbeda dari meminjamkan akun dengan izin lebih tinggi. Catatan tentang jenis bantuan akan menentukan siapa yang perlu memperbaiki masalah sebelum pengujian berikutnya.

## Periksa batas perubahan dari sisi peserta

Setelah petugas selesai, buka jadwal dari akun latihan milik peserta kelas sore. Catat ruangan dan tanggal yang terlihat. Lakukan pemeriksaan yang sama dari akun peserta pagi dan dari jadwal pengajar minggu berikutnya.

Untuk contoh ini, pekerjaan dianggap selesai jika seluruh kondisi berikut terpenuhi.

- Peserta kelas Rabu sore melihat ruang Kenanga pada tanggal yang diminta.
- Peserta pagi tetap melihat ruang Melati.
- Pengajar masih menemukan pertemuan minggu berikutnya di ruang semula.
- Petugas lain bisa mencari tahu siapa yang mengubah jadwal dan apa alasan perpindahan tersebut sesuai prosedur yang disepakati.

Tanyakan kepada pengelola tempat kursus apa yang terjadi pada daftar hadir yang sudah dicetak pagi tadi. Ia mungkin perlu menarik salinan lama dari papan pengumuman. Tulis langkah itu di panduan kerja meskipun seluruh tampilan aplikasi sudah benar.

Saat membahas [pengembangan aplikasi bersama Megalogic](/unit/megalogic), bawa contoh tugas dan hasil pemeriksaan tersebut. Jika pengguna sulit membedakan satu pertemuan dari seluruh rangkaian kelas, pengembang dapat mencoba beberapa pilihan kalimat pada layar konfirmasi lalu mengulang tugas yang sama.

## Cari tahu apa yang hanya bisa dilakukan oleh pengembang

Buka catatan pengamat dan cari langkah yang membutuhkan campur tangan orang lain. Salah satu contohnya mungkin muncul sebelum kelas dipindahkan. Ruang Kenanga baru selesai direnovasi dan namanya belum ada dalam pilihan ruangan.

Siapa yang berwenang menambahkan ruangan baru? Bagaimana petugas meja depan meminta penambahan itu? Jika pengelola dapat menambahkannya sendiri, minta ia mencoba dari akun yang akan dipakai sehari-hari. Periksa juga siapa yang bertugas mengonfirmasi kapasitas dan ketersediaan ruang.

Ada pekerjaan yang wajar diteruskan kepada pengembang, terutama ketika perubahan menyangkut aturan yang berlaku untuk banyak pengguna. Untuk pekerjaan yang sering berulang, catat seberapa sering tim perlu meminta bantuan dan berapa lama aktivitas lain harus menunggu. Pakai catatan tersebut untuk menentukan fungsi pengelolaan yang perlu disediakan kepada staf.

Panduan [membedakan kebutuhan aplikasi khusus dan ERP](/blog/pengembangan-aplikasi-dan-erp) membahas cara mengikuti pekerjaan yang berpindah antarbagian. Gunakan pendekatan itu jika daftar ruangan atau jadwal pengajar ternyata berasal dari sistem lain yang sudah digunakan tempat kursus.

## Coba satu gangguan yang terjadi di meja depan

Dalam percobaan berikutnya, pengajar melihat jadwal baru di ponsel. Komputer meja depan masih menampilkan ruang lama. Beri tugas kepada petugas untuk melaporkan kejadian tersebut menggunakan saluran bantuan yang akan tersedia setelah serah terima.

Lihat apakah ia bisa menjelaskan kelas yang dimaksud, waktu perubahan, dan perangkat yang menunjukkan hasil berbeda. Sertakan apa yang sudah ia coba dan kapan peserta mulai berdatangan. Gunakan kode kelas rekaan saat membuat contoh laporan. Jangan sertakan daftar peserta atau tangkapan layar yang memuat rincian pribadi.

Dengan [tim dukungan TI Revolta](/unit/revolta), perusahaan dapat membahas pemeriksaan awal pada perangkat kerja dan jaringan serta koordinasi dengan pengelola aplikasi. Dalam latihan, tentukan siapa yang menerima laporan pertama, siapa yang memberi kabar kepada pelapor, dan kapan masalah perlu diteruskan kepada pengembang.

Sebelum menutup laporan, minta petugas kembali membuka jadwal dari komputer yang semula bermasalah. Ia perlu memastikan kelas sore sudah berpindah dan ia bisa menunjukkan lokasi yang benar kepada peserta yang datang.

## Sisakan panduan yang bisa diuji kembali

Sesudah percobaan, simpan pesan tugas, contoh data awal, hasil yang diharapkan, dan daftar pertanyaan yang belum terjawab. Tandai bagian yang membutuhkan perbaikan tampilan, bagian yang cukup diperjelas di panduan, serta keputusan yang masih harus diambil pengelola.

Pilih seorang staf lain untuk mencoba versi panduan yang sudah direvisi. Kali ini ubah hari dan nama ruangan agar ia perlu membaca tugas dengan teliti. Minta pengamat mencatat apakah bantuan yang sebelumnya diperlukan masih muncul. Jika ia menemukan jalan berbeda yang juga benar, pertimbangkan untuk menyertakannya sebagai pilihan.

Terakhir, minta kepala tempat kursus menyimpan satu salinan latihan di tempat yang mudah ditemukan oleh penanggung jawab pelatihan. Ketika ada pergantian petugas atau perubahan besar pada fitur jadwal, tim dapat menjalankan ulang tugas yang sama. Mereka sudah tahu hasil apa yang perlu dilihat peserta, pengajar, dan petugas sebelum menyatakan pekerjaan selesai.
