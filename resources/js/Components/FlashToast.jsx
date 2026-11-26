import { usePage } from '@inertiajs/react';
import { AnimatePresence, m } from 'framer-motion';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IconButton } from '@/Components/UI/Button';
import { DUR, EASE, SPRING } from '@/Components/UI/motion';

const GAYA = {
    success: [CircleCheck, 'text-emerald-600'],
    error: [CircleAlert, 'text-red-600'],
    warning: [Info, 'text-slate-500'],
};

export default function FlashToast() {
    const { flash } = usePage().props;
    const [tertutup, setTertutup] = useState({});

    // Tampilkan ulang di setiap respons baru (objek flash selalu baru), termasuk pesan yang sama berturut-turut; hilang setelah 5 detik.
    useEffect(() => {
        setTertutup({});
        const timer = setTimeout(() => setTertutup({ success: true, error: true, warning: true }), 5000);
        return () => clearTimeout(timer);
    }, [flash]);

    const pesan = Object.keys(GAYA).filter((tipe) => flash?.[tipe] && !tertutup[tipe]);

    return (
        <div className="fixed inset-x-4 top-[4.5rem] z-50 flex flex-col gap-2 sm:inset-x-auto sm:right-4 sm:w-96" role="status" aria-live="polite">
            {/* Kontainer selalu ada agar aria-live terdaftar sebelum pesan muncul; toast masuk dari kanan, tumpukan bergeser mulus (layout). */}
            <AnimatePresence initial={false}>
                {pesan.map((tipe) => {
                const [Ikon, warna] = GAYA[tipe];
                return (
                    <m.div
                        key={tipe}
                        layout
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0, transition: { ...SPRING.soft } }}
                        exit={{ opacity: 0, transition: { duration: DUR.fast, ease: EASE.in } }}
                        className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 text-sm text-slate-700 shadow-pop"
                    >
                        <Ikon className={`mt-0.5 h-4 w-4 shrink-0 ${warna}`} aria-hidden="true" />
                        <p className="min-w-0 flex-1 break-words">{flash[tipe]}</p>
                        <IconButton icon={X} label="Tutup" className="-my-1 -mr-1.5 !h-7 !w-7" onClick={() => setTertutup((s) => ({ ...s, [tipe]: true }))} />
                    </m.div>
                );
                })}
            </AnimatePresence>
        </div>
    );
}
