<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light only">
    <title>{{ $judul }}</title>
</head>
{{-- Email notifikasi SIMBANGDES: tabel + inline style (dukungan klien email), palet merah/putih/slate, tanpa gradasi. --}}
<body style="margin:0; padding:0; background-color:#f8fafc; font-family:'Segoe UI', Arial, Helvetica, sans-serif; color:#334155;">
    <span style="display:none; max-height:0; overflow:hidden; opacity:0;">{{ $label }}: {{ $judul }}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; padding:32px 12px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
                    {{-- Kepala: pita merah dengan merek --}}
                    <tr>
                        <td style="background-color:#dc2626; border-radius:20px 20px 0 0; padding:20px 28px;">
                            {{-- Logo PNG (Gmail tak mendukung SVG), ditempel inline agar tampil walau situs belum publik; pratinjau tanpa $message memakai URL. --}}
                            @php($logo = isset($message) ? $message->embed(public_path('icon/desa_bonde.png')) : asset('icon/desa_bonde.png'))
                            <table role="presentation" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="background-color:#ffffff; border-radius:12px; padding:8px 12px;">
                                        <img src="{{ $logo }}" width="158" height="46" alt="Desa Bonde" style="display:block; border:0; outline:none;">
                                    </td>
                                </tr>
                            </table>
                            <p style="margin:12px 0 0; font-size:11px; font-weight:600; color:#fee2e2; letter-spacing:1.2px; text-transform:uppercase;">SIMBANGDES · Panel Internal</p>
                        </td>
                    </tr>
                    {{-- Badan --}}
                    <tr>
                        <td style="background-color:#ffffff; border:1px solid #e2e8f0; border-top:0; border-radius:0 0 20px 20px; padding:28px;">
                            <span style="display:inline-block; background-color:#fef2f2; color:#b91c1c; border:1px solid #fecaca; border-radius:999px; padding:4px 12px; font-size:12px; font-weight:600;">{{ $label }}</span>
                            <h1 style="margin:16px 0 0; font-size:22px; line-height:1.3; font-weight:700; color:#0f172a;">{{ $judul }}</h1>
                            <p style="margin:20px 0 0; font-size:15px; line-height:1.6; color:#0f172a; font-weight:600;">{{ $sapaan }},</p>
                            <p style="margin:6px 0 0; font-size:15px; line-height:1.6; color:#475569;">{{ $pembuka }}</p>

                            @if (! empty($rincian))
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px; background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:14px;">
                                    @foreach ($rincian as $nama => $nilai)
                                        <tr>
                                            <td style="padding:12px 16px; font-size:13px; color:#64748b; width:38%; vertical-align:top; {{ $loop->last ? '' : 'border-bottom:1px solid #e2e8f0;' }}">
                                                <span style="display:inline-block; width:6px; height:6px; border-radius:999px; background-color:#dc2626; margin-right:8px; vertical-align:middle;"></span>{{ $nama }}
                                            </td>
                                            <td style="padding:12px 16px; font-size:14px; color:#0f172a; font-weight:600; vertical-align:top; {{ $loop->last ? '' : 'border-bottom:1px solid #e2e8f0;' }}">{{ $nilai }}</td>
                                        </tr>
                                    @endforeach
                                </table>
                            @endif

                            <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                                <tr>
                                    <td style="background-color:#dc2626; border-radius:999px;">
                                        <a href="{{ $url }}" style="display:inline-block; padding:12px 26px; font-size:14px; font-weight:600; color:#ffffff; text-decoration:none;">{{ $tombol }} &rarr;</a>
                                    </td>
                                </tr>
                            </table>

                            <p style="margin:24px 0 0; font-size:13px; line-height:1.6; color:#64748b;">{{ $penutup }}</p>
                            <p style="margin:16px 0 0; padding-top:16px; border-top:1px solid #f1f5f9; font-size:12px; line-height:1.6; color:#94a3b8;">
                                Tombol tidak berfungsi? Salin tautan ini ke peramban:<br>
                                <a href="{{ $url }}" style="color:#b91c1c; word-break:break-all;">{{ $url }}</a>
                            </p>
                        </td>
                    </tr>
                    {{-- Kaki --}}
                    <tr>
                        <td align="center" style="padding:20px 12px 0;">
                            <p style="margin:0; font-size:12px; line-height:1.6; color:#94a3b8;">
                                Email ini dikirim otomatis oleh SIMBANGDES — Sistem Informasi Manajemen Pembangunan dan Transparansi Desa.<br>
                                Mohon tidak membalas email ini.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
