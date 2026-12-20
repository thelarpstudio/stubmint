# 💎 STUBMINT (`https://stubmint.app`) — MASTER WALKTHROUGH & EXPANSION ROADMAP
**Dokumen Konteks Lengkap untuk AI Agent & Founder (NicheShip Studio `#001` — PT THE LARP STUDIO)**  
*Dibuat: 20 Des 2026 | Status: `🟢 Live (Production)` — 63 Routes Verified*

> [!IMPORTANT]
> **Mandat AI Agent:** Kapan pun folder `c:\Startups Web\StubMint` dibuka di conversation baru, **BACA DOKUMEN INI TERLEBIH DAHULU** bersama [`c:\Startups Web\.nicheship\STUDIO_CONTEXT_AND_LESSONS_LEARNED.md`](file:///c:/Startups%20Web/.nicheship/STUDIO_CONTEXT_AND_LESSONS_LEARNED.md) agar seluruh konteks bisnis, arsitektur teknis, batasan sistem Windows, dan rencana ekspansi *StubMint* langsung terpahami 100%.

---

## 🏛️ 1. Identitas Proyek & Infrastruktur Live

| Parameter | Detail Resmi |
| :--- | :--- |
| **Produk & Studio** | **StubMint** (`#001` NicheShip Studio — Divisi Web **PT THE LARP STUDIO**) |
| **Live Production URL** | [`https://stubmint.app`](https://stubmint.app) *(SSL/HTTPS Aktif via Vercel)* |
| **GitHub Repository** | [`https://github.com/thelarpstudio/stubmint`](https://github.com/thelarpstudio/stubmint) *(Branch: `main`)* |
| **Hosting & Auto-Deploy** | **Vercel** (Team `thelarpstudio-7447`, Hobby Plan — Auto-deploy setiap `git push origin main`) |
| **Domain & DNS** | **Hostinger** (`A | @ | 216.198.79.1 | TTL 300` + `CNAME | www | stubmint.app`) |
| **Google Search Console** | Verified; `https://stubmint.app/sitemap.xml` **Success (56+ pages discovered)** |
| **Biaya Operasional Saat Ini** | **$0 / bulan** (100% Client-Side + Static/SSG, 0 DB/Backend berbayar) |

---

## ⚙️ 2. Lingkungan Pengembangan Lokal (Wajib Tahu Sebelum Coding!)
* **Node.js v22.14.0:** Lokasi di `C:\tools\nodejs`. Di PowerShell selalu jalankan:
  ```powershell
  $env:Path = "C:\tools\nodejs;" + $env:Path
  ```
* **Selalu pakai `npm.cmd` / `npx.cmd`** (JANGAN `npm` / `npx` karena terblokir Execution Policy `npm.ps1`).
* **Git Path & Akun Terisolasi:** Lokasi di `C:\tools\Git\bin\git.exe`. Remote menggunakan `https://thelarpstudio@github.com/thelarpstudio/stubmint.git` agar tidak bentrok dengan akun pribadi `zakiibnu723` di Windows Credential Manager.
* **Next.js Version Guard:** Menggunakan **`next@15.5.31`** (JANGAN downgrade ke `15.1.3` karena Vercel memblokir **CVE-2025-66478**).
* **TypeScript Icon Guard:** `lucide-react` v0.468.0 membutuhkan deklarasi manual di [`src/types/lucide-react.d.ts`](file:///c:/Startups%20Web/StubMint/src/types/lucide-react.d.ts) setiap kali menambah ikon baru.

---

## 🏗️ 3. Arsitektur Aplikasi Saat Ini (v1.0 — 63 Routes)

1. **`/` — Daily Time Card Calculator** ([`src/app/page.tsx`](file:///c:/Startups%20Web/StubMint/src/app/page.tsx) + [`src/components/TimeCardCalculator.tsx`](file:///c:/Startups%20Web/StubMint/src/components/TimeCardCalculator.tsx))
   * **Target Keyword:** `time card calculator` (`110K/mo`, KD `6%`, CPC `$4.15`).
   * **Fungsi:** Absen harian Senin–Minggu (`Clock In`, `Clock Out`, `Unpaid Break min`), mendukung *overnight shift*, rounding (`Exact / 5 / 10 / 15 min`), Weekly OT (`>40h` 1.5x/2x), Daily OT (`>8h` California rule), `localStorage` auto-save, Export PDF/CSV, Copy Text, & **1-Click Convert to Invoice**.
2. **`/timesheet-calculator` — Multi-Project Weekly Timesheet Grid** ([`src/app/timesheet-calculator/TimesheetClientPage.tsx`](file:///c:/Startups%20Web/StubMint/src/app/timesheet-calculator/TimesheetClientPage.tsx) + [`src/components/TimesheetGridCalculator.tsx`](file:///c:/Startups%20Web/StubMint/src/components/TimesheetGridCalculator.tsx))
   * **Target Keyword:** `time sheet calculator` (`33.1K/mo`, KD `20%`, CPC `$4.49`).
   * **Fungsi:** Sengaja dibuat **berbeda total** dari `/` (anti-duplicate content) — grid mingguan multi-proyek/klien dengan rate berbeda per baris, total jam per hari & per proyek, Export PDF Landscape, CSV, & 1-Click Invoice.
3. **`/invoice-generator` — Free Online Invoice PDF Generator** ([`src/components/InvoiceGenerator.tsx`](file:///c:/Startups%20Web/StubMint/src/components/InvoiceGenerator.tsx))
   * **Target Keyword:** `online invoice generator free` (`1K/mo`, KD `0%`, CPC `$7.46`).
   * **Fungsi:** Menerima query params (`?hours=...&rate=...&from=...&to=...`) dari Time Card / Timesheet untuk membuat Invoice PDF profesional secara instan.
4. **`/paycheck` & `/paycheck/[state]` — 50 US States Programmatic SEO** ([`src/data/states.ts`](file:///c:/Startups%20Web/StubMint/src/data/states.ts) + [`src/lib/calculations.ts`](file:///c:/Startups%20Web/StubMint/src/lib/calculations.ts))
   * **Target Keyword:** `texas paycheck calculator` (`40.5K`, KD `19%`), `pay stub calculator ny` (`27.1K`, KD `7%`), `florida paycheck calculator` (`22.2K`, KD `18%`), `illinois paycheck calculator` (`18.1K`, KD `9%`), + seluruh 50 negara bagian US!
   * **Fungsi:** Estimasi Federal Tax (2025/2026 brackets + standard deduction), FICA (`6.2%` SS + `1.45%` Medicare), dan State Tax (0% untuk 9 no-tax states, flat rate akurat untuk 15 flat-tax states, progressive estimate untuk sisanya).
5. **SEO & Brand Assets:** [`src/app/icon.png`](file:///c:/Startups%20Web/StubMint/src/app/icon.png) (`192×192` untuk logo di Google Search SERP), [`src/app/icon.svg`](file:///c:/Startups%20Web/StubMint/src/app/icon.svg), [`src/app/sitemap.ts`](file:///c:/Startups%20Web/StubMint/src/app/sitemap.ts), [`src/app/robots.ts`](file:///c:/Startups%20Web/StubMint/src/app/robots.ts), [`/privacy`](file:///c:/Startups%20Web/StubMint/src/app/privacy/page.tsx), [`/terms`](file:///c:/Startups%20Web/StubMint/src/app/terms/page.tsx).
6. **Data Riset Terkait:** Tersimpan di [`c:\Startups Web\StubMint\SEMRUSH\`](file:///c:/Startups%20Web/StubMint/SEMRUSH) (`timecard.txt`, `invoice generator.txt`, `calculator.txt`).

---

## 🚀 4. ROADMAP SKALABILITAS MONSTER (Ide Ekspansi v1.1 – v2.0)
*Riset v1.0 baru menargetkan database **USA**. Potensi StubMint untuk meledak ke ratusan ribu/jutaan traffic global masih terbuka lebar lewat 5 jalur berikut:*

### 🌍 Jalur 1: Ekspansi Multi-Negara & Deteksi Geo-IP Dinamis
* **Riset Semrush Multi-Negara:** Buka keyword `time card calculator`, `paycheck calculator`, `salary calculator`, dan `timesheet calculator` di database **UK, Canada, Australia, Germany, India, Philippines, Brazil, Mexico, Spain, & Indonesia**!
* **Halaman Programmatic Baru per Negara (Non-US):**
  * `/uk-paycheck-calculator` *(UK PAYE Income Tax + National Insurance, mata uang `£`)*
  * `/canada-paycheck-calculator` *(Federal + Provincial Tax: Ontario, BC, Alberta + CPP/EI, `CAD$`)*
  * `/australia-paycheck-calculator` *(ATO PAYG + Medicare Levy + Superannuation, `AUD$`)*
  * `/singapore-salary-calculator` *(IRAS + CPF)* / `/indonesia-pph21-calculator` *(TER PPh 21 + BPJS)*
* **Deteksi Dinamis Berbasis IP (Zero-Cost di Vercel Edge!):**
  * Vercel otomatis menyuntikkan HTTP header **`x-vercel-ip-country`** (misal `US`, `GB`, `CA`, `AU`, `ID`) dan **`x-vercel-ip-country-region`** (misal `TX`, `NY`, `CA`) pada setiap request!
  * Kita bisa membuat lightweight API/Middleware atau Server Component helper yang membaca header tersebut untuk **otomatis mengatur mata uang (`$` / `£` / `€` / `Rp`), format jam (12h AM/PM vs 24h), dan banner cepat ke kalkulator negara/state pengunjung**!

### 🌐 Jalur 2: Lokalisasi Bahasa SEO (Meniru `LOCALIZATION_PLAYBOOK.md` Mobile Studio)
* Pasar non-Inggris di Semrush punya kompetisi **jauh lebih rendah** (banyak KD `0–15%`)!
* Target bahasa prioritas dengan URL terlokalisasi (`/es/...`, `/pt/...`, `/de/...`, `/fr/...`, `/id/...`):
  * **Spanyol (`es`):** `calculadora de horas trabajadas`, `calculadora de nomina`, `generador de facturas` (menangkap US Hispanic + Meksiko + Spanyol + Amerika Latin!).
  * **Portugis (`pt`):** `calculadora de horas trabalhadas`, `folha de ponto` (Brazil raksasa volume!).
  * **Jerman (`de`) & Prancis (`fr`):** `arbeitszeitrechner`, `stundenlohn rechner`, `calculateur heures de travail`.
  * **Indonesia (`id`):** `kalkulator jam kerja`, `kalkulator gaji bersih`.

### 💰 Jalur 3: Implementasi Auth + Billing Startup-Grade (`$0/bln` sampai Laku)
* Saat ini [`src/components/ProModal.tsx`](file:///c:/Startups%20Web/StubMint/src/components/ProModal.tsx) masih placeholder. Saat siap monetisasi:
  1. **Supabase Auth & Postgres (Free Tier):** Pasang **"Continue with Google"** + tabel `profiles (id, email, is_pro, plan_type, updated_at)`.
  2. **LemonSqueezy / Paddle Checkout ($0/bln):** Buat produk *StubMint Pro Monthly ($9/mo)* & *Lifetime ($19)*. Pass `checkout[custom][user_id]` saat redirect ke checkout.
  3. **Webhook Route (`/api/webhook/lemonsqueezy`):** Verifikasi signature HMAC → update `is_pro = true` di Supabase.
  4. **Fitur Pro Eksklusif yang Bikin User Rela Bayar:**
     * Export PDF bersih **tanpa watermark** + upload **Logo Perusahaan Sendiri** di header Timesheet/Invoice.
     * **Formal US Pay Stub PDF Generator** (format slip gaji resmi dengan *Earnings, Deductions, YTD Totals, Check Stub layout*).
     * **Cloud History & Multi-Client/Employee Presets** (simpan daftar klien & tarifnya di akun Google user).

### ⚡ Jalur 4: Fitur Produk Tambahan (Berdasarkan Case Nyata Pekerja US)
1. **2-Punch Split Shift Mode** di Time Card (`/`) — opsi toggle *"2 Punches/Day"* (`Morning In/Out` + `Afternoon In/Out`) bagi pekerja yang wajib absen keluar saat makan siang.
2. **Bi-Weekly (14 Hari) & Semi-Monthly Mode** — mayoritas karyawan US digaji *Bi-Weekly* (setiap 2 minggu, 26x/tahun).
3. **Kalkulator Turunan High-Intent (Tangkap Long-Tail Semrush):**
   * `/hourly-to-salary-calculator`
   * `/overtime-calculator`
   * `/paycheck-calculator-after-401k` *(simulasi potongan pre-tax 401k, HSA, & asuransi kesehatan + pajak lokal NYC)*
4. **Embeddable Widget / Chrome Extension:** Sediakan tombol *"Embed this calculator on your blog"* (ngasih backlink gratis berkualitas tinggi ke `stubmint.app` untuk mendongkrak Domain Rating!).
