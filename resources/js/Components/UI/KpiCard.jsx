import AnimatedNumber from '@/Components/UI/AnimatedNumber';
import BentoCard from '@/Components/UI/BentoCard';

const IKON = {
    default: 'bg-slate-100 text-slate-500 panel:bg-red-50 panel:text-red-600 panel:ring-1 panel:ring-inset panel:ring-red-100',
    critical: 'bg-red-50 text-red-600 panel:bg-red-600 panel:text-white',
    accent: 'bg-white/15 text-white ring-1 ring-inset ring-white/25',
};

/**
 * KPI: label, nilai besar, keterangan. tone: default | critical (nilai merah: Terlambat, Kritis, Perlu revisi)
 * | accent (kartu merah, maks. satu per halaman: KPI utama dashboard, §9).
 * Nilai lewat prop `value` atau children. Nilai bertipe number dihitung naik (§6.4); `format(n)` opsional untuk
 * mengubah angka menjadi teks (mis. formatPersen). String/elemen ditampilkan apa adanya.
 */
export default function KpiCard({ label, value, format, hint, delta, icon: Ikon, tone = 'default', span, title, className = '', children }) {
    // Tanpa format, hanya bilangan bulat yang dianimasikan agar desimal tidak terbulatkan.
    const animasi = typeof value === 'number' && (format || Number.isInteger(value));
    const aksen = tone === 'accent';

    return (
        <BentoCard span={span} variant={aksen ? 'accent' : 'default'} className={`relative isolate overflow-hidden ${className}`}>
            {Ikon && (
                <Ikon
                    className={`pointer-events-none absolute -bottom-5 -right-4 -z-10 hidden h-28 w-28 md:panel:block ${aksen ? 'text-white/10' : 'text-slate-900/[0.04]'}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                />
            )}
            <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-medium ${aksen ? 'text-red-50' : 'text-slate-500'}`}>{label}</p>
                {Ikon && (
                    <span className={`grid size-8 shrink-0 place-items-center rounded-xl panel:size-10 panel:rounded-full ${IKON[tone] ?? IKON.default}`}>
                        <Ikon className="h-4 w-4" aria-hidden="true" />
                    </span>
                )}
            </div>
            <p title={title} className={`mt-3 break-words font-display text-2xl font-semibold tracking-tight tabular-nums md:text-3xl ${aksen ? 'text-white' : tone === 'critical' ? 'text-red-600' : 'text-slate-900'}`}>
                {animasi ? <AnimatedNumber value={value} format={format} /> : (value ?? children)}
            </p>
            {(hint || delta) && (
                <p className={`mt-1.5 flex flex-wrap items-center gap-x-2 text-[13px] ${aksen ? 'text-red-50' : 'text-slate-500'}`}>
                    {delta && <span className={`font-medium tabular-nums ${aksen ? 'text-white' : 'text-slate-700'}`}>{delta.value}</span>}
                    <span>{delta?.label ?? hint}</span>
                </p>
            )}
        </BentoCard>
    );
}
