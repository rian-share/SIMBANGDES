import { Link } from '@inertiajs/react';
import { m } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { SPRING, tapButton, tapIcon } from './motion';

const MLink = m.create(Link);

const DASAR = 'inline-flex items-center justify-center gap-2 rounded-xl panel:rounded-full text-sm font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50';
const UKURAN = { md: 'h-11 px-5 panel:h-10 panel:px-4', sm: 'h-9 px-3.5 text-[13px]' };
const VARIAN = {
    primary: 'bg-red-600 text-white hover:bg-red-700',
    secondary: 'border border-slate-200 bg-white panel:bg-white/80 panel:backdrop-blur text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900',
    ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
    danger: 'text-red-600 hover:bg-red-50',
};

/** String kelas tombol, untuk <Link>/<a>/<button> manual. */
export const buttonClass = (variant = 'primary', size = 'md', className = '') => `${DASAR} ${UKURAN[size]} ${VARIAN[variant]} ${className}`;

/**
 * variant: primary | secondary | ghost | danger. Dengan `href` dirender sebagai <Link> Inertia.
 * loading = ikon berputar + aria-busy; tombol tetap memakai `disabled` dari pemanggil.
 */
export default function Button({ variant = 'primary', size = 'md', icon: Ikon, loading = false, href, className = '', children, type = 'button', ...props }) {
    const kelas = buttonClass(variant, size, className);
    const isi = (
        <>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : Ikon && <Ikon className="h-4 w-4" aria-hidden="true" />}
            {children}
        </>
    );

    if (href) {
        return <MLink href={href} className={kelas} whileTap={tapButton} transition={SPRING.snappy} {...props}>{isi}</MLink>;
    }

    return <m.button type={type} className={kelas} aria-busy={loading || undefined} whileTap={tapButton} transition={SPRING.snappy} {...props}>{isi}</m.button>;
}

/** Tombol ikon untuk aksi baris/topbar. `label` wajib: dipakai sebagai aria-label dan title. */
export function IconButton({ icon: Ikon, label, href, variant = 'ghost', className = '', type = 'button', ...props }) {
    const kelas = `inline-flex size-9 items-center justify-center rounded-xl panel:rounded-full transition-colors disabled:opacity-50 ${VARIAN[variant]} ${className}`;
    const isi = <Ikon className="h-4 w-4" aria-hidden="true" />;

    if (href) {
        return <MLink href={href} aria-label={label} title={label} className={kelas} whileTap={tapIcon} transition={SPRING.snappy} {...props}>{isi}</MLink>;
    }

    return <m.button type={type} aria-label={label} title={label} className={kelas} whileTap={tapIcon} transition={SPRING.snappy} {...props}>{isi}</m.button>;
}
