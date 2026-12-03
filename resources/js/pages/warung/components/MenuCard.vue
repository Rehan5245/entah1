<script setup lang="ts">
/**
 * KOMPONEN KARTU MENU (REUSABLE COMPONENT)
 * --------------------------------------------------------------------------
 * Komponen ini dipanggil berulang kali menggunakan `v-for` di Beranda.vue.
 *
 * DUA KONSEP PENTING DI VUE:
 * 1. `defineProps`: Menerima data dari komponen induk (Beranda.vue -> MenuCard.vue).
 * 2. `defineEmits`: Mengirim sinyal/event ke induk saat tombol `+` diklik.
 */
import { Plus } from '@lucide/vue';
import { formatRupiah } from '../data/menus';
import type { MenuItem } from '../data/menus';

const { item } = defineProps<{
    item: MenuItem;
}>();

const emit = defineEmits<{
    addToCart: [item: MenuItem];
}>();
</script>

<template>
    <article
        class="group flex flex-col rounded-2xl bg-transparent transition md:rounded-3xl md:bg-white md:p-3 md:shadow-xs md:ring-1 md:ring-[#ECE9DF] md:hover:-translate-y-0.5 md:hover:shadow-md"
    >
        <!-- Foto menu -->
        <div
            class="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F4EAD9]"
        >
            <img
                :src="item.image"
                :alt="item.name"
                class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />

            <!-- Tombol cepat tambah ke keranjang -->
            <button
                type="button"
                aria-label="Tambah ke keranjang"
                class="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#1B4D3E] shadow-sm transition hover:bg-[#1B4D3E] hover:text-white active:scale-95"
                @click="emit('addToCart', item)"
            >
                <Plus class="h-4 w-4" />
            </button>
        </div>

        <!-- Informasi teks menu -->
        <div class="mt-2.5 flex flex-1 flex-col justify-between px-0.5">
            <div>
                <h3
                    class="line-clamp-1 text-[15px] font-semibold text-[#18382B] md:text-base"
                >
                    {{ item.name }}
                </h3>
                <p class="mt-0.5 text-xs text-[#738078]">
                    {{ item.categoryLabel }} • {{ item.tagline }}
                </p>
            </div>

            <div class="mt-2 flex items-center justify-between">
                <span class="text-[15px] font-bold text-[#1B4D3E]">
                    {{ formatRupiah(item.price) }}
                </span>
                <button
                    type="button"
                    class="hidden rounded-lg bg-[#E6EFE9] px-2.5 py-1 text-xs font-semibold text-[#1B4D3E] transition hover:bg-[#1B4D3E] hover:text-white md:inline-flex"
                    @click="emit('addToCart', item)"
                >
                    + Pesan
                </button>
            </div>
        </div>
    </article>
</template>
