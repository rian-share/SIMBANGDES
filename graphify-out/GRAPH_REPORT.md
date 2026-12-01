# Graph Report - PplProject  (2026-11-30)

## Corpus Check
- 254 files · ~106,891 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 21 file(s) not represented in the graph (top: (none) 17, .example 1, .xml 1)

## Summary
- 1812 nodes · 3485 edges · 156 communities (108 shown, 48 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 327 edges (avg confidence: 0.92)
- Token cost: 170,941 input · 0 output

## Graph Freshness
- Built from commit: `464cecb4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PRD.md - Product Requirements Document
- composer.json
- Table proyek
- PemdesExtraTest
- dependencies
- Project Guidelines & UI Rules
- Illuminate\Database\Schema\Blueprint
- Budget Sync & Audit Trail
- Public Portal & Complaints
- PublikTest.php
- Composer Scripts
- Composer Plugins
- Laravel Boost Setup
- KeuanganController.php
- TestCase
- PelaksanaAdminTest.php
- AuthTest
- PublikTest
- Robots.txt
- Inertia\Testing\AssertableInertia
- Cloud CLI
- Inertia React Development
- TECH_STACK.md - Technology Stack & UI Design System
- Process
- Security best practices
- Audit Trail Immutability (no UPDATE/DELETE on log_aktivitas)
- 2. Checklist Tahapan Pengembangan
- Tailwind CSS development
- Photo Compression (80% quality, max 1600px)
- Advanced query best practices
- Events and notifications best practices
- Queue and job best practices
- FEATURE-PUBLIK-EXTRA — Statistik, Berita & Pengumuman, Galeri
- Brand Color Palette (Red, White, Slate) & Semantic Status Colors
- Caching best practices
- Migration best practices
- User
- require
- require-dev
- ref_components
- Blade and view best practices
- PelaksanaAdminTest
- Eloquent best practices
- Error handling best practices
- Task scheduling best practices
- Endpoint tests
- Illuminate\Database\Eloquent\Relations\BelongsTo
- Collection best practices
- HTTP client best practices
- Mail best practices
- Routing and controller best practices
- Validation and forms best practices
- Assertions
- testing-best-practices/SKILL.md
- Fakes, mocks, and determinism
- Configuration best practices
- Test suite performance
- Reviewing tests
- DatabaseSeeder
- psr-4
- autoload-dev
- extra
- laravel-boost
- package.json
- index.js
- BeritaPengumuman
- FEATURE-PEMDES-EXTRA — Keuangan (Anggaran, Pengeluaran, Rencana vs Realisasi), Detail Proyek, Riwayat Proyek
- App\Http\Controllers\Publik\GaleriController
- KalkulasiAnggaranService
- Detection checklist
- bootstrap/app.php
- VerifikasiLaporanController.php
- react
- PemdesTest
- Log Sesi 1 — Fase 1 (2026-11-21)
- App\Services\KalkulasiAnggaranService
- laravel-best-practices/SKILL.md
- NotifikasiTest.php
- Illuminate\Database\Eloquent\Model
- Illuminate\Foundation\Http\FormRequest
- Log Sesi 4 — Fase 4 (Pelaksana & Admin)
- RabKomponen
- Convention and style best practices
- Inertia\Response
- LogAktivitas
- formatTanggal
- Controller
- Login.jsx
- 0001_01_01_000001_create_cache_table.php
- Illuminate\Database\Migrations\Migration
- Architecture best practices
- Proyek
- Illuminate\Support\Facades\Schema
- Button.jsx
- PemdesExtraTest.php
- 1. Berita & Pengumuman — Skema & Backend
- Testing best practices
- 2. Standar Desain Bento Box Grid Modern (Merah – Putih – Slate)
- 2026_11_22_000002_add_rab_komponen_id_to_transaksi_pengeluaran_table.php
- 4. Rancangan UI — Bento Box Grid (Merah · Putih · Slate)
- KeamananTest
- AuditTrailController.php
- 2026_11_22_000003_add_proyek_id_to_log_aktivitas_table.php
- PanelNotifikasi.jsx
- DESIGN-SYSTEM — SIMBANGDES (v3: Perombakan Total + Motion)
- .setUp
- 2026_11_21_000002_create_proyek_table.php
- 2026_11_21_000003_create_anggaran_table.php
- Log Sesi 16b — Lanjutan Pengujian & Perbaikan (2026-11-26)
- LaporanProgres
- AuthenticatedLayout.jsx
- 2026_11_21_000004_create_transaksi_pengeluaran_table.php
- motion.js
- 2026_11_21_000006_create_dokumentasi_foto_table.php
- 2026_11_21_000007_create_pengaduan_masyarakat_table.php
- 2026_11_21_013940_create_berita_pengumuman_table.php
- 2026_11_22_000001_create_rab_komponen_table.php
- 2026_11_28_005101_create_notifications_table.php
- framer-motion
- 0. Keputusan yang Sudah Dikunci (Sesi 0)
- .simpanTransaksi
- Illuminate\Http\RedirectResponse
- index.js
- KalkulasiAnggaranTest
- PublicLayout.jsx
- Modal.jsx
- chartSetup.js
- TimelineRiwayat.jsx
- LaporanProgresController.php
- PengaduanPublikController.php
- Database performance best practices
- 2. Standar Desain Bento Box Grid Modern (Merah – Putih – Slate)
- DataTable.jsx
- PageHeader.jsx
- StatusBadge.jsx
- Cek.jsx
- RencanaRealisasi.jsx

## God Nodes (most connected - your core abstractions)
1. `Proyek` - 80 edges
2. `Controller` - 57 edges
3. `lucide-react` - 54 edges
4. `User` - 49 edges
5. `@inertiajs/react` - 45 edges
6. `Anggaran` - 36 edges
7. `LaporanProgres` - 35 edges
8. `react` - 35 edges
9. `Log Sesi 4 — Fase 4 (Pelaksana & Admin)` - 31 edges
10. `KalkulasiAnggaranService` - 26 edges

## Surprising Connections (you probably didn't know these)
- `Test class and methods` --references--> `TestCase`  [INFERRED]
  .claude/skills/testing-best-practices/rules/naming.md → tests/TestCase.php
- `Global fakes` --references--> `TestCase`  [INFERRED]
  .claude/skills/testing-best-practices/rules/performance.md → tests/TestCase.php
- `Names and structure` --references--> `TestCase`  [INFERRED]
  .claude/skills/testing-best-practices/rules/review.md → tests/TestCase.php
- `2.2 Rute baru (`routes/web.php`, grup `role:pemdes`)` --references--> `AuthTest`  [INFERRED]
  FEATURE-PEMDES-EXTRA.md → tests/Feature/AuthTest.php
- `5. Pengujian (PHPUnit)` --references--> `PublikTest`  [INFERRED]
  FEATURE-PUBLIK-EXTRA.md → tests/Feature/PublikTest.php

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **SIMBANGDES Hard Constraints** — claude_no_external_integration, claude_static_roles_public_access, claude_schema_compliance, claude_financial_precision, claude_readonly_audit_trail, claude_pdf_upload_security [EXTRACTED 1.00]
- **Role-Specific Chart Dashboards** — claude_dashboard_pemdes, claude_dashboard_pelaksana, claude_dashboard_admin, claude_dashboard_chart_requirement [EXTRACTED 1.00]
- **Atomic Budget Synchronization** — docs_business_rules_atomic_realisasi_calculation, docs_database_anggaran, docs_database_transaksi_pengeluaran, docs_architecture_kalkulasianggaranservice, docs_architecture_transaksipengeluaranobserver, docs_business_rules_validasi_batas_pagu [INFERRED 0.85]
- **Public Complaint Ticketing Flow** — docs_business_rules_kode_tiket_generator, docs_business_rules_status_pengaduan_flow, docs_business_rules_cek_status_tiket, docs_database_pengaduan_masyarakat, docs_architecture_tiketpengaduanservice, docs_architecture_public_form_protection [INFERRED 0.85]
- **Progress Report Submission & Verification Flow** — docs_business_rules_status_verifikasi_flow, docs_business_rules_kewajiban_foto, docs_business_rules_dampak_persetujuan, docs_business_rules_dampak_penolakan, docs_database_laporan_progres, docs_database_dokumentasi_foto, docs_prd_fr_06, docs_prd_fr_04 [INFERRED 0.85]

## Communities (156 total, 48 thin omitted)

### Community 0 - "PRD.md - Product Requirements Document"
Cohesion: 0.11
Nodes (16): ARCHITECTURE.md - System Architecture & Codebase Blueprint, CheckActiveUser Middleware, CheckRole Middleware, Project Folder Structure, Login Brute-Force Throttle (throttle:5,1), Route Groups (Public, Pemdes, Pelaksana, Admin), DATABASE.md - Database Design & Schema Specification, Entity Relationship Diagram (+8 more)

### Community 1 - "composer.json"
Cohesion: 0.22
Nodes (8): description, keywords, license, minimum-stability, name, prefer-stable, $schema, type

### Community 2 - "Table proyek"
Cohesion: 0.22
Nodes (14): Rejection Effects (catatan_revisi min 10 chars), Approval Effects (update progres_aktual, verified_by, auto-Selesai), Public Gallery Filter (only Disetujui reports), Pelaksana Project Data Isolation (pelaksana_id == auth()->id()), Mandatory Photo Documentation (Sebelum/Saat/Sesudah), status_proyek State Machine (Perencanaan, Berjalan, Terlambat, Selesai), status_verifikasi State Machine (Menunggu, Disetujui, Ditolak), Progress Value Validation (0-100, monotonic) (+6 more)

### Community 4 - "dependencies"
Cohesion: 0.11
Nodes (6): react-chartjs-2@^5.3.1, react-chartjs-2, WARNA_ROLE, WARNA, WARNA_STATUS, WARNA_STATUS

### Community 5 - "Project Guidelines & UI Rules"
Cohesion: 0.11
Nodes (13): Graphify Skill Trigger (/graphify), Bento Box Grid Layout (mandatory), Identity Color Palette (red-600/700, white/slate-50, slate-800/900), Dashboard Admin (Activity/Login Trend, Users per Role), Mandatory Charts on Authenticated Dashboards (chart.js/recharts), Dashboard Pelaksana (Progres Fisik, Status Laporan), Dashboard Pemdes (Pagu vs Realisasi, Status Proyek), Documentation Map (docs/ PRD, TECH-STACK, DATABASE, ARCHITECTURE, BUSINESS-RULES) (+5 more)

### Community 6 - "Illuminate\Database\Schema\Blueprint"
Cohesion: 0.24
Nodes (5): {closure#1}(), {closure#2}(), {closure#1}(), {closure#2}(), {closure#3}()

### Community 7 - "Budget Sync & Audit Trail"
Cohesion: 0.24
Nodes (9): KalkulasiAnggaranService, Service & Observer Layer (Business Rules & Audit Trail), TransaksiPengeluaranObserver, High Absorption Warning (>= 85%), Persentase Serapan Formula, Validasi Batas Pagu (reject overspend), Table anggaran, Table transaksi_pengeluaran (+1 more)

### Community 8 - "Public Portal & Complaints"
Cohesion: 0.20
Nodes (10): Public Complaint Form Protection (CAPTCHA + throttle:3,1), TiketPengaduanService, BUSINESS-RULES.md - Domain Business Rules & Core Logic, Public Budget Transparency Aggregation, Ticket Status Lookup & Response Publication, Public Project Filter (is_public == 1, else 404), Ticket Code Generator (ADU-YYYY-XXXX), FR-07 Public Transparency Portal & Complaint Channel (+2 more)

### Community 9 - "PublikTest.php"
Cohesion: 0.17
Nodes (9): {closure#1}(), {closure#10}(), {closure#11}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#7}(), {closure#8}() (+1 more)

### Community 10 - "Composer Scripts"
Cohesion: 0.22
Nodes (9): scripts, dev, post-autoload-dump, post-create-project-cmd, post-root-package-install, post-update-cmd, pre-package-uninstall, setup (+1 more)

### Community 11 - "Composer Plugins"
Cohesion: 0.29
Nodes (7): pestphp/pest-plugin, php-http/discovery, config, allow-plugins, optimize-autoloader, preferred-install, sort-packages

### Community 12 - "Laravel Boost Setup"
Cohesion: 0.40
Nodes (6): Laravel Boost Bootstrap Guidelines, Laravel Boost Install (boost:install), PHP & Composer Prerequisites (php.new installer), Laravel Boost Bootstrap Guidelines (CLAUDE.md copy), Agentic Development with Laravel Boost, Laravel Framework Default README

### Community 13 - "KeuanganController.php"
Cohesion: 0.14
Nodes (3): {closure#1}(), {closure#6}(), KeuanganController

### Community 14 - "TestCase"
Cohesion: 0.33
Nodes (5): File layout, Grouping, Naming and structure, Naming tests, Test class and methods

### Community 17 - "PelaksanaAdminTest.php"
Cohesion: 0.15
Nodes (7): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#7}(), TestCase

### Community 27 - "Inertia\Testing\AssertableInertia"
Cohesion: 0.18
Nodes (17): {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}(), {closure#5}(), {closure#1}(), {closure#10}(), {closure#11}() (+9 more)

### Community 28 - "Cloud CLI"
Cohesion: 0.06
Nodes (32): Adding a cache to an existing environment, Adding a database to an existing environment, Checklists for Multi-Step Operations, Custom domain setup, Full environment setup (app + database + cache + domain), New app from scratch, Sending email with Resend, Application Setup (+24 more)

### Community 29 - "Inertia React Development"
Cohesion: 0.09
Nodes (22): Basic Link Component, Basic Usage, Client-Side Navigation, Common Pitfalls, Deferred Props, Documentation, Form Component (Recommended), Form Component Reset Props (+14 more)

### Community 30 - "TECH_STACK.md - Technology Stack & UI Design System"
Cohesion: 0.17
Nodes (15): AuthenticatedLayout.jsx (role-based slate sidebar), HandleInertiaRequests (Shared Props auth.user, flash), Inertia.js Protocol (XHR / JSON Props), FR-02 Executive Dashboard & Role Statistics, TECH_STACK.md - Technology Stack & UI Design System, chart.js & react-chartjs-2 (or recharts), Brand Color Palette (Red, White, Slate) & Semantic Status Colors, Inertia.js v1.x (+7 more)

### Community 31 - "Process"
Cohesion: 0.17
Nodes (11): Edge cases, Glob mapping, Ground rules (read before you start), Infer conventions, Process, Step 0: Orient, Step 1: Predefined sweep, Step 2: Open-ended pass (+3 more)

### Community 32 - "Security best practices"
Cohesion: 0.17
Nodes (11): Apply cross-site request forgery protection, Audit dependencies, Authorize protected actions, Bind query parameters, Control mass assignment, Encrypt sensitive attributes when appropriate, Escape output in its context, Keep secrets out of application code (+3 more)

### Community 33 - "Audit Trail Immutability (no UPDATE/DELETE on log_aktivitas)"
Cohesion: 0.40
Nodes (4): AuditTrailObserver, Orphan File Cleanup (Storage::disk('public')->delete), Table log_aktivitas, Production Server Requirements (HTTPS, PHP extensions, storage:link)

### Community 34 - "2. Checklist Tahapan Pengembangan"
Cohesion: 0.25
Nodes (7): 1. Temuan Validasi Silang (DATABASE × BUSINESS-RULES × ARCHITECTURE), 2. Checklist Tahapan Pengembangan, Fase 6 — Perombakan UI v3 (`DESIGN-SYSTEM.md` v3, hanya UI), Fase 7 — Pengujian Menyeluruh (Sesi 16), Log Sesi 3 — Fase 3 (Modul Pemdes), PROGRESS — SIMBANGDES, Ringkasan Status Terakhir

### Community 35 - "Tailwind CSS development"
Cohesion: 0.18
Nodes (10): Basic usage, Common pitfalls, CSS-first configuration, Dark mode, Documentation, Import syntax, Replaced utilities, Spacing (+2 more)

### Community 36 - "Photo Compression (80% quality, max 1600px)"
Cohesion: 0.22
Nodes (10): Dompdf SSRF Mitigation (isRemoteEnabled=false), File Upload Security (MIME, max:5120, Str::uuid names), ImageCompressionService, Photo Compression (80% quality, max 1600px), status_pengaduan Flow (Menunggu, Diproses, Selesai/Ditolak), FR-05 Complaint Follow-up & PDF Export, Non-Functional Requirements (NFR-01..NFR-12), barryvdh/laravel-dompdf (+2 more)

### Community 37 - "Advanced query best practices"
Cohesion: 0.20
Nodes (9): Advanced query best practices, Combine related counts with conditional aggregates, Compare `whereHas()` with an `IN` subquery, Consider a correlated subquery for has-many ordering, Create dynamic relationships with a subquery foreign key, Design composite indexes for the query, Measure two simple queries against one complex query, Reuse loaded parent models with `setRelation()` (+1 more)

### Community 38 - "Events and notifications best practices"
Cohesion: 0.20
Nodes (9): Cache event discovery during production deployment, Dispatch queued notifications after commit, Events and notifications best practices, Implement `HasLocalePreference` on notifiable models, Queue slow notifications, Rely on event discovery, Route notification channels to dedicated queues, Use on-demand notifications for non-user recipients (+1 more)

### Community 39 - "Queue and job best practices"
Cohesion: 0.20
Nodes (9): Back off transient failures, Batch jobs for group coordination, Configure time-based retry limits deliberately, Handle terminal failure when needed, Keep reservation time longer than execution time, Queue and job best practices, Rate limit external calls, Use Horizon for Redis queue operations (+1 more)

### Community 40 - "FEATURE-PUBLIK-EXTRA — Statistik, Berita & Pengumuman, Galeri"
Cohesion: 0.33
Nodes (5): 0. Keputusan yang Perlu Dikunci (K-3), 4. Panel Pemdes — `Pages/Pemdes/Berita/`, 5. Pengujian (PHPUnit), 7. Urutan Kerja & Definisi Selesai, FEATURE-PUBLIK-EXTRA — Statistik, Berita & Pengumuman, Galeri

### Community 41 - "Brand Color Palette (Red, White, Slate) & Semantic Status Colors"
Cohesion: 0.33
Nodes (5): AnalisisRisikoService, Deviasi Progres Formula, Project Risk Classification (Aman / Waspada / Kritis), Target Berjalan (Expected Progress) Formula, FR-04 Progress Monitoring, Risk Detection & Report Verification

### Community 42 - "Caching best practices"
Cohesion: 0.22
Nodes (8): Caching best practices, Configure failover cache stores in production, Consider `Cache::flexible()` for stale-while-revalidate, Use `Cache::add()` for atomic conditional writes, Use `Cache::memo()` to avoid redundant hits within an execution, Use `Cache::remember()` for cache-aside reads, Use cache tags to invalidate related groups, Use `once()` for in-process memoization

### Community 43 - "Migration best practices"
Cohesion: 0.20
Nodes (9): Define foreign-key constraints deliberately, Design indexes for real queries, Generate migrations with Artisan, Keep migrations focused, Make rollbacks honest, Migration best practices, Mirror defaults only when unsaved models need them, Stage changes that affect existing rows (+1 more)

### Community 45 - "require"
Cohesion: 0.22
Nodes (9): require, barryvdh/laravel-dompdf, inertiajs/inertia-laravel, intervention/image, laravel/framework, laravel/tinker, mews/captcha, php (+1 more)

### Community 46 - "require-dev"
Cohesion: 0.22
Nodes (9): require-dev, fakerphp/faker, laravel/boost, laravel/pail, laravel/pao, laravel/pint, mockery/mockery, nunomaduro/collision (+1 more)

### Community 47 - "ref_components"
Cohesion: 0.06
Nodes (8): @inertiajs/react, lucide-react, NAMA_ROLE, TAHAP, TAHAP, TAHAP, LANGKAH, STATUS

### Community 48 - "Blade and view best practices"
Cohesion: 0.25
Nodes (7): Blade and view best practices, Prefer components for explicit interfaces, Return Blade fragments for partial rendering, Share compatible view data with a view composer, Share parent component props with `@aware`, Use `$attributes->merge()` in component templates, Use `@pushOnce` for per-component scripts

### Community 50 - "Eloquent best practices"
Cohesion: 0.22
Nodes (8): Apply global scopes sparingly, Cast date and time attributes, Define attribute casts, Define precise relationship types, Eloquent best practices, Keep application queries model-aware, Use local scopes for reusable queries, Use `whereBelongsTo()` for relationship queries

### Community 51 - "Error handling best practices"
Cohesion: 0.25
Nodes (7): Add context to exception classes, Choose where to report and render exceptions, Define JSON rendering for API routes, Error handling best practices, Mark exceptions the handler should not report, Prevent duplicate reports of one exception instance, Throttle high-volume exception reports

### Community 52 - "Task scheduling best practices"
Cohesion: 0.25
Nodes (7): Bound work inside the task, Group shared configuration, Prevent unwanted overlap, Restrict tasks by environment, Run a task on one server, Run eligible commands in the background, Task scheduling best practices

### Community 53 - "Endpoint tests"
Cohesion: 0.25
Nodes (7): Endpoint coverage, Endpoint tests, How to write the test, Tenant isolation, Test authorization at the policy level, Testing validation, Which layer owns which case

### Community 55 - "Collection best practices"
Cohesion: 0.29
Nodes (6): Choose between `cursor()` and `lazy()`, Collection best practices, Use `#[CollectedBy]` for custom collection classes, Use higher-order messages for simple operations, Use `lazyById()` when updating records while iterating, Use `toQuery()` for bulk operations on collections

### Community 56 - "HTTP client best practices"
Cohesion: 0.29
Nodes (6): Fake HTTP requests in tests, Handle errors explicitly, HTTP client best practices, Pool independent requests, Retry only safe operations, Set explicit timeouts

### Community 57 - "Mail best practices"
Cohesion: 0.29
Nodes (6): Assert the delivery mode, Dispatch queued mail after commit, Mail best practices, Queue slow mail delivery, Separate content and delivery tests, Use Markdown mailables when they fit

### Community 58 - "Routing and controller best practices"
Cohesion: 0.29
Nodes (6): Keep controllers focused on HTTP concerns, Organize controllers around resources, Routing and controller best practices, Scope nested bindings, Use implicit route model binding, Use resource routes for resourceful actions

### Community 59 - "Validation and forms best practices"
Cohesion: 0.29
Nodes (6): Add cross-field validation after base rules, Express conditional rules clearly, Extract validation when it improves the boundary, Prefer readable rule syntax, Use only the validated data you intend, Validation and forms best practices

### Community 60 - "Assertions"
Cohesion: 0.29
Nodes (6): Arrange, act, assert, Assert a known value, Assert the complete result, Assertions, How to find the correct assertion, Named response assertions

### Community 61 - "testing-best-practices/SKILL.md"
Cohesion: 0.29
Nodes (3): Built-in Laravel assertion methods, How to find test framework features, Security tests

### Community 62 - "Fakes, mocks, and determinism"
Cohesion: 0.29
Nodes (7): Database, Fakes, mocks, and determinism, Framework fakes, How to isolate a dependency, Mocking, Outbound HTTP testing, Time and randomness

### Community 63 - "Configuration best practices"
Cohesion: 0.33
Nodes (5): Configuration best practices, Name repeated domain values, Protect production secrets, Read environment variables in configuration files, Use `App::environment()` for environment checks

### Community 64 - "Test suite performance"
Cohesion: 0.29
Nodes (6): Common errors, Global fakes, How to find a slow test, How to run the suite in parallel, Test environment, Test suite performance

### Community 65 - "Reviewing tests"
Cohesion: 0.29
Nodes (6): Assertions, Coverage, Data and determinism, Names and structure, Reviewing tests, Test value

### Community 67 - "psr-4"
Cohesion: 0.40
Nodes (5): autoload, psr-4, App\\, Database\\Factories\\, Database\\Seeders\\

### Community 68 - "autoload-dev"
Cohesion: 0.67
Nodes (3): autoload-dev, psr-4, Tests\\

### Community 69 - "extra"
Cohesion: 0.67
Nodes (3): extra, laravel, dont-discover

### Community 71 - "package.json"
Cohesion: 0.06
Nodes (40): dependencies, framer-motion@^14.14.0, @inertiajs/react@^2.3.29, leaflet@^1.9.4, lucide-react@^1.77.0, react@^19.3.1, react-dom@^19.3.1, react-leaflet@^5.0.0 (+32 more)

### Community 74 - "index.js"
Cohesion: 0.31
Nodes (11): aria(), controlClass(), FormInput(), FormSelect(), FormTextarea(), IkonOpsi(), Kolom(), teksOpsi() (+3 more)

### Community 75 - "BeritaPengumuman"
Cohesion: 0.16
Nodes (4): BeritaController, BeritaRequest, BeritaPengumuman, Log Sesi 8 — Fitur Publik Ekstra (2026-11-21)

### Community 76 - "FEATURE-PEMDES-EXTRA — Keuangan (Anggaran, Pengeluaran, Rencana vs Realisasi), Detail Proyek, Riwayat Proyek"
Cohesion: 0.22
Nodes (8): 0. Keputusan yang Perlu Dikunci (K-4), 2.2 Rute baru (`routes/web.php`, grup `role:pemdes`), 2.4 Form Request, 2. Arsitektur Backend, 3.1 Struktur `MENU.pemdes` baru, 3.2 Render item ber-`children` (hanya cabang baru di `menu.map`, item datar tidak berubah), 3. Navigasi Sidebar (`AuthenticatedLayout.jsx`), FEATURE-PEMDES-EXTRA — Keuangan (Anggaran, Pengeluaran, Rencana vs Realisasi), Detail Proyek, Riwayat Proyek

### Community 77 - "App\Http\Controllers\Publik\GaleriController"
Cohesion: 0.14
Nodes (6): GaleriController, StatistikController, 2.1 `StatistikController` (`/statistik`), 2.2 `BeritaPublikController` (`/berita`, `/berita/{slug}`), 2.3 `GaleriController` (`/galeri`), 2. Query & Logika Halaman Publik

### Community 78 - "KalkulasiAnggaranService"
Cohesion: 0.15
Nodes (9): AnggaranController, {closure#1}(), TransaksiRequest, UpdateAnggaranRequest, TransaksiPengeluaran, KalkulasiAnggaranService, 2.1 `KalkulasiAnggaranService` — tetap *single source of truth*, 1.3 Form Request `app/Http/Requests/Pemdes/BeritaRequest.php` (+1 more)

### Community 80 - "Detection checklist"
Cohesion: 0.15
Nodes (11): A. Validation & HTTP input, B. Controllers & routing, C. Authorization, D. Eloquent & models, Detection checklist, E. Architecture & organization, F. Frontend & views, G. Database & migrations (+3 more)

### Community 81 - "bootstrap/app.php"
Cohesion: 0.09
Nodes (9): NotifikasiController, CheckActiveUser, CheckRole, HandleInertiaRequests, {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}() (+1 more)

### Community 83 - "react"
Cohesion: 0.09
Nodes (14): 6. Daftar File, react, FlashToast(), Lightbox(), FileDropzone(), formatUkuran(), JENIS, Index() (+6 more)

### Community 85 - "Log Sesi 1 — Fase 1 (2026-11-21)"
Cohesion: 0.16
Nodes (5): BeritaPengumumanFactory, RabKomponenFactory, UserFactory, 5. Pengujian (`php artisan make:test --phpunit PemdesExtraTest`), Log Sesi 1 — Fase 1 (2026-11-21)

### Community 86 - "App\Services\KalkulasiAnggaranService"
Cohesion: 0.22
Nodes (4): {closure#5}(), {closure#1}(), {closure#2}(), {closure#6}()

### Community 87 - "laravel-best-practices/SKILL.md"
Cohesion: 0.29
Nodes (5): Consistency first, Decision rules, How to apply, Laravel best practices, Rule index

### Community 88 - "NotifikasiTest.php"
Cohesion: 0.06
Nodes (11): LaporanProgresMasuk, ProyekDitugaskan, NotifikasiService, Log Sesi 27 — Notifikasi Email & Database (2026-11-28), {closure#1}(), {closure#2}(), {closure#3}(), {closure#4}() (+3 more)

### Community 89 - "Illuminate\Database\Eloquent\Model"
Cohesion: 0.28
Nodes (4): AuditTrailObserver, 1.5 Observer `AuditTrailObserver` — `proyek_id` + label informatif, 6. Urutan Kerja, Daftar file

### Community 90 - "Illuminate\Foundation\Http\FormRequest"
Cohesion: 0.16
Nodes (3): {closure#3}(), TolakLaporanRequest, Anggaran

### Community 91 - "Log Sesi 4 — Fase 4 (Pelaksana & Admin)"
Cohesion: 0.12
Nodes (17): Log Sesi 12 — Perombakan UI Gelombang 2 (2026-11-22), Log Sesi 14 — Diagnostic Sweep Pasca-Perombakan UI (2026-11-22), Log Sesi 15 — Perombakan UI v3, Gelombang G0 (2026-11-25), Log Sesi 15b — Perombakan UI v3, Gelombang G1 (2026-11-25), Log Sesi 15d — Perombakan UI v3, Gelombang G3 (2026-11-25), Log Sesi 15e — Perombakan UI v3, Gelombang G4 (2026-11-25), Log Sesi 15f — Perombakan UI v3, Gelombang G5 + Uji Visual (2026-11-25), Log Sesi 18 — Dropdown Kustom Beranimasi (2026-11-27, hanya UI) (+9 more)

### Community 92 - "RabKomponen"
Cohesion: 0.18
Nodes (4): RabKomponenController, RabKomponenRequest, RabKomponen, Log Sesi 9 — Fitur Pemdes Ekstra (2026-11-22)

### Community 93 - "Convention and style best practices"
Cohesion: 0.29
Nodes (6): Convention and style best practices, Follow project naming conventions, Keep presentation code maintainable, Prefer clear, idiomatic syntax, Use utilities when they clarify intent, Write comments that explain why

### Community 94 - "Inertia\Response"
Cohesion: 0.14
Nodes (5): PengaduanAdminController, BeritaPublikController, ProyekPublikController, TanggapiPengaduanRequest, Log Sesi 16 — Pengujian Menyeluruh & Perbaikan Bug (2026-11-26)

### Community 96 - "LogAktivitas"
Cohesion: 0.12
Nodes (4): BackupController, LoginController, {closure#1}(), LogAktivitas

### Community 97 - "formatTanggal"
Cohesion: 0.18
Nodes (13): 3.1 `/statistik` — `Pages/Public/Statistik.jsx`, 3.2 `/berita` — `Pages/Public/Berita/Index.jsx`, 3.3 `/berita/{slug}` — `Pages/Public/Berita/Show.jsx`, 3.4 `/galeri` — `Pages/Public/Galeri.jsx`, 3.5 Komponen baru `Components/Lightbox.jsx` (dipakai Galeri, Detail Proyek, dan cover Berita), 3.6 Penataan Ulang `PublicLayout` (navbar), 3. Desain Bento Box Grid & Navbar Publik, Log Sesi 7 — UI Polish Tahap A, B, C (2026-11-21) (+5 more)

### Community 98 - "Controller"
Cohesion: 0.09
Nodes (9): LogoutController, Controller, DashboardPelaksanaController, ProyekTugasController, DashboardPemdesController, BerandaController, PetaController, TransparansiController (+1 more)

### Community 99 - "Login.jsx"
Cohesion: 0.40
Nodes (5): Log Sesi 17 — Pemasangan Logo Desa Bonde (2026-11-27), FITUR, Login(), Logo(), masuk

### Community 103 - "Architecture best practices"
Cohesion: 0.18
Nodes (11): Architecture best practices, Depend on contracts at boundaries, Extract focused business operations, Follow framework conventions, Inject required dependencies, Specify a deterministic sort order, Use atomic locks for race conditions, Use `Concurrency::run()` for parallel execution (+3 more)

### Community 104 - "Proyek"
Cohesion: 0.05
Nodes (15): SinkronStatusProyek, {closure#1}(), LaporanPdfController, {closure#1}(), MonitoringController, ProyekController, StoreLaporanRequest, UpdateLaporanRequest (+7 more)

### Community 106 - "Button.jsx"
Cohesion: 0.21
Nodes (9): Button(), buttonClass(), IconButton(), MLink, UKURAN, VARIAN, SPRING, tapButton (+1 more)

### Community 107 - "PemdesExtraTest.php"
Cohesion: 0.15
Nodes (7): {closure#1}(), {closure#11}(), {closure#5}(), {closure#6}(), {closure#7}(), {closure#8}(), {closure#9}()

### Community 108 - "1. Berita & Pengumuman — Skema & Backend"
Cohesion: 0.25
Nodes (6): 1.1 Migration `2026_11_22_000001_create_berita_pengumuman_table.php`, 1.2 Model `app/Models/BeritaPengumuman.php`, 1.4 Controller `app/Http/Controllers/Pemdes/BeritaController.php`, 1.5 Rute (`routes/web.php`, di dalam grup `role:pemdes`), 1.6 Seeder (`DatabaseSeeder`), 1. Berita & Pengumuman — Skema & Backend

### Community 109 - "Testing best practices"
Cohesion: 0.40
Nodes (5): Consistency first, How to apply, Rule index, Testing best practices, What to test

### Community 110 - "2. Standar Desain Bento Box Grid Modern (Merah – Putih – Slate)"
Cohesion: 0.29
Nodes (6): 0. Temuan Audit (kondisi saat ini), 1.1 `resources/css/app.css`, 1.2 Komponen peta baru `resources/js/Components/PetaProyek.jsx`, 1. Perbaikan Bug Leaflet Maps (Wajib Tuntas), 4. Urutan Kerja & Definisi Selesai, UI-POLISH — Rencana Perbaikan Antarmuka SIMBANGDES

### Community 112 - "4. Rancangan UI — Bento Box Grid (Merah · Putih · Slate)"
Cohesion: 0.25
Nodes (7): 4.1 Keuangan → Anggaran (`Pages/Pemdes/Keuangan/Anggaran.jsx`), 4.2 Keuangan → Pengeluaran (`Pages/Pemdes/Keuangan/Pengeluaran.jsx`), 4.3 Keuangan → Rencana vs Realisasi (`Pages/Pemdes/Keuangan/RencanaRealisasi.jsx`), 4.4 Detail Proyek (`Pages/Pemdes/Proyek/Show.jsx`, rute `pemdes.proyek.show`), 4.5 Riwayat Proyek (`Pages/Pemdes/Riwayat/Index.jsx`) + `Components/TimelineRiwayat.jsx`, 4. Rancangan UI — Bento Box Grid (Merah · Putih · Slate), FormTransaksi()

### Community 116 - "PanelNotifikasi.jsx"
Cohesion: 0.50
Nodes (4): IKON_TIPE, PanelNotifikasi(), relatif, waktuRelatif()

### Community 118 - "DESIGN-SYSTEM — SIMBANGDES (v3: Perombakan Total + Motion)"
Cohesion: 0.04
Nodes (43): 0. Aturan Terkunci, 10.10 Indikator muat (Sesi 28), 10.11 Dropdown berikon (Sesi 28), 10.12 Data kosong & peta (Sesi 29), 10.1 Aturan, 10.2 Komponen, 10.3 Dashboard, 10.4 Revisi v4.2 (Sesi 23): topbar merah & tanpa gradasi (+35 more)

### Community 119 - ".setUp"
Cohesion: 0.40
Nodes (4): Data providers, Each test makes its own data, Factories and test data, Record construction

### Community 123 - "LaporanProgres"
Cohesion: 0.09
Nodes (16): RiwayatProyekController, LaporanProgres, AppServiceProvider, Prevent lazy loading in development, 1.1 Migration `2026_11_22_000001_create_rab_komponen_table.php`, 1.2 Migration `2026_11_22_000002_add_rab_komponen_id_to_transaksi_pengeluaran_table.php`, 1.3 Migration `2026_11_22_000003_add_proyek_id_to_log_aktivitas_table.php`, 1.4 Model (+8 more)

### Community 124 - "AuthenticatedLayout.jsx"
Cohesion: 0.38
Nodes (6): AuthenticatedLayout(), cocok(), MENU, NAMA_ROLE, PilAktif(), PROFIL

### Community 127 - "motion.js"
Cohesion: 0.13
Nodes (13): BERHIAS, DalamStagger, gridVariants, VARIAN, DUR, EASE, fadeUp, hoverLift (+5 more)

### Community 135 - "framer-motion"
Cohesion: 0.22
Nodes (9): framer-motion, konfirmasi(), muat(), tampilkanFlash(), tampilkanGalatValidasi(), loadMotionFeatures(), pages, setup() (+1 more)

### Community 136 - "0. Keputusan yang Sudah Dikunci (Sesi 0)"
Cohesion: 0.40
Nodes (5): 0. Keputusan yang Sudah Dikunci (Sesi 0), K-1 — 4 Kolom Tambahan (Perbaikan Teknis #5 di `DATABASE.md`), K-2 — Ikuti Stack yang Sudah Terpasang, K-3 — Tabel ke-9 `berita_pengumuman` (Sesi 8, permintaan pemilik proyek), K-5 — Tabel ke-11 `notifications` (Sesi 27, persetujuan pemilik proyek)

### Community 139 - ".simpanTransaksi"
Cohesion: 0.33
Nodes (6): 1.0 Sinkronisasi Dokumen (wajib pertama), 1.1 Instalasi Package (urutan eksekusi), 1.2 Migration (8 tabel, urutan wajib sesuai FK), 1.4 Service Inti Keuangan (dibutuhkan seeder), 1.5 `DatabaseSeeder`, Fase 1 — Fondasi & Database

### Community 141 - "Illuminate\Http\RedirectResponse"
Cohesion: 0.14
Nodes (5): UserManagementController, ProfileController, StoreUserRequest, UpdateUserRequest, Fase 4 — Modul Pelaksana & Admin

### Community 143 - "index.js"
Cohesion: 0.15
Nodes (7): BentoGrid(), SPAN, NADA, ChartCard(), ChartFrame(), FormCheckbox(), IKON

### Community 145 - "PublicLayout.jsx"
Cohesion: 0.43
Nodes (7): Log Sesi 15c — Perombakan UI v3, Gelombang G2 (2026-11-25), aktifItem(), LinkSeluler(), MENU, PublicLayout(), semuaTautan, tujuan()

### Community 147 - "Modal.jsx"
Cohesion: 0.33
Nodes (8): 10.9 Alert SweetAlert2 (Sesi 28), Log Sesi 11 — Perombakan UI Gelombang 1 (2026-11-22), Log Sesi 13 — Perombakan UI Gelombang 3 (2026-11-22), ConfirmProvider(), KonfirmasiContext, Modal(), UKURAN, useConfirm()

### Community 149 - "chartSetup.js"
Cohesion: 0.33
Nodes (4): chart.js@^4.6.1, chart.js, potongLabel(), WARNA_CHART

### Community 150 - "TimelineRiwayat.jsx"
Cohesion: 0.53
Nodes (5): kunciHari(), labelHari(), NAMA_ROLE, TimelineRiwayat(), WARNA_TITIK

### Community 153 - "LaporanProgresController.php"
Cohesion: 0.17
Nodes (4): {closure#1}(), {closure#3}(), LaporanProgresController, ImageCompressionService

### Community 154 - "PengaduanPublikController.php"
Cohesion: 0.24
Nodes (5): PengaduanPublikController, StorePengaduanRequest, TiketPengaduanService, Fase 5 — Portal Publik & QA, Log Sesi 6 — Audit Penutup QA, Security & Performance (2026-11-21)

### Community 155 - "Database performance best practices"
Cohesion: 0.25
Nodes (7): Add indexes for measured query patterns, Count relationships without loading them, Database performance best practices, Eager load relationships before iterating, Keep queries out of Blade templates, Process large data sets incrementally, Select only the columns you need

### Community 156 - "2. Standar Desain Bento Box Grid Modern (Merah – Putih – Slate)"
Cohesion: 0.33
Nodes (6): 2.1 Token & kanvas, 2.2 Grid, 2.3 Komponen kartu, 2.4 Aturan aksen merah (A-18), 2.5 Chart.js global (A-14), 2. Standar Desain Bento Box Grid Modern (Merah – Putih – Slate)

### Community 158 - "DataTable.jsx"
Cohesion: 0.60
Nodes (4): Aksi(), DataTable(), JudulKolom(), SEMBUNYI

### Community 159 - "PageHeader.jsx"
Cohesion: 0.50
Nodes (4): HeroStat(), IkonHalaman, PageHeader(), sapaan()

### Community 160 - "StatusBadge.jsx"
Cohesion: 0.40
Nodes (3): PILL, PILL_PANEL, STATUS

### Community 162 - "Cek.jsx"
Cohesion: 0.67
Nodes (3): Cek(), KETERANGAN, Tahapan()

## Ambiguous Edges - Review These
- `Approval Effects (update progres_aktual, verified_by, auto-Selesai)` → `Table laporan_progres`  [AMBIGUOUS]
  docs/BUSINESS-RULES.md · relation: shares_data_with
- `Table proyek` → `Public Project Filter (is_public == 1, else 404)`  [AMBIGUOUS]
  docs/BUSINESS-RULES.md · relation: shares_data_with
- `Table proyek` → `Target Berjalan (Expected Progress) Formula`  [AMBIGUOUS]
  docs/BUSINESS-RULES.md · relation: shares_data_with
- `SDD Bab III.F Alignment (4 mandatory technical fixes)` → `FR-03 Project Management & Budget Allocation`  [AMBIGUOUS]
  docs/PRD.md · relation: conceptually_related_to

## Knowledge Gaps
- **24 isolated node(s):** `php`, `CheckRole Middleware`, `Entity Relationship Diagram`, `In-Scope Features`, `Product Goals & KPIs` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 736 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `User` connect `User` to `LogAktivitas`, `Proyek`, `Inertia\Testing\AssertableInertia`, `PublikTest.php`, `Illuminate\Http\RedirectResponse`, `KalkulasiAnggaranTest`, `PelaksanaAdminTest.php`, `VerifikasiLaporanController.php`, `AuthTest`, `PelaksanaAdminTest`, `Log Sesi 1 — Fase 1 (2026-11-21)`, `PemdesTest`, `Illuminate\Support\Facades\Storage`, `NotifikasiTest.php`, `Illuminate\Database\Eloquent\Model`, `PublikTest`, `LaporanProgres`, `Convention and style best practices`?**
  _High betweenness centrality (0.221) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Proyek` (e.g. with `1.5 Observer `AuditTrailObserver` — `proyek_id` + label informatif` and `1.3 Eloquent Model (8 berkas di `app/Models/`)`) actually correct?**
  _`Proyek` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `php`, `CheckRole Middleware`, `Entity Relationship Diagram` to the rest of the system?**
  _24 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PRD.md - Product Requirements Document` be split into smaller, more focused modules?**
  _Cohesion score 0.11428571428571428 - nodes in this community are weakly interconnected._
- **Why does `Fase 2 — Autentikasi, RBAC, Audit Trail & Layout Bento` connect `LaporanProgres` to `2. Checklist Tahapan Pengembangan`, `Login.jsx`, `Proyek`, `User`, `Illuminate\Http\RedirectResponse`, `KalkulasiAnggaranService`, `bootstrap/app.php`, `Illuminate\Database\Eloquent\Relations\BelongsTo`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Approval Effects (update progres_aktual, verified_by, auto-Selesai)` and `Table laporan_progres`?**
  _Edge tagged AMBIGUOUS (relation: shares_data_with) - confidence is low._
- **What is the exact relationship between `Table proyek` and `Public Project Filter (is_public == 1, else 404)`?**
  _Edge tagged AMBIGUOUS (relation: shares_data_with) - confidence is low._