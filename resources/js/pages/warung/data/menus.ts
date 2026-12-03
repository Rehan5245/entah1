/**
 * DATA DUMMY & TIPE TYPESCRIPT UNTUK TEMPLATE WARUNG
 * --------------------------------------------------------------------------
 * Di aplikasi nyata, data seperti `INITIAL_MENUS` biasanya berasal dari database
 * (via Laravel Controller -> Inertia::render). Untuk belajar struktur UI, kita
 * simpan dulu di file TypeScript terpisah agar kodenya rapi dan mudah dibaca.
 */

export type CategoryId = 'semua' | 'nasi' | 'ayam' | 'mi' | 'minuman';

export interface CategoryItem {
    id: CategoryId;
    label: string;
}

export interface MenuItem {
    id: number;
    name: string;
    category: Exclude<CategoryId, 'semua'>;
    categoryLabel: string;
    tagline: string;
    price: number;
    image: string;
}

export interface HeroSlide {
    badge: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    image: string;
    targetCategory: CategoryId;
}

export const CATEGORIES: CategoryItem[] = [
    { id: 'semua', label: 'Semua' },
    { id: 'nasi', label: 'Nasi' },
    { id: 'ayam', label: 'Ayam' },
    { id: 'mi', label: 'Mi' },
    { id: 'minuman', label: 'Minuman' },
];

export const HERO_SLIDES: HeroSlide[] = [
    {
        badge: 'PILIHAN HARI INI',
        title: 'Rasa rumahan,\nselalu bikin kangen.',
        subtitle: 'Pilihan hangat untuk harimu.',
        ctaLabel: 'Jelajahi menu',
        image: '/images/warung/nasi-goreng.svg',
        targetCategory: 'semua',
    },
    {
        badge: 'FAVORIT BAKARAN',
        title: 'Ayam bakar kecap,\nbumbu meresap.',
        subtitle: 'Disajikan hangat dengan sambal segar.',
        ctaLabel: 'Lihat menu ayam',
        image: '/images/warung/ayam-bakar.svg',
        targetCategory: 'ayam',
    },
    {
        badge: 'SEGERKAN HARIMU',
        title: 'Pesan cepat,\nlangsung dari meja.',
        subtitle: 'Tersedia di HP dan browser PC.',
        ctaLabel: 'Pilih minuman',
        image: '/images/warung/es-teh.svg',
        targetCategory: 'minuman',
    },
];

export const INITIAL_MENUS: MenuItem[] = [
    {
        id: 1,
        name: 'Nasi goreng kampung',
        category: 'nasi',
        categoryLabel: 'Nasi',
        tagline: 'Gurih & hangat',
        price: 22000,
        image: '/images/warung/nasi-goreng.svg',
    },
    {
        id: 2,
        name: 'Ayam bakar kecap',
        category: 'ayam',
        categoryLabel: 'Ayam',
        tagline: 'Manis gurih',
        price: 28000,
        image: '/images/warung/ayam-bakar.svg',
    },
    {
        id: 3,
        name: 'Mi ayam jamur',
        category: 'mi',
        categoryLabel: 'Mi',
        tagline: 'Kenyal & gurih',
        price: 20000,
        image: '/images/warung/mi-ayam.svg',
    },
    {
        id: 4,
        name: 'Es teh manis segar',
        category: 'minuman',
        categoryLabel: 'Minuman',
        tagline: 'Dingin & manis pas',
        price: 8000,
        image: '/images/warung/es-teh.svg',
    },
];

/**
 * Helper untuk memformat angka (22000) menjadi format Rupiah ("Rp22.000").
 */
export function formatRupiah(amount: number): string {
    return `Rp${amount.toLocaleString('id-ID')}`;
}
