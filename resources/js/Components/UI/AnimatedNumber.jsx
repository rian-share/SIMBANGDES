import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { DUR, EASE } from './motion';

const formatAngka = (n) => Math.round(n).toLocaleString('id-ID');

/**
 * Counter angka statistik (§6.4). Nilai akhir selalu ada untuk pembaca layar (sr-only);
 * angka yang berjalan aria-hidden dan ditulis langsung ke DOM agar tidak memicu render ulang per frame.
 * `format` menerima angka dan mengembalikan string (mis. formatRupiah, formatPersen).
 */
export default function AnimatedNumber({ value, format = formatAngka, className = '' }) {
    const target = Number(value) || 0;
    const ref = useRef(null);
    // format inline (arrow baru tiap render) tidak boleh memulai ulang animasi.
    const formatRef = useRef(format);
    formatRef.current = format;
    const inView = useInView(ref, { once: true, amount: 0.5 });
    const reduce = useReducedMotion();

    useEffect(() => {
        const node = ref.current;
        if (!node) {
            return;
        }
        if (reduce || !inView) {
            node.textContent = formatRef.current(reduce ? target : 0);
            return;
        }
        const controls = animate(0, target, {
            duration: DUR.count,
            ease: EASE.out,
            onUpdate: (n) => {
                node.textContent = formatRef.current(n);
            },
        });

        return () => controls.stop();
    }, [inView, reduce, target]);

    return (
        <span className={`tabular-nums ${className}`}>
            <span className="sr-only">{format(target)}</span>
            <span ref={ref} aria-hidden="true">
                {format(reduce ? target : 0)}
            </span>
        </span>
    );
}
