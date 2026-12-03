<?php

namespace App\Notifications;

use App\Models\Proyek;
use App\Services\NotifikasiService;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

/**
 * Ke pelaksana saat Pemdes membuat proyek untuknya atau memindahkan proyek kepadanya.
 * Sinkron (tanpa ShouldQueue); database dikirim sebelum email agar tetap tersimpan bila email gagal.
 */
class ProyekDitugaskan extends Notification
{
    public function __construct(public Proyek $proyek, public bool $dialihkan = false) {}

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return NotifikasiService::saluran();
    }

    public function toMail(object $notifiable): MailMessage
    {
        $proyek = $this->proyek->loadMissing('anggaran');

        return (new MailMessage)
            ->subject(($this->dialihkan ? 'Proyek dialihkan kepada Anda: ' : 'Proyek baru ditugaskan: ').$proyek->nama_proyek)
            ->view(['mail.notifikasi', 'mail.notifikasi-teks'], [
                'label' => $this->dialihkan ? 'Proyek dialihkan' : 'Proyek baru',
                'judul' => $proyek->nama_proyek,
                'sapaan' => "Halo, {$notifiable->nama_lengkap}",
                'pembuka' => $this->dialihkan
                    ? 'Pemerintah Desa mengalihkan proyek berikut kepada Anda sebagai pelaksana.'
                    : 'Pemerintah Desa menugaskan Anda sebagai pelaksana proyek berikut.',
                'rincian' => array_filter([
                    'Lokasi' => $proyek->lokasi,
                    'Kategori' => $proyek->kategori,
                    'Jadwal' => $proyek->tanggal_mulai->translatedFormat('j M Y').' sampai '.$proyek->tanggal_selesai->translatedFormat('j M Y'),
                    'Pagu anggaran' => $proyek->anggaran ? 'Rp '.number_format((float) $proyek->anggaran->pagu_anggaran, 0, ',', '.') : null,
                ]),
                'tombol' => 'Buka proyek',
                'url' => route('pelaksana.proyek.show', $proyek),
                'penutup' => 'Kirim laporan progres secara berkala melalui panel pelaksana.',
            ]);
    }

    /**
     * @return array{tipe: string, judul: string, pesan: string, url: string}
     */
    public function toArray(object $notifiable): array
    {
        return [
            'tipe' => 'proyek',
            'judul' => $this->dialihkan ? 'Proyek dialihkan kepada Anda' : 'Proyek baru ditugaskan',
            'pesan' => "{$this->proyek->nama_proyek} · {$this->proyek->lokasi}",
            // Path relatif: tetap benar walau aplikasi dibuka lewat host selain APP_URL.
            'url' => route('pelaksana.proyek.show', $this->proyek, false),
        ];
    }
}
