# DESIGN-SYSTEM — SIMBANGDES (v3: Perombakan Total + Motion)

> **Status:** v3 disetujui (Sesi 15) dan **sudah diterapkan** ke seluruh komponen, layout, dan halaman (Gelombang G0–G5). Dependensi: `framer-motion@^14`.
>
> **v4.1 (Sesi 21):** panel internal memakai gaya referensi `design_preference/0{1,2,3}-admin.png` dalam **versi putih (kaca terang)** atas permintaan pemilik — lihat **§10** (menggantikan §9 untuk panel). Tema gelap v4 (Sesi 20) dibatalkan.
>
> **v3.1 (Sesi 19):** panel internal dibuat lebih hidup (intensitas sedang) atas permintaan pemilik proyek — lihat **§9**. §9 mengesampingkan larangan gradien di §1 dan batas "1 kartu sorotan" untuk **panel saja**; portal publik tetap mengikuti §1–§8.
>
> **Menggantikan seluruh v1 & v2.** Penerapan v2 dihentikan. Bila dokumen lain (`UI-POLISH.md`, catatan lama) bertentangan, dokumen ini yang berlaku.
>
> **Disusun dengan:** skill `ui-ux-pro-max` (gaya *Accessible & Ethical* untuk produk pemerintahan/publik, pasangan font *Corporate Trust*, aturan UX animasi & reduced-motion). Rekomendasi warna navy/biru dari skill **ditolak** karena palet dikunci oleh `CLAUDE.md §3.1`.

---

## 0. Aturan Terkunci

| # | Aturan |
| :--- | :--- |
| Z-1 | **Palet tidak berubah:** Merah `red-600`/`red-700`, Putih `white`/`slate-50`, Abu gelap `slate-800`/`slate-900` (`CLAUDE.md §3.1`). Tidak ada hex baru. |
| Z-2 | **Kontrak Inertia tetap:** nama halaman, props, controller, route, model, test PHP tidak disentuh. Folder publik tetap `Pages/Public/`. Ekspor `Components/UI/index.js` tetap (boleh bertambah). |
| Z-3 | **Bento Grid wajib** di semua halaman; **chart wajib** di 3 dashboard; audit trail tanpa ubah/hapus (`CLAUDE.md §2–3`). |
| Z-4 | **Semua animasi lewat Framer Motion** (`framer-motion`). CSS `@keyframes`/`animate-*` Tailwind tidak dipakai untuk animasi baru; `transition-colors` CSS tetap boleh untuk perubahan warna hover sederhana. |
| Z-5 | File yang boleh disentuh saat implementasi: `resources/css/app.css`, `resources/views/app.blade.php` (link font saja), `resources/js/app.jsx`, `resources/js/Layouts/*`, `resources/js/Components/**`, `resources/js/Pages/**` (JSX/kelas saja). |

---

## 1. Warna (dipertahankan, ditata ulang perannya)

| Peran | Token | Pemakaian |
| :--- | :--- | :--- |
| Kanvas | `bg-slate-50` | Latar semua halaman (publik & panel) |
| Permukaan | `bg-white` | Kartu bento, header, sidebar, modal, input |
| Permukaan gelap | `bg-slate-900` | Sidebar panel, footer publik, 1 kartu sorotan per halaman |
| Teks utama | `text-slate-900` | Judul, angka KPI |
| Teks isi | `text-slate-600` | Paragraf, sel tabel |
| Teks meta | `text-slate-500` | Keterangan, label sumbu chart (min. kontras 4.5:1 di atas putih) |
| Garis | `border-slate-200` | Kartu, input; pemisah baris `border-slate-100` |
| Aksen / aksi | `bg-red-600 hover:bg-red-700 text-white` | 1 tombol primer per area, indikator nav aktif, fokus, status kritis |
| Aksen lembut | `bg-red-50 text-red-700` | Badge Terlambat/Ditolak, latar ikon KPI sorotan |
| Data chart | seri 1 `slate-800`, seri 2 `red-600`, seri 3 `slate-400` | Pagu = slate-800, Realisasi = red-600 |

**Pengecualian semantik (satu-satunya warna di luar palet):** titik status `emerald-500` (Selesai/Disetujui) dan `amber-500` (Menunggu) **berukuran 6px di dalam badge**, selalu disertai teks. Warna tidak pernah jadi satu-satunya penanda.

**Dilarang:** gradien dekoratif (kecuali scrim foto hero `from-slate-900/70`, dan gradien palet di panel menurut §9), warna biru/ungu/hijau sebagai latar, `text-slate-400` untuk teks.

---

## 2. Tipografi (baru)

| Peran | Font | Alasan |
| :--- | :--- | :--- |
| Display / heading | **Lexend** 500–700 | Dirancang untuk keterbacaan, tegas, cocok untuk layanan publik |
| Teks / UI / angka | **Source Sans 3** 400–600 | Netral, padat di tabel, `tabular-nums` rapi untuk rupiah |

`app.blade.php`:
```html
<link href="https://fonts.googleapis.com/css2?family=Lexend:wght@500;600;700&family=Source+Sans+3:wght@400;500;600&display=swap" rel="stylesheet">
```
`app.css @theme`:
```css
--font-sans: 'Source Sans 3', ui-sans-serif, system-ui, sans-serif;
--font-display: 'Lexend', 'Source Sans 3', ui-sans-serif, sans-serif;
```

**Skala tunggal** (satu skala untuk publik & panel; publik hanya memakai ukuran lebih besar di hero/seksi):

| Token | Kelas | Pemakaian |
| :--- | :--- | :--- |
| `display` | `font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]` | Hero publik |
| `h1` | `font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900` | `PageHeader` |
| `h2` | `font-display text-xl md:text-2xl font-semibold tracking-tight` | Judul seksi publik |
| `h3` | `font-display text-base font-semibold text-slate-900` | Judul kartu bento |
| `kpi` | `font-display text-3xl font-semibold tabular-nums text-slate-900` | Nilai statistik |
| `body` | `text-base leading-7 text-slate-600` | Teks isi (min. 16px) |
| `ui` | `text-sm leading-6` | Tabel, form, tombol, nav |
| `meta` | `text-[13px] text-slate-500` | Keterangan, timestamp. Batas bawah teks 12px (`text-xs`), hanya untuk badge, eyebrow, dan header kolom tabel |
| `eyebrow` | `text-xs font-semibold uppercase tracking-[0.08em] text-red-700` | Label di atas judul, maks. 1 per seksi |

Semua rupiah, persen, tanggal, hitungan: `tabular-nums`. Bahasa Indonesia baku, tanpa tanda seru.

---

## 3. Spasi, Sudut, Bayangan

Basis 4px. Hanya nilai skala Tailwind: `1 2 3 4 5 6 8 10 12 16 24`.

| Token | Nilai |
| :--- | :--- |
| Padding kartu | `p-5` (panel) · `p-6` (publik) |
| Gap grid | `gap-4` (panel) · `gap-6` (publik) |
| Jarak antar-seksi publik | `py-12 md:py-20` |
| Jarak `PageHeader` → grid | `mb-6` |
| Sudut kartu / modal | `rounded-2xl` |
| Sudut tombol / input / tab | `rounded-xl` |
| Sudut badge / avatar | `rounded-full` |
| Bayangan kartu | `shadow-card` (tetap) |
| Bayangan hover kartu klik & modal | `shadow-pop` (tetap) |
| Target sentuh | Tombol & input `h-11` (publik) / `h-10` (panel, via varian `panel:`); tombol kecil `h-9`; icon button `size-9` |

---

## 4. Sistem Layout

### 4.1 Grid Bento
`grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12` + gap §3. Nama `SPAN` di `BentoCard.jsx` dipertahankan:

| `span` | Kelas | Peran |
| :--- | :--- | :--- |
| `full` | `md:col-span-6 lg:col-span-12` | Tabel, galeri |
| `hero` | `md:col-span-6 lg:col-span-8` | Chart utama, form utama |
| `highlight` | `md:col-span-6 lg:col-span-4` | Kartu samping, ringkasan |
| `chart` | `md:col-span-6 lg:col-span-7` | Chart utama (berpasangan dengan `list`) |
| `list` | `md:col-span-6 lg:col-span-5` | Daftar di samping chart |
| `half` | `md:col-span-3 lg:col-span-6` | Dua chart berdampingan |
| `kpi3` | `md:col-span-2 lg:col-span-4` | Tiga KPI sejajar |
| `kpi4` | `md:col-span-3 lg:col-span-3` | Empat KPI sejajar |

Kepadatan panel vs publik memakai varian Tailwind `panel:` (`@custom-variant panel` di `app.css`), aktif bila `AuthenticatedLayout` memasang `data-surface="panel"` (G2).

Pola dashboard baku (semua peran):
```
[ KPI ][ KPI ][ KPI ][ KPI ]          kpi4 ×4 (atau kpi3 ×3), BentoGrid stagger
[ Chart utama (hero)   ][ Chart (highlight) ]
[ Tabel / daftar terbaru (full)            ]
```

### 4.2 Panel internal (`AuthenticatedLayout`)
- **Desktop ≥ lg:** sidebar tetap `w-64 bg-slate-900` di kiri; konten `lg:pl-64`, lebar `max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8 py-6`.
- **Sidebar:** logo + nama aplikasi di atas; grup menu dengan label `eyebrow` versi gelap (`text-slate-400`); item `h-10 rounded-xl px-3 text-sm text-slate-300 hover:bg-white/5 hover:text-white`; **item aktif:** teks putih + latar pil `bg-red-600` yang **bergeser mulus** antar-item (`layoutId="sidebar-active"`, §6.3). Profil + tombol Keluar di bawah.
- **Topbar:** `h-16 bg-white/90 backdrop-blur border-b`, sticky; berisi tombol menu (mobile), judul/breadcrumb, nama & peran pengguna.
- **Mobile < lg:** sidebar menjadi *drawer* dari kiri (`x: '-100%' → 0`) + scrim `bg-slate-900/40`; tutup via scrim, tombol X, `Esc`; fokus dikunci di drawer.

### 4.3 Portal publik (`PublicLayout`)
- **Navbar:** sticky `h-16 bg-white/85 backdrop-blur border-b`; logo kiri, menu tengah, CTA "Ajukan Pengaduan" (`red-600`) kanan. Indikator menu aktif = garis bawah merah 2px yang bergeser (`layoutId="public-nav-active"`).
- **Mobile:** tombol menu membuka panel turun penuh lebar (`height` tidak dianimasikan; pakai `opacity` + `y`).
- **Konten:** `max-w-7xl mx-auto px-4 md:px-6 lg:px-8`. Hero Home: kartu bento besar `bg-slate-900` dengan foto + scrim, judul `display` putih, dua CTA.
- **Footer:** `bg-slate-900 text-slate-300`, 3 kolom (identitas desa, tautan, kontak).

### 4.4 Komponen UI (dirombak di tempat, nama tetap)
`BentoCard`, `Button`, `KpiCard`, `ChartCard`, `DataTable`, `StatusBadge`, `ProgressBar`, `Modal`, `PageHeader`, `Pagination`, `FilterBar`, `Form*`, `EmptyState`, `Callout`, `FileDropzone`.
Ditambah (ekspor baru di `UI/index.js`): `Reveal`, `Stagger`, `AnimatedNumber`, `Tabs`, dan `motion.js` (token).

---

## 5. Fondasi Motion

### 5.1 Setup global (`app.jsx`)
```jsx
import { LazyMotion, MotionConfig, domMax } from 'framer-motion';

<MotionConfig reducedMotion="user" transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
  <LazyMotion features={domMax} strict>
    <LucideProvider strokeWidth={1.75}><App {...props} /></LucideProvider>
  </LazyMotion>
</MotionConfig>
```
- `LazyMotion` + `m.*` (bukan `motion.*`) memperkecil bundel. `strict` mencegah `motion.*` lolos.
- Dipakai `domMax` (bukan `domAnimation`) karena `layoutId` untuk indikator aktif (§6.3) membutuhkannya. Bila bundel jadi masalah, fitur dimuat async.
- `reducedMotion="user"`: saat OS meminta kurangi gerak, transform & layout dimatikan otomatis; opacity tetap.

### 5.2 Token (`Components/UI/motion.js`)
| Token | Nilai | Untuk |
| :--- | :--- | :--- |
| `ease.out` | `[0.22, 1, 0.36, 1]` | Masuk (reveal, modal, drawer) |
| `ease.in` | `[0.4, 0, 1, 1]` | Keluar |
| `dur.fast` | `0.15s` | Hover, tap, warna |
| `dur.base` | `0.25s` | Reveal elemen, tab, dropdown |
| `dur.slow` | `0.45s` | Modal/drawer masuk, halaman |
| `dur.count` | `1.2s` | Counter & progress bar |
| `spring.snappy` | `{ type: 'spring', stiffness: 500, damping: 38 }` | `layoutId` indikator, tap |
| `spring.soft` | `{ type: 'spring', stiffness: 260, damping: 30 }` | Drawer, kartu hover |
| `stagger` | `0.05s`, maks. **8 anak** dianimasikan (sisanya muncul bersama) | Daftar kartu/stat |
| `offset` | `y: 12px` | Jarak geser reveal |

**Aturan keluar lebih cepat dari masuk:** exit = ±60% durasi masuk.

### 5.3 Aturan performa & aksesibilitas
1. **Hanya animasikan `opacity`, `transform` (x, y, scale, scaleX).** Dilarang menganimasikan `width`, `height`, `top`, `left`, `box-shadow` secara langsung (bayangan hover memakai pseudo-layer opacity).
2. **Progress bar pakai `scaleX` + `origin-left`**, bukan `width`.
3. Animasi masuk hanya **sekali** per elemen (`viewport={{ once: true, amount: 'some' }}`). Jangan memakai ambang persentase: grid yang lebih tinggi dari layar (tabel panjang) tidak pernah mencapainya sehingga isinya tetap tak terlihat.
4. **Maks. 1–2 fokus gerak per tampilan** (skill UX: *Excessive Motion*). Tabel baris-per-baris tidak di-stagger; hanya kartu KPI dan grid kartu.
5. Tidak ada overshoot/bounce pada data (`back.out` dilarang di tabel & angka).
6. Konten tidak pernah tersembunyi untuk pembaca layar: elemen reveal tetap di DOM; counter menulis nilai akhir di `aria-label`/teks tersembunyi sejak awal.
7. **Reduced motion:** `MotionConfig reducedMotion="user"` + hook `useReducedMotion()` di `AnimatedNumber`/`ProgressBar` → langsung tampil nilai akhir. Leaflet: `flyTo` diganti `setView` saat reduce. Chart.js: `animation: false` saat reduce.
8. Aturan CSS `@media (prefers-reduced-motion)` di `app.css` **tetap** sebagai jaring pengaman.
9. SSR aman: semua `initial` state tetap terbaca (opacity 0 hanya diterapkan di klien setelah hidrasi lewat `initial` Framer, tidak lewat kelas CSS).

---

## 6. Katalog Animasi

### 6.1 Page transition (perpindahan halaman Inertia)
- Pembungkus `<m.main key={page.url}>` di kedua layout: `initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}` dengan `dur.slow`.
- **Hanya animasi masuk**, tanpa `AnimatePresence` exit (exit menahan navigasi Inertia & menggandakan render). Sidebar/navbar tidak ikut animasi (persisten).
- Progress bar Inertia (`progress: { color: '#dc2626' }`) tetap sebagai indikator loading.

### 6.2 Section reveal & stagger
| Komponen | Perilaku |
| :--- | :--- |
| `<Reveal>` | `whileInView` opacity 0→1, y 12→0, `dur.base`, sekali. Untuk seksi publik & kartu besar. |
| `<Stagger>` + `<Stagger.Item>` | Parent `variants` dengan `staggerChildren: 0.05`; anak opacity+y. Untuk baris KPI, grid kartu proyek, galeri, berita. Anak ke-9 dst. `delay: 0`. |
| `BentoGrid` | Prop `stagger`: grid memicu, `BentoCard` anak membawa variants (span tetap di kartu). `BentoCard reveal` untuk kartu tunggal; `ChartCard` selalu reveal. `BentoCard interactive` untuk kartu yang bisa diklik. |

### 6.3 Micro-interactions
| Elemen | Hover | Tap / aktif | Lainnya |
| :--- | :--- | :--- | :--- |
| `Button` | warna via CSS `transition-colors` | `whileTap={{ scale: 0.97 }}` `spring.snappy` | Prop `loading`: ikon `Loader2` `animate-spin` (satu-satunya animasi CSS yang diizinkan; dihentikan oleh aturan reduced-motion di `app.css`), `aria-busy` |
| `IconButton` | latar `slate-100` | `scale: 0.92` | — |
| Kartu klik (`BentoCard as={Link}`) | `whileHover={{ y: -2 }}` + bayangan pop (opacity layer) | `scale: 0.99` | Kartu statis **tidak** bergerak saat hover |
| `Tabs` (baru) | teks `slate-900` | Latar pil putih/garis merah pindah via `layoutId="tab-<grupId>"` `spring.snappy` | Panel isi: crossfade opacity `dur.base` |
| Sidebar panel | `bg-white/5` | Pil `bg-red-600` pindah via `layoutId="sidebar-active"` | Drawer mobile: `x` `spring.soft`, scrim opacity |
| Navbar publik | teks `slate-900` | Garis bawah merah via `layoutId="public-nav-active"` | Menu mobile: opacity + y −8 |
| `Modal` | — | — | `AnimatePresence`: scrim opacity; panel opacity + scale 0.96→1 + y 8→0 (`dur.slow` masuk, `dur.base` keluar). Fokus terkunci, `Esc` menutup. |
| `FlashToast` | — | — | Masuk dari kanan atas (x 16→0), keluar opacity; `layout` agar tumpukan bergeser mulus |
| `StatusBadge` | — | — | Tidak dianimasikan (data) |
| `FilterBar` | — | — | Tidak dianimasikan: panel mobile memakai toggle `hidden`, animasi akan me-remount input |

### 6.4 Angka & progres pembangunan
| Komponen | Perilaku |
| :--- | :--- |
| `<AnimatedNumber value format>` | `useMotionValue` + `animate(0 → value, dur.count, ease.out)` dimulai saat `useInView` (sekali). Format via `formatRupiah`/persen yang sudah ada di `UI/format.js`. Teks akhir selalu ada di DOM (`sr-only`) — angka berjalan `aria-hidden`. Reduce motion → langsung nilai akhir. |
| `KpiCard` | `value` bertipe number dihitung naik lewat `AnimatedNumber` (bilangan bulat, atau desimal bila `format` diberikan, mis. `format={formatPersen}`). String/children tampil statis. Kartu masuk lewat `BentoGrid stagger`. |
| `ProgressBar` | Track `bg-slate-100 rounded-full h-2`; isian `m.div` `scaleX 0 → value/100` `origin-left`, `dur.count`, saat masuk viewport. Warna: `bg-slate-800` normal, `bg-red-600` bila terlambat/kritis. Atribut `role="progressbar" aria-valuenow`. |
| Chart (`ChartCard`) | Tetap animasi bawaan Chart.js (canvas, bukan DOM) dengan `duration: 800, easing: 'easeOutQuart'`; dimatikan saat reduce. Kartu pembungkus ikut `Reveal`. |
| Timeline riwayat | Titik timeline `Stagger` (maks. 8), garis vertikal tidak dianimasikan. |

### 6.5 Skeleton (deferred props Inertia v2)
Kotak `bg-slate-200/70 rounded-xl` dengan `m.div animate={{ opacity: [0.5, 1, 0.5] }}` repeat 1.4s. Reduce → statis.

---

## 7. Rencana Implementasi (setelah disetujui)

| Gelombang | Isi | Verifikasi |
| :--- | :--- | :--- |
| **G0 – Fondasi** | Font (`app.blade.php`, `app.css`), `MotionConfig`/`LazyMotion` di `app.jsx`, `motion.js`, `Reveal`, `Stagger`, `AnimatedNumber`, `Tabs` | `npm run build` |
| **G1 – Komponen UI** | Rombak 16 komponen `Components/UI/*` + `FlashToast`, `TimelineRiwayat` | build + render cepat |
| **G2 – Layout** | `AuthenticatedLayout` (sidebar gelap + drawer + layoutId), `PublicLayout` (navbar + footer), page transition | build, cek 375/768/1280 |
| **G3 – Dashboard & Login** | Dashboard Admin/Pemdes/Pelaksana, Login, Profile | `php artisan test` |
| **G4 – Halaman panel** | Semua `Pages/{Admin,Pemdes,Pelaksana}/**` | `php artisan test` |
| **G5 – Portal publik** | Semua `Pages/Public/**` | build + uji visual |

Setiap gelombang diakhiri pembaruan `PROGRESS.md`.

---

## 8. Checklist Sebelum Rilis
- [ ] Hanya warna palet §1 (+ titik status semantik)
- [ ] Tidak ada teks < 13px; body ≥ 16px di publik
- [ ] Kontras teks ≥ 4.5:1; fokus `outline red-600` terlihat
- [ ] Target sentuh ≥ 44px; tanpa horizontal scroll di 375px
- [ ] Ikon hanya `lucide-react`; ikon-saja punya `aria-label`
- [ ] Semua animasi lewat `m.*`, hanya opacity/transform
- [ ] OS "Reduce motion" aktif → tidak ada geser/skala/counter berjalan
- [ ] Angka & progres terbaca pembaca layar dengan nilai akhir
- [ ] 3 dashboard tetap punya chart wajib


---

## 9. Panel Hidup (v3.1, Sesi 19 — panel internal saja)

> Disusun dengan skill `ui-ux-pro-max`: gaya **Bento Box Grid** + efek kedalaman **Glassmorphism** (kaca, pendar, berlapis). Palet hijau/gelap dan font Fira dari skill **ditolak** (palet & font dikunci §1–§2).

### 9.1 Aturan
| # | Aturan |
| :--- | :--- |
| P-1 | **Gradien hanya dari warna palet:** `red-600→red-700`, `slate-900→slate-800`, rona `red-50`, transparansi `red-600/x`, `white/x`, `slate-900/x`. Tanpa hue baru. Sintaks Tailwind v4: `bg-linear-to-*`. |
| P-2 | **Efek hanya di panel:** dipasang lewat varian `panel:` (atau di komponen khusus panel) agar portal publik tidak berubah. Pengecualian: default Chart.js (doughnut membulat + celah) berlaku global. |
| P-3 | **Dekorasi tidak interaktif:** `pointer-events-none`, `aria-hidden`, di belakang konten (`isolate` + `-z-10`). Tanpa animasi terus-menerus. |
| P-4 | **Kontras tetap AA:** teks di atas merah = `text-white`/`text-red-50`; di atas slate gelap = `text-white`/`text-slate-300`. |
| P-5 | **Hover angkat hanya untuk elemen yang bisa diklik** (`interactive`); kartu statis cukup bayangan berlapis. |
| P-6 | **Satu KPI `accent` per dashboard**; satu header `hero` per dashboard. |

### 9.2 Token (`app.css`)
| Token | Nilai | Pemakaian |
| :--- | :--- | :--- |
| `shadow-raised` | `0 1px 2px slate-900/4%, 0 6px 20px -8px slate-900/10%` | Kartu & header panel |
| `shadow-glow` | `0 10px 28px -12px red-600/55%` | Pil menu aktif, avatar, tombol primer, KPI `accent`, ikon KPI kritis |
| `.panel-canvas` | `slate-50` + pendar `red-600/7%` kanan-atas + bayang `slate-900/5%` kiri-atas + pola titik 22px | Latar `AuthenticatedLayout` |
| `.pola-titik` | titik `white/9%` 18px | Banner `hero`, kartu `inverse`/`accent` |

### 9.3 Komponen
| Komponen | Perubahan panel |
| :--- | :--- |
| `AuthenticatedLayout` | Kanvas `panel-canvas`; sidebar `from-slate-900 to-slate-800` + pendar merah + pola titik; pil aktif `from-red-600 to-red-700` + `shadow-glow`; kartu profil `bg-white/5 ring-white/10`; avatar gradien merah; topbar kaca `bg-white/75 backdrop-blur-xl` |
| `PageHeader` | Kartu kaca `bg-white/80 backdrop-blur shadow-raised` + garis aksen merah kiri + pendar merah. **`variant="hero"`** (dashboard): banner `from-slate-900 to-slate-800`, pola titik, pendar merah, sapaan menurut jam + nama pengguna, tanggal `id-ID` |
| `BentoCard` | `shadow-raised`; aksen judul batang merah 4×16px; `inverse` bergradasi + pendar; **varian baru `accent`** (gradien merah, teks `red-50`, `shadow-glow`) |
| `KpiCard` | Ikon dalam kotak `red-50` ber-ring (`critical`: gradien merah + ikon putih); ikon *watermark* 112px `slate-900/4%` (≥ md); **`tone="accent"`** = kartu merah |
| `DataTable` | Kepala tabel `from-slate-50 to-red-50/40`; baris hover `red-50/40` |
| `EmptyState` | Kotak ikon `from-red-50 to-white` + pendar, ikon `red-600` |
| `StatusBadge` | Ring tipis (`slate-200` / `red-200`) |
| `Button` primer | `from-red-600 to-red-700` + `shadow-glow` |
| Chart | Doughnut `borderRadius 6`, `spacing 3`, `hoverOffset 6`; plugin `Filler`; helper `gradasiArea(rgb)` untuk area garis bergradasi (dipakai Login harian Admin, `cubicInterpolationMode: 'monotone'`) |

### 9.4 Dashboard
| Dashboard | Header | KPI `accent` |
| :--- | :--- | :--- |
| Pemdes | `hero` | Serapan anggaran |
| Admin | `hero` | User aktif (+ garis login merah bergradasi) |
| Pelaksana | `hero` | Proyek aktif |


---

## 10. Panel Kaca Putih (v4.1, Sesi 21 — menggantikan §9 untuk panel)

> **Acuan gaya (bukan isi):** `design_preference/01-admin.png` (kartu kaca, hero + strip statistik, baris tabel berbentuk pil, rail ikon), `02-admin.png` (hero bergradasi merah, sapaan, ikon dalam lingkaran), `03-admin.png` (panel kaca mengambang, tombol & tab pil). Gambar referensi bertema gelap; atas permintaan pemilik proyek **putih tetap dominan** — hanya sidebar & hero yang gelap/merah. Warna oranye/kuning/ungu/hijau dari gambar tidak dipakai (`design_preference/notes.md`, `CLAUDE.md §3.1`). Disusun bersama skill `ui-ux-pro-max` (Glassmorphism + Bento; palet & font skill ditolak).
>
> **Riwayat:** v4 (Sesi 20) sempat memakai tema gelap penuh; dibatalkan di Sesi 21 ("tetap gunakan warna putih"). Kelas halaman dikembalikan ke kelas terang §1; plugin chart tema gelap dihapus.

### 10.1 Aturan
| # | Aturan |
| :--- | :--- |
| G-1 | **Hanya panel** (`[data-surface="panel"]`, varian `panel:`). Portal publik & Login tetap §1–§8. |
| G-2 | **Putih dominan:** kanvas `slate-50` + pendar `red-600/12%` & `red-700/7%` + pola titik; kartu kaca `bg-white/80` + `border-slate-200/60` + `backdrop-blur-xl` + `shadow-raised`; sidebar kaca putih `bg-white/95`. **Gelap hanya** strip statistik hero; **merah** untuk hero, pil aktif, tombol primer, tab aktif, pagination aktif. |
| G-3 | Teks mengikuti §1 (latar terang): `slate-900` / `slate-600` / `slate-500`; merah teks `red-600`. Di atas merah/gelap: `white`, `red-50`, `slate-300`. |
| G-4 | **Bentuk:** kartu `rounded-3xl`; tombol, ikon-tombol, tab, item menu, pagination `rounded-full`; input `rounded-2xl`. |
| G-5 | **Dekorasi** (`pola-titik`, pendar blur, lingkaran konsentris) `aria-hidden` + `pointer-events-none` + `-z-10` di dalam `isolate`; tanpa animasi terus-menerus. |
| G-6 | Elemen kaca (`backdrop-blur`) membuat konteks tumpukan: teks/ikon absolut yang mendahuluinya di DOM (awalan "Rp", akhiran "%") wajib `z-10`. |

### 10.2 Komponen
| Komponen | Panel |
| :--- | :--- |
| `AuthenticatedLayout` | `panel-canvas` putih; **sidebar mengambang kaca putih** `fixed inset-y-3 left-3 rounded-[28px] bg-white/95` + pendar merah lembut, ikon menu dalam lingkaran `slate-100` (grup aktif `red-50`), pil aktif `rounded-full` gradien merah + `shadow-glow`; konten `lg:pl-[17.5rem]`; topbar kaca putih `bg-white/70 backdrop-blur-xl` **tanpa label/jejak halaman** (Sesi 22) — hanya tombol menu (mobile), "Portal publik", avatar; "Portal publik" pil kaca putih; menu avatar kaca putih; drawer mobile tertutup `x: calc(-100% - 1.5rem)` |
| `PageHeader` | Biasa: judul besar `slate-900` tanpa kartu (`md:text-4xl`). **`hero`**: kartu `rounded-3xl` `from-red-600 via-red-700 to-slate-900` + lingkaran konsentris + sapaan & tanggal; `children` = **`HeroStat`** di strip kaca gelap `slate-900/45` |
| `HeroStat` | Label + ikon dalam lingkaran, angka hitung naik, keterangan, garis aksen merah; `tone="critical"` = merah |
| `BentoCard` | Kaca putih `rounded-3xl` + `shadow-raised`; aksen judul batang merah |
| `KpiCard` | Ikon lingkaran `red-50` + `text-red-600` (kritis: gradien merah); watermark `slate-900/4%` (≥ md) |
| `DataTable` | Baris = **pil** terpisah `bg-slate-50/80`, hover `red-50/60` (`border-separate border-spacing-y-1.5`, sel ujung `rounded-2xl`) |
| `Form*` | Input kaca `bg-white/80` `rounded-2xl`; menu `FormSelect` kaca putih (portal ke akar panel; di `<dialog>` ke dialog) |
| `Button` | `rounded-full`; sekunder kaca putih; primer gradien merah + `shadow-glow` |
| `Tabs` / `Pagination` | Pil; tab aktif & halaman aktif merah |
| `Modal` | Kaca putih `rounded-3xl` |
| `ProgressBar` | Isian `from-slate-700 to-slate-900` (kritis gradien merah) |
| `StatusBadge`, `EmptyState` | Ring tipis; ikon kosong dalam lingkaran `red-50` |
| Chart | Pengaturan terang §1 + doughnut membulat (§9); tanpa pemetaan warna khusus panel |

### 10.3 Dashboard
KPI berada di **strip `HeroStat`** di dalam hero (nilai/format/keterangan sama). Pemdes 4 statistik, Admin 3, Pelaksana 3. Grafik & daftar di Bento Grid di bawahnya.


### 10.4 Revisi v4.2 (Sesi 23): topbar merah & tanpa gradasi
Permintaan pemilik: topbar berwarna; gradasi dikurangi karena terkesan "AI slop". Berlaku untuk panel dan **mengesampingkan** butir §9–§10 yang menyebut gradasi/pendar:
- **Topbar `bg-red-600` solid** + `border-red-700`, teks/ikon putih; tombol menu & "Portal publik" pil `bg-white/10 ring-white/25`; avatar `bg-white text-red-700`; cincin fokus di topbar **putih** (`[&_:focus-visible]:outline-white`) karena merah tak terlihat di atas merah.
- **Banner dashboard `hero` = `slate-900` solid** (bukan gradien merah) agar tidak merah bertumpuk dengan topbar; strip `HeroStat` `bg-white/5`; eyebrow `red-400`; garis aksen statistik `red-600` solid; lingkaran konsentris tipis dipertahankan.
- **Dilarang di panel:** `bg-linear-to-*`, pendar blur (`blur-3xl` dekoratif), pola titik bermasker gradasi, token `shadow-glow` (dihapus dari `app.css`), helper `gradasiArea` (dihapus). Pil aktif, tombol primer, tab aktif, avatar, kartu `accent`, ikon KPI kritis, progress bar = **warna solid**.
- Kanvas `panel-canvas` = `slate-50` + pola titik halus saja. `backdrop-blur` kaca pada kartu/input/menu tetap boleh (bukan gradasi).
- Grafik Login harian Admin: isian area `rgba(220, 38, 38, 0.08)` rata.

### 10.5 Warna & ikon penanda (v4.3, Sesi 24)
Permintaan pemilik: panel lebih berwarna (mis. nama kolom berwarna) dan ikon untuk setiap hal yang perlu dikenali. Tetap tanpa gradasi (§10.4).
- **Peta ikon tunggal `Components/UI/ikon.js` (`IKON_DATA`)**: nama data (key kolom / id field) → ikon lucide. Data yang sama bertanda sama di tabel & form. Key tak dikenal = tanpa ikon; kolom boleh menimpa lewat `ikon`.
- **`DataTable` (panel):** kepala tabel = pita `bg-red-600 text-white` (sel ujung `rounded-2xl`) + ikon per kolom; label kartu mobile `text-red-700` + ikon.
- **`StatusBadge` (panel):** pill berwarna semantik + ikon, selalu dengan teks — positif `emerald-50/800` + `CircleCheck`; menunggu `amber-50/800` + `Hourglass` (Waspada `TriangleAlert`); berjalan `slate-900/white` + `Play`; kritis `red-50/700` + `TriangleAlert` (Ditolak `CircleX`). Memperluas pengecualian semantik §1 (hijau/kuning) dari titik ke pill lembut; publik tetap titik.
- **`PageHeader` (panel):** ikon halaman otomatis (kotak `bg-red-600` putih) dari menu aktif via context `IkonHalaman` yang diisi `AuthenticatedLayout`.
- **`BentoCard` / `ChartCard` / `DataTable`:** prop `icon` → kotak `bg-red-50 text-red-600` di depan judul (menggantikan batang aksen). Semua kartu berjudul di panel memakai ikon.
- **Label form (panel):** ikon `text-red-600` di depan label menurut `IKON_DATA[id]`.
- **Sidebar:** ikon menu tak aktif dalam lingkaran `red-50 text-red-600`; grup aktif `bg-red-600` putih.

### 10.6 Hitam → merah (v4.4, Sesi 25)
Permintaan pemilik: semua elemen UI hitam/gelap di panel mengikuti warna primer merah, gaya sama. **Teks** gelap (`slate-900/600/500`) tetap agar terbaca; scrim modal/drawer & Lightbox foto tetap gelap (peredup, bukan elemen UI).
- Banner `hero` **`bg-red-700`** (satu tingkat di bawah topbar `red-600` agar berlapis); strip `HeroStat` `bg-red-800/50`; teks `white`/`red-50`/`red-100`; `HeroStat` kritis = ikon putih terbalik + garis aksen panjang putih.
- `StatusBadge` "Berjalan/Diproses" panel = `bg-red-600 text-white` (beda dari kritis yang `red-50` + ikon ⚠/✕).
- `ProgressBar` panel: normal `red-600`, terlambat `red-900`.
- `TimelineRiwayat`: Create `red-600`, Update `red-300`, Delete `red-900`.
- **Grafik** memakai skala merah (lihat §10.7: kini satu palet `WARNA_CHART` untuk panel & publik).


### 10.7 Hitam → merah di portal publik & Login (v4.5, Sesi 26)
Permintaan pemilik: perubahan §10.6 diterapkan juga di halaman publik. Teks gelap, scrim modal/drawer, dan Lightbox foto tetap.
- **Satu palet grafik `WARNA_CHART` skala merah** untuk seluruh situs (`WARNA_PANEL` dihapus): `gelap` red-600, `muda` red-300, `pudar` red-100, `merah`/`tengah` red-900. Tooltip Chart.js `#7f1d1d` (red-900) + isi `#fecaca`.
- **Komponen bersama (publik & panel):** `BentoCard variant="inverse"` = `bg-red-700` + teks `red-50/100`; titik status Berjalan/Diproses `red-600`; `ProgressBar` normal `red-600` / terlambat `red-900`; pagination aktif `red-600`; `Callout` info garis `red-300` + ikon `red-600` (kritis tetap garis `red-600`).
- **Halaman publik:** hero beranda merah tua (tombol utama di dalamnya dibalik `bg-white text-red-700`, sekunder pil `white/10`); footer `bg-red-700` (teks `red-50/100/200`); stepper cek tiket selesai `red-600`, kritis `red-900`; titik timeline detail proyek `red-600`; penanda & legenda peta normal `red-600`, terlambat `red-900`.
- **Login:** panel kiri `bg-red-700` + kartu fitur `white/10`; field `login` mendapat ikon (`IKON_DATA.login`).


### 10.8 Notifikasi (Sesi 27)
- **Lonceng** di topbar merah: tombol pil `bg-white/10 ring-white/25`; lencana jumlah belum dibaca `bg-white text-red-700 ring-red-600` muncul dengan pegas (`SPRING.snappy`), maks. "99+".
- **Overlay `PanelNotifikasi`:** scrim `slate-900/40` + blur memudar; panel `rounded-[28px]` putih meluncur dari kanan (`x: 100% → 0`, `SPRING.soft`; keluar `DUR.base`, `EASE.in`); kepala `bg-red-600` dengan ikon lonceng; item stagger (`STAGGER`, maks. `MAX_STAGGER`); belum dibaca = latar `red-50/50` + ikon `bg-red-600` + titik merah; sudah dibaca = ikon `slate-100`; waktu relatif `Intl.RelativeTimeFormat('id')`.
- Aksesibilitas: `role="dialog"` + `aria-modal`, fokus ke panel, Esc/klik scrim menutup, scroll body dikunci, label lonceng menyebut jumlah belum dibaca.
- **Email** (`resources/views/mail/notifikasi.blade.php`): tabel + inline style, pita kepala `#dc2626`, badge jenis `#fef2f2/#b91c1c`, tabel rincian `#f8fafc`, tombol pil `#dc2626`; tanpa gradasi. Logo: `public/icon/desa_bonde.png` (ekspor PNG transparan dari `desa_bonde.svg` asli, karena Gmail tidak menampilkan SVG) disematkan inline (`cid:`) di kotak putih membulat pada pita merah, 158×46.

### 10.9 Alert SweetAlert2 (Sesi 28)
- Modul `resources/js/alert.js` (SweetAlert2 dimuat *lazy*, chunk terpisah). Gaya `.swal-sbd-*` di `app.css`, **di luar `@layer`** dengan selektor ganda (CSS SweetAlert2 disisipkan saat runtime tanpa layer).
- Flash `success` → toast kanan atas (ikon hijau `#059669`), `warning` → toast (ikon merah), `error` → popup "Terjadi kesalahan" + tombol "Mengerti". Galat validasi server → toast "Periksa kembali isian yang ditandai." (detail tetap di bawah tiap kolom).
- Toast: `rounded-2xl` putih, border `slate-200`, bilah waktu merah, 4 dtk (jeda saat di-hover), diturunkan `4.75rem` agar tidak menutupi topbar.
- Konfirmasi (`useConfirm` → `konfirmasi()`): popup `rounded-[1.75rem]`, ikon peringatan merah, tombol pil "Hapus" `red-600` + "Batal" putih; fokus awal di Batal.
- `prefers-reduced-motion` → tanpa animasi muncul/hilang.

### 10.10 Indikator muat (Sesi 28)
- `Components/IndikatorMuat.jsx`, dipasang sekali di `app.jsx` (progress bawaan Inertia dimatikan). Tampil setelah 250 ms; prefetch & partial reload (`only`) diabaikan.
- **Pindah halaman (GET):** garis `h-1` `red-600` di atas `red-100`, tepat di bawah topbar (`top-16`), maju 5 % → 90 % lalu memudar; tidak menghalangi klik.
- **Request (POST/PUT/PATCH/DELETE):** lapisan `white/60` + blur tipis yang memblokir klik ganda, kartu putih `rounded-3xl` berisi cincin berputar merah + "Memproses permintaan… / Mohon tunggu sebentar." (`role="status"`).

### 10.11 Dropdown berikon (Sesi 28)
- `FormSelect` menerima `ikonOpsi` (peta nilai → ikon lucide) — ikon `h-4 w-4 text-red-600` di tombol dan tiap opsi.
- Kategori proyek: `IKON_KATEGORI` (10, `Proyek::KATEGORI`); sumber dana: `IKON_SUMBER_DANA` (8, `Anggaran::SUMBER_DANA`) di form proyek dan kartu "Ubah pagu". Nilai lama di luar daftar ditampilkan sebagai "<nilai> (lama)".
- Tombol Batal/Simpan form proyek berada di kartu penuh terakhir (setelah Pelaksanaan & Anggaran awal).

### 10.12 Data kosong & peta (Sesi 29)
- Setiap grafik/daftar yang bisa kosong memakai `EmptyState` (bukan kanvas grafik kosong); teks tengah donat & subjudul jumlah disembunyikan saat kosong.
- "Belum ada …" (+ keterangan kapan data muncul) bila memang belum ada data; "Tidak ada … yang cocok" + "Ubah filter" hanya bila filter/pencarian aktif.
- Peta: default citra satelit, pengalih layer bawaan Leaflet di kanan atas (Satelit / Peta jalan), pusat desa zoom 15.
