import { CircleCheck, CircleX, Hourglass, Play, TriangleAlert } from 'lucide-react';

// Publik: pill netral + titik warna. Panel (§10.5): pill berwarna semantik + ikon, selalu disertai teks.
const STATUS = {
    // berjalan
    Berjalan: ['netral', 'bg-red-600', 'jalan', Play],
    Diproses: ['netral', 'bg-red-600', 'jalan', Play],
    // menunggu
    Perencanaan: ['netral', 'bg-amber-500', 'tunggu', Hourglass],
    Menunggu: ['netral', 'bg-amber-500', 'tunggu', Hourglass],
    Waspada: ['netral', 'bg-amber-500', 'tunggu', TriangleAlert],
    // positif
    Selesai: ['netral', 'bg-emerald-500', 'positif', CircleCheck],
    Disetujui: ['netral', 'bg-emerald-500', 'positif', CircleCheck],
    Aman: ['netral', 'bg-emerald-500', 'positif', CircleCheck],
    // kritis
    Terlambat: ['kritis', 'bg-red-600', 'kritis', TriangleAlert],
    Ditolak: ['kritis', 'bg-red-600', 'kritis', CircleX],
    Kritis: ['kritis', 'bg-red-600', 'kritis', TriangleAlert],
};

const PILL = {
    netral: 'bg-slate-100 text-slate-700',
    kritis: 'bg-red-50 text-red-700',
    lain: 'border border-slate-200 bg-white text-slate-600',
};

const PILL_PANEL = {
    jalan: 'panel:bg-red-600 panel:text-white',
    tunggu: 'panel:bg-amber-50 panel:text-amber-800 panel:ring-1 panel:ring-inset panel:ring-amber-200',
    positif: 'panel:bg-emerald-50 panel:text-emerald-800 panel:ring-1 panel:ring-inset panel:ring-emerald-200',
    kritis: 'panel:bg-red-50 panel:text-red-700 panel:ring-1 panel:ring-inset panel:ring-red-200',
};

export default function StatusBadge({ status, label }) {
    const [jenis, titik, nada, Ikon] = STATUS[status] ?? ['lain', null, null, null];

    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium leading-none ${PILL[jenis]} ${nada ? PILL_PANEL[nada] : ''}`}>
            {titik && <span className={`size-1.5 rounded-full ${titik} ${Ikon ? 'panel:hidden' : ''}`} aria-hidden="true" />}
            {Ikon && <Ikon className="hidden h-3.5 w-3.5 panel:block" aria-hidden="true" />}
            {label ?? status}
        </span>
    );
}
