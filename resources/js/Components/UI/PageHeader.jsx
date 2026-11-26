import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

/** Satu-satunya judul halaman. Dirender di atas BentoGrid, bukan di dalamnya. */
export default function PageHeader({ eyebrow, title, description, back, actions, className = '' }) {
    return (
        <header className={`mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${className}`}>
            <div className="min-w-0">
                {back && (
                    <Link href={back.href} className="mb-3 inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        {back.label ?? 'Kembali'}
                    </Link>
                )}
                {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-red-700">{eyebrow}</p>}
                <h1 className="break-words font-display text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">{title}</h1>
                {description && <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600 panel:text-sm panel:leading-6">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap gap-2 [&>*]:flex-1 sm:[&>*]:flex-none">{actions}</div>}
        </header>
    );
}
