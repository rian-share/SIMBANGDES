<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class NotifikasiService
{
    /** Kunci cache pemutus sirkuit email; selama ada, email dilewati (database tetap). */
    public const JEDA_EMAIL = 'notifikasi:email-dijeda';

    /**
     * Saluran notifikasi. Email dilewati selama SMTP belum berkredensial (mis. Gmail tanpa App Password)
     * atau selama dijeda setelah gagal kirim, agar pengiriman sinkron tidak membuat permintaan menunggu
     * timeout berulang (mis. tanpa internet); notifikasi database tetap jalan.
     *
     * @return array<int, string>
     */
    public static function saluran(): array
    {
        $mailer = config('mail.default');
        $smtpKosong = config("mail.mailers.{$mailer}.transport") === 'smtp' && blank(config("mail.mailers.{$mailer}.username"));

        return $smtpKosong || Cache::has(self::JEDA_EMAIL) ? ['database'] : ['database', 'mail'];
    }

    /**
     * Kirim notifikasi secara sinkron (tanpa queue) ke tiap penerima.
     * Kegagalan satu penerima (mis. SMTP menolak) hanya dicatat: aksi utama dan penerima lain tetap jalan.
     *
     * @param  User|iterable<User>  $penerima
     */
    public function kirim(User|iterable $penerima, Notification $notifikasi): void
    {
        foreach ($penerima instanceof User ? [$penerima] : $penerima as $user) {
            try {
                $user->notify($notifikasi);
            } catch (\Throwable $e) {
                // Pemutus sirkuit: satu kegagalan menjeda email 5 menit; penerima berikutnya cukup notifikasi database.
                Cache::put(self::JEDA_EMAIL, true, now()->addMinutes(5));
                Log::warning('Notifikasi gagal dikirim', [
                    'user_id' => $user->id,
                    'notifikasi' => $notifikasi::class,
                    'error' => $e->getMessage(),
                ]);
            }
        }
    }

    /**
     * Penerima laporan progres: semua akun Pemdes yang aktif.
     *
     * @return Collection<int, User>
     */
    public function pemdesAktif(): Collection
    {
        return User::where('role', 'pemdes')->where('status_aktif', true)->get();
    }
}
