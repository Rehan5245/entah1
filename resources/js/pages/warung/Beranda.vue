<script setup lang="ts">
/**
 * HALAMAN UTAMA (BERANDA) - TEMPLATE BELAJAR LARAVEL + INERTIA + VUE 3
 * --------------------------------------------------------------------------
 * File ini dipanggil oleh routes/warung.php lewat:
 *   Inertia::render('warung/Beranda', [...])
 *
 * YANG BISA DIPELAJARI DI FILE INI:
 * 1. `defineProps`: Menerima data yang dikirim dari route Laravel (`namaWarung`, `salam`).
 * 2. `ref()`: Membuat state interaktif (pencarian, kategori aktif, slide banner, keranjang).
 * 3. `computed()`: Menghitung data otomatis (filter menu & total harga keranjang).
 * 4. Responsif HP -> PC: Lihat penggunaan class Tailwind `md:` dan `lg:` di template!
 */
import { Head } from '@inertiajs/vue3';
import {
    ArrowRight,
    CupSoda,
    Drumstick,
    LayoutGrid,
    Minus,
    Plus,
    Search,
    ShoppingCart,
    SlidersHorizontal,
    Soup,
    Utensils,
    X,
} from '@lucide/vue';
import type { Component } from 'vue';
import { computed, ref } from 'vue';
import MenuCard from './components/MenuCard.vue';
import {
    CATEGORIES,
    HERO_SLIDES,
    INITIAL_MENUS,
    formatRupiah,
} from './data/menus';
import type { CategoryId, MenuItem } from './data/menus';
import WarungLayout from './layout/WarungLayout.vue';

// 1. PROPS DARI LARAVEL (lihat routes/warung.php)
const { namaWarung = 'Warung Rumahan', salam = 'Pilihan hangat untuk harimu.' } =
    defineProps<{
        namaWarung?: string;
        salam?: string;
    }>();

// 2. STATE INTERAKTIF (berubah saat user klik/ketik)
const searchQuery = ref('');
const selectedCategory = ref<CategoryId>('semua');
const activeSlideIndex = ref(0);
const sortCheapestFirst = ref(false);
const isCartOpen = ref(false);
const orderSuccessMessage = ref('');

interface CartEntry {
    item: MenuItem;
    qty: number;
}
const cart = ref<CartEntry[]>([]);

// Mapping ikon Lucide untuk setiap kategori
const categoryIcons: Record<CategoryId, Component> = {
    semua: LayoutGrid,
    nasi: Soup,
    ayam: Drumstick,
    mi: Utensils,
    minuman: CupSoda,
};

// 3. COMPUTED PROPERTIES (otomatis ter-update saat state berubah)
const activeSlide = computed(() => HERO_SLIDES[activeSlideIndex.value]);

const filteredMenus = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();

    const list = INITIAL_MENUS.filter((menu) => {
        const matchCategory =
            selectedCategory.value === 'semua' ||
            menu.category === selectedCategory.value;
        const matchSearch =
            query === '' ||
            menu.name.toLowerCase().includes(query) ||
            menu.tagline.toLowerCase().includes(query);
        return matchCategory && matchSearch;
    });

    if (sortCheapestFirst.value) {
        return [...list].sort((a, b) => a.price - b.price);
    }
    return list;
});

const totalCartItems = computed(() => {
    return cart.value.reduce((total, entry) => total + entry.qty, 0);
});

const totalCartPrice = computed(() => {
    return cart.value.reduce(
        (total, entry) => total + entry.item.price * entry.qty,
        0,
    );
});

// 4. METHODS / FUNGSI AKSI USER
function handleHeroAction() {
    selectedCategory.value = activeSlide.value.targetCategory;
    const menuSection = document.getElementById('daftar-menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
}

function addToCart(menu: MenuItem) {
    orderSuccessMessage.value = '';
    const existing = cart.value.find((entry) => entry.item.id === menu.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.value.push({ item: menu, qty: 1 });
    }
}

function updateQty(menuId: number, delta: number) {
    const index = cart.value.findIndex((entry) => entry.item.id === menuId);
    if (index === -1) {
        return;
    }

    const nextQty = cart.value[index].qty + delta;
    if (nextQty <= 0) {
        cart.value.splice(index, 1);
    } else {
        cart.value[index].qty = nextQty;
    }
}

function checkoutDemo() {
    if (cart.value.length === 0) {
        return;
    }
    orderSuccessMessage.value = `Pesanan (${totalCartItems.value} item) berhasil dicatat!`;
    cart.value = [];
}

function resetFilters() {
    searchQuery.value = '';
    selectedCategory.value = 'semua';
    sortCheapestFirst.value = false;
}
</script>

<template>
    <Head :title="namaWarung" />

    <!-- Bungkus seluruh halaman dengan WarungLayout (Top Nav di PC, Bottom Nav di HP) -->
    <WarungLayout :cart-count="totalCartItems" @open-cart="isCartOpen = true">
        <!-- ===============================================================
             BAGIAN 1: SEARCH BAR & TOMBOL KERANJANG
             Di HP ada tombol keranjang di kanan search bar (`md:hidden`).
             Di PC tombol keranjang sudah ada di Top Navbar, jadi search bar
             bisa melebar rapi (`md:max-w-xl`).
             =============================================================== -->
        <section class="flex items-center gap-3 md:justify-between">
            <div
                class="flex flex-1 items-center gap-2.5 rounded-full border border-[#EAE7DE] bg-white px-4 py-2.5 shadow-xs md:max-w-xl"
            >
                <!-- Tombol filter: toggle urutkan harga termurah -->
                <button
                    type="button"
                    :title="
                        sortCheapestFirst
                            ? 'Urutan normal'
                            : 'Urutkan dari termurah'
                    "
                    class="rounded-full p-1 transition"
                    :class="
                        sortCheapestFirst
                            ? 'bg-[#E6EFE9] text-[#1B4D3E]'
                            : 'text-[#4D5D53] hover:bg-[#F3F1EA]'
                    "
                    @click="sortCheapestFirst = !sortCheapestFirst"
                >
                    <SlidersHorizontal class="h-4 w-4" />
                </button>

                <input
                    v-model="searchQuery"
                    type="text"
                    placeholder="Cari makanan favoritmu"
                    class="w-full bg-transparent text-sm text-[#18382B] placeholder-[#89948C] focus:outline-none"
                />

                <Search class="h-4 w-4 shrink-0 text-[#4D5D53]" />
            </div>

            <!-- Info status filter (hanya muncul di PC jika aktif) -->
            <p
                v-if="sortCheapestFirst"
                class="hidden text-xs font-medium text-[#1B4D3E] md:block"
            >
                Diurutkan: Harga termurah
            </p>

            <!-- Tombol keranjang khusus HP (`md:hidden`) -->
            <button
                type="button"
                aria-label="Buka keranjang"
                class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#18382B] shadow-xs ring-1 ring-[#EAE7DE] md:hidden"
                @click="isCartOpen = true"
            >
                <ShoppingCart class="h-5 w-5" />
                <span
                    v-if="totalCartItems > 0"
                    class="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1B4D3E] px-1 text-[11px] font-bold text-white"
                >
                    {{ totalCartItems }}
                </span>
            </button>
        </section>

        <!-- ===============================================================
             BAGIAN 2: HERO BANNER PROMO
             Di HP gambar & teks rapat. Di PC (`md:px-10 md:py-8`) ruang lebih lega.
             =============================================================== -->
        <section class="mt-5">
            <div
                class="relative overflow-hidden rounded-3xl bg-[#1B4D3E] px-5 py-6 text-white shadow-sm md:px-10 md:py-9"
            >
                <div class="flex items-center justify-between gap-4 md:gap-8">
                    <!-- Teks kiri -->
                    <div class="max-w-md">
                        <p
                            class="text-[11px] font-semibold tracking-widest text-white/80 uppercase"
                        >
                            {{ activeSlide.badge }}
                        </p>
                        <h1
                            class="mt-2 text-[22px] leading-tight font-bold whitespace-pre-line sm:text-2xl md:text-4xl"
                        >
                            {{ activeSlide.title }}
                        </h1>
                        <p
                            class="mt-2 text-xs text-white/80 sm:text-sm md:text-base"
                        >
                            {{
                                activeSlideIndex === 0
                                    ? salam
                                    : activeSlide.subtitle
                            }}
                        </p>

                        <button
                            type="button"
                            class="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition hover:gap-2.5 sm:text-sm"
                            @click="handleHeroAction"
                        >
                            <span>{{ activeSlide.ctaLabel }}</span>
                            <ArrowRight class="h-4 w-4" />
                        </button>
                    </div>

                    <!-- Gambar makanan kanan -->
                    <div class="shrink-0">
                        <img
                            :src="activeSlide.image"
                            :alt="activeSlide.title"
                            class="h-32 w-32 rounded-full bg-[#F4EAD9] object-cover shadow-lg ring-4 ring-white/15 sm:h-40 sm:w-40 md:h-52 md:w-52"
                        />
                    </div>
                </div>
            </div>

            <!-- Indikator titik carousel (`— • •`) -->
            <div class="mt-3.5 flex items-center justify-center gap-1.5">
                <button
                    v-for="(slide, idx) in HERO_SLIDES"
                    :key="slide.badge"
                    type="button"
                    :aria-label="`Slide ${idx + 1}`"
                    class="h-1.5 rounded-full transition-all"
                    :class="
                        activeSlideIndex === idx
                            ? 'w-5 bg-[#1B4D3E]'
                            : 'w-1.5 bg-[#CED4D0] hover:bg-[#9BA8A0]'
                    "
                    @click="activeSlideIndex = idx"
                />
            </div>
        </section>

        <!-- ===============================================================
             BAGIAN 3: KATEGORI (Semua, Nasi, Ayam, Mi, Minuman)
             =============================================================== -->
        <section class="mt-6">
            <div
                class="flex items-center justify-between gap-2 overflow-x-auto pb-1 md:justify-start md:gap-5"
            >
                <button
                    v-for="cat in CATEGORIES"
                    :key="cat.id"
                    type="button"
                    class="group flex min-w-[58px] flex-col items-center gap-1.5 transition"
                    @click="selectedCategory = cat.id"
                >
                    <span
                        class="flex h-12 w-12 items-center justify-center rounded-2xl transition md:h-14 md:w-14"
                        :class="
                            selectedCategory === cat.id
                                ? 'bg-[#1B4D3E] text-white shadow-xs'
                                : 'bg-[#EAF0EB] text-[#1B4D3E] group-hover:bg-[#DCE7DE]'
                        "
                    >
                        <component
                            :is="categoryIcons[cat.id]"
                            class="h-5 w-5 md:h-6 md:w-6"
                        />
                    </span>
                    <span
                        class="text-xs transition"
                        :class="
                            selectedCategory === cat.id
                                ? 'font-semibold text-[#1B4D3E]'
                                : 'font-medium text-[#6C7870]'
                        "
                    >
                        {{ cat.label }}
                    </span>
                </button>
            </div>
        </section>

        <!-- ===============================================================
             BAGIAN 4: DAFTAR MENU ("Mau makan apa?")
             KUNCI RESPONSIF GRID:
             - `grid-cols-2`  -> Di layar HP tampil 2 kolom (sama seperti gambar)
             - `md:grid-cols-3` -> Di tablet tampil 3 kolom
             - `lg:grid-cols-4` -> Di PC / desktop tampil 4 kolom!
             =============================================================== -->
        <section id="daftar-menu" class="mt-7">
            <div class="mb-4 flex items-baseline justify-between">
                <h2 class="text-xl font-bold text-[#18382B] md:text-2xl">
                    Mau makan apa?
                </h2>
                <span class="text-xs font-medium text-[#738078] md:text-sm">
                    {{ filteredMenus.length }} menu
                </span>
            </div>

            <!-- Grid kartu menu -->
            <div
                v-if="filteredMenus.length > 0"
                class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6"
            >
                <MenuCard
                    v-for="menu in filteredMenus"
                    :key="menu.id"
                    :item="menu"
                    @add-to-cart="addToCart"
                />
            </div>

            <!-- Tampilan jika hasil pencarian kosong -->
            <div
                v-else
                class="rounded-3xl border border-dashed border-[#D6D3C9] bg-white p-8 text-center"
            >
                <p class="text-sm font-medium text-[#4D5D53]">
                    Menu yang kamu cari belum ketemu.
                </p>
                <button
                    type="button"
                    class="mt-3 rounded-full bg-[#1B4D3E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#153D31]"
                    @click="resetFilters"
                >
                    Tampilkan semua menu
                </button>
            </div>
        </section>

        <!-- ===============================================================
             BAGIAN 5: MODAL / DRAWER KERANJANG SEDERHANA
             Muncul saat tombol keranjang diklik.
             =============================================================== -->
        <div
            v-if="isCartOpen"
            class="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
            @click.self="isCartOpen = false"
        >
            <div
                class="w-full max-w-md rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-3xl"
            >
                <div class="flex items-center justify-between">
                    <h3 class="text-lg font-bold text-[#18382B]">
                        Keranjang Pesanan
                    </h3>
                    <button
                        type="button"
                        class="rounded-full p-1.5 text-[#5F6F65] hover:bg-[#F2F0E8]"
                        @click="isCartOpen = false"
                    >
                        <X class="h-5 w-5" />
                    </button>
                </div>

                <!-- Notifikasi sukses checkout demo -->
                <div
                    v-if="orderSuccessMessage"
                    class="mt-4 rounded-2xl bg-[#E6EFE9] p-4 text-sm font-medium text-[#1B4D3E]"
                >
                    {{ orderSuccessMessage }}
                </div>

                <!-- Daftar item keranjang -->
                <div
                    v-if="cart.length > 0"
                    class="mt-4 max-h-72 space-y-3 overflow-y-auto"
                >
                    <div
                        v-for="entry in cart"
                        :key="entry.item.id"
                        class="flex items-center justify-between gap-3 rounded-2xl border border-[#ECE9DF] p-3"
                    >
                        <div class="flex items-center gap-3">
                            <img
                                :src="entry.item.image"
                                :alt="entry.item.name"
                                class="h-12 w-12 rounded-xl bg-[#F4EAD9] object-cover"
                            />
                            <div>
                                <p class="text-sm font-semibold text-[#18382B]">
                                    {{ entry.item.name }}
                                </p>
                                <p class="text-xs font-medium text-[#1B4D3E]">
                                    {{ formatRupiah(entry.item.price) }}
                                </p>
                            </div>
                        </div>

                        <div class="flex items-center gap-2">
                            <button
                                type="button"
                                class="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2F0E8] text-[#18382B]"
                                @click="updateQty(entry.item.id, -1)"
                            >
                                <Minus class="h-3.5 w-3.5" />
                            </button>
                            <span
                                class="w-5 text-center text-sm font-semibold text-[#18382B]"
                            >
                                {{ entry.qty }}
                            </span>
                            <button
                                type="button"
                                class="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B4D3E] text-white"
                                @click="updateQty(entry.item.id, 1)"
                            >
                                <Plus class="h-3.5 w-3.5" />
                            </button>
                        </div>
                    </div>
                </div>

                <p
                    v-else-if="!orderSuccessMessage"
                    class="py-8 text-center text-sm text-[#738078]"
                >
                    Keranjang masih kosong. Klik tombol + di menu untuk menambah!
                </p>

                <!-- Footer Total & Tombol Pesan -->
                <div
                    v-if="cart.length > 0"
                    class="mt-5 border-t border-[#ECE9DF] pt-4"
                >
                    <div class="flex items-center justify-between text-sm">
                        <span class="text-[#5F6F65]">Total bayar</span>
                        <span class="text-lg font-bold text-[#1B4D3E]">
                            {{ formatRupiah(totalCartPrice) }}
                        </span>
                    </div>
                    <button
                        type="button"
                        class="mt-4 w-full rounded-2xl bg-[#1B4D3E] py-3 text-sm font-semibold text-white transition hover:bg-[#153D31]"
                        @click="checkoutDemo"
                    >
                        Pesan Sekarang (Demo)
                    </button>
                </div>
            </div>
        </div>
    </WarungLayout>
</template>
