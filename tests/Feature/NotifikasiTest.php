<?php

namespace Tests\Feature;

use App\Models\Anggaran;
use App\Models\LaporanProgres;
use App\Models\Proyek;
use App\Models\User;
use App\Notifications\LaporanProgresMasuk;
use App\Notifications\ProyekDitugaskan;
use App\Services\NotifikasiService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Notifications\DatabaseNotification;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\AbstractTransport;
use Tests\TestCase;

class NotifikasiTest extends TestCase
{
    use RefreshDatabase;

    private User $pemdes;

    private User $pelaksana;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        Storage::fake('public');
        $this->pemdes = User::factory()->role('pemdes')->create();
        $this->pelaksana = User::factory()->create();
    }

    /** @return array<string, mixed> */
    private function dataProyek(array $override = []): array
    {
        return $override + [
            'nama_proyek' => 'Drainase Dusun II',
            'kategori' => 'Infrastruktur',
            'lokasi' => 'Dusun II',
            'pelaksana_id' => $this->pelaksana->id,
            'tanggal_mulai' => '2026-01-01',
            'tanggal_selesai' => '2026-12-31',
            'target_progres' => 100,
            'is_public' => 1,
            'tahun_anggaran' => 2026,
            'sumber_dana' => 'Dana Desa',
            'pagu_anggaran' => 5000000,
        ];
    }

    private function buatProyek(): Proyek
    {
        $proyek = Proyek::create([
            'nama_proyek' => 'Jalan Usaha Tani',
            'lokasi' => 'Dusun I',
            'pelaksana_id' => $this->pelaksana->id,
            'tanggal_mulai' => now()->subDays(10)->toDateString(),
            'tanggal_selesai' => now()->addDays(30)->toDateString(),
        ]);
        Anggaran::create(['proyek_id' => $proyek->id, 'tahun_anggaran' => 2026, 'sumber_dana' => 'Dana Desa', 'pagu_anggaran' => 1000000]);

        return $proyek;
    }

    public function test_membuat_proyek_memberi_tahu_pelaksana_lewat_database_dan_email(): void
    {
        Notification::fake();

        $this->actingAs($this->pemdes)->post(route('pemdes.proyek.store'), $this->dataProyek())->assertSessionHasNoErrors();

        Notification::assertSentTo($this->pelaksana, ProyekDitugaskan::class, fn (ProyekDitugaskan $n, array $saluran) => $saluran === ['database', 'mail'] && ! $n->dialihkan);
        Notification::assertNotSentTo($this->pemdes, ProyekDitugaskan::class);
    }

    public function test_mengganti_pelaksana_memberi_tahu_pelaksana_baru_saja(): void
    {
        Notification::fake();
        $proyek = $this->buatProyek();
        $baru = User::factory()->create();
        $data = array_diff_key($this->dataProyek(), array_flip(['tahun_anggaran', 'sumber_dana', 'pagu_anggaran']));

        $this->actingAs($this->pemdes)->put(route('pemdes.proyek.update', $proyek), ['pelaksana_id' => $this->pelaksana->id] + $data)->assertSessionHasNoErrors();
        Notification::assertNothingSent();

        $this->put(route('pemdes.proyek.update', $proyek), ['pelaksana_id' => $baru->id] + $data)->assertSessionHasNoErrors();
        Notification::assertSentTo($baru, ProyekDitugaskan::class, fn (ProyekDitugaskan $n) => $n->dialihkan);
        Notification::assertNotSentTo($this->pelaksana, ProyekDitugaskan::class);
    }

    public function test_laporan_baru_memberi_tahu_semua_pemdes_aktif(): void
    {
        Notification::fake();
        $pemdesLain = User::factory()->role('pemdes')->create();
        $pemdesNonaktif = User::factory()->role('pemdes')->nonaktif()->create();
        $proyek = $this->buatProyek();

        $this->actingAs($this->pelaksana)->post(route('pelaksana.laporan.store', $proyek), [
            'persentase_fisik' => 30,
            'keterangan' => 'Pekerjaan pondasi',
            'foto' => ['Sebelum' => UploadedFile::fake()->image('a.jpg')],
        ])->assertSessionHasNoErrors();

        Notification::assertSentTo([$this->pemdes, $pemdesLain], LaporanProgresMasuk::class, fn (LaporanProgresMasuk $n, array $saluran) => $saluran === ['database', 'mail'] && ! $n->revisi);
        Notification::assertNotSentTo($pemdesNonaktif, LaporanProgresMasuk::class);
        Notification::assertNotSentTo($this->pelaksana, LaporanProgresMasuk::class);
    }

    public function test_revisi_laporan_memberi_tahu_pemdes_sebagai_revisi(): void
    {
        Notification::fake();
        $laporan = LaporanProgres::create(['proyek_id' => $this->buatProyek()->id, 'pelaksana_id' => $this->pelaksana->id, 'tanggal_laporan' => today(), 'persentase_fisik' => 30, 'keterangan' => 'Awal']);
        $laporan->forceFill(['status_verifikasi' => 'Ditolak'])->save();

        $this->actingAs($this->pelaksana)->post(route('pelaksana.laporan.update', $laporan), [
            'persentase_fisik' => 35,
            'keterangan' => 'Diperbaiki',
            'foto' => ['Sebelum' => UploadedFile::fake()->image('baru.png')],
        ])->assertSessionHasNoErrors();

        Notification::assertSentTo($this->pemdes, LaporanProgresMasuk::class, fn (LaporanProgresMasuk $n) => $n->revisi);
    }

    public function test_notifikasi_tersimpan_di_database_dan_email_bertema_berisi_rincian(): void
    {
        $this->actingAs($this->pemdes)->post(route('pemdes.proyek.store'), $this->dataProyek())->assertSessionHasNoErrors();

        $this->assertSame(1, $this->pelaksana->unreadNotifications()->count());
        $data = $this->pelaksana->notifications()->first()->data;
        $this->assertSame('proyek', $data['tipe']);
        $this->assertStringContainsString('Drainase Dusun II', $data['pesan']);

        $html = (string) (new ProyekDitugaskan(Proyek::firstOrFail()))->toMail($this->pelaksana)->render();
        $this->assertStringContainsString('Drainase Dusun II', $html);
        $this->assertStringContainsString('Rp 5.000.000', $html);
        $this->assertStringContainsString(route('pelaksana.proyek.show', Proyek::firstOrFail()), $html);
    }

    public function test_email_memuat_logo_desa_sebagai_gambar_inline(): void
    {
        $this->actingAs($this->pemdes)->post(route('pemdes.proyek.store'), $this->dataProyek())->assertSessionHasNoErrors();

        $email = collect(app('mailer')->getSymfonyTransport()->messages())->sole()->getOriginalMessage();
        $logo = collect($email->getAttachments())->first(fn ($a) => $a->getFilename() === 'desa_bonde.png');

        $this->assertNotNull($logo);
        $this->assertSame('inline', $logo->getDisposition());
        $this->assertStringContainsString('src="cid:', $email->getHtmlBody());
    }

    public function test_email_gagal_tidak_menggagalkan_proyek_dan_notifikasi_database_tetap_tersimpan(): void
    {
        Log::spy();
        Mail::extend('rusak', fn () => new class extends AbstractTransport
        {
            protected function doSend(SentMessage $message): void
            {
                throw new \RuntimeException('SMTP tidak dapat dihubungi');
            }

            public function __toString(): string
            {
                return 'rusak';
            }
        });
        config(['mail.mailers.rusak' => ['transport' => 'rusak'], 'mail.default' => 'rusak']);

        $this->actingAs($this->pemdes)->post(route('pemdes.proyek.store'), $this->dataProyek())
            ->assertRedirect(route('pemdes.proyek.index'))->assertSessionHas('success');

        $this->assertDatabaseHas('proyek', ['nama_proyek' => 'Drainase Dusun II']);
        $this->assertSame(1, $this->pelaksana->notifications()->count());
        Log::shouldHaveReceived('warning')->withArgs(fn ($pesan) => $pesan === 'Notifikasi gagal dikirim')->once();
    }

    public function test_email_gagal_menjeda_email_berikutnya_agar_tidak_menunggu_timeout_berulang(): void
    {
        Mail::extend('rusak', fn () => new class extends AbstractTransport
        {
            protected function doSend(SentMessage $message): void
            {
                throw new \RuntimeException('Connection to "smtp.gmail.com:587" timed out.');
            }

            public function __toString(): string
            {
                return 'rusak';
            }
        });
        config(['mail.mailers.rusak' => ['transport' => 'rusak'], 'mail.default' => 'rusak']);
        User::factory()->role('pemdes')->create();
        $laporan = LaporanProgres::create(['proyek_id' => $this->buatProyek()->id, 'pelaksana_id' => $this->pelaksana->id, 'tanggal_laporan' => today(), 'persentase_fisik' => 30, 'keterangan' => 'Awal']);
        $notifikasi = new LaporanProgresMasuk($laporan);

        $this->assertSame(['database', 'mail'], $notifikasi->via($this->pemdes));
        app(NotifikasiService::class)->kirim(app(NotifikasiService::class)->pemdesAktif(), $notifikasi);

        $this->assertTrue(Cache::has(NotifikasiService::JEDA_EMAIL));
        $this->assertSame(['database'], $notifikasi->via($this->pemdes));
        $this->assertSame(2, DatabaseNotification::count(), 'Kedua Pemdes tetap menerima notifikasi database.');
    }

    public function test_email_dilewati_selama_smtp_belum_berkredensial(): void
    {
        config(['mail.default' => 'smtp', 'mail.mailers.smtp.username' => null]);
        $this->assertSame(['database'], (new ProyekDitugaskan($this->buatProyek()))->via($this->pelaksana));

        config(['mail.mailers.smtp.username' => 'desa@gmail.com']);
        $this->assertSame(['database', 'mail'], (new ProyekDitugaskan(Proyek::firstOrFail()))->via($this->pelaksana));
    }

    public function test_membaca_notifikasi_menandai_dibaca_dan_membuka_tujuan(): void
    {
        $proyek = $this->buatProyek();
        $this->pelaksana->notify(new ProyekDitugaskan($proyek));
        $notifikasi = $this->pelaksana->notifications()->first();

        $this->actingAs($this->pelaksana)->post(route('notifikasi.baca', $notifikasi->id))
            ->assertRedirect(route('pelaksana.proyek.show', $proyek));
        $this->assertNotNull($notifikasi->fresh()->read_at);
    }

    public function test_tujuan_notifikasi_di_luar_aplikasi_dialihkan_ke_dashboard(): void
    {
        foreach (['https://contoh-jahat.test/login', '//contoh-jahat.test'] as $i => $url) {
            $this->pelaksana->notifications()->create(['id' => "00000000-0000-0000-0000-00000000000{$i}", 'type' => ProyekDitugaskan::class, 'data' => ['url' => $url]]);

            $this->actingAs($this->pelaksana)->post(route('notifikasi.baca', "00000000-0000-0000-0000-00000000000{$i}"))
                ->assertRedirect(route('pelaksana.dashboard'));
        }
    }

    public function test_tidak_dapat_membaca_notifikasi_milik_pengguna_lain(): void
    {
        $this->pelaksana->notify(new ProyekDitugaskan($this->buatProyek()));

        $this->actingAs($this->pemdes)->post(route('notifikasi.baca', $this->pelaksana->notifications()->first()->id))->assertNotFound();
    }

    public function test_tandai_semua_dibaca_dan_jumlah_dibagikan_ke_halaman(): void
    {
        $proyek = $this->buatProyek();
        $this->pelaksana->notify(new ProyekDitugaskan($proyek));
        $this->pelaksana->notify(new ProyekDitugaskan($proyek, dialihkan: true));

        $this->actingAs($this->pelaksana)->get(route('pelaksana.dashboard'))
            ->assertInertia(fn (Assert $p) => $p->where('notifikasi.belum_dibaca', 2)->has('notifikasi.daftar', 2));

        $this->post(route('notifikasi.baca-semua'))->assertRedirect();
        $this->assertSame(0, $this->pelaksana->unreadNotifications()->count());
    }
}
