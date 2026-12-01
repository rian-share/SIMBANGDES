import { DUR, EASE } from '@/Components/UI/motion';
import { router } from '@inertiajs/react';
import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useState } from 'react';

const JEDA_MS = 250;

/**
 * Indikator muat global (DESIGN-SYSTEM §10.10), dipasang sekali di app.jsx:
 * - 'halaman' = kunjungan GET (pindah halaman/filter): garis progres merah tepat di bawah topbar (h-16, merah) agar terlihat; tidak menghalangi.
 * - 'request' = POST/PUT/PATCH/DELETE: lapisan redup + kartu pemutar, memblokir klik ganda.
 * Partial reload (`only`, mis. penyegaran notifikasi) dan prefetch diabaikan; muncul setelah 250 ms agar tidak berkedip.
 */
export default function IndikatorMuat() {
    const [mode, setMode] = useState(null);

    useEffect(() => {
        let jeda;
        const lepasMulai = router.on('start', ({ detail: { visit } }) => {
            if (visit.prefetch || visit.only?.length) return;
            const jenis = visit.method === 'get' ? 'halaman' : 'request';
            clearTimeout(jeda);
            jeda = setTimeout(() => setMode(jenis), JEDA_MS);
        });
        const lepasSelesai = router.on('finish', () => {
            clearTimeout(jeda);
            setMode(null);
        });

        return () => {
            lepasMulai();
            lepasSelesai();
            clearTimeout(jeda);
        };
    }, []);

    return (
        <AnimatePresence>
            {mode === 'halaman' && (
                <m.div
                    key="halaman"
                    role="progressbar"
                    aria-label="Memuat halaman"
                    className="pointer-events-none fixed inset-x-0 top-16 z-[80] h-1 bg-red-100"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: DUR.fast, delay: 0.1 } }}
                >
                    {/* Maju cepat lalu melambat mendekati 90%; selesai = memudar. */}
                    <m.div
                        className="h-full origin-left bg-red-600"
                        initial={{ scaleX: 0.05 }}
                        animate={{ scaleX: 0.9, transition: { duration: 6, ease: EASE.out } }}
                    />
                </m.div>
            )}

            {mode === 'request' && (
                <m.div
                    key="request"
                    className="fixed inset-0 z-[80] grid place-items-center bg-white/60 backdrop-blur-[2px]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, transition: { duration: DUR.base } }}
                    exit={{ opacity: 0, transition: { duration: DUR.fast } }}
                >
                    <m.div
                        role="status"
                        aria-live="polite"
                        className="flex items-center gap-4 rounded-3xl border border-slate-200/80 bg-white px-6 py-5 shadow-pop"
                        initial={{ scale: 0.94, y: 8 }}
                        animate={{ scale: 1, y: 0, transition: { duration: DUR.base, ease: EASE.out } }}
                    >
                        <span className="relative grid size-10 place-items-center" aria-hidden="true">
                            <span className="absolute inset-0 rounded-full border-4 border-red-100" />
                            <m.span
                                className="absolute inset-0 rounded-full border-4 border-transparent border-t-red-600"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 0.8, ease: 'linear', repeat: Infinity }}
                            />
                        </span>
                        <span>
                            <span className="block font-display text-sm font-semibold text-slate-900">Memproses permintaan…</span>
                            <span className="block text-[13px] text-slate-500">Mohon tunggu sebentar.</span>
                        </span>
                    </m.div>
                </m.div>
            )}
        </AnimatePresence>
    );
}
