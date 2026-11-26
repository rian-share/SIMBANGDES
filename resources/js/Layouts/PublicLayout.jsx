import FlashToast from '@/Components/FlashToast';
import Button, { IconButton } from '@/Components/UI/Button';
import { ConfirmProvider } from '@/Components/UI/Modal';
import { DUR, EASE, SPRING } from '@/Components/UI/motion';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, m } from 'framer-motion';
import { ArrowRight, BarChart3, ChevronDown, FolderKanban, Images, LogIn, Map, Megaphone, Menu, Wallet, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Menu bergrup: tingkat atas ringkas agar muat di 1024–1280px; grup berupa dropdown (desktop) atau seksi (seluler).
const MENU = [
    { label: 'Beranda', rute: 'beranda' },
    {
        label: 'Proyek',
        anak: [
            { label: 'Katalog Proyek', deskripsi: 'Daftar proyek pembangunan desa', rute: 'proyek.publik', aktif: 'proyek.publik*', ikon: FolderKanban },
            { label: 'Peta Pembangunan', deskripsi: 'Sebaran lokasi proyek', rute: 'peta', ikon: Map },
            { label: 'Galeri & Dokumentasi', deskripsi: 'Foto kemajuan di lapangan', rute: 'galeri', ikon: Images },
        ],
    },
    {
        label: 'Transparansi',
        anak: [
            { label: 'Transparansi Anggaran', deskripsi: 'Pagu dan serapan anggaran', rute: 'transparansi', ikon: Wallet },
            { label: 'Statistik Pembangunan', deskripsi: 'Ringkasan capaian pembangunan', rute: 'statistik', ikon: BarChart3 },
        ],
    },
    { label: 'Berita & Pengumuman', rute: 'berita.*', href: 'berita.index' },
    { label: 'Cek Tiket', rute: 'pengaduan.cek' },
];

const aktifItem = (it) => (it.anak ? it.anak.some(aktifItem) : route().current(it.aktif ?? it.rute));
const tujuan = (it) => route(it.href ?? it.rute);
const semuaTautan = MENU.flatMap((it) => it.anak ?? [it]);

const kelasTautanFooter = 'text-slate-300 transition-colors hover:text-white';

export default function PublicLayout({ title, children }) {
    const { user } = usePage().props.auth;
    const [terbuka, setTerbuka] = useState(false);
    const [bukaGrup, setBukaGrup] = useState(null);
    const navRef = useRef(null);
    const urlMasuk = user ? route(`${user.role}.dashboard`) : route('login');
    const labelMasuk = user ? 'Ke panel' : 'Masuk';

    // Tutup menu saat navigasi, Esc, atau klik di luar dropdown; kunci scroll saat slide-over terbuka.
    useEffect(() => {
        const tutupSemua = () => { setTerbuka(false); setBukaGrup(null); };
        const esc = (e) => e.key === 'Escape' && tutupSemua();
        const luar = (e) => navRef.current && !navRef.current.contains(e.target) && setBukaGrup(null);
        document.addEventListener('keydown', esc);
        document.addEventListener('mousedown', luar);
        const lepas = router.on('navigate', tutupSemua);
        return () => {
            document.removeEventListener('keydown', esc);
            document.removeEventListener('mousedown', luar);
            lepas();
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = terbuka ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [terbuka]);

    // Garis merah menu aktif; bergeser mulus antar-menu lewat layoutId (DESIGN-SYSTEM §4.3).
    const garisAktif = <m.span layoutId="public-nav-active" transition={SPRING.snappy} className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-red-600" aria-hidden="true" />;

    return (
        <ConfirmProvider>
            <div className="flex min-h-screen flex-col bg-slate-50">
                <Head title={title} />
                <FlashToast />

                <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
                    <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
                        <Link href={route('beranda')} className="flex items-center gap-2.5">
                            <span className="grid size-9 place-items-center rounded-xl bg-red-600 font-display text-sm font-bold text-white">S</span>
                            <span className="font-display text-base font-semibold tracking-tight text-slate-900">SIMBANGDES</span>
                        </Link>

                        <nav ref={navRef} className="hidden items-center gap-0.5 text-sm font-medium lg:flex" aria-label="Menu utama">
                            {MENU.map((it) => {
                                const aktif = aktifItem(it);
                                const warna = aktif ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900';

                                if (!it.anak) {
                                    return (
                                        <Link key={it.label} href={tujuan(it)} aria-current={aktif ? 'page' : undefined} className={`relative rounded-xl px-3 py-2 transition-colors ${warna}`}>
                                            {it.label}
                                            {aktif && garisAktif}
                                        </Link>
                                    );
                                }

                                const buka = bukaGrup === it.label;
                                return (
                                    <div key={it.label} className="relative">
                                        <button
                                            type="button"
                                            aria-haspopup="true"
                                            aria-expanded={buka}
                                            onClick={() => setBukaGrup(buka ? null : it.label)}
                                            className={`relative inline-flex items-center gap-1 rounded-xl px-3 py-2 transition-colors ${warna}`}
                                        >
                                            {it.label}
                                            <m.span animate={{ rotate: buka ? 180 : 0 }} transition={{ duration: DUR.base, ease: EASE.out }} className="grid">
                                                <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                                            </m.span>
                                            {aktif && garisAktif}
                                        </button>
                                        <AnimatePresence>
                                            {buka && (
                                                <m.div
                                                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                                                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: DUR.base, ease: EASE.out } }}
                                                    exit={{ opacity: 0, y: -4, transition: { duration: DUR.fast, ease: EASE.in } }}
                                                    className="absolute left-0 top-full z-30 mt-3 w-72 origin-top-left rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-pop"
                                                >
                                                    {it.anak.map((a) => {
                                                        const Ikon = a.ikon;
                                                        const sini = aktifItem(a);
                                                        return (
                                                            <Link
                                                                key={a.rute}
                                                                href={tujuan(a)}
                                                                aria-current={sini ? 'page' : undefined}
                                                                className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${sini ? 'bg-slate-50' : 'hover:bg-slate-50'}`}
                                                            >
                                                                <span className={`grid size-8 shrink-0 place-items-center rounded-xl ${sini ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'}`}>
                                                                    <Ikon className="h-4 w-4" aria-hidden="true" />
                                                                </span>
                                                                <span>
                                                                    <span className="block text-sm font-medium text-slate-900">{a.label}</span>
                                                                    <span className="block text-[13px] font-normal text-slate-500">{a.deskripsi}</span>
                                                                </span>
                                                            </Link>
                                                        );
                                                    })}
                                                </m.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-1.5">
                            <div className="hidden items-center gap-1.5 sm:flex">
                                <Button variant="ghost" size="sm" href={urlMasuk} icon={LogIn}>{labelMasuk}</Button>
                                <Button variant="primary" size="sm" href={route('pengaduan.create')} icon={Megaphone}>Ajukan pengaduan</Button>
                            </div>
                            <IconButton icon={Menu} label="Buka menu" aria-expanded={terbuka} onClick={() => setTerbuka(true)} className="!size-10 lg:hidden" />
                        </div>
                    </div>
                </header>

                {/* Slide-over mobile dari kanan: selalu dirender (inert saat tertutup); panel geser x dengan spring, scrim opacity. */}
                <div className={`fixed inset-0 z-40 lg:hidden ${terbuka ? '' : 'pointer-events-none'}`} inert={!terbuka}>
                    <m.button
                        type="button"
                        aria-label="Tutup menu"
                        tabIndex={-1}
                        onClick={() => setTerbuka(false)}
                        initial={false}
                        animate={{ opacity: terbuka ? 1 : 0 }}
                        transition={{ duration: DUR.base }}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
                    />
                    <m.aside
                        initial={false}
                        animate={{ x: terbuka ? 0 : '100%' }}
                        transition={SPRING.soft}
                        className="absolute inset-y-0 right-0 flex w-80 max-w-[88vw] flex-col border-l border-slate-200/80 bg-white shadow-pop"
                        aria-label="Menu seluler"
                    >
                        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 px-5">
                            <span className="font-display text-base font-semibold tracking-tight text-slate-900">Menu</span>
                            <IconButton icon={X} label="Tutup menu" onClick={() => setTerbuka(false)} className="!size-10" />
                        </div>
                        <nav className="flex-1 overflow-y-auto px-3 py-4">
                            <ul className="space-y-1">
                                {MENU.map((it) => (
                                    <li key={it.label}>
                                        {it.anak ? (
                                            <>
                                                <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{it.label}</p>
                                                <ul className="space-y-0.5">
                                                    {it.anak.map((a) => <li key={a.rute}><LinkSeluler item={a} /></li>)}
                                                </ul>
                                            </>
                                        ) : (
                                            <LinkSeluler item={it} />
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <div className="flex shrink-0 flex-col gap-2 border-t border-slate-200/80 p-4">
                            <Button variant="primary" href={route('pengaduan.create')} icon={Megaphone}>Ajukan pengaduan</Button>
                            <Button variant="secondary" href={urlMasuk} icon={LogIn}>{labelMasuk}</Button>
                        </div>
                    </m.aside>
                </div>

                {/* Transisi halaman: hanya animasi masuk (§6.1); layout dirender ulang per halaman Inertia. */}
                <m.main
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: DUR.slow, ease: EASE.out }}
                    className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8 md:px-6 lg:px-8 lg:py-12"
                >
                    {children}
                </m.main>

                <footer className="bg-slate-900 text-slate-300">
                    <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-14 md:grid-cols-12 md:px-6 lg:px-8">
                        <div className="md:col-span-6">
                            <div className="flex items-center gap-2.5">
                                <span className="grid size-9 place-items-center rounded-xl bg-red-600 font-display text-sm font-bold text-white">S</span>
                                <span className="font-display text-base font-semibold tracking-tight text-white">SIMBANGDES</span>
                            </div>
                            <p className="mt-5 max-w-md font-display text-xl font-semibold leading-snug tracking-tight text-white">
                                Pembangunan desa yang dapat dipantau oleh siapa saja.
                            </p>
                            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
                                Sistem Informasi Manajemen Pembangunan dan Transparansi Desa. Data proyek, anggaran, dan pengaduan dapat diakses tanpa perlu mendaftar.
                            </p>
                        </div>
                        <div className="md:col-span-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Portal</p>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                <li><Link href={route('beranda')} className={kelasTautanFooter}>Beranda</Link></li>
                                {semuaTautan.filter((it) => !['beranda', 'pengaduan.cek'].includes(it.rute)).map((it) => (
                                    <li key={it.rute}><Link href={tujuan(it)} className={kelasTautanFooter}>{it.label}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div className="md:col-span-3">
                            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Layanan</p>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                <li><Link href={route('pengaduan.create')} className={`inline-flex items-center gap-1 ${kelasTautanFooter}`}>Sampaikan pengaduan <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></li>
                                <li><Link href={route('pengaduan.cek')} className={kelasTautanFooter}>Cek status tiket</Link></li>
                                <li><Link href={urlMasuk} className={kelasTautanFooter}>{user ? 'Ke panel internal' : 'Masuk panel internal'}</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/10">
                        <p className="mx-auto max-w-[1280px] px-4 py-5 text-xs text-slate-400 md:px-6 lg:px-8">&copy; <span className="tabular-nums">{new Date().getFullYear()}</span> SIMBANGDES</p>
                    </div>
                </footer>
            </div>
        </ConfirmProvider>
    );
}

function LinkSeluler({ item }) {
    const aktif = aktifItem(item);
    const Ikon = item.ikon;

    return (
        <Link
            href={tujuan(item)}
            aria-current={aktif ? 'page' : undefined}
            className={`relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${aktif ? 'bg-red-50 text-red-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
        >
            {Ikon && <Ikon className={`h-4 w-4 ${aktif ? 'text-red-600' : 'text-slate-500'}`} aria-hidden="true" />}
            {item.label}
        </Link>
    );
}
