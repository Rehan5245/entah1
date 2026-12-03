<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Routes Template Belajar "Warung Rumahan"
|--------------------------------------------------------------------------
|
| File ini dipanggil oleh routes/web.php menggunakan:
|   require __DIR__.'/warung.php';
|
| CARA KERJA ROUTING DI LARAVEL + INERTIA:
| 1. User membuka URL di browser, misalnya: http://127.0.0.1:8000/warung
| 2. Laravel mencocokkan URL tersebut dengan Route::get('/warung', ...).
| 3. Inertia::render('warung/Beranda', [...]) memberitahu Vue untuk membuka
|    file: resources/js/pages/warung/Beranda.vue
| 4. Array di parameter kedua [...] dikirim menjadi "props" ke file Vue itu.
| 5. ->name('...') memberi nama unik pada route (opsional, berguna untuk helper).
|
*/

// Halaman utama (Beranda) -> akses di browser: /warung
Route::get('/warung', function () {
    return Inertia::render('warung/Beranda', [
        // Data (props) ini dikirim dari server Laravel ke komponen Beranda.vue
        'namaWarung' => 'Warung Rumahan',
        'salam' => 'Pilihan hangat untuk harimu.',
    ]);
})->name('warung.beranda');

// Halaman daftar pesanan -> akses di browser: /warung/pesanan
Route::get('/warung/pesanan', function () {
    // Contoh data pesanan yang seolah-olah diambil dari database Laravel
    $daftarPesanan = [
        [
            'kode' => 'ORD-001',
            'tanggal' => 'Hari ini, 12:15',
            'status' => 'Sedang dimasak',
            'items' => '1x Nasi goreng kampung, 1x Es teh manis segar',
            'total' => 30000,
        ],
        [
            'kode' => 'ORD-002',
            'tanggal' => 'Kemarin, 19:05',
            'status' => 'Selesai',
            'items' => '1x Ayam bakar kecap, 1x Mi ayam jamur',
            'total' => 48000,
        ],
    ];

    return Inertia::render('warung/Pesanan', [
        'daftarPesanan' => $daftarPesanan,
    ]);
})->name('warung.pesanan');

// Halaman profil / akun -> akses di browser: /warung/akun
Route::get('/warung/akun', function () {
    return Inertia::render('warung/Akun', [
        'pengguna' => [
            'nama' => 'Pelanggan Warung',
            'email' => 'pelanggan@warung.test',
            'mejaFavorit' => 'Meja 04 (Dekat Jendela)',
        ],
    ]);
})->name('warung.akun');
