<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

/** Hanya akun awal; data proyek, pengaduan, dan berita diisi lewat aplikasi. */
class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->seedAkun();
    }

    private function seedAkun(): void
    {
        // Password "password" hanya untuk lingkungan lokal/demo.
        $data = [
            'admin' => ['Administrator Sistem', 'admin', true],
            'pemdes' => ['Kepala Desa', 'pemdes', true],
            'pelaksana' => ['TPK Dusun I', 'pelaksana', true],
            'pelaksana2' => ['CV Karya Desa', 'pelaksana', true],
            'nonaktif' => ['Pelaksana Nonaktif', 'pelaksana', false],
        ];

        foreach ($data as $username => [$nama, $role, $aktif]) {
            User::create([
                'nama_lengkap' => $nama,
                'username' => $username,
                'email' => "$username@simbangdes.test",
                'password' => 'password',
                'role' => $role,
                'status_aktif' => $aktif,
            ]);
        }
    }
}
