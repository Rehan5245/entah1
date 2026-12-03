<script setup lang="ts">
/**
 * HALAMAN PESANAN - CONTOH ROUTE KEDUA & PROPS DARI LARAVEL
 * --------------------------------------------------------------------------
 * Dipanggil oleh route `/warung/pesanan` di routes/warung.php.
 * Data `daftarPesanan` dikirim langsung dari PHP ke komponen Vue ini.
 */
import { Head, Link } from '@inertiajs/vue3';
import { ArrowLeft, CheckCircle2, Clock } from '@lucide/vue';
import { formatRupiah } from './data/menus';
import WarungLayout from './layout/WarungLayout.vue';

interface OrderSummary {
    kode: string;
    tanggal: string;
    status: string;
    items: string;
    total: number;
}

const { daftarPesanan } = defineProps<{
    daftarPesanan: OrderSummary[];
}>();
</script>

<template>
    <Head title="Pesanan - Warung Rumahan" />

    <WarungLayout>
        <div class="mx-auto max-w-3xl">
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-2xl font-bold text-[#18382B]">
                        Daftar Pesanan
                    </h1>
                    <p class="mt-1 text-sm text-[#6C7870]">
                        Data di bawah ini dikirim dari
                        <code
                            class="rounded bg-[#E6EFE9] px-1.5 py-0.5 text-xs text-[#1B4D3E]"
                        >
                            routes/warung.php
                        </code>
                        lewat props Inertia.
                    </p>
                </div>

                <Link
                    href="/warung"
                    class="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFE9] px-4 py-2 text-xs font-semibold text-[#1B4D3E] hover:bg-[#D5E6DA]"
                >
                    <ArrowLeft class="h-3.5 w-3.5" />
                    <span>Kembali ke Menu</span>
                </Link>
            </div>

            <div class="mt-6 space-y-4">
                <div
                    v-for="order in daftarPesanan"
                    :key="order.kode"
                    class="rounded-2xl border border-[#EAE7DE] bg-white p-5 shadow-xs"
                >
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-xs font-semibold text-[#738078]">
                                {{ order.kode }} • {{ order.tanggal }}
                            </span>
                            <p class="mt-1 text-sm font-medium text-[#18382B]">
                                {{ order.items }}
                            </p>
                        </div>

                        <span
                            class="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold"
                            :class="
                                order.status === 'Selesai'
                                    ? 'bg-[#E6EFE9] text-[#1B4D3E]'
                                    : 'bg-amber-50 text-amber-700'
                            "
                        >
                            <CheckCircle2
                                v-if="order.status === 'Selesai'"
                                class="h-3.5 w-3.5"
                            />
                            <Clock v-else class="h-3.5 w-3.5" />
                            <span>{{ order.status }}</span>
                        </span>
                    </div>

                    <div
                        class="mt-4 flex items-center justify-between border-t border-[#F0EDE4] pt-3 text-sm"
                    >
                        <span class="text-[#738078]">Total Pembayaran</span>
                        <span class="font-bold text-[#1B4D3E]">
                            {{ formatRupiah(order.total) }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </WarungLayout>
</template>
