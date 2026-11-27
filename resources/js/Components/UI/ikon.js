import {
    Activity, AlignLeft, AtSign, Banknote, Calendar, CalendarDays, CircleDot, Clock, Crosshair, FileBox, FileText, FolderKanban, Gauge, HardDrive,
    HardHat, KeyRound, Landmark, Layers, LockKeyhole, Mail, MapPin, MessageSquareReply, MessageSquareText, Network, Newspaper, NotebookPen,
    Percent, Receipt, Scale, ShieldCheck, Tag, Target, Ticket, TrendingUp, TriangleAlert, UserRound, Wallet,
} from 'lucide-react';

/**
 * Ikon penanda per nama data (key kolom DataTable / id field form), dipakai di panel (DESIGN-SYSTEM §10.5).
 * Satu peta agar data yang sama selalu bertanda sama di tabel dan form. Key tak dikenal = tanpa ikon.
 */
export const IKON_DATA = {
    // waktu
    tanggal_transaksi: CalendarDays, tanggal_laporan: CalendarDays, tanggal_mulai: CalendarDays, tanggal_selesai: CalendarDays,
    published_at: CalendarDays, created_at: Clock, tahun_anggaran: Calendar,
    // uang
    nominal: Banknote, pagu: Wallet, pagu_anggaran: Wallet, realisasi: Receipt, total_realisasi: Receipt, sumber_dana: Landmark,
    rencana: Target, nominal_rencana: Target, target_berjalan: Target, target_progres: Target, selisih: Scale, serapan: Percent,
    // komponen & proyek
    komponen: Layers, nama_komponen: Layers, jenis: Layers, komponen_count: Layers, rab_komponen_id: Layers,
    proyek: FolderKanban, nama_proyek: FolderKanban, proyek_form: FolderKanban, kategori: Tag,
    lokasi: MapPin, latitude: Crosshair, longitude: Crosshair,
    // orang & akun
    user: UserRound, nama_lengkap: UserRound, pelaksana: UserRound, pelaksana_id: HardHat, nama_pelapor: UserRound,
    username: AtSign, email: Mail, role: ShieldCheck, login: UserRound,
    password: KeyRound, password_confirmation: KeyRound, current_password: LockKeyhole, rp: KeyRound, rpc: KeyRound,
    // status & progres
    status: CircleDot, status_proyek: CircleDot, status_verifikasi: CircleDot, status_pengaduan: CircleDot, status_aktif: CircleDot,
    progres: Gauge, progres_aktual: Gauge, persentase_fisik: Gauge, persen: Percent, deviasi: TrendingUp, risiko: TriangleAlert,
    // teks
    aktivitas: Activity, uraian: FileText, deskripsi: AlignLeft, keterangan: NotebookPen, kendala: TriangleAlert,
    catatan_revisi: MessageSquareText, tanggapan_pemdes: MessageSquareReply,
    judul: Newspaper, ringkasan: AlignLeft, konten: FileText,
    // lain-lain
    ukuran: HardDrive, nama: FileBox, kode_tiket: Ticket, ip_address: Network,
};
