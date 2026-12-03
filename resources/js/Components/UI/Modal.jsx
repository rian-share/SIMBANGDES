import { AnimatePresence, m } from 'framer-motion';
import { konfirmasi } from '@/alert';
import { createContext, useContext, useEffect, useRef } from 'react';
import { DUR, EASE } from './motion';

const UKURAN = { sm: 'sm:max-w-md', md: 'sm:max-w-xl', lg: 'sm:max-w-3xl' };

/**
 * Dialog native <dialog>: fokus terkunci, Esc menutup, latar inert. Di mobile menempel ke bawah (bottom sheet).
 * Panel masuk dengan opacity + scale (§6.3); dialog baru ditutup setelah animasi keluar selesai.
 */
export default function Modal({ open, onClose, title, description, size = 'sm', footer, children }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return undefined;
        if (open && !dialog.open) dialog.showModal();
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    return (
        <dialog
            ref={ref}
            onCancel={(e) => { e.preventDefault(); onClose(); }}
            onClick={(e) => e.target === ref.current && onClose()}
            className={`m-auto w-[calc(100vw-2rem)] ${UKURAN[size]} overflow-visible border-0 bg-transparent p-0 text-slate-600 backdrop:bg-slate-900/40 backdrop:backdrop-blur-[2px] max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:max-w-none`}
        >
            <AnimatePresence onExitComplete={() => ref.current?.open && ref.current.close()}>
                {open && (
                    <m.div
                        key="panel"
                        initial={{ opacity: 0, scale: 0.96, y: 8 }}
                        animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: DUR.slow, ease: EASE.out } }}
                        exit={{ opacity: 0, scale: 0.98, y: 4, transition: { duration: DUR.base, ease: EASE.in } }}
                        className="max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-6 shadow-pop max-sm:rounded-b-none panel:rounded-3xl panel:bg-white/95 panel:backdrop-blur-xl"
                    >
                        {title && <h2 className="font-display text-lg font-semibold tracking-tight text-slate-900">{title}</h2>}
                        {description && <p className="mt-1.5 text-sm leading-6 text-slate-600">{description}</p>}
                        {children && <div className="mt-4">{children}</div>}
                        {footer && <div className="mt-6 flex justify-end gap-2">{footer}</div>}
                    </m.div>
                )}
            </AnimatePresence>
        </dialog>
    );
}

const KonfirmasiContext = createContext(null);

/** Pasang sekali di layout. Dialog konfirmasi SweetAlert2: `const ok = await confirm({ title, description, confirmLabel })`. */
export function ConfirmProvider({ children }) {
    return <KonfirmasiContext.Provider value={konfirmasi}>{children}</KonfirmasiContext.Provider>;
}

export function useConfirm() {
    const confirm = useContext(KonfirmasiContext);
    if (!confirm) throw new Error('useConfirm harus dipakai di dalam ConfirmProvider (sudah dipasang di kedua layout).');

    return confirm;
}
