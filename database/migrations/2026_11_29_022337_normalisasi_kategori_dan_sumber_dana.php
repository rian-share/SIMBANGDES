<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

/**
 * Migrasi data (tanpa ubah kolom): samakan nilai lama dengan daftar dropdown
 * Proyek::KATEGORI dan Anggaran::SUMBER_DANA. Nilai lain dibiarkan (tampil sebagai pilihan lama di form).
 */
return new class extends Migration
{
    public function up(): void
    {
        DB::table('proyek')->where('kategori', 'Sanitasi')->update(['kategori' => 'Air Bersih & Sanitasi']);
        DB::table('anggaran')->where('sumber_dana', 'ADD')->update(['sumber_dana' => 'Alokasi Dana Desa']);
        DB::table('anggaran')->where('sumber_dana', 'DD')->update(['sumber_dana' => 'Dana Desa']);
    }

    /** Tidak dapat dibalik dengan aman: nilai asli tidak dibedakan dari nilai yang sudah benar sejak awal. */
    public function down(): void {}
};
