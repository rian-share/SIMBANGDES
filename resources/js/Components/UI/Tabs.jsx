import { m } from 'framer-motion';
import { useId, useRef } from 'react';
import { SPRING } from './motion';

/**
 * Segmented tabs (§6.3): pil putih aktif bergeser antar-tab lewat layoutId.
 * `items` berisi string atau { value, label }. Isi panel tetap dirender pemanggil.
 * Panah kiri/kanan, Home, End memindah fokus sekaligus memilih (pola WAI-ARIA tabs otomatis).
 */
export default function Tabs({ items, value, onChange, label, className = '' }) {
    const groupId = useId();
    const listRef = useRef(null);
    const opsi = items.map((it) => (typeof it === 'string' ? { value: it, label: it } : it));
    // Bila tidak ada tab yang cocok, tab pertama tetap bisa difokus lewat Tab.
    const adaAktif = opsi.some((it) => it.value === value);

    const pilihLewatKeyboard = (event, index) => {
        const lompat = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: opsi.length - 1 }[event.key];
        if (lompat === undefined) {
            return;
        }
        event.preventDefault();
        const next = (lompat + opsi.length) % opsi.length;
        listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
        onChange(opsi[next].value);
    };

    return (
        <div ref={listRef} role="tablist" aria-label={label} className={`inline-flex rounded-xl bg-slate-100 panel:rounded-full p-1 ${className}`}>
            {opsi.map((it, index) => {
                const aktif = it.value === value;

                return (
                    <button
                        key={it.value}
                        type="button"
                        role="tab"
                        aria-selected={aktif}
                        tabIndex={aktif || (!adaAktif && index === 0) ? 0 : -1}
                        onClick={() => onChange(it.value)}
                        onKeyDown={(e) => pilihLewatKeyboard(e, index)}
                        className={`relative min-h-9 whitespace-nowrap rounded-lg px-3.5 text-sm font-medium transition-colors panel:rounded-full ${aktif ? 'text-slate-900 panel:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                        {aktif && (
                            <m.span
                                layoutId={`tab-${groupId}`}
                                transition={SPRING.snappy}
                                className="absolute inset-0 rounded-lg bg-white shadow-card panel:rounded-full panel:bg-red-600 panel:shadow-none"
                                aria-hidden="true"
                            />
                        )}
                        <span className="relative">{it.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
