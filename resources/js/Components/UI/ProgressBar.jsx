import { m } from 'framer-motion';
import { DUR, EASE, VIEWPORT } from './motion';

/**
 * Merah hanya untuk kondisi kritis (danger). Label persen ditulis sebagai teks di luar bar.
 * Isian terisi dari kiri lewat scaleX (GPU), bukan width (§5.3, §6.4).
 */
export default function ProgressBar({ value, danger = false, className = '' }) {
    const persen = Math.max(0, Math.min(100, Number(value) || 0));

    return (
        <div
            className={`h-2 overflow-hidden rounded-full bg-slate-100 ${className}`}
            role="progressbar"
            aria-valuenow={persen}
            aria-valuemin={0}
            aria-valuemax={100}
        >
            <m.div
                className={`h-full origin-left rounded-full ${danger ? 'bg-red-600' : 'bg-slate-800'}`}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: persen / 100 }}
                viewport={VIEWPORT}
                transition={{ duration: DUR.count, ease: EASE.out }}
            />
        </div>
    );
}
