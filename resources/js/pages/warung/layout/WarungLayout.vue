<script setup lang="ts">
/**
 * LAYOUT RESPONSIF (HP & WEB PC)
 * --------------------------------------------------------------------------
 * Komponen Layout membungkus halaman-halaman (Beranda, Pesanan, Akun) supaya
 * navigasi atas/bawah tidak perlu ditulis ulang di setiap file halaman.
 *
 * KUNCI RESPONSIF HP vs PC DI TAILWIND:
 * - Class tanpa prefix (contoh: `fixed bottom-0`) berlaku untuk layar HP dulu.
 * - Class dengan `md:` (contoh: `hidden md:flex` atau `md:hidden`) baru aktif
 *   saat lebar layar >= 768px (tablet / laptop / PC).
 *
 * Jadi:
 * - Di HP (< 768px): Bottom Nav muncul di bawah, Top Navbar PC disembunyikan.
 * - Di PC (>= 768px): Top Navbar muncul di atas, Bottom Nav HP disembunyikan,
 *   dan konten dibatasi `max-w-6xl mx-auto` agar tidak terlalu lebar.
 */
import { Link, usePage } from '@inertiajs/vue3';
import { FileText, Home, ShoppingCart, User, UtensilsCrossed } from '@lucide/vue';
import { computed } from 'vue';

// Props opsional yang bisa dikirim dari halaman anak (misal Beranda mengirim cartCount)
const { cartCount = 0 } = defineProps<{
    cartCount?: number;
}>();

// Emit event saat tombol keranjang di navbar PC diklik
const emit = defineEmits<{
    openCart: [];
}>();

// usePage() memberi informasi URL aktif saat ini untuk menandai menu yang sedang dibuka
const page = usePage();

// Daftar menu navigasi (menggunakan route yang didaftarkan di routes/warung.php)
const navItems = [
    { label: 'Beranda', href: '/warung', icon: Home },
    { label: 'Pesanan', href: '/warung/pesanan', icon: FileText },
    { label: 'Akun', href: '/warung/akun', icon: User },
];

const currentPath = computed(() => {
    // Ambil path tanpa query string (?cari=...)
    return page.url.split('?')[0];
});

function isActive(href: string): boolean {
    return currentPath.value === href;
}
</script>

<template>
    <div class="min-h-screen bg-[#FAF9F5] text-[#18382B]">
        <!-- ===============================================================
             1. TOP NAVBAR KHUSUS LAYAR PC / DESKTOP (`hidden md:block`)
             Di HP elemen ini disembunyikan (`hidden`), di PC tampil (`md:block`).
             =============================================================== -->
        <header
            class="sticky top-0 z-30 hidden border-b border-[#E7E5DC] bg-white/90 backdrop-blur-md md:block"
        >
            <div
                class="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5"
            >
                <!-- Brand / Logo di sebelah kiri -->
                <Link
                    href="/warung"
                    class="flex items-center gap-2.5 font-semibold text-[#18382B]"
                >
                    <span
                        class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4D3E] text-white"
                    >
                        <UtensilsCrossed class="h-4 w-4" />
                    </span>
                    <span class="text-base tracking-tight">Warung Rumahan</span>
                </Link>

                <!-- Link navigasi tengah (Beranda, Pesanan, Akun) -->
                <nav class="flex items-center gap-2">
                    <Link
                        v-for="item in navItems"
                        :key="item.href"
                        :href="item.href"
                        class="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition"
                        :class="
                            isActive(item.href)
                                ? 'bg-[#E6EFE9] text-[#1B4D3E]'
                                : 'text-[#5F6F65] hover:bg-[#F2F0E8] hover:text-[#18382B]'
                        "
                    >
                        <component :is="item.icon" class="h-4 w-4" />
                        <span>{{ item.label }}</span>
                    </Link>
                </nav>

                <!-- Tombol Keranjang di sebelah kanan (PC) -->
                <button
                    type="button"
                    class="relative flex items-center gap-2 rounded-full border border-[#E2DFD5] bg-white px-4 py-2 text-sm font-medium text-[#18382B] shadow-xs transition hover:bg-[#F5F3EC]"
                    @click="emit('openCart')"
                >
                    <ShoppingCart class="h-4 w-4 text-[#1B4D3E]" />
                    <span>Keranjang</span>
                    <span
                        v-if="cartCount > 0"
                        class="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1B4D3E] px-1.5 text-xs font-semibold text-white"
                    >
                        {{ cartCount }}
                    </span>
                </button>
            </div>
        </header>

        <!-- ===============================================================
             2. AREA KONTEN UTAMA
             `max-w-6xl mx-auto` membuat tampilan PC tetap rapi di tengah layar.
             `pb-24 md:pb-12` memberi jarak aman di HP agar konten tidak tertutup
             Bottom Navigation Bar.
             =============================================================== -->
        <main class="mx-auto max-w-6xl px-4 pt-4 pb-24 sm:px-6 md:pt-8 md:pb-12">
            <!-- `<slot />` adalah tempat isi halaman (Beranda/Pesanan/Akun) masuk -->
            <slot />
        </main>

        <!-- ===============================================================
             3. BOTTOM NAVIGATION BAR KHUSUS LAYAR HP (`md:hidden`)
             Sama persis seperti desain mobile: Beranda | Pesanan | Akun.
             =============================================================== -->
        <nav
            class="fixed right-0 bottom-0 left-0 z-30 border-t border-[#EAE7DE] bg-white/95 px-6 pt-2 pb-4 backdrop-blur-md md:hidden"
        >
            <div class="mx-auto flex max-w-md items-center justify-around">
                <Link
                    v-for="item in navItems"
                    :key="item.href"
                    :href="item.href"
                    class="flex flex-col items-center gap-1 text-xs font-medium transition"
                    :class="
                        isActive(item.href)
                            ? 'text-[#1B4D3E]'
                            : 'text-[#738078]'
                    "
                >
                    <span
                        class="flex h-8 w-14 items-center justify-center rounded-full transition"
                        :class="isActive(item.href) ? 'bg-[#E6EFE9]' : ''"
                    >
                        <component :is="item.icon" class="h-5 w-5" />
                    </span>
                    <span>{{ item.label }}</span>
                </Link>
            </div>
        </nav>
    </div>
</template>
