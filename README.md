# Tugas 11 - Front End Dasar (Vue)

## Identitas
- Nama : Rara Apriliana
- NIM  : F1D020086
- Tema data : Film (`src/data/film.js`, berisi 20 data film)

## Cara Menjalankan

1. **Instal dependensi**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan**
   ```bash
   npm run dev
   ```

3. **Buka di browser**
   Akses alamat lokal yang tampil di terminal, umumnya:
   ```
   http://localhost:5173
   ```

4. **Build untuk produksi**
   ```bash
   npm run build
   ```
   > **Catatan Vite 8:** Jika muncul error `Cannot find package 'esbuild'` karena `minify: "esbuild"` pada `vite.config.js`, jalankan:
   > ```bash
   > npm run build -- --minify oxc
   > ```
   > atau ubah nilai `minify: "esbuild"` menjadi `minify: "oxc"` di `vite.config.js`.

## Halaman dan Rute

Seluruh rute didefinisikan di [src/router/index.js](src/router/index.js). Halaman utama berada di dalam layout [HomeLayout.vue](src/layouts/HomeLayout.vue) yang menampilkan `Navbar.vue`, konten halaman, dan footer.

| Rute | Nama Rute | Halaman | Isi |
|------|-----------|---------|-----|
| `/` | `Beranda` | [src/views/Beranda.vue](src/views/Beranda.vue) | Kata sambutan singkat, tombol navigasi ke Daftar Film dan Tentang, serta ringkasan statistik data film (total film, film tersedia, jumlah genre). |
| `/film` | `Daftar Film` | [src/views/Film.vue](src/views/Film.vue) | Daftar seluruh film dalam bentuk tabel responsif (`FilmTable.vue`), pencarian judul/sutradara/ID, filter genre, dan tombol **Detail** menuju halaman detail film. |
| `/film/:id` | `Detail Film` | [src/views/FilmDetail.vue](src/views/FilmDetail.vue) | Informasi lengkap satu film berdasarkan `route.params.id` (ID, judul, genre, sutradara, tahun rilis, durasi, rating, negara, bahasa, status), tombol kembali, serta tampilan fallback jika ID tidak ditemukan. |
| `/tentang` | `Tentang` | [src/views/Tentang.vue](src/views/Tentang.vue) | Identitas pembuat (Nama: Rara Apriliana, NIM: F1D020086) dan jumlah data film (`dataFilm.length`) dari `src/data/film.js`. |
| `/:pathMatch(.*)*` | `NotFound` | [src/views/NotFound.vue](src/views/NotFound.vue) | Halaman 404 saat alamat URL tidak cocok dengan rute yang tersedia, dilengkapi tombol kembali ke Beranda. |

## Pengujian

> Ganti path gambar di bawah dengan tangkapan layar asli hasil pengujian lokal Anda (misalnya disimpan di folder `screenshots/`).

| Tampilan | Keterangan |
|----------|------------|
| ![Halaman Beranda](screenshots/beranda.png) | Halaman Beranda menampilkan navbar, kata sambutan singkat, tombol menuju Daftar Film, dan ringkasan statistik koleksi film. |
| ![Halaman Daftar Film](screenshots/film.png) | Halaman Daftar Film menampilkan tabel responsif berisi 20 data film lengkap dengan pencarian, filter genre, dan tombol Detail. |
| ![Halaman Detail Film](screenshots/film-detail.png) | Halaman Detail Film menampilkan informasi lengkap film yang dipilih sesuai parameter URL `/film/:id`. |
| ![Halaman Tentang](screenshots/tentang.png) | Halaman Tentang menampilkan identitas (Rara Apriliana, F1D020086) serta jumlah panjang array pada `data/film.js`. |
| ![Tampilan Mobile / Dark Mode](screenshots/mobile.png) | Tampilan responsif pada layar kecil dengan menu hamburger pada navbar dan dukungan mode gelap/terang. |

## Deklarasi Penggunaan AI

> Sesuaikan kolom **"Cara saya memeriksa hasilnya"** dengan langkah pemeriksaan yang benar-benar Anda lakukan sebelum mengumpulkan tugas.

| Bagian | Alat AI | Dipakai untuk apa | Cara saya memeriksa hasilnya |
|--------|---------|-------------------|------------------------------|
| `src/router/index.js` | Antigravity (Gemini Helium) | Merapikan duplikasi route `/tentang` dan menambahkan route dinamis `film/:id` (menggunakan `route.params.id`, tanpa `props: true`). | *(Sesuaikan: mis. mengecek navigasi antar menu dan URL `/film/00001` di browser.)* |
| `src/style.css` & `index.html` | Antigravity (Gemini Helium) | Menambahkan token warna `--accent` dan `--accent-foreground` untuk mode terang/gelap serta memperbarui `<title>` halaman. | *(Sesuaikan: mis. mencoba toggle dark mode dan mengecek warna tombol outline/ghost.)* |
| `src/utils/film.js` | Antigravity (Gemini Helium) | Membuat fungsi helper reusable (`getStatusVariant`, `formatDurasi`, `getFilmById`, `getUniqueGenres`). | *(Sesuaikan: mis. memverifikasi format durasi dan badge status sesuai data.)* |
| `src/components/Navbar.vue`, `PageHeader.vue`, `StatCard.vue`, `FilmTable.vue`, `src/layouts/HomeLayout.vue` | Antigravity (Gemini Helium) | Membuat komponen layout & tampilan reusable yang responsif dengan Tailwind CSS dan memanfaatkan komponen `Card.vue`, `Badge.vue`, `Button.vue`. | *(Sesuaikan: mis. menguji tampilan desktop/mobile, menu hamburger, dan scroll tabel.)* |
| `src/views/Beranda.vue`, `Film.vue`, `Tentang.vue` | Antigravity (Gemini Helium) | Membuat tampilan halaman Beranda, tabel Daftar Film dengan search/filter, serta halaman Tentang dengan identitas dan `dataFilm.length`. | *(Sesuaikan: mis. menguji pencarian, filter genre, dan mengecek kesesuaian Nama, NIM, serta angka 20.)* |
| `src/views/FilmDetail.vue` | Antigravity (Gemini Helium) | Membuat halaman detail film lalu merevisinya agar membaca parameter URL memakai `route.params.id` (bukan `props`). | *(Sesuaikan: mis. mengklik tombol Detail dari tabel dan menguji ID tidak valid seperti `/film/99999`.)* |
| `README.md` | Antigravity (Gemini Helium) | Menyusun dokumentasi tugas sesuai template dan aturan yang diberikan. | *(Sesuaikan: mis. membaca ulang isi README dan melengkapi screenshot pengujian.)* |
| `src/data/film.js` | - | - | Data film sudah tersedia sebelumnya di proyek. |
| `src/components/ui/*`, `src/stores/theme.js`, `src/composables/useToast.js`, `src/views/NotFound.vue`, `src/App.vue`, `src/main.js` | - | - | File template/komponen dasar sudah ada sebelumnya dan tidak diubah. |

### Contoh Prompt yang Digunakan
1. *"Halaman Beranda dengan kata sambutan singkat dan Navbar untuk Routing ke Halaman Film.vue dan juga buatkan daftar table pada halaman Film.vue lalu buatkan tombol untuk detail film dan routing ke halaman FilmDetail.vue detail. lalu anda buatkan halaman tentang Tentang.vue yang berisi Nama : Rara Apriliana, NIM : F1D020086 dan tampilkan jumlah length array pada data/film.js. gunakan tailwind css untuk styling. pastikan halaman responsive. dan gunakan component yang sudah saya buat. pastikan kodenya anda buat reusable dan clean code"*
2. *"FilmDetail.vue seharusnya tidak menggunakan props. gunakan route.params yaa"*
3. *"buatkan README.md berdasarkan rules ini. sesuaikan dengan tema yang kita buat ini."*

## Kesimpulan & Kendala

### Jawaban Pertanyaan
1. **Apa bedanya `RouterLink` (`<router-link>`) dengan `<a href>` biasa?**
   - `RouterLink` melakukan navigasi sisi klien (*client-side routing*) menggunakan History API tanpa memuat ulang (*full page reload*) seluruh dokumen HTML. State aplikasi Vue/Pinia (seperti mode gelap/terang) tetap terjaga, perpindahan halaman terasa lebih cepat, dan Vue Router otomatis menambahkan class status aktif serta mendukung navigasi berbasis objek rute (`name` dan `params`).
   - Tag `<a href>` biasa memicu permintaan HTTP baru dan me-reload seluruh halaman dari server sehingga seluruh state in-memory aplikasi akan direset.

2. **Mengapa `route.params.id` perlu diubah menjadi angka sebelum dibandingkan dengan `id` di data?**
   - Karena nilai yang diambil dari URL melalui `route.params.id` selalu bertipe **`string`** (misalnya `"1"`). Jika properti `id` pada array data bertipe **`number`** (misalnya `1`), maka perbandingan ketat `item.id === route.params.id` (`1 === "1"`) akan bernilai `false`, sehingga data tidak ditemukan kecuali dikonversi dulu dengan `Number(route.params.id)`.
   - **Catatan pada proyek ini:** di `src/data/film.js`, setiap `id` disimpan sebagai **`string` dengan nol di depan** (contoh: `"00001"` sampai `"00020"`). Oleh karena itu, pada `FilmDetail.vue` dan `getFilmById()` nilainya dibandingkan sebagai `string` (`String(route.params.id ?? "")`) agar nol di depan tidak hilang (karena `Number("00001")` berubah menjadi `1` dan tidak akan cocok dengan `"00001"`).

### Kendala dan Solusinya
1. **Duplikasi rute `/tentang` di `src/router/index.js`**
   - *Kendala:* Rute `/tentang` sebelumnya terdaftar dua kali—di dalam `children` `HomeLayout.vue` dan di level teratas dengan nama yang sama (`Tentang`).
   - *Solusi:* Menghapus definisi rute `/tentang` di level teratas sehingga halaman Tentang selalu dirender di dalam `HomeLayout.vue` bersama navbar dan footer.

2. **Perubahan pengambilan parameter di `FilmDetail.vue`**
   - *Kendala:* Implementasi awal menggunakan `props: true` pada router dan `defineProps` di `FilmDetail.vue`, padahal kebutuhan tugas meminta penggunaan `route.params`.
   - *Solusi:* Menghapus `props: true` di `src/router/index.js` dan mengganti `defineProps` dengan `useRoute()` serta `computed(() => String(route.params.id ?? ""))` agar tetap reaktif saat parameter `:id` berubah.

3. **Error `Cannot find package 'esbuild'` saat menjalankan `npm run build`**
   - *Kendala:* `vite.config.js` bawaan menggunakan `minify: "esbuild"`, sementara proyek berjalan di Vite 8 tanpa paket `esbuild` terpasang.
   - *Solusi:* Memverifikasi build produksi menggunakan `npm run build -- --minify oxc` (minifier bawaan Vite 8), dan mencatat opsi mengubah `minify: "esbuild"` menjadi `minify: "oxc"` di `vite.config.js`.

4. **Token CSS `--accent` belum terdefinisi**
   - *Kendala:* Komponen `Button.vue` bawaan memakai class `hover:bg-accent` dan `hover:text-accent-foreground`, tetapi variabel warnanya belum ada di `src/style.css`.
   - *Solusi:* Menambahkan `--color-accent`, `--accent`, dan `--accent-foreground` untuk mode terang dan mode gelap di `src/style.css`.
