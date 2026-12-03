import { BentoCard, BentoGrid, Button, FormCheckbox, FormInput, FormSelect, FormTextarea, PageHeader } from '@/Components/UI';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { IKON_KATEGORI, IKON_SUMBER_DANA } from '@/Components/UI/ikon';
import { FolderKanban, HardHat, Wallet } from 'lucide-react';
import { useForm } from '@inertiajs/react';

export default function Form({ proyek = null, pelaksana, opsi }) {
    const ubah = proyek !== null;
    // Kategori lama di luar daftar tetap tampil agar nilai tersimpan tidak hilang saat form dibuka.
    const kategoriLama = proyek?.kategori && !opsi.kategori.includes(proyek.kategori) ? proyek.kategori : null;
    const { data, setData, post, put, processing, errors } = useForm({
        nama_proyek: proyek?.nama_proyek ?? '',
        kategori: proyek?.kategori ?? '',
        lokasi: proyek?.lokasi ?? '',
        latitude: proyek?.latitude ?? '',
        longitude: proyek?.longitude ?? '',
        pelaksana_id: proyek?.pelaksana_id ?? '',
        tanggal_mulai: proyek?.tanggal_mulai?.slice(0, 10) ?? '',
        tanggal_selesai: proyek?.tanggal_selesai?.slice(0, 10) ?? '',
        target_progres: proyek?.target_progres ?? '100',
        is_public: proyek?.is_public ?? true,
        deskripsi: proyek?.deskripsi ?? '',
        tahun_anggaran: new Date().getFullYear(),
        sumber_dana: '',
        pagu_anggaran: '',
    });
    const set = (k) => (e) => setData(k, e.target.value);
    const submit = (e) => {
        e.preventDefault();
        if (ubah) {
            put(route('pemdes.proyek.update', proyek.id));
        } else {
            post(route('pemdes.proyek.store'));
        }
    };

    return (
        <AuthenticatedLayout title={ubah ? 'Ubah Proyek' : 'Tambah Proyek'} hideTitle>
            <PageHeader back={{ href: route('pemdes.proyek.index'), label: 'Proyek' }} title={ubah ? 'Ubah proyek' : 'Tambah proyek'} description={ubah ? proyek.nama_proyek : 'Isi data proyek, pelaksana, dan anggaran awal.'} />

            <form onSubmit={submit}>
                <BentoGrid stagger>
                    <BentoCard span="hero" icon={FolderKanban} title="Data proyek">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormInput id="nama_proyek" label="Nama proyek" required value={data.nama_proyek} onChange={set('nama_proyek')} error={errors.nama_proyek} className="sm:col-span-2" />
                            <FormSelect id="kategori" label="Kategori" value={data.kategori} onChange={set('kategori')} error={errors.kategori} ikonOpsi={IKON_KATEGORI}>
                                <option value="">Pilih kategori</option>
                                {kategoriLama && <option value={kategoriLama}>{kategoriLama} (lama)</option>}
                                {opsi.kategori.map((k) => <option key={k} value={k}>{k}</option>)}
                            </FormSelect>
                            <FormInput id="lokasi" label="Lokasi" required value={data.lokasi} onChange={set('lokasi')} error={errors.lokasi} />
                            <FormInput id="latitude" label="Latitude" type="number" step="any" value={data.latitude} onChange={set('latitude')} error={errors.latitude} />
                            <FormInput id="longitude" label="Longitude" type="number" step="any" value={data.longitude} onChange={set('longitude')} error={errors.longitude} />
                            <FormInput id="tanggal_mulai" label="Tanggal mulai" type="date" required value={data.tanggal_mulai} onChange={set('tanggal_mulai')} error={errors.tanggal_mulai} />
                            <FormInput id="tanggal_selesai" label="Tanggal selesai" type="date" required value={data.tanggal_selesai} onChange={set('tanggal_selesai')} error={errors.tanggal_selesai} />
                            <FormTextarea id="deskripsi" label="Deskripsi" rows={4} value={data.deskripsi} onChange={set('deskripsi')} error={errors.deskripsi} className="sm:col-span-2" />
                        </div>
                    </BentoCard>

                    <div className="space-y-5 md:col-span-6 lg:col-span-4">
                        <BentoCard icon={HardHat} title="Pelaksanaan">
                            <div className="space-y-5">
                                <FormSelect id="pelaksana_id" label="Pelaksana" required value={data.pelaksana_id} onChange={set('pelaksana_id')} error={errors.pelaksana_id}>
                                    <option value="">Pilih pelaksana</option>
                                    {pelaksana.map((u) => <option key={u.id} value={u.id}>{u.nama_lengkap}</option>)}
                                </FormSelect>
                                <FormInput id="target_progres" label="Target progres" suffix="%" type="number" step="0.01" value={data.target_progres} onChange={set('target_progres')} error={errors.target_progres} />
                                <FormCheckbox id="is_public" label="Tampilkan di portal publik" checked={data.is_public} onChange={(e) => setData('is_public', e.target.checked)} />
                            </div>
                        </BentoCard>

                        {!ubah && (
                            <BentoCard icon={Wallet} title="Anggaran awal">
                                <div className="space-y-5">
                                    <FormInput id="tahun_anggaran" label="Tahun anggaran" type="number" value={data.tahun_anggaran} onChange={set('tahun_anggaran')} error={errors.tahun_anggaran} />
                                    <FormSelect id="sumber_dana" label="Sumber dana" required value={data.sumber_dana} onChange={set('sumber_dana')} error={errors.sumber_dana} ikonOpsi={IKON_SUMBER_DANA}>
                                        <option value="">Pilih sumber dana</option>
                                        {opsi.sumberDana.map((d) => <option key={d} value={d}>{d}</option>)}
                                    </FormSelect>
                                    <FormInput id="pagu_anggaran" label="Pagu anggaran" prefix="Rp" type="number" step="0.01" inputMode="decimal" value={data.pagu_anggaran} onChange={set('pagu_anggaran')} error={errors.pagu_anggaran} />
                                </div>
                            </BentoCard>
                        )}
                    </div>

                    {/* Aksi di baris tersendiri setelah semua kartu (sebelumnya di kartu pertama: muncul sebelum isian pelaksana & anggaran). */}
                    <BentoCard span="full" className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                        <Button variant="secondary" href={route('pemdes.proyek.index')}>Batal</Button>
                        <Button type="submit" disabled={processing} loading={processing}>{ubah ? 'Simpan perubahan' : 'Simpan proyek'}</Button>
                    </BentoCard>
                </BentoGrid>
            </form>
        </AuthenticatedLayout>
    );
}
