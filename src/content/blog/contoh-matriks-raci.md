---
title: "Contoh Matriks RACI untuk Proyek Multi Vendor"
description: "Contoh matriks RACI untuk klien dan tiga vendor IT, lengkap dengan tabel siap salin, rumus pemeriksa, serta uji dengan satu kejadian gangguan."
date: 2026-12-24
keyword: "contoh matriks RACI"
cover_query: "project team planning whiteboard"
cover: https://images.unsplash.com/photo-1676276374803-36e48196d5ac?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHwxfHxwcm9qZWN0JTIwdGVhbSUyMHBsYW5uaW5nJTIwd2hpdGVib2FyZHxlbnwxfDB8fHwxNzk4MDUxODU4fDA&ixlib=rb-4.1.0
cover_alt: "Papan tulis berisi tabel dengan catatan warna di beberapa kotaknya"
cover_author: "Walls.io"
cover_author_url: https://unsplash.com/@walls_io?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

Contoh matriks RACI di bawah membagi pekerjaan satu peluncuran aplikasi antara klien, vendor aplikasi, vendor infrastruktur, dan vendor keamanan. RACI adalah singkatan dari *Responsible*, *Accountable*, *Consulted*, dan *Informed*. R mengerjakan tugas, A menanggung hasil akhirnya, C dimintai masukan, dan I diberi tahu. Setiap tugas hanya punya satu A, dan aturan itu paling berguna untuk pekerjaan yang berada di perbatasan dua vendor.

## Arti R, A, C, dan I

| Huruf | Peran | Contoh saat dua sistem dihubungkan |
| --- | --- | --- |
| R (*Responsible*) | Mengerjakan | Vendor aplikasi menulis kode penghubung, vendor infrastruktur membuka jalur jaringan |
| A (*Accountable*) | Menanggung hasil dan memutuskan bahwa tugas selesai | Manajer IT klien |
| C (*Consulted*) | Memberi masukan sebelum tugas disetujui | Kepala gudang yang memakai datanya |
| I (*Informed*) | Menerima kabar setelah ada perkembangan | Vendor keamanan |

[Panduan RACI dari Asana](https://asana.com/id/resources/raci-chart) menganjurkan satu R dan satu A untuk setiap tugas, dan satu orang boleh memegang keduanya. Contoh di sini melonggarkan bagian R, karena dua vendor kadang memang harus mengerjakan tugas yang sama. Bila Anda ingin mengikuti anjuran itu sepenuhnya, pecah barisnya sampai setiap vendor punya tugas sendiri.

## Contoh matriks RACI dengan tiga vendor

Skenarionya rekaan. Sebuah distributor mengganti sistem pesanan. Satu vendor membangun aplikasinya, satu vendor menyiapkan server, dan satu vendor menguji keamanannya sebelum dipakai. Pemilik proses di sisi klien adalah kepala operasional.

| Tugas | Pemilik proses | IT klien | Vendor aplikasi | Vendor infrastruktur | Vendor keamanan |
| --- | --- | --- | --- | --- | --- |
| Menyetujui lingkup dan perubahannya | R/A | C | C | C | I |
| Membangun fitur pesanan | C | A | R | I | I |
| Menyiapkan server dan jaringan | I | A | C | R | C |
| Memperbarui sistem operasi server | I | A | C | R | I |
| Menghubungkan aplikasi ke sistem gudang | C | A | R | R | I |
| Menentukan hak akses tiap jabatan | A | R | C | I | C |
| Memindahkan data pesanan lama | A | R | R | C | I |
| Menguji keamanan sebelum rilis | I | A | C | C | R |
| Memperbaiki temuan uji keamanan | I | A | R | R | C |
| Menguji penerimaan oleh pengguna | R/A | C | C | I | I |
| Memutuskan aplikasi mulai dipakai | R/A | C | C | C | C |
| Mencadangkan dan menguji pemulihan data | I | A | C | R | I |
| Menerima laporan gangguan dan menunjuk penanganannya | I | R/A | C | C | C |
| Mematikan sistem lama | A | R | C | C | I |

Ganti nama peran dengan nama orang sebelum matriks dipakai. "IT klien" bisa berarti lima orang, dan mereka bisa saling menunggu. Tulis juga nama penggantinya untuk hari ketika orang itu cuti.

Semua A di tabel ini berada di sisi klien. Vendor bisa menanggung hasil di dalam kontraknya sendiri, tetapi vendor aplikasi tidak punya wewenang menyuruh vendor infrastruktur. Bila Anda ingin salah satu vendor memegang A untuk penghubungan sistem, tulis wewenang dan biayanya di kontrak kedua vendor.

## Salin dan periksa di spreadsheet

Simpan teks berikut sebagai berkas `.csv`, lalu impor ke spreadsheet dengan koma sebagai pemisah kolom.

```text
Tugas,Pemilik proses,IT klien,Vendor aplikasi,Vendor infrastruktur,Vendor keamanan
Menyetujui lingkup dan perubahannya,R/A,C,C,C,I
Membangun fitur pesanan,C,A,R,I,I
Menyiapkan server dan jaringan,I,A,C,R,C
Memperbarui sistem operasi server,I,A,C,R,I
Menghubungkan aplikasi ke sistem gudang,C,A,R,R,I
Menentukan hak akses tiap jabatan,A,R,C,I,C
Memindahkan data pesanan lama,A,R,R,C,I
Menguji keamanan sebelum rilis,I,A,C,C,R
Memperbaiki temuan uji keamanan,I,A,R,R,C
Menguji penerimaan oleh pengguna,R/A,C,C,I,I
Memutuskan aplikasi mulai dipakai,R/A,C,C,C,C
Mencadangkan dan menguji pemulihan data,I,A,C,R,I
Menerima laporan gangguan dan menunjuk penanganannya,I,R/A,C,C,C
Mematikan sistem lama,A,R,C,C,I
```

Pasang dua rumus di kolom G dan H pada baris kedua, lalu salin ke bawah. Bila spreadsheet Anda memakai titik koma sebagai pemisah argumen, ganti koma di dalam rumus.

```text
G2, jumlah A : =COUNTIF(B2:F2,"*A*")
H2, jumlah R : =COUNTIF(B2:F2,"*R*")
```

Tanda bintang membuat [COUNTIF](https://support.microsoft.com/id-id/office/countif-fungsi-countif-e0de10c6-f885-4e71-abb4-1f464816df34) ikut menghitung sel berisi "R/A". Kolom G harus berisi 1 di setiap baris, sedangkan kolom H minimal 1.

Coba ubah R/A menjadi A pada baris uji penerimaan. Kolom H langsung menunjukkan 0. Artinya kepala operasional menanggung hasil pengujian, tetapi tidak ada orang yang ditugasi menguji. Untuk naskah ujinya, pakai [uji mandiri saat serah terima aplikasi](/blog/serah-terima-aplikasi).

## Tiga baris yang perlu dibahas lebih lama

### Memperbarui sistem operasi server

Vendor infrastruktur bisa mengira pembaruan ini tugas vendor aplikasi, dan sebaliknya. Layanan cloud juga membagi pekerjaannya. Dalam [model tanggung jawab bersama AWS](https://aws.amazon.com/compliance/shared-responsibility-model/), pelanggan yang memakai server virtual EC2 mengurus sendiri pembaruan sistem operasi di dalamnya, sedangkan AWS mengurus infrastruktur di bawahnya. Menyewa server di cloud belum menjawab siapa yang memasang pembaruan setiap bulan.

### Menguji dan memperbaiki celah keamanan

Pisahkan pihak yang menguji dari pihak yang memperbaiki. Pada tabel, vendor keamanan memegang R saat menguji, lalu menjadi C ketika temuannya diperbaiki. Di grup kami pemisahan ini dilakukan antar unit. [Ironline](/unit/ironline) menguji keamanan, sedangkan [Revolta](/unit/revolta) mengelola jaringan dan server harian.

### Memproses data pribadi

Huruf A di matriks tidak memindahkan kewajiban hukum. Menurut Pasal 51 [UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022), pemrosesan oleh vendor atas perintah pengendali data tetap termasuk tanggung jawab pengendali. Vendor juga wajib mendapat persetujuan tertulis sebelum melibatkan pemroses lain. Bila data pelanggan akan melewati vendor keempat, tambahkan kolomnya dan urus persetujuannya sebelum pekerjaan dimulai. Bagian ini bukan nasihat hukum.

## Hitung jumlah perbatasannya

Setiap tambahan pihak menambah hubungan yang harus disepakati. Jumlah pasangannya n × (n − 1) / 2, dengan n sebagai jumlah pihak. Klien dan satu vendor hanya punya 1 pasangan. Klien dengan tiga vendor punya 4 × 3 / 2 = 6 pasangan. Bila ada lima vendor, jumlahnya menjadi 6 × 5 / 2 = 15.

Angka itu membantu saat Anda memilih antara satu vendor dan beberapa vendor. Dengan satu vendor, urusan perbatasan pindah ke dalam perusahaan mereka, dan Anda bergantung pada satu pihak untuk semuanya. Dengan beberapa vendor, Anda bisa memilih ahli untuk setiap bidang, tetapi harus menyediakan orang yang memegang A. Bila orang itu belum ada, kurangi jumlah vendor atau bayar satu vendor sebagai koordinator.

## Uji matriks dengan satu gangguan

Kumpulkan perwakilan setiap vendor, lalu bacakan kejadian berikut.

> Senin pukul 09.00, pesanan dari cabang tidak muncul di layar gudang. Aplikasi bisa dibuka. Pembaruan server dipasang hari Minggu.

Minta setiap orang menulis jawaban tanpa berdiskusi.

1. Siapa yang pertama kali dihubungi oleh staf gudang?
2. Siapa yang memeriksa lebih dulu, dan apa yang ia periksa?
3. Siapa yang boleh memutuskan pembaruan server dibatalkan?
4. Kapan staf gudang mulai mencatat pesanan secara manual?

Bandingkan jawabannya dengan matriks. Untuk nomor 1, tabel di atas menunjuk IT klien. Nomor 3 dan 4 belum terjawab, sehingga perlu dua baris tambahan. Ulangi sampai jawaban semua orang sama, kemudian lampirkan matriks itu ke setiap kontrak.

## Kapan matriksnya diperbarui

Perbarui matriks ketika lingkup berubah, orang berganti, atau vendor baru masuk. Setelah aplikasi berjalan, baris pembangunan tidak lagi dipakai. Baris gangguan, cadangan, dan pembaruan server mulai berlaku, jadi periksa apakah orang di kolomnya masih memegang tugas itu.

Matriks menjawab siapa yang bertindak. Seberapa cepat mereka harus bertindak ditulis dalam [SLA dengan vendor IT](/blog/sla-adalah). Bila kolom vendornya masih kosong, mulai dari [penilaian vendor IT dengan skor bobot](/blog/contoh-penilaian-vendor-it).
