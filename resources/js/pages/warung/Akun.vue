<script setup lang="ts">
/**
 * HALAMAN AKUN & CHEAT SHEET ARSITEKTUR
 * --------------------------------------------------------------------------
 * Dipanggil oleh route `/warung/akun` di routes/warung.php.
 * Selain profil sederhana, halaman ini merangkum cara kerja file-file
 * di folder `resources/js/pages/warung/` agar mudah diingat saat ngoding.
 */
import { Head } from '@inertiajs/vue3';
import { BookOpen, MapPin, User } from '@lucide/vue';
import WarungLayout from './layout/WarungLayout.vue';

interface Pengguna {
    nama: string;
    email: string;
    mejaFavorit: string;
}

const { pengguna } = defineProps<{
    pengguna: Pengguna;
}>();

const alurBelajar = [
    {
        step: '1. routes/warung.php',
        fungsi: 'Menentukan alamat URL (/warung, /warung/pesanan, /warung/akun) dan mengirim data awal dari PHP.',
    },
    {
        step: '2. resources/js/app.ts',
        fungsi: 'Titik awal Vue + Inertia. Di sini kita set agar halaman warung/ memakai layout sendiri.',
    },
    {
        step: '3. layout/WarungLayout.vue',
        fungsi: 'Mengatur navigasi responsif: Bottom Bar di HP (md:hidden) dan Top Navbar di PC (hidden md:block).',
    },
    {
        step: '4. Beranda.vue & MenuCard.vue',
        fungsi: 'Menampilkan UI + logika filter/search/keranjang dan grid responsif (2 kolom HP -> 4 kolom PC).',
    },
];
</script>

<template>
    <Head title="Akun - Warung Rumahan" />

    <WarungLayout>
        <div class="mx-auto max-w-3xl space-y-6">
            <!-- Kartu Profil -->
            <section
                class="flex items-center gap-4 rounded-3xl border border-[#EAE7DE] bg-white p-6 shadow-xs"
            >
                <div
                    class="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6EFE9] text-[#1B4D3E]"
                >
                    <User class="h-7 w-7" />
                </div>
                <div>
                    <h1 class="text-xl font-bold text-[#18382B]">
                        {{ pengguna.nama }}
                    </h1>
                    <p class="text-sm text-[#6C7870]">{{ pengguna.email }}</p>
                    <p
                        class="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#1B4D3E]"
                    >
                        <MapPin class="h-3.5 w-3.5" />
                        <span>{{ pengguna.mejaFavorit }}</span>
                    </p>
                </div>
            </section>

            <!-- Ringkasan Cara Kerja Kode -->
            <section
                class="rounded-3xl border border-[#EAE7DE] bg-white p-6 shadow-xs"
            >
                <div class="flex items-center gap-2 text-[#1B4D3E]">
                    <BookOpen class="h-5 w-5" />
                    <h2 class="text-lg font-bold text-[#18382B]">
                        Peta Alur Kode Template Ini
                    </h2>
                </div>
                <p class="mt-1 text-sm text-[#6C7870]">
                    Baca panduan lengkapnya di file
                    <code
                        class="rounded bg-[#E6EFE9] px-1.5 py-0.5 text-xs text-[#1B4D3E]"
                    >
                        resources/js/pages/warung/PANDUAN-BELAJAR.md
                    </code>
                </p>

                <div class="mt-4 grid gap-3 sm:grid-cols-2">
                    <div
                        v-for="item in alurBelajar"
                        :key="item.step"
                        class="rounded-2xl bg-[#FAF9F5] p-4 ring-1 ring-[#ECE9DF]"
                    >
                        <p class="text-sm font-bold text-[#1B4D3E]">
                            {{ item.step }}
                        </p>
                        <p class="mt-1 text-xs leading-relaxed text-[#5F6F65]">
                            {{ item.fungsi }}
                        </p>
                    </div>
                </div>
            </section>
        </div>
    </WarungLayout>
</template>
