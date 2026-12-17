---
title: "Uji AI untuk Sortir Buah di Gudang"
description: "Apa yang perlu diuji saat kamera membaca kondisi apel? Pisahkan kesalahan model, foto yang kurang jelas, dan kiriman yang terlambat."
date: 2026-12-17
keyword: "AI untuk sortir buah"
cover_query: "wooden crates apples harvest"
cover: https://images.unsplash.com/photo-1539756250244-b39c3a836b85?crop=center
cover_alt: "Peti kayu berisi apel di tempat pengumpulan hasil panen"
cover_author: "Andrew Slifkin"
cover_author_url: https://unsplash.com/@andrewslifkin?utm_source=algonetwork&utm_medium=referral
cover_source_url: https://unsplash.com/photos/a-row-of-wooden-crates-filled-with-apples-n6FSN0nIi1E?utm_source=algonetwork&utm_medium=referral
---

Mulailah uji AI untuk sortir buah dengan satu peti apel. Bandingkan keputusan petugas dengan hasil pembacaan kamera pada buah yang sama. Simpan foto aslinya dan catat kapan hasil muncul di meja sortir. Di Algo Network Indonesia, kebutuhan seperti ini bisa dibahas dengan Braincore untuk pengenalan gambar, Orvix untuk infrastruktur cloud, dan Revolta untuk jaringan serta perangkat di lokasi.

Bayangkan Anda mengelola gudang yang menyiapkan paket buah untuk toko. Pada satu giliran kerja, petugas menemukan apel dengan kulit tergores di antara buah yang sudah lolos pemeriksaan kamera. Ia meminta Anda meninjau hasilnya. Apa yang perlu Anda cari terlebih dahulu?

Dalam simulasi ini, ada beberapa kemungkinan. Goresannya mungkin menghadap meja saat kamera mengambil gambar. Foto yang tepat mungkin sudah tersedia, tetapi layar masih menampilkan hasil untuk apel sebelumnya. Bisa juga goresan terlihat jelas dan model tetap melewatkannya. Ketiga kejadian itu menghasilkan keluhan yang sama dari petugas. Cara memeriksanya berbeda.

## Pilih satu keputusan yang bisa dilihat dari foto

Minta kepala gudang memperlihatkan dua apel yang akan ia pisahkan ke peti berbeda. Tanyakan ciri apa yang ia lihat. Ia mungkin menunjuk goresan memanjang pada kulit buah pertama, lalu menjelaskan bahwa bercak kecil pada buah kedua masih bisa diterima untuk paket tertentu.

Catat keputusan dengan istilah yang biasa dipakai di meja sortir. Untuk latihan awal, gunakan dua pilihan sederhana, yaitu “lanjut ke pengemasan” dan “periksa lagi”. Sediakan tempat terpisah untuk buah yang kondisinya belum bisa dinilai dari foto.

Sekarang minta petugas lain mengulang pekerjaan itu dengan melihat gambar saja. Jika ia perlu membalik apel untuk mengikuti panjang goresan, beri tanda pada contoh tersebut. Jika ia perlu meraba permukaan untuk menentukan apakah bagian tertentu lunak, simpan pertanyaan itu untuk pemeriksaan langsung. Kamera yang dipasang di atas meja hanya memperlihatkan bagian yang masuk ke dalam gambar.

Bawa pasangan foto dan keputusan petugas saat membahas [konsultasi AI dengan Braincore](/unit/braincore). Tim dapat menilai apakah ciri yang ingin dikenali memang tampak pada gambar yang bisa diambil selama pekerjaan berlangsung.

## Beri setiap apel nomor selama percobaan

Letakkan kartu bernomor di samping setiap buah untuk mencocokkan catatan selama latihan. Usahakan kartu berada di luar bidang yang akan dianalisis. Gunakan satu lembar pencatatan yang bisa dibaca kembali oleh orang yang tidak hadir saat foto diambil.

Untuk setiap percobaan, simpan keterangan berikut.

- Nomor buah dan urutan pengambilan gambar, terutama bila petugas perlu memutar buah.
- Keputusan petugas sebelum melihat saran sistem, beserta ciri yang menjadi alasannya.
- Foto yang benar-benar dikirim untuk dianalisis dan hasil yang diterima aplikasi.
- Nomor buah yang terlihat di layar ketika hasil muncul dan tindakan yang diambil petugas.

Misalnya, apel nomor tujuh memiliki goresan di dekat tangkai. Pada foto pertama, tangkainya menghadap ke bawah. Ketika buah diputar, goresan terlihat jelas di foto kedua. Kalau seseorang hanya menyimpan foto kedua dan hasil pembacaan pertama, ia bisa salah menyimpulkan bahwa model melewatkan goresan yang jelas.

Ulangi percobaan di jam kerja yang berbeda. Perhatikan bayangan tangan petugas, pantulan lampu, dan warna alas. Simpan juga contoh ketika dua buah bersentuhan. Tanyakan kepada operator kapan ia bersedia mengulang pengambilan foto dan kapan lebih cepat memeriksa sendiri.

## Ikuti satu gambar sampai hasilnya kembali

Bila analisis dilakukan di luar lokasi gudang, minta pengembang memperagakan perjalanan satu gambar. Tandai saat kamera mengambil foto, saat aplikasi mengirimkannya, saat layanan pengolah menerima gambar, dan saat petugas melihat hasil. Cocokkan nomor percobaan pada setiap tahap.

Ada pertanyaan sederhana yang bisa membedakan masalah waktu dari masalah pengenalan gambar. Ketika hasil apel nomor tujuh muncul, buah mana yang sedang dipegang petugas? Jika ia sudah memindahkan apel itu, jawaban yang benar sekalipun bisa terlambat untuk dipakai.

Bahas dengan [tim infrastruktur cloud Orvix](/unit/orvix) bagaimana layanan pengolahan akan dijalankan dan informasi apa yang dapat diamati saat beberapa meja mengirim foto bersamaan. Siapkan contoh ukuran berkas dan pola kedatangan gambar dari percobaan Anda sendiri. Jumlah foto sehari tidak memperlihatkan antrean yang mungkin terbentuk ketika kiriman buah datang serentak.

Di gudang, catat meja yang mengalami keterlambatan. Bila satu meja sering tertinggal sementara meja di sebelahnya lancar, minta petugas menunjukkan perangkat, posisi kerja, dan waktu kejadian. Keterangan itu dapat dipakai saat membahas [dukungan perangkat dan jaringan dengan Revolta](/unit/revolta).

## Tentukan apa yang dilakukan ketika layar belum memberi hasil

Gunakan meja latihan untuk mencoba situasi ketika hasil pembacaan sengaja ditunda oleh pengembang. Biarkan operator meneruskan pekerjaannya sesuai prosedur yang Anda rancang. Amati ke mana ia meletakkan buah yang sedang menunggu dan bagaimana ia mencocokkannya kembali ketika jawaban datang.

Coba dua pilihan. Pada percobaan pertama, petugas menunggu setiap hasil sebelum mengambil buah berikutnya. Pada percobaan kedua, ia menaruh buah di baki bernomor untuk diperiksa kemudian. Catat berapa kali ia harus menyentuh buah yang sama, apakah baki mudah tertukar, dan apakah ada buah yang tertinggal saat pergantian giliran.

Jika jawaban datang setelah petugas sudah memeriksa buah secara langsung, putuskan apakah aplikasi cukup menyimpannya sebagai bahan evaluasi. Minta kepala gudang memperagakan cara mengoreksi catatan tanpa menghilangkan keputusan awal. Perbedaan antara dua keputusan itu berguna saat meninjau hasil uji berikutnya.

## Baca kembali peti yang paling sering diperiksa ulang

Letakkan dua baki kosong di meja evaluasi. Di baki pertama, kumpulkan kartu buah yang lolos menurut sistem tetapi dikembalikan petugas. Di baki kedua, taruh kartu buah yang diminta sistem untuk diperiksa lagi dan ternyata bisa langsung dikemas. Baki pertama membantu tim mencari cacat yang terlewat. Baki kedua memperlihatkan pekerjaan tambahan yang ditanggung petugas.

Di akhir percobaan, kumpulkan kasus yang membutuhkan bantuan petugas. Kelompokkan berdasarkan hal yang bisa Anda amati. Pisahkan buah yang cirinya tidak terlihat, foto yang tertukar, hasil yang terlambat, dan gambar jelas yang dibaca keliru. Jika penyebabnya masih belum diketahui, pertahankan catatan aslinya untuk ditinjau bersama.

Untuk membahas perubahan pada layar kerja, lihat [cara membagi pekerjaan AI dan pengembangan aplikasi](/blog/unit-ai-dan-software). Bawa satu kasus yang sudah berhasil dan satu kasus yang masih membuat operator ragu. Mintalah setiap pihak menunjukkan bagian yang akan mereka periksa menggunakan nomor percobaan yang sama.

Uji berikutnya bisa sesederhana mengubah sudut kamera lalu mengulang pengambilan foto pada peti yang sama. Jika goresan kini terlihat tetapi hasil tetap terlambat, Anda sudah tahu pertanyaan mana yang perlu dijawab sebelum menambah meja sortir.
