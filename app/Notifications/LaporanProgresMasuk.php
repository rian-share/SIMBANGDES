<?php

namespace App\Notifications;

use App\Models\LaporanProgres;
use App\Services\NotifikasiService;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * Ke seluruh Pemdes aktif saat pelaksana mengirim laporan progres baru atau revisinya.
 * Sinkron (tanpa ShouldQueue); database dikirim sebelum email agar tetap tersimpan bila email gagal.
 */
class LaporanProgresMasuk extends Notification
{
    public function __construct(public LaporanProgres $laporan, public bool $revisi = false) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return NotifikasiService::saluran();
    }

    public function toMail(object $notifiable): MailMessage
    {
        $laporan = $this->laporan->loadMissing('proyek', 'pelaksana');

        return (new MailMessage)
            ->subject(($this->revisi ? 'Revisi laporan progres: ' : 'Laporan progres baru: ').$laporan->proyek->nama_proyek)
            ->view(['mail.notifikasi', 'mail.notifikasi-teks'], [
                'label' => $this->revisi ? 'Revisi laporan' : 'Laporan baru',
                'judul' => $laporan->proyek->nama_proyek,
                'sapaan' => "Halo, {$notifiable->nama_lengkap}",
                'pembuka' => $this->revisi
                    ? 'Pelaksana mengirim ulang laporan progres yang sebelumnya dikembalikan. Laporan menunggu verifikasi Anda.'
                    : 'Pelaksana mengirim laporan progres baru yang menunggu verifikasi Anda.',
                'rincian' => array_filter([
                    'Pelaksana' => $laporan->pelaksana->nama_lengkap,
                    'Progres fisik' => rtrim(rtrim(number_format((float) $laporan->persentase_fisik, 2, ',', '.'), '0'), ',').'%',
                    'Tanggal laporan' => $laporan->tanggal_laporan->translatedFormat('j M Y'),
                    'Keterangan' => $laporan->keterangan,
                    'Kendala' => $laporan->kendala,
                ]),
                'tombol' => 'Verifikasi laporan',
                'url' => route('pemdes.laporan.index', ['status' => 'Menunggu']),
                'penutup' => 'Setujui laporan agar progres proyek diperbarui, atau kembalikan dengan catatan revisi.',
            ]);
    }

    /**
     * @return array{tipe: string, judul: string, pesan: string, url: string}
     */
    public function toArray(object $notifiable): array
    {
        $laporan = $this->laporan->loadMissing('proyek', 'pelaksana');

        return [
            'tipe' => 'laporan',
            'judul' => $this->revisi ? 'Revisi laporan progres masuk' : 'Laporan progres baru masuk',
            'pesan' => "{$laporan->proyek->nama_proyek} · {$laporan->pelaksana->nama_lengkap}",
            // Path relatif: tetap benar walau aplikasi dibuka lewat host selain APP_URL.
            'url' => route('pemdes.laporan.index', ['status' => 'Menunggu'], false),
        ];
    }
}
