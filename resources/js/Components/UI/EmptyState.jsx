import { Inbox } from 'lucide-react';

/** Kompatibel dengan pemakaian lama: <EmptyState>teks</EmptyState> dianggap sebagai judul. */
export default function EmptyState({ icon: Ikon = Inbox, title, description, action, children }) {
    return (
        <div className="flex flex-col items-center px-6 py-12 text-center">
            <span className="relative isolate grid size-12 place-items-center rounded-2xl border border-slate-200 bg-slate-50 panel:size-14 panel:rounded-full panel:border-red-100 panel:bg-red-50 panel:shadow-raised">
                <Ikon className="h-5 w-5 text-slate-400 panel:h-6 panel:w-6 panel:text-red-600" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-base font-semibold text-slate-900">{title ?? children}</p>
            {description && <p className="mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
            {action && <div className="mt-4">{action}</div>}
        </div>
    );
}
