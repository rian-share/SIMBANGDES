import { IconButton } from '@/Components/UI/Button';
import { DUR, EASE, MAX_STAGGER, SPRING, STAGGER } from '@/Components/UI/motion';
import { router } from '@inertiajs/react';
import { AnimatePresence, m } from 'framer-motion';
import { Bell, CheckCheck, FileText, FolderKanban, X } from 'lucide-react';
import { useEffect, useRef } from 'react';

const IKON_TIPE = { proyek: FolderKanban, laporan: FileText };
const relatif = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });

/** "5 menit yang lalu", "kemarin", … dari ISO 8601. */
function waktuRelatif(iso) {
    const detik = Math.round((new Date(iso).getTime() - Date.now()) / 1000);
    const satuan = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
    for (const [nama, dtk] of satuan) {
        if (Math.abs(detik) >= dtk) return relatif.format(Math.round(detik / dtk), nama);
    }
    return 'baru saja';
}

/**
 * Overlay notifikasi panel (DESIGN-SYSTEM §10.8): panel meluncur dari kanan di atas scrim.
 * data = props bersama `notifikasi` ({ belum_dibaca, daftar }).
 */
export default function PanelNotifikasi({ open, onClose, data }) {
    const panelRef = useRef(null);
    const daftar = data?.daftar ?? [];
    const belumDibaca = data?.belum_dibaca ?? 0;

    // Esc menutup, scroll halaman dikunci, fokus pindah ke panel; data disegarkan tiap dibuka.
    useEffect(() => {
        if (!open) return undefined;
        const esc = (e) => e.key === 'Escape' && onClose();
        document.addEventListener('keydown', esc);
        document.body.style.overflow = 'hidden';
        panelRef.current?.focus();
        router.reload({ only: ['notifikasi'] });
        return () => {
            document.removeEventListener('keydown', esc);
            document.body.style.overflow = '';
        };
    }, [open]);

    const buka = (n) => {
        onClose();
        router.post(route('notifikasi.baca', n.id));
    };
    const bacaSemua = () => router.post(route('notifikasi.baca-semua'), {}, { preserveScroll: true, preserveState: true });

    return (
        <AnimatePresence>
            {open && (
                <div className="fixed inset-0 z-50">
                    <m.button
                        type="button"
                        aria-label="Tutup notifikasi"
                        tabIndex={-1}
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { duration: DUR.base } }}
                        exit={{ opacity: 0, transition: { duration: DUR.fast } }}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                    />
                    <m.aside
                        ref={panelRef}
                        tabIndex={-1}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="judul-notifikasi"
                        initial={{ x: '100%' }}
                        animate={{ x: 0, transition: SPRING.soft }}
                        exit={{ x: '100%', transition: { duration: DUR.base, ease: EASE.in } }}
                        className="absolute inset-y-3 right-3 flex w-[26rem] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-[28px] border border-slate-200/60 bg-white shadow-pop focus:outline-none"
                    >
                        <header className="flex items-center gap-3 bg-red-600 px-5 py-4 text-white">
                            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/15" aria-hidden="true">
                                <Bell className="h-5 w-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                                <h2 id="judul-notifikasi" className="font-display text-lg font-semibold tracking-tight">Notifikasi</h2>
                                <p className="text-[13px] text-red-50">{belumDibaca > 0 ? `${belumDibaca} belum dibaca` : 'Semua sudah dibaca'}</p>
                            </div>
                            <IconButton icon={X} label="Tutup" onClick={onClose} className="!size-10 !text-white hover:!bg-white/15" />
                        </header>

                        {belumDibaca > 0 && (
                            <div className="flex justify-end border-b border-slate-100 px-5 py-2">
                                <button type="button" onClick={bacaSemua} className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-red-700 transition-colors hover:bg-red-50">
                                    <CheckCheck className="h-4 w-4" aria-hidden="true" />
                                    Tandai semua dibaca
                                </button>
                            </div>
                        )}

                        <div className="flex-1 overflow-y-auto p-3">
                            {daftar.length === 0 ? (
                                <m.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center px-6 py-16 text-center">
                                    <span className="grid size-14 place-items-center rounded-full border border-red-100 bg-red-50 text-red-600" aria-hidden="true">
                                        <Bell className="h-6 w-6" />
                                    </span>
                                    <p className="mt-4 font-display text-base font-semibold text-slate-900">Belum ada notifikasi</p>
                                    <p className="mt-1 max-w-xs text-sm text-slate-500">Pemberitahuan proyek dan laporan akan muncul di sini.</p>
                                </m.div>
                            ) : (
                                <ul className="space-y-1.5">
                                    {daftar.map((n, i) => {
                                        const Ikon = IKON_TIPE[n.tipe] ?? Bell;
                                        return (
                                            <m.li
                                                key={n.id}
                                                initial={{ opacity: 0, x: 16 }}
                                                animate={{ opacity: 1, x: 0, transition: { delay: 0.08 + Math.min(i, MAX_STAGGER) * STAGGER, duration: DUR.base, ease: EASE.out } }}
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => buka(n)}
                                                    className={`flex w-full items-start gap-3 rounded-2xl p-3 text-left transition-colors hover:bg-red-50/70 ${n.dibaca ? '' : 'bg-red-50/50'}`}
                                                >
                                                    <span className={`grid size-10 shrink-0 place-items-center rounded-full ${n.dibaca ? 'bg-slate-100 text-slate-500' : 'bg-red-600 text-white'}`} aria-hidden="true">
                                                        <Ikon className="h-4 w-4" />
                                                    </span>
                                                    <span className="min-w-0 flex-1">
                                                        <span className={`block text-sm ${n.dibaca ? 'font-medium text-slate-700' : 'font-semibold text-slate-900'}`}>{n.judul}</span>
                                                        <span className="mt-0.5 block truncate text-[13px] text-slate-500">{n.pesan}</span>
                                                        <span className="mt-1 block text-xs text-slate-500">{waktuRelatif(n.waktu)}</span>
                                                    </span>
                                                    {!n.dibaca && <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-red-600" aria-label="Belum dibaca" />}
                                                </button>
                                            </m.li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    </m.aside>
                </div>
            )}
        </AnimatePresence>
    );
}
