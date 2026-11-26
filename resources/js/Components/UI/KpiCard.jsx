import AnimatedNumber from '@/Components/UI/AnimatedNumber';
import BentoCard from '@/Components/UI/BentoCard';

/**
 * KPI: label, nilai besar, keterangan. tone="critical" hanya mewarnai nilai merah (Terlambat, Kritis, Perlu revisi).
 * Nilai lewat prop `value` atau children. Nilai bertipe number dihitung naik (§6.4); `format(n)` opsional untuk
 * mengubah angka menjadi teks (mis. formatPersen). String/elemen ditampilkan apa adanya.
 */
export default function KpiCard({ label, value, format, hint, delta, icon: Ikon, tone = 'default', span, title, className = '', children }) {
    // Tanpa format, hanya bilangan bulat yang dianimasikan agar desimal tidak terbulatkan.
    const animasi = typeof value === 'number' && (format || Number.isInteger(value));

    return (
        <BentoCard span={span} className={className}>
            <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-slate-500">{label}</p>
                {Ikon && (
                    <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${tone === 'critical' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'}`}>
                        <Ikon className="h-4 w-4" aria-hidden="true" />
                    </span>
                )}
            </div>
            <p title={title} className={`mt-3 break-words font-display text-2xl font-semibold tracking-tight tabular-nums md:text-3xl ${tone === 'critical' ? 'text-red-600' : 'text-slate-900'}`}>
                {animasi ? <AnimatedNumber value={value} format={format} /> : (value ?? children)}
            </p>
            {(hint || delta) && (
                <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[13px] text-slate-500">
                    {delta && <span className="font-medium tabular-nums text-slate-700">{delta.value}</span>}
                    <span>{delta?.label ?? hint}</span>
                </p>
            )}
        </BentoCard>
    );
}
