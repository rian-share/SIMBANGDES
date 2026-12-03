// Notifikasi & konfirmasi SweetAlert2 bertema SIMBANGDES (DESIGN-SYSTEM §10.9). Gaya: kelas .swal-sbd-* di app.css.
// SweetAlert2 dimuat saat pertama dipakai (chunk terpisah) agar bundle awal tetap ringan.

const MERAH = '#dc2626';
const HIJAU = '#059669';

let siap;

function muat() {
    siap ??= import('sweetalert2').then(({ default: Swal }) => {
        const kurangiGerak = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const tanpaAnimasi = kurangiGerak ? { showClass: { popup: '' }, hideClass: { popup: '' } } : {};

        return {
            popup: Swal.mixin({
                buttonsStyling: false,
                reverseButtons: true,
                customClass: {
                    popup: 'swal-sbd',
                    title: 'swal-sbd-judul',
                    htmlContainer: 'swal-sbd-isi',
                    actions: 'swal-sbd-aksi',
                    confirmButton: 'swal-sbd-tombol swal-sbd-utama',
                    cancelButton: 'swal-sbd-tombol swal-sbd-batal',
                },
                ...tanpaAnimasi,
            }),
            toast: Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 4000,
                timerProgressBar: true,
                customClass: { popup: 'swal-sbd-toast', title: 'swal-sbd-toast-judul' },
                didOpen: (el) => {
                    el.addEventListener('mouseenter', Swal.stopTimer);
                    el.addEventListener('mouseleave', Swal.resumeTimer);
                },
                ...tanpaAnimasi,
            }),
        };
    });

    return siap;
}

/** Pesan flash dari server: berhasil/peringatan = toast, gagal = popup (butuh dibaca). */
export async function tampilkanFlash(flash) {
    if (!flash?.error && !flash?.warning && !flash?.success) return;
    const { popup, toast } = await muat();

    if (flash.error) {
        popup.fire({ icon: 'error', iconColor: MERAH, title: 'Terjadi kesalahan', text: flash.error, confirmButtonText: 'Mengerti' });
    } else if (flash.warning) {
        toast.fire({ icon: 'warning', iconColor: MERAH, title: flash.warning });
    } else {
        toast.fire({ icon: 'success', iconColor: HIJAU, title: flash.success });
    }
}

/** Isian ditolak validasi server: detail tetap di bawah tiap kolom. */
export async function tampilkanGalatValidasi() {
    const { toast } = await muat();
    toast.fire({ icon: 'warning', iconColor: MERAH, title: 'Periksa kembali isian yang ditandai.' });
}

/** Konfirmasi aksi berbahaya; true bila dikonfirmasi. Fokus awal di tombol Batal. */
export async function konfirmasi({ title = 'Konfirmasi', description, confirmLabel = 'Hapus' } = {}) {
    const { popup } = await muat();
    const hasil = await popup.fire({
        icon: 'warning',
        iconColor: MERAH,
        title,
        text: description,
        showCancelButton: true,
        confirmButtonText: confirmLabel,
        cancelButtonText: 'Batal',
        focusCancel: true,
    });

    return hasil.isConfirmed;
}
