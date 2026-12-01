# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Sri Zul'aini Ulya
- NIM  : F1D02410096
- Tema data : Destinasi Wisata Lombok

## Deskripsi Singkat
Aplikasi Vue 3 dengan Vue Router yang menampilkan daftar destinasi wisata di Pulau Lombok. Aplikasi terdiri dari halaman Beranda, Daftar, Detail, Tentang, dan halaman 404. Perpindahan halaman dilakukan tanpa memuat ulang halaman (Single Page Application).

## Cara Menjalankan
1. Clone repository dan masuk ke foldernya:
   ```bash
   git clone https://github.com/<username>/T11-VUE-ROUTER.git
   cd T11-VUE-ROUTER
   ```
2. Instal dependensi:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   Lalu buka alamat `http://localhost:5173/` di browser.
4. Build untuk produksi:
   ```bash
   npm run build
   ```
   Hasil build tersimpan di folder `dist/` (tidak ikut di-upload ke Git).

## Struktur Data
Data disimpan di `src/data/wisata.js` sebagai array `wisataAwal` berisi 6 destinasi. Setiap data memiliki 5 field: `id` (unik), `nama`, `lokasi`, `kategori`, dan `deskripsi`.

## Halaman dan Rute
| Rute | Halaman | Isi |
|------|---------|-----|
| `/` | Beranda | Sambutan singkat dan tautan ke daftar destinasi |
| `/wisata` | Daftar | Seluruh data ditampilkan dengan `v-for` dan `:key`, tiap item memiliki tautan ke detail |
| `/wisata/:id` | Detail | Semua field dari satu destinasi. Jika id tidak ada, tampil pesan "Data tidak ditemukan" dan tautan kembali |
| `/tentang` | Tentang | Nama, NIM, dan jumlah data yang dihitung dari panjang array |
| `/:pathMatch(.*)*` | 404 | Halaman untuk alamat yang tidak dikenali |

Menu navigasi berisi `RouterLink` ke Beranda, Daftar, dan Tentang. Tautan halaman yang sedang aktif diberi gaya berbeda melalui class `router-link-active`. Nama dan NIM ditampilkan pada footer di setiap halaman.

## Pengujian
Pengujian dilakukan dengan `npm run dev` pada tiga skenario: berpindah halaman lewat menu, membuka detail (termasuk id yang tidak ada), dan membuka alamat yang tidak dikenali.

### 1. Halaman Beranda
![Halaman Beranda](screenshot/beranda.png)

Halaman Beranda di alamat `/` menampilkan sambutan singkat, tautan ke daftar destinasi, dan menu navigasi. Nama dan NIM terlihat pada footer.

### 2. Halaman Detail
![Halaman Detail](screenshot/detail.png)

Halaman Detail di alamat `/wisata/:id` menampilkan seluruh field dari destinasi yang dipilih dari daftar. Data yang tampil sesuai dengan item yang diklik.

### 3. Halaman Tentang
![Halaman Tentang](screenshot/tentang.png)

Halaman Tentang di alamat `/tentang` menampilkan nama, NIM, dan jumlah data yang dihitung dari panjang array, bukan ditulis manual.

### 4. Halaman Daftar
![Halaman Daftar](screenshot/daftar.png)

Halaman Daftar di alamat `/wisata` menampilkan seluruh data destinasi dengan `v-for` dan `:key`, lengkap dengan tautan ke halaman detail.

### 5. Detail dengan id tidak ditemukan
![Detail tidak ditemukan](screenshot/notFound.png)

Membuka `/wisata/999` menampilkan pesan "Data tidak ditemukan" beserta tautan kembali ke daftar.


## Deklarasi Penggunaan AI
| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| Langkah pengerjaan tugas | Claude | Memahami urutan langkah pengerjaan tugas, mulai dari membuat project Vue sampai pengujian dan pengumpulan | Mencocokkan langkah dengan soal tugas dan mempraktikkannya langsung di komputer sendiri |
| Mekanisme framework Vue | Claude | Memahami kegunaan dan cara kerja Vue (reaktivitas, Virtual DOM, `:key`, komponen, dan Vue Router) | Membandingkan penjelasan dengan Materi 11 dan mengamati perilaku aplikasi saat dijalankan |
| README.md | Claude | Membantu menyusun dan merapikan penjelasan pada README | Membaca ulang seluruh isi, menyesuaikan dengan kondisi proyek dan hasil pengujian saya |

Contoh prompt yang saya gunakan:
- "apa kegunaan vue, bagaimana mekanismenya"
- "bantu aku menyusun README.md nya dengan detail screenshot yang ingin aku cantumkan"

## Kesimpulan & Kendala

### Jawaban pertanyaan
1. **Perbedaan `RouterLink` dengan `<a href>` biasa.**
   `<a href>` membuat browser meminta halaman baru ke server sehingga seluruh halaman dimuat ulang dan state aplikasi hilang. `RouterLink` mencegah muat ulang bawaan tersebut, hanya mengubah URL melalui History API, lalu Vue Router mengganti komponen yang ditampilkan. Selain itu, `RouterLink` otomatis memberi class aktif (`router-link-active`) pada tautan yang sedang dibuka.

2. **Alasan `route.params.id` diubah menjadi angka.**
   Parameter dari URL selalu bertipe teks (string), misalnya `"1"`, sedangkan `id` pada data bertipe angka (number), misalnya `1`. Operator `===` membandingkan nilai sekaligus tipe, sehingga `"1" === 1` bernilai `false` dan data tidak akan ditemukan. Karena itu `route.params.id` diubah dengan `Number(...)` sebelum dibandingkan.