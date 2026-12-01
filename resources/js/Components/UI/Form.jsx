import { AnimatePresence, m } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { Children, isValidElement, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { DUR, EASE } from './motion';
import { IKON_DATA } from './ikon';

/** Kelas kontrol dasar (tanpa margin); error menambah border merah. */
export const controlClass = (error = false) =>
    `w-full rounded-xl border bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-4 disabled:bg-slate-50 disabled:text-slate-500 panel:rounded-2xl panel:bg-white/80 panel:backdrop-blur ${
        error ? 'border-red-600 focus:border-red-600 focus:ring-red-600/10' : 'border-slate-300 focus:border-red-600 focus:ring-red-600/10 panel:hover:border-slate-400'
    }`;

/** Pembungkus label + hint + pesan error + ARIA yang dipakai semua kontrol form. */
function Kolom({ id, label, hint, error, required, className = '', children }) {
    const IkonLabel = IKON_DATA[id];

    return (
        <div className={className}>
            {label && (
                <label htmlFor={id} className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-900">
                    {/* Ikon penanda data (panel, §10.5). */}
                    {IkonLabel && <IkonLabel className="hidden h-4 w-4 shrink-0 text-red-600 panel:block" aria-hidden="true" />}
                    {label}
                    {required && <span className="ml-0.5 text-red-600" aria-hidden="true">*</span>}
                </label>
            )}
            {children}
            {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-slate-500">{hint}</p>}
            {error && <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p>}
        </div>
    );
}

const aria = (id, error, hint) => ({
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});

/** prefix/suffix: addon teks di dalam kontrol (mis. "Rp", "%"). className = kelas pembungkus. */
export function FormInput({ id, label, hint, error, required, prefix, suffix, className = '', inputClassName = '', ...props }) {
    const otomatis = useId();
    const kunci = id ?? otomatis;

    return (
        <Kolom id={kunci} label={label} hint={hint} error={error} required={required} className={className}>
            <div className="relative">
                {prefix && <span className="pointer-events-none absolute inset-y-0 left-3 z-10 flex items-center text-sm text-slate-500">{prefix}</span>}
                <input
                    id={kunci}
                    required={required}
                    className={`${controlClass(error)} h-11 panel:h-10 ${prefix ? 'pl-10' : ''} ${suffix ? 'pr-10' : ''} ${inputClassName}`}
                    {...aria(kunci, error, hint)}
                    {...props}
                />
                {suffix && <span className="pointer-events-none absolute inset-y-0 right-3 z-10 flex items-center text-sm text-slate-500">{suffix}</span>}
            </div>
        </Kolom>
    );
}

const IkonOpsi = ({ ikon: Ikon, className }) => (Ikon ? <Ikon className={className} aria-hidden="true" /> : null);

const teksOpsi = (anak) => Children.toArray(anak).join('');

/**
 * Dropdown kustom beranimasi; API & perilaku sama dengan <select>: anak berupa <option>,
 * onChange menerima { target: { value } } dengan value string. <select> asli disembunyikan
 * agar validasi `required` bawaan browser tetap berjalan.
 */
export function FormSelect({ id, label, hint, error, required, className = '', children, value, onChange, disabled, ikonOpsi, ...props }) {
    const otomatis = useId();
    const kunci = id ?? otomatis;
    const tombolRef = useRef(null);
    const menuRef = useRef(null);
    const [buka, setBuka] = useState(false);
    const [aktif, setAktif] = useState(-1);
    const [posisi, setPosisi] = useState(null);

    const opsi = Children.toArray(children)
        .filter((el) => isValidElement(el) && el.type === 'option')
        .map((el) => ({ value: String(el.props.value ?? teksOpsi(el.props.children)), label: teksOpsi(el.props.children), disabled: Boolean(el.props.disabled) }));
    const nilai = String(value ?? '');
    const indeksDipilih = opsi.findIndex((o) => o.value === nilai);
    const dipilih = opsi[indeksDipilih] ?? opsi[0];

    const ukur = () => {
        const r = tombolRef.current?.getBoundingClientRect();
        if (!r) return;
        const keAtas = window.innerHeight - r.bottom < 260 && r.top > window.innerHeight - r.bottom;
        setPosisi({ left: r.left, width: r.width, keAtas, ...(keAtas ? { bottom: window.innerHeight - r.top + 6 } : { top: r.bottom + 6 }) });
    };
    const bukaMenu = () => {
        if (disabled) return;
        ukur();
        setAktif(indeksDipilih >= 0 ? indeksDipilih : 0);
        setBuka(true);
    };
    const tutup = (fokus = true) => {
        setBuka(false);
        if (fokus) tombolRef.current?.focus();
    };
    const pilih = (o) => {
        if (o.disabled) return;
        if (o.value !== nilai) onChange?.({ target: { value: o.value, id: kunci }, currentTarget: { value: o.value, id: kunci } });
        tutup();
    };
    const geser = (dari, arah) => {
        for (let i = dari + arah; i >= 0 && i < opsi.length; i += arah) {
            if (!opsi[i].disabled) return i;
        }
        return dari;
    };

    // Tutup saat klik di luar; ikuti posisi tombol saat halaman di-scroll / di-resize.
    useEffect(() => {
        if (!buka) return undefined;
        const luar = (e) => !tombolRef.current?.contains(e.target) && !menuRef.current?.contains(e.target) && tutup(false);
        document.addEventListener('mousedown', luar);
        window.addEventListener('scroll', ukur, true);
        window.addEventListener('resize', ukur);
        return () => {
            document.removeEventListener('mousedown', luar);
            window.removeEventListener('scroll', ukur, true);
            window.removeEventListener('resize', ukur);
        };
    }, [buka]);

    useEffect(() => {
        if (buka && aktif >= 0) menuRef.current?.querySelector(`[data-i="${aktif}"]`)?.scrollIntoView({ block: 'nearest' });
    }, [buka, aktif]);

    const tombolKeyDown = (e) => {
        if (!buka) {
            if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
                e.preventDefault();
                bukaMenu();
            }
            return;
        }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setAktif((i) => geser(i, e.key === 'ArrowDown' ? 1 : -1));
        } else if (e.key === 'Home' || e.key === 'End') {
            e.preventDefault();
            setAktif(e.key === 'Home' ? geser(-1, 1) : geser(opsi.length, -1));
        } else if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (opsi[aktif]) pilih(opsi[aktif]);
        } else if (e.key === 'Escape') {
            e.preventDefault();
            tutup();
        } else if (e.key === 'Tab') {
            tutup(false);
        } else if (e.key.length === 1) {
            // Lompat ke opsi berawalan huruf yang diketik, seperti <select> bawaan.
            const huruf = e.key.toLowerCase();
            const urut = [...opsi.keys()].map((k) => (aktif + 1 + k) % opsi.length);
            const ketemu = urut.find((i) => !opsi[i].disabled && opsi[i].label.toLowerCase().startsWith(huruf));
            if (ketemu !== undefined) setAktif(ketemu);
        }
    };

    return (
        <Kolom id={kunci} label={label} hint={hint} error={error} required={required} className={className}>
            <div className="relative">
                {/* Select asli tersembunyi: validasi `required` browser. Bila browser memfokuskannya, tombol tampak fokus (peer). */}
                <select
                    tabIndex={-1}
                    aria-hidden="true"
                    required={required}
                    disabled={disabled}
                    value={nilai}
                    onChange={() => {}}
                    onKeyDown={(e) => {
                        if (e.key === 'Tab') return;
                        e.preventDefault();
                        tombolRef.current?.focus();
                        bukaMenu();
                    }}
                    className="peer pointer-events-none absolute inset-0 h-full w-full opacity-0"
                >
                    {children}
                </select>
                <button
                    ref={tombolRef}
                    id={kunci}
                    type="button"
                    role="combobox"
                    aria-haspopup="listbox"
                    aria-expanded={buka}
                    aria-controls={`${kunci}-listbox`}
                    aria-activedescendant={buka && aktif >= 0 ? `${kunci}-opsi-${aktif}` : undefined}
                    disabled={disabled}
                    onClick={() => (buka ? tutup() : bukaMenu())}
                    onKeyDown={tombolKeyDown}
                    className={`${controlClass(error)} flex h-11 items-center pr-10 text-left panel:h-10 disabled:cursor-not-allowed peer-focus:border-red-600 peer-focus:ring-4 peer-focus:ring-red-600/10`}
                    {...aria(kunci, error, hint)}
                    {...props}
                >
                    {/* ikonOpsi: peta nilai opsi → ikon lucide (mis. kategori proyek). */}
                    <IkonOpsi ikon={dipilih && ikonOpsi?.[dipilih.value]} className="mr-2 h-4 w-4 shrink-0 text-red-600" />
                    <span className="truncate">{dipilih?.label ?? ''}</span>
                </button>
                <m.span
                    animate={{ rotate: buka ? 180 : 0 }}
                    transition={{ duration: DUR.base, ease: EASE.out }}
                    className="pointer-events-none absolute right-3 top-1/2 grid -translate-y-1/2"
                    aria-hidden="true"
                >
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                </m.span>
            </div>

            {typeof document !== 'undefined' && createPortal(
                <AnimatePresence>
                    {buka && posisi && (
                        <m.ul
                            ref={menuRef}
                            id={`${kunci}-listbox`}
                            role="listbox"
                            aria-labelledby={label ? undefined : kunci}
                            aria-label={label ?? props['aria-label']}
                            initial={{ opacity: 0, y: posisi.keAtas ? 6 : -6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: DUR.base, ease: EASE.out } }}
                            exit={{ opacity: 0, y: posisi.keAtas ? 4 : -4, scale: 0.98, transition: { duration: DUR.fast, ease: EASE.in } }}
                            style={{ position: 'fixed', left: posisi.left, width: posisi.width, top: posisi.top, bottom: posisi.bottom }}
                            className={`z-[60] max-h-60 min-w-40 overflow-y-auto rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-pop panel:rounded-2xl panel:bg-white/95 panel:backdrop-blur-xl ${posisi.keAtas ? 'origin-bottom' : 'origin-top'}`}
                        >
                            {opsi.map((o, i) => {
                                const terpilih = i === indeksDipilih;
                                return (
                                    <li
                                        key={`${o.value}-${i}`}
                                        id={`${kunci}-opsi-${i}`}
                                        data-i={i}
                                        role="option"
                                        aria-selected={terpilih}
                                        aria-disabled={o.disabled || undefined}
                                        onMouseEnter={() => !o.disabled && setAktif(i)}
                                        onMouseDown={(e) => e.preventDefault()}
                                        onClick={() => pilih(o)}
                                        className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                                            o.disabled ? 'cursor-not-allowed text-slate-400' : terpilih ? 'font-medium text-red-700' : 'text-slate-700'
                                        } ${i === aktif && !o.disabled ? 'bg-slate-100' : terpilih ? 'bg-red-50' : ''}`}
                                    >
                                        <IkonOpsi ikon={ikonOpsi?.[o.value]} className="h-4 w-4 shrink-0 text-red-600" />
                                        <span className="min-w-0 flex-1 truncate">{o.label}</span>
                                        {terpilih && <Check className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />}
                                    </li>
                                );
                            })}
                        </m.ul>
                    )}
                </AnimatePresence>,
                // Di dalam <dialog> (top layer) menu ikut di dialog; di panel ikut di akar panel agar varian panel: berlaku.
                tombolRef.current?.closest('dialog') ?? tombolRef.current?.closest('[data-surface]') ?? document.body,
            )}
        </Kolom>
    );
}

export function FormTextarea({ id, label, hint, error, required, className = '', rows = 4, ...props }) {
    const otomatis = useId();
    const kunci = id ?? otomatis;

    return (
        <Kolom id={kunci} label={label} hint={hint} error={error} required={required} className={className}>
            <textarea id={kunci} rows={rows} required={required} className={`${controlClass(error)} min-h-28 py-2.5 leading-6`} {...aria(kunci, error, hint)} {...props} />
        </Kolom>
    );
}

export function FormCheckbox({ id, label, hint, className = '', ...props }) {
    const otomatis = useId();
    const kunci = id ?? otomatis;

    return (
        <div className={`flex items-start gap-2.5 ${className}`}>
            <input id={kunci} type="checkbox" className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-red-600" {...props} />
            <label htmlFor={kunci} className="text-sm text-slate-700">
                {label}
                {hint && <span className="block text-[13px] text-slate-500">{hint}</span>}
            </label>
        </div>
    );
}
