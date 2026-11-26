import FlashToast from '@/Components/FlashToast';
import { Button, FormCheckbox, FormInput, Stagger } from '@/Components/UI';
import { DUR, EASE } from '@/Components/UI/motion';
import { Head, Link, useForm } from '@inertiajs/react';
import { m } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, FolderKanban, ShieldCheck, Wallet } from 'lucide-react';
import { useState } from 'react';

const FITUR = [
    [FolderKanban, 'Monitoring proyek dan progres fisik'],
    [Wallet, 'Pengelolaan anggaran yang transparan'],
    [ShieldCheck, 'Jejak audit untuk setiap aktivitas'],
];

const masuk = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: DUR.slow, ease: EASE.out } };

function Logo({ gelap = false }) {
    return (
        <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-red-600 font-display text-sm font-bold text-white">S</span>
            <span className={`font-display text-base font-semibold tracking-tight ${gelap ? 'text-white' : 'text-slate-900'}`}>SIMBANGDES</span>
        </div>
    );
}

/** Bento 2 kartu: kartu identitas gelap (lg ke atas) + kartu form. Skala panel (data-surface="panel"). */
export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({ login: '', password: '', remember: false });
    const [tampil, setTampil] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    };

    return (
        <div data-surface="panel" className="min-h-screen bg-slate-50 p-4 md:p-6">
            <Head title="Masuk" />
            <FlashToast />

            <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl gap-4 md:min-h-[calc(100vh-3rem)] lg:grid-cols-12">
                <m.aside {...masuk} className="hidden flex-col justify-between rounded-2xl bg-slate-900 p-10 lg:col-span-7 lg:flex">
                    <Logo gelap />

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Panel internal</p>
                        <p className="mt-3 max-w-md font-display text-4xl font-semibold leading-[1.15] tracking-tight text-white">
                            Kelola pembangunan desa dengan data yang rapi.
                        </p>
                        <p className="mt-4 max-w-md text-base leading-7 text-slate-300">Sistem Informasi Manajemen Pembangunan dan Transparansi Desa.</p>
                        <Stagger as="ul" className="mt-8 grid gap-3 sm:grid-cols-3">
                            {FITUR.map(([Ikon, teks]) => (
                                <Stagger.Item as="li" key={teks} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                                    <span className="mb-3 grid size-9 place-items-center rounded-xl bg-white/10 text-white">
                                        <Ikon className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    {teks}
                                </Stagger.Item>
                            ))}
                        </Stagger>
                    </div>

                    <Link href={route('beranda')} className="inline-flex min-h-9 items-center gap-1.5 self-start text-sm font-medium text-slate-400 transition-colors hover:text-white">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />Kembali ke portal publik
                    </Link>
                </m.aside>

                <m.main {...masuk} className="flex items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card md:p-10 lg:col-span-5">
                    <div className="w-full max-w-sm">
                        <div className="mb-8 lg:hidden"><Logo /></div>

                        {/* h1 di kolom form: panel hero (lg:flex) tersembunyi di layar kecil. */}
                        <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900">Masuk ke panel</h1>
                        <p className="mt-1.5 text-sm text-slate-500">Gunakan email atau username Anda.</p>

                        <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
                            <FormInput id="login" label="Email atau username" autoComplete="username" autoFocus value={data.login} onChange={(e) => setData('login', e.target.value)} error={errors.login} />

                            <div>
                                <div className="relative">
                                    <FormInput id="password" label="Kata sandi" type={tampil ? 'text' : 'password'} autoComplete="current-password" inputClassName="pr-11" value={data.password} onChange={(e) => setData('password', e.target.value)} error={errors.password} />
                                    {/* Label 20px + mb-1.5 = 26px; tombol 36px dipusatkan pada input 40px. */}
                                    <button
                                        type="button"
                                        onClick={() => setTampil((s) => !s)}
                                        aria-label={tampil ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                        className="absolute right-1 top-[28px] grid size-9 place-items-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                    >
                                        {tampil ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                                    </button>
                                </div>
                            </div>

                            <FormCheckbox id="remember" label="Ingat saya" checked={data.remember} onChange={(e) => setData('remember', e.target.checked)} />

                            <Button type="submit" disabled={processing} loading={processing} className="w-full">{processing ? 'Memproses…' : 'Masuk'}</Button>
                        </form>

                        <Link href={route('beranda')} className="mt-8 inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900 lg:hidden">
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />Kembali ke portal publik
                        </Link>
                    </div>
                </m.main>
            </div>
        </div>
    );
}
