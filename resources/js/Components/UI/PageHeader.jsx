import AnimatedNumber from '@/Components/UI/AnimatedNumber';
import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { createContext, useContext } from 'react';

/** Ikon menu aktif, diisi AuthenticatedLayout; tampil di samping judul halaman panel (§10.5). */
export const IkonHalaman = createContext(null);

const sapaan = (jam) => (jam < 11 ? 'Selamat pagi' : jam < 15 ? 'Selamat siang' : jam < 19 ? 'Selamat sore' : 'Selamat malam');

/**
 * Angka ringkas di strip kaca banner hero (DESIGN-SYSTEM §10). Nilai number dihitung naik seperti KpiCard;
 * tone="critical" = ikon terbalik (putih) + garis aksen panjang. title = teks lengkap saat disorot (mis. rupiah penuh).
 */
export function HeroStat({ label, value, format, hint, icon: Ikon, tone = 'default', title }) {
    const animasi = typeof value === 'number' && (format || Number.isInteger(value));
    const kritis = tone === 'critical';

    return (
        <div className="min-w-0 px-4 py-3 first:pl-5 md:px-5">
            <p className="flex items-center gap-2 text-[13px] font-medium text-red-50">
                {Ikon ? (
                    <span className={`grid size-6 shrink-0 place-items-center rounded-full ${kritis ? 'bg-white text-red-600' : 'bg-white/15 text-white'}`}>
                        <Ikon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                ) : (
                    <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
                )}
                <span className="truncate">{label}</span>
            </p>
            <p title={title} className={`mt-1.5 truncate font-display text-2xl font-semibold tracking-tight tabular-nums md:text-3xl text-white`}>
                {animasi ? <AnimatedNumber value={value} format={format} /> : value}
            </p>
            {hint && <p className="mt-0.5 truncate text-xs text-red-100">{hint}</p>}
            <span className={`mt-2.5 block h-0.5 rounded-full ${kritis ? 'w-16 bg-white' : 'w-10 bg-white/50'}`} aria-hidden="true" />
        </div>
    );
}

/**
 * Satu-satunya judul halaman. Dirender di atas BentoGrid, bukan di dalamnya.
 * Panel (data-surface="panel"): judul besar putih di atas kanvas gelap; portal publik tetap.
 * variant="hero": banner dashboard merah solid + sapaan; `children` (HeroStat) tampil di strip kaca bawah.
 */
export default function PageHeader({ eyebrow, title, description, back, actions, variant = 'default', className = '', children }) {
    const user = usePage().props.auth?.user;
    const hero = variant === 'hero';
    const Ikon = useContext(IkonHalaman);
    const sekarang = new Date();

    if (hero) {
        return (
            <header className={`relative isolate mb-6 overflow-hidden rounded-3xl border border-red-700 bg-red-700 shadow-raised ${className}`}>
                {/* Dekorasi: lingkaran konsentris tipis (§10). */}
                <span className="pointer-events-none absolute -right-24 -top-24 -z-10 size-[26rem] rounded-full border border-white/10" aria-hidden="true" />
                <span className="pointer-events-none absolute -right-8 -top-8 -z-10 size-72 rounded-full border border-white/10" aria-hidden="true" />

                <div className="flex flex-col gap-4 p-6 md:flex-row md:items-end md:justify-between md:p-8">
                    <div className="min-w-0">
                        {user && (
                            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px] text-white ring-1 ring-inset ring-white/15">
                                <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
                                {sapaan(sekarang.getHours())}, <span className="font-semibold">{user.nama_lengkap}</span>
                            </p>
                        )}
                        {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-red-100">{eyebrow}</p>}
                        <h1 className="break-words font-display text-3xl font-semibold tracking-tight text-white md:text-5xl">{title}</h1>
                        {description && <p className="mt-3 max-w-xl text-sm leading-6 text-red-50">{description}</p>}
                    </div>
                    {actions ?? (
                        <p className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-sm tabular-nums text-white ring-1 ring-inset ring-white/15">
                            {sekarang.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                    )}
                </div>

                {children && (
                    <div className="mx-3 mb-3 grid grid-cols-2 divide-white/10 rounded-2xl border border-white/15 bg-red-800/50 md:mx-4 md:mb-4 md:flex md:divide-x [&>*]:md:flex-1">
                        {children}
                    </div>
                )}
            </header>
        );
    }

    return (
        <header className={`mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}>
            <div className="min-w-0">
                {back && (
                    <Link href={back.href} className="mb-3 inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        {back.label ?? 'Kembali'}
                    </Link>
                )}
                {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-red-700">{eyebrow}</p>}
                <div className="flex items-center gap-3">
                    {Ikon && (
                        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-red-600 text-white md:size-12" aria-hidden="true">
                            <Ikon className="h-5 w-5 md:h-6 md:w-6" />
                        </span>
                    )}
                    <h1 className="min-w-0 break-words font-display text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl md:panel:text-4xl">{title}</h1>
                </div>
                {description && <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600 panel:text-sm panel:leading-6">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap gap-2 [&>*]:flex-1 sm:[&>*]:flex-none">{actions}</div>}
        </header>
    );
}
