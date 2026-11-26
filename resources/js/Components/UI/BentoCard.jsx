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
    default: 'border-slate-200/80 bg-white',
    muted: 'border-slate-200/80 bg-slate-50 shadow-none',
    // Maksimal satu per halaman (kartu sorotan).
    inverse: 'border-slate-900 bg-slate-900 text-slate-300',
};

/**
 * variant: default | muted | inverse. flush = tanpa padding (peta, tabel, galeri).
 * reveal = muncul halus saat di-scroll. interactive = kartu yang bisa diklik (naik 2px saat hover).
 * `as` boleh tag HTML ('section', 'article', 'div', …).
 */
export default function BentoCard({ title, description, action, span, flush = false, variant = 'default', reveal = false, interactive = false, as = 'section', className = '', children }) {
    const gelap = variant === 'inverse';
    const dalamStagger = useContext(DalamStagger);
    const Tag = m[as] ?? m.section;

    const gerak = {
        ...(dalamStagger ? { variants: fadeUp } : reveal ? { variants: fadeUp, initial: 'hidden', whileInView: 'show', viewport: VIEWPORT } : {}),
        ...(interactive ? { whileHover: hoverLift, whileTap: { scale: 0.99 } } : {}),
    };

    return (
        <Tag
            {...gerak}
            className={`min-w-0 rounded-2xl border shadow-card ${VARIAN[variant]} ${flush ? 'overflow-hidden' : 'p-6 panel:p-5'} ${interactive ? 'transition-shadow hover:shadow-pop' : ''} ${span ? SPAN[span] : ''} ${className}`}
        >
            {(title || action) && (
                <header className={`mb-5 flex items-start justify-between gap-3 ${flush ? 'px-6 pt-6 panel:px-5 panel:pt-5' : ''}`}>
                    <div className="min-w-0">
                        {title && <h2 className={`font-display text-base font-semibold tracking-tight ${gelap ? 'text-white' : 'text-slate-900'}`}>{title}</h2>}
                        {description && <p className={`mt-1 text-sm ${gelap ? 'text-slate-400' : 'text-slate-500'}`}>{description}</p>}
                    </div>
                    {action && <div className="shrink-0 text-sm font-medium">{action}</div>}
                </header>
            )}
            {children}
        </Tag>
    );
}
