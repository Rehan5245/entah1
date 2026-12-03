# Panduan Belajar Template "Warung Rumahan" (Laravel + Inertia + Vue 3 + Tailwind)

Folder `resources/js/pages/warung/` ini dibuat khusus sebagai **template belajar** yang sederhana dan bisa langsung dijalankan. Semua kodenya diberi komentar bahasa Indonesia supaya kamu paham alurnya dari awal sampai bisa menulis sendiri.

---

## 1. Cara Menjalankan di Browser

1. Buka terminal di folder project ini (`entah1`).
2. Jalankan perintah:
   ```bash
   composer run dev
   ```
   *(Perintah ini menyalakan server Laravel `php artisan serve` dan compiler frontend Vite `npm run dev` secara bersamaan.)*
3. Buka browser di PC, lalu kunjungi:
   - **`http://127.0.0.1:8000/warung`** -> Halaman Beranda (menu makanan)
   - **`http://127.0.0.1:8000/warung/pesanan`** -> Halaman Daftar Pesanan
   - **`http://127.0.0.1:8000/warung/akun`** -> Halaman Akun & Ringkasan Arsitektur

> **Tips cek versi HP & PC di browser:** Tekan `F12` (Inspect Element), lalu klik ikon **Toggle Device Toolbar** (`Ctrl + Shift + M`) untuk melihat perubahan otomatis antara tampilan HP dan tampilan Web PC!

---

## 2. Isi Folder & Fungsi Tiap File

```text
routes/
├── web.php                 -> File route utama Laravel (memanggil warung.php)
└── warung.php              -> Daftar alamat URL (/warung, /warung/pesanan, /warung/akun)

public/images/warung/       -> Gambar statis makanan (diakses lewat /images/warung/...)

resources/js/
├── app.ts                  -> Pengaturan awal Inertia & pengecualian layout untuk warung/
└── pages/warung/
    ├── PANDUAN-BELAJAR.md  -> File panduan ini
    ├── data/menus.ts       -> Data dummy menu, kategori, banner, & helper formatRupiah()
    ├── layout/
    │   └── WarungLayout.vue -> Navigasi responsif (Top Navbar di PC, Bottom Bar di HP)
    ├── components/
    │   └── MenuCard.vue    -> Komponen kartu 1 item menu yang dipakai berulang-ulang
    ├── Beranda.vue         -> Halaman utama (search, banner, kategori, grid menu, keranjang)
    ├── Pesanan.vue         -> Contoh halaman kedua yang menerima data array dari Laravel
    └── Akun.vue            -> Contoh halaman ketiga yang menerima data objek dari Laravel
```

---

## 3. Cara Kerja Routing (Laravel + Inertia)

Di project ini, kita **tidak** memakai Vue Router terpisah. Routing diatur oleh **Laravel** di backend, lalu **Inertia** menghubungkannya ke file `.vue` tanpa reload halaman penuh!

Alurnya seperti ini:

```text
Browser buka "/warung"
        │
        ▼
routes/warung.php  --> Route::get('/warung', ...)
        │
        ▼
Inertia::render('warung/Beranda', ['namaWarung' => 'Warung Rumahan'])
        │
        ▼
resources/js/pages/warung/Beranda.vue  (menerima 'namaWarung' via defineProps)
```

### Contoh menulis route baru sendiri:
1. Tambahkan di `routes/warung.php`:
   ```php
   Route::get('/warung/promo', function () {
       return Inertia::render('warung/Promo', [
           'judul' => 'Diskon Spesial Hari Ini',
       ]);
   })->name('warung.promo');
   ```
2. Buat file baru `resources/js/pages/warung/Promo.vue`.
3. Untuk pindah halaman dari Vue tanpa reload browser, pakai komponen `<Link>` dari `@inertiajs/vue3` (jangan pakai `<a href="...">` biasa):
   ```vue
   <Link href="/warung/promo">Lihat Promo</Link>
   ```

---

## 4. Cara Kerja Vue 3 di Dalam Template Ini

Setiap file `.vue` punya 2 bagian utama (plus `<style>` opsional):
- `<script setup lang="ts">` -> Logika JavaScript / TypeScript
- `<template>` -> Tampilan HTML + class Tailwind CSS

Konsep inti yang dipakai di `Beranda.vue` dan `MenuCard.vue`:

| Sintaks Vue | Fungsinya | Contoh di Template Ini |
| :--- | :--- | :--- |
| `defineProps<{ ... }>()` | Menerima data dari Laravel atau dari komponen induk | `Beranda.vue` menerima `namaWarung`; `MenuCard.vue` menerima `item` |
| `defineEmits<{ ... }>()` | Mengirim aksi dari komponen anak ke induk | `MenuCard.vue` kirim `addToCart` saat tombol `+` diklik |
| `ref(...)` | Membuat data reaktif (tampilan otomatis berubah saat nilainya diganti) | `searchQuery`, `selectedCategory`, `cart` |
| `computed(...)` | Menghitung nilai turunan otomatis dari `ref` | `filteredMenus`, `totalCartItems`, `totalCartPrice` |
| `v-model="searchQuery"` | Menghubungkan input teks dengan `ref` secara 2 arah | Kotak `"Cari makanan favoritmu"` |
| `v-for="menu in filteredMenus"` | Mengulang elemen HTML untuk setiap data di array | Menampilkan kartu-kartu menu |
| `v-if="..."` | Menampilkan/menyembunyikan elemen berdasarkan kondisi | Modal keranjang & pesan hasil pencarian kosong |
| `@click="..."` | Menjalankan fungsi saat tombol diklik | Klik kategori, klik slide dot, klik tombol `+` |

---

## 5. Cara Mengubah Tampilan HP Menjadi Versi Web PC

Tailwind CSS memakai prinsip **Mobile-First**:
- Class **tanpa prefix** (contoh: `grid-cols-2`) berlaku untuk **HP**.
- Class dengan **`md:`** aktif saat layar **>= 768px** (tablet / laptop kecil).
- Class dengan **`lg:`** aktif saat layar **>= 1024px** (layar PC / monitor).

Berikut 4 pola utama yang dipakai di template ini agar desain HP terlihat rapi di PC:

1. **Membatasi lebar halaman di PC (`max-w-6xl mx-auto`)**
   - Di HP, layar penuh (`100%`).
   - Di PC (layar 1920px), kalau tidak dibatasi, teks & gambar akan melebar tidak karuan. Pakai `mx-auto max-w-6xl px-4 sm:px-6` di `WarungLayout.vue` agar konten rapi di tengah.

2. **Mengubah jumlah kolom Grid (`grid-cols-2 md:grid-cols-3 lg:grid-cols-4`)**
   - Di HP (`grid-cols-2`): 2 kartu menu per baris (sama seperti gambar referensi).
   - Di tablet (`md:grid-cols-3`): 3 kartu per baris.
   - Di PC (`lg:grid-cols-4`): 4 kartu per baris.

3. **Menukar Bottom Navigation HP menjadi Top Navbar di PC**
   - Top Navbar PC memakai `hidden md:block` -> tersembunyi di HP, muncul di PC.
   - Bottom Bar HP memakai `md:hidden` -> muncul di HP, tersembunyi di PC.

4. **Menyesuaikan spasi & ukuran teks (`p-5 md:p-9`, `text-2xl md:text-4xl`)**
   - Di HP padding dan font dibuat ringkas supaya muat.
   - Di PC (`md:`) padding dan font diperbesar supaya terasa lega dan proporsional.

---

## 6. Checklist Step-by-Step Jika Inisialisasi / Bikin Fitur Sendiri

Kalau suatu saat kamu membuat fitur baru dari awal di project Laravel + Inertia + Vue:

1. **Siapkan Route** di `routes/web.php` (atau file route terpisah seperti `routes/warung.php`) pakai `Route::get('/alamat', ...)` dan `Inertia::render('folder/NamaHalaman', $data)`.
2. **Cek Layout di `resources/js/app.ts`**: pastikan jika halamanmu memakai layout sendiri, `app.ts` mengembalikan `null` atau layout yang sesuai untuk prefix folder tersebut.
3. **Buat Layout Pembungkus** (misal `WarungLayout.vue`) untuk header/navigasi yang sama di semua halaman, taruh `<slot />` di bagian tengah.
4. **Pisahkan Komponen Kecil** (misal `MenuCard.vue`) kalau ada UI yang diulang-ulang, sambungkan dengan `defineProps` & `defineEmits`.
5. **Tulis Halaman di `resources/js/pages/...`** dimulai dari tampilan HP dulu (mobile-first), lalu tambahkan `md:` dan `lg:` untuk tampilan PC.
6. **Cek Error TypeScript & Lint** lewat terminal sebelum commit:
   ```bash
   npm run types:check
   npm run check
   ```
