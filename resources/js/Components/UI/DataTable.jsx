import BentoCard from '@/Components/UI/BentoCard';
import { IconButton } from '@/Components/UI/Button';
import EmptyState from '@/Components/UI/EmptyState';
import { useConfirm } from '@/Components/UI/Modal';
import Pagination from '@/Components/UI/Pagination';
import { IKON_DATA } from '@/Components/UI/ikon';

const SEMBUNYI = { md: 'hidden md:table-cell', lg: 'hidden lg:table-cell' };


/** Judul kolom + ikon (ikon hanya tampil di panel). */
function JudulKolom({ kolom, rataKanan = false }) {
    const Ikon = kolom.ikon ?? IKON_DATA[kolom.key];
    return (
        <span className={`inline-flex items-center gap-1.5 ${rataKanan ? 'flex-row-reverse' : ''}`}>
            {Ikon && <Ikon className="hidden h-3.5 w-3.5 shrink-0 panel:block" aria-hidden="true" />}
            {kolom.header}
        </span>
    );
}

function Aksi({ aksi }) {
    const konfirmasi = useConfirm();

    return (
        <div className="flex items-center justify-end gap-0.5">
            {aksi.map((a) => (
                <IconButton
                    key={a.label}
                    icon={a.icon}
                    label={a.label}
                    href={a.href}
                    variant={a.danger ? 'danger' : 'ghost'}
                    onClick={a.href ? undefined : async () => {
                        // Aksi berbahaya selalu lewat modal konfirmasi.
                        if (a.confirm && !(await konfirmasi(a.confirm))) return;
                        a.onClick?.();
                    }}
                />
            ))}
        </div>
    );
}

/**
 * Tabel data: tabel >= md, daftar kartu ringkas < md (tanpa scroll horizontal).
 * columns: [{ key, header, primary?, badge?, align?, hideBelow?: 'md'|'lg', render?(row) }]
 * actions(row) -> [{ label, icon, href?, onClick?, danger?, confirm?: { title, description, confirmLabel } }]
 * paginator: objek paginator Laravel (data tidak dipakai; kirim `rows` terpisah).
 */
export default function DataTable({ columns = [], rows = [], rowKey = 'id', actions, toolbar, paginator, empty, title, icon, description, action, span = 'full', className = '' }) {
    const sel = (r, c) => (c.render ? c.render(r) : r[c.key]);
    const utama = columns.find((c) => c.primary) ?? columns[0];
    const lencana = columns.find((c) => c.badge);
    const lainnya = columns.filter((c) => c !== utama && c !== lencana && !c.hideBelow);

    return (
        <BentoCard flush span={span} title={title} icon={icon} description={description} action={action} className={className}>
            {toolbar && <div className={`px-6 pb-4 panel:px-5 ${title ? '' : 'pt-6 panel:pt-5'}`}>{toolbar}</div>}

            {rows.length === 0 ? (
                <div className="border-t border-slate-100"><EmptyState title={empty?.title ?? 'Belum ada data'} description={empty?.description} action={empty?.action} /></div>
            ) : (
                <>
                    <div className="hidden overflow-x-auto md:block panel:px-3 panel:pb-2">
                        <table className="w-full text-sm panel:border-separate panel:border-spacing-y-1.5">
                            <thead className="border-y border-slate-200/80 bg-slate-50 panel:bg-transparent">
                                <tr>
                                    {columns.map((c) => (
                                        <th key={c.key} scope="col" className={`px-4 py-3 text-xs font-semibold uppercase tracking-[0.06em] text-slate-500 first:pl-6 panel:bg-red-600 panel:text-white panel:first:rounded-l-2xl panel:first:pl-4 panel:last:rounded-r-2xl ${c.align === 'right' ? 'text-right' : 'text-left'} ${c.hideBelow ? SEMBUNYI[c.hideBelow] : ''}`}><JudulKolom kolom={c} rataKanan={c.align === 'right'} /></th>
                                    ))}
                                    {actions && <th scope="col" className="w-px px-4 py-3 pr-6 panel:rounded-r-2xl panel:bg-red-600 panel:pr-5"><span className="sr-only">Aksi</span></th>}
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r) => (
                                    <tr key={r[rowKey]} className="border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/60 panel:bg-slate-50/80 panel:hover:bg-red-50/60 [&>td:first-child]:panel:rounded-l-2xl [&>td:last-child]:panel:rounded-r-2xl">
                                        {columns.map((c) => (
                                            <td key={c.key} className={`px-4 py-3.5 first:pl-6 panel:first:pl-4 ${c.primary ? 'font-medium text-slate-900' : 'text-slate-600'} ${c.align === 'right' ? 'text-right tabular-nums' : ''} ${c.hideBelow ? SEMBUNYI[c.hideBelow] : ''} ${c.className ?? ''}`}>{sel(r, c)}</td>
                                        ))}
                                        {actions && <td className="w-px whitespace-nowrap px-4 py-2 pr-5 panel:pr-4"><Aksi aksi={actions(r)} /></td>}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <ul className="divide-y divide-slate-100 border-t border-slate-100 md:hidden panel:space-y-2 panel:divide-y-0 panel:border-t-0 panel:px-3 panel:pb-3">
                        {rows.map((r) => (
                            <li key={r[rowKey]} className="px-5 py-4 panel:rounded-2xl panel:bg-slate-50/80 panel:px-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0 break-words font-medium text-slate-900">{sel(r, utama)}</div>
                                    {lencana && <div className="shrink-0">{sel(r, lencana)}</div>}
                                </div>
                                {lainnya.length > 0 && (
                                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                                        {lainnya.map((c) => (
                                            <div key={c.key} className="min-w-0">
                                                <dt className="text-xs text-slate-500 panel:text-red-700"><JudulKolom kolom={c} /></dt>
                                                <dd className="break-words tabular-nums text-slate-700">{sel(r, c)}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                )}
                                {actions && <div className="mt-2 -ml-1.5"><Aksi aksi={actions(r)} /></div>}
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {paginator && <Pagination paginator={paginator} className="border-t border-slate-100 px-6 py-4 panel:px-5" />}
        </BentoCard>
    );
}
