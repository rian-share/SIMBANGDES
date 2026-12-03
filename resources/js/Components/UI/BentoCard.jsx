import { m } from 'framer-motion';
import { createContext, useContext } from 'react';
import { fadeUp, hoverLift, STAGGER, VIEWPORT } from './motion';

// Kelas span ditulis utuh agar Tailwind dapat mendeteksinya; semuanya berawalan md:/lg: (aman di grid 1 kolom).
export const SPAN = {
    full: 'md:col-span-6 lg:col-span-12',
    hero: 'md:col-span-6 lg:col-span-8',
    highlight: 'md:col-span-6 lg:col-span-4',
    chart: 'md:col-span-6 lg:col-span-7',
    list: 'md:col-span-6 lg:col-span-5',
    half: 'md:col-span-3 lg:col-span-6',
    kpi4: 'md:col-span-3 lg:col-span-3',
    kpi3: 'md:col-span-2 lg:col-span-4',
};

/** true bila kartu berada di dalam <BentoGrid stagger>: kartu hanya membawa variants, induk yang memicu. */
const DalamStagger = createContext(false);

const gridVariants = { hidden: {}, show: { transition: { staggerChildren: STAGGER } } };

/**
 * Grid 12 kolom. compact = 2 kolom di mobile (untuk baris KPI angka pendek).
 * stagger = kartu anak muncul berurutan sekali saat grid terlihat (§6.2; pakai untuk baris KPI/kartu, bukan tabel).
 */
export function BentoGrid({ compact = false, stagger = false, className = '', children }) {
    const kelas = `grid gap-6 panel:gap-4 ${compact ? 'grid-cols-2' : 'grid-cols-1'} md:grid-cols-6 lg:grid-cols-12 ${className}`;

    if (!stagger) {
        return <div className={kelas}>{children}</div>;
    }

    return (
        <DalamStagger.Provider value>
            <m.div className={kelas} variants={gridVariants} initial="hidden" whileInView="show" viewport={VIEWPORT}>
                {children}
            </m.div>
        </DalamStagger.Provider>
    );
}

const VARIAN = {
    // Panel: kaca putih (§10).
    default: 'border-slate-200/80 bg-white panel:border-slate-200/60 panel:bg-white/80 panel:shadow-raised panel:backdrop-blur-xl',
    muted: 'border-slate-200/80 bg-slate-50 shadow-none',
    // Kartu sorotan merah tua (§10.7).
    inverse: 'border-red-700 bg-red-700 text-red-50',
    // Sorotan merah: maksimal satu per halaman (KPI utama dashboard).
    accent: 'border-red-700 bg-red-600 text-red-50',
};
const BERHIAS = ['inverse', 'accent'];

/**
 * variant: default | muted | inverse | accent. icon = ikon kotak di depan judul (§10.5). flush = tanpa padding (peta, tabel, galeri).
 * reveal = muncul halus saat di-scroll. interactive = kartu yang bisa diklik (naik 2px saat hover).
 * `as` boleh tag HTML ('section', 'article', 'div', …).
 */
export default function BentoCard({ title, icon: Ikon, description, action, span, flush = false, variant = 'default', reveal = false, interactive = false, as = 'section', className = '', children }) {
    const gelap = BERHIAS.includes(variant);
    const dalamStagger = useContext(DalamStagger);
    const Tag = m[as] ?? m.section;

    const gerak = {
        ...(dalamStagger ? { variants: fadeUp } : reveal ? { variants: fadeUp, initial: 'hidden', whileInView: 'show', viewport: VIEWPORT } : {}),
        ...(interactive ? { whileHover: hoverLift, whileTap: { scale: 0.99 } } : {}),
    };

    return (
        <Tag
            {...gerak}
            className={`min-w-0 rounded-2xl border panel:rounded-3xl ${variant === 'accent' ? '' : 'shadow-card'} ${VARIAN[variant]} ${flush ? 'overflow-hidden' : 'p-6 panel:p-5'} ${interactive ? 'transition-shadow hover:shadow-pop' : ''} ${span ? SPAN[span] : ''} ${className}`}
        >
            {(title || action) && (
                <header className={`mb-5 flex items-start justify-between gap-3 ${flush ? 'px-6 pt-6 panel:px-5 panel:pt-5' : ''}`}>
                    <div className="min-w-0">
                        {title && (
                            <h2 className={`flex items-center gap-2 font-display text-base font-semibold tracking-tight ${gelap ? 'text-white' : 'text-slate-900'}`}>
                                {/* Aksen judul kartu panel (§9–§10). */}
                                {Ikon ? (
                                    <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${gelap ? 'bg-white/15 text-white' : 'bg-red-50 text-red-600 ring-1 ring-inset ring-red-100'}`} aria-hidden="true">
                                        <Ikon className="h-4 w-4" />
                                    </span>
                                ) : (
                                    !gelap && <span className="hidden h-4 w-1 shrink-0 rounded-full bg-red-600 panel:block" aria-hidden="true" />
                                )}
                                {title}
                            </h2>
                        )}
                        {description && <p className={`mt-1 text-sm ${variant === 'accent' ? 'text-red-50' : gelap ? 'text-red-100' : `text-slate-500 ${Ikon ? 'pl-10' : 'panel:pl-3'}`}`}>{description}</p>}
                    </div>
                    {action && <div className="shrink-0 text-sm font-medium">{action}</div>}
                </header>
            )}
            {children}
        </Tag>
    );
}
