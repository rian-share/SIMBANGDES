{!! $label !!} — {!! $judul !!}

{!! $sapaan !!},

{!! $pembuka !!}

@foreach ($rincian as $nama => $nilai)
- {!! $nama !!}: {!! $nilai !!}
@endforeach

{!! $tombol !!}: {!! $url !!}

{!! $penutup !!}

--
Email ini dikirim otomatis oleh SIMBANGDES (Desa Bonde). Mohon tidak membalas email ini.
