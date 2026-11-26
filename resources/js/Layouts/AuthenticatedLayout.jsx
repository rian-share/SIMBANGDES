import FlashToast from '@/Components/FlashToast';
import { IconButton } from '@/Components/UI/Button';
import { ConfirmProvider } from '@/Components/UI/Modal';
import { DUR, EASE, SPRING } from '@/Components/UI/motion';
import PageHeader from '@/Components/UI/PageHeader';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, m } from 'framer-motion';
import {
    Activity, ChevronDown, ChevronRight, ClipboardCheck, DatabaseBackup, ExternalLink, FileText, FolderKanban, History, LayoutDashboard,
    LogOut, Megaphone, Menu, Newspaper, ScrollText, UserCog, Users, Wallet, X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Menu per role. Item dengan `children` menjadi grup (dropdown bersarang).
const MENU = {
    pemdes: [
        { label: 'Dashboard', route: 'pemdes.dashboard', icon: LayoutDashboard },
        { label: 'Proyek', route: 'pemdes.proyek.index', match: ['pemdes.proyek.*'], icon: FolderKanban },
        {
            label: 'Keuangan',
            icon: Wallet,
            children: [
                { label: 'Anggaran', route: 'pemdes.keuangan.anggaran', match: ['pemdes.keuangan.anggaran', 'pemdes.anggaran.*'] },
                { label: 'Pengeluaran', route: 'pemdes.keuangan.pengeluaran' },
                { label: 'Rencana vs Realisasi', route: 'pemdes.keuangan.rencana-realisasi' },
            ],
        },
        { label: 'Riwayat Proyek', route: 'pemdes.riwayat.index', icon: History },
        { label: 'Monitoring Risiko', route: 'pemdes.monitoring', icon: Activity },
        { label: 'Verifikasi Laporan', route: 'pemdes.laporan.index', icon: ClipboardCheck },
        { label: 'Berita & Pengumuman', route: 'pemdes.berita.index', match: ['pemdes.berita.*'], icon: Newspaper },
        { label: 'Pengaduan', route: 'pemdes.pengaduan.index', match: ['pemdes.pengaduan.*'], icon: Megaphone },
    ],
    pelaksana: [
        { label: 'Dashboard', route: 'pelaksana.dashboard', icon: LayoutDashboard },
        { label: 'Proyek Saya', route: 'pelaksana.proyek.index', match: ['pelaksana.proyek.*', 'pelaksana.laporan.create'], icon: FolderKanban },
        { label: 'Riwayat Laporan', route: 'pelaksana.laporan.index', match: ['pelaksana.laporan.index', 'pelaksana.laporan.edit'], icon: FileText },
    ],
    admin: [
        { label: 'Dashboard', route: 'admin.dashboard', icon: LayoutDashboard },
        { label: 'Manajemen User', route: 'admin.users.index', match: ['admin.users.*'], icon: Users },
        { label: 'Audit Trail', route: 'admin.audit.index', icon: ScrollText },
        { label: 'Backup', route: 'admin.backup.index', icon: DatabaseBackup },
    ],
};
const PROFIL = { label: 'Profil Saya', route: 'profil.edit', icon: UserCog };
const NAMA_ROLE = { admin: 'Admin Sistem', pemdes: 'Pemerintah Desa', pelaksana: 'Pelaksana Proyek' };

const cocok = (item) => (item.match ?? [item.route]).some((m) => route().current(m));

/** Breadcrumb dari struktur menu: [grup?, item]. Halaman di luar menu jatuh ke judul halaman. */
function jejak(menu, judul) {
    for (const item of menu) {
        if (item.children) {
            const anak = item.children.find(cocok);
            if (anak) return [item.label, anak.label];
        } else if (cocok(item)) {
            return [item.label];
        }
    }
    return judul ? [judul] : [];
}

/** Pil merah menu aktif; bergeser mulus antar-item lewat layoutId (DESIGN-SYSTEM §6.3). */
function PilAktif({ id }) {
    return <m.span layoutId={id} transition={SPRING.snappy} className="absolute inset-0 rounded-xl bg-red-600" aria-hidden="true" />;
}

/** hideTitle: halaman yang sudah memakai <PageHeader> sendiri menonaktifkan judul bawaan layout. */
export default function AuthenticatedLayout({ title, hideTitle = false, children }) {
    const { user } = usePage().props.auth;
    const [terbuka, setTerbuka] = useState(false);
    const [grupTerbuka, setGrupTerbuka] = useState({});
    const [menuAvatar, setMenuAvatar] = useState(false);
    const avatarRef = useRef(null);
    const menu = [...(MENU[user.role] ?? []), PROFIL];
    const inisial = user.nama_lengkap.split(' ').map((k) => k[0]).slice(0, 2).join('').toUpperCase();
    const remah = jejak(menu, title);

    // Drawer mobile: tutup dengan Esc & kunci scroll body saat terbuka.
    useEffect(() => {
        if (!terbuka) return undefined;
        const esc = (e) => e.key === 'Escape' && setTerbuka(false);
        document.addEventListener('keydown', esc);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', esc);
            document.body.style.overflow = '';
        };
    }, [terbuka]);

    // Menu avatar: tutup saat klik di luar atau Esc.
    useEffect(() => {
        if (!menuAvatar) return undefined;
        const luar = (e) => avatarRef.current && !avatarRef.current.contains(e.target) && setMenuAvatar(false);
        const esc = (e) => e.key === 'Escape' && setMenuAvatar(false);
        document.addEventListener('mousedown', luar);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', luar);
            document.removeEventListener('keydown', esc);
        };
    }, [menuAvatar]);

    const keluar = () => router.post(route('logout'));

    // Desktop & drawer dirender bersamaan: layoutId pil aktif dibedakan agar tidak saling berebut.
    const sidebar = (idPil) => (
        <nav className="flex h-full flex-col bg-slate-900" aria-label="Menu panel">
            <div className="flex h-16 shrink-0 items-center gap-3 border-b border-white/10 px-5">
                <span className="grid size-8 place-items-center rounded-xl bg-red-600 font-display text-sm font-bold text-white">S</span>
                <div className="leading-tight">
                    <span className="block font-display text-[15px] font-semibold tracking-tight text-white">SIMBANGDES</span>
                    <span className="block text-xs text-slate-400">{NAMA_ROLE[user.role]}</span>
                </div>
            </div>

            <p className="px-6 pb-2 pt-5 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Menu</p>
            <ul className="flex-1 space-y-1 overflow-y-auto px-3 pb-3">
                {menu.map((item) => {
                    const { label, route: nama, icon: Ikon, children: anak } = item;

                    if (anak) {
                        const anakAktif = anak.some(cocok);
                        const buka = grupTerbuka[label] ?? anakAktif;
                        const idGrup = `grup-${label.toLowerCase()}`;

                        return (
                            <li key={label}>
                                <button
                                    type="button"
                                    aria-expanded={buka}
                                    aria-controls={idGrup}
                                    onClick={() => setGrupTerbuka({ ...grupTerbuka, [label]: !buka })}
                                    className="relative flex h-10 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                    <Ikon className={`h-5 w-5 ${anakAktif ? 'text-white' : 'text-slate-400'}`} aria-hidden="true" />
                                    <span className={`flex-1 text-left ${anakAktif ? 'text-white' : ''}`}>{label}</span>
                                    <m.span animate={{ rotate: buka ? 180 : 0 }} transition={{ duration: DUR.base, ease: EASE.out }} className="grid">
                                        <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                                    </m.span>
                                </button>
                                {buka && (
                                    <m.ul
                                        id={idGrup}
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: DUR.base, ease: EASE.out }}
                                        className="ml-[22px] mt-1 space-y-1 border-l border-white/10 pl-3"
                                    >
                                        {anak.map((a) => {
                                            const aktifAnak = cocok(a);
                                            return (
                                                <li key={a.route}>
                                                    <Link
                                                        href={route(a.route)}
                                                        onClick={() => setTerbuka(false)}
                                                        aria-current={aktifAnak ? 'page' : undefined}
                                                        className={`relative flex h-9 items-center rounded-xl px-3 text-sm transition-colors ${
                                                            aktifAnak ? 'font-medium text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                                        }`}
                                                    >
                                                        {aktifAnak && <PilAktif id={idPil} />}
                                                        <span className="relative">{a.label}</span>
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                    </m.ul>
                                )}
                            </li>
                        );
                    }

                    const aktif = cocok(item);
                    return (
                        <li key={nama}>
                            <Link
                                href={route(nama)}
                                onClick={() => setTerbuka(false)}
                                aria-current={aktif ? 'page' : undefined}
                                className={`relative flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${
                                    aktif ? 'text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                {aktif && <PilAktif id={idPil} />}
                                <Ikon className={`relative h-5 w-5 ${aktif ? 'text-white' : 'text-slate-400'}`} aria-hidden="true" />
                                <span className="relative">{label}</span>
                            </Link>
                        </li>
                    );
                })}
            </ul>

            <div className="flex shrink-0 items-center gap-3 border-t border-white/10 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-xs font-semibold text-white">{inisial}</span>
                <div className="min-w-0 flex-1 leading-tight">
                    <p className="truncate text-sm font-medium text-white">{user.nama_lengkap}</p>
                    <p className="truncate text-xs text-slate-400">{user.email}</p>
                </div>
                <IconButton icon={LogOut} label="Keluar" onClick={keluar} className="!text-slate-400 hover:!bg-white/10 hover:!text-white" />
            </div>
        </nav>
    );

    return (
        <ConfirmProvider>
            <div data-surface="panel" className="min-h-screen bg-slate-50">
                <Head title={title} />
                <FlashToast />

                <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar('sidebar-active')}</aside>

                {/* Drawer mobile: selalu dirender (inert saat tertutup); panel geser x dengan spring, scrim opacity (§4.2). */}
                <div className={`fixed inset-0 z-40 lg:hidden ${terbuka ? '' : 'pointer-events-none'}`} inert={!terbuka}>
                    <m.button
                        type="button"
                        aria-label="Tutup menu"
                        tabIndex={-1}
                        onClick={() => setTerbuka(false)}
                        initial={false}
                        animate={{ opacity: terbuka ? 1 : 0 }}
                        transition={{ duration: DUR.base }}
                        className="absolute inset-0 bg-slate-900/40"
                    />
                    <m.aside
                        initial={false}
                        animate={{ x: terbuka ? 0 : '-100%' }}
                        transition={SPRING.soft}
                        className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-pop"
                    >
                        {sidebar('sidebar-active-mobile')}
                    </m.aside>
                </div>

                <div className="lg:pl-64">
                    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md md:px-6 lg:px-8">
                        <IconButton icon={terbuka ? X : Menu} label={terbuka ? 'Tutup menu' : 'Buka menu'} onClick={() => setTerbuka((s) => !s)} className="-ml-2 !size-10 lg:hidden" />

                        <nav aria-label="Jejak halaman" className="flex min-w-0 flex-1 items-center gap-1.5 text-sm">
                            <span className="hidden text-slate-500 sm:inline">{NAMA_ROLE[user.role]}</span>
                            {remah.map((r, i) => (
                                <span key={r} className="flex min-w-0 items-center gap-1.5">
                                    <ChevronRight className={`h-4 w-4 shrink-0 text-slate-300 ${i === 0 ? 'hidden sm:block' : ''}`} aria-hidden="true" />
                                    <span className={`truncate ${i === remah.length - 1 ? 'font-medium text-slate-900' : 'text-slate-500'}`}>{r}</span>
                                </span>
                            ))}
                        </nav>

                        <Link href={route('beranda')} className="hidden h-9 items-center gap-1.5 rounded-xl px-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:inline-flex">
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                            Portal publik
                        </Link>

                        <div ref={avatarRef} className="relative">
                            <button
                                type="button"
                                aria-haspopup="menu"
                                aria-expanded={menuAvatar}
                                aria-label="Menu akun"
                                onClick={() => setMenuAvatar((s) => !s)}
                                className="grid size-10 place-items-center rounded-full bg-slate-900 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                            >
                                {inisial}
                            </button>
                            <AnimatePresence>
                                {menuAvatar && (
                                    <m.div
                                        role="menu"
                                        initial={{ opacity: 0, y: -4, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: DUR.base, ease: EASE.out } }}
                                        exit={{ opacity: 0, y: -4, transition: { duration: DUR.fast, ease: EASE.in } }}
                                        className="absolute right-0 top-full z-30 mt-2 w-60 origin-top-right rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-pop"
                                    >
                                        <div className="px-2.5 py-2">
                                            <p className="truncate text-sm font-medium text-slate-900">{user.nama_lengkap}</p>
                                            <p className="truncate text-[13px] text-slate-500">{user.email}</p>
                                        </div>
                                        <div className="my-1 border-t border-slate-100" />
                                        <Link role="menuitem" href={route('profil.edit')} onClick={() => setMenuAvatar(false)} className="flex h-10 items-center gap-2.5 rounded-xl px-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50">
                                            <UserCog className="h-4 w-4 text-slate-500" aria-hidden="true" />Profil saya
                                        </Link>
                                        <button type="button" role="menuitem" onClick={keluar} className="flex h-10 w-full items-center gap-2.5 rounded-xl px-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50">
                                            <LogOut className="h-4 w-4 text-slate-500" aria-hidden="true" />Keluar
                                        </button>
                                    </m.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </header>

                    {/* Transisi halaman: hanya animasi masuk (§6.1); layout dirender ulang per halaman Inertia. */}
                    <m.main
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: DUR.slow, ease: EASE.out }}
                        className="mx-auto max-w-[1280px] px-4 py-6 md:px-6 lg:px-8 lg:py-8"
                    >
                        {!hideTitle && title && <PageHeader title={title} />}
                        {children}
                    </m.main>
                </div>
            </div>
        </ConfirmProvider>
    );
}
