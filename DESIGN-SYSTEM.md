# DESIGN-SYSTEM — SIMBANGDES (v3: Perombakan Total + Motion)

> **Status:** v3 disetujui (Sesi 15) dan **sudah diterapkan** ke seluruh komponen, layout, dan halaman (Gelombang G0–G5). Dependensi: `framer-motion@^14`.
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

**Dilarang:** gradien dekoratif (kecuali scrim foto hero `from-slate-900/70`), warna biru/ungu/hijau sebagai latar, `text-slate-400` untuk teks.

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
