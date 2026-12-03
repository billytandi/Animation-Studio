# ANIMATION_STUDIO

**ANIMATION_STUDIO** adalah studio produksi video animasi edukasi berbasis AI yang berjalan secara **lokal (*local-first*)** di atas **Google Antigravity** dan **Remotion**.

Tujuan utama proyek ini adalah menghasilkan video animasi yang menjelaskan **cara kerja berbagai hal di dunia nyata** (*"Understanding How the World Works"*), khususnya di bidang teknik dan teknologi, dengan gaya bahasa yang santai, jelas, dan mudah dipahami oleh **masyarakat umum**—bahkan bagi penonton yang tidak memiliki latar belakang teknik sama sekali.

---

## 1. Gambaran Besar: Studio Ini Membuat Apa?

Berdasarkan strategi kanal di [`STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md`](STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md), studio ini berfokus pada konten **Animated Engineering** dengan target penonton umum yang punya rasa ingin tahu tinggi:

- **Fokus Utama — Mechanical & Automotive (50%):** Cara kerja mesin, transmisi, diferensial, rem, suspensi, mobil listrik, dan sistem mekanis.
- **Everyday Engineering (25%):** Cara kerja benda di sekitar kita (lift, kulkas, AC, peralatan rumah tangga).
- **Industrial Engineering & Automation (15%):** Robot industri, sensor, konveyor, sistem manufaktur, dan otomasi pabrik.
- **Science Behind Technology (10%):** Listrik, magnetisme, material, energi, semikonduktor, dan prinsip sains di balik teknologi modern.

> **Prinsip Cerita:** Kejelasan pemahaman penonton dan akurasi fakta jauh lebih penting daripada mengejar durasi tertentu. Panduan durasi umum berkisar **60–120 detik** (dengan batas teknis Shorts **180 detik**; topik yang butuh penjelasan lebih panjang diarahkan ke format *long-form*).

---

## 2. Cara Kerja Tim AI (Struktur Organisasi Studio)

Agar rapi dan terkontrol, studio ini meniru struktur rumah produksi sungguhan. Kamu (pemilik proyek) berperan sebagai **Executive Producer**, dan seluruh agen AI bekerja di bawah satu koordinator utama bernama **Brian**.

```text
Executive Producer (Pemilik Studio — Manusia)
        │
        ▼
      Brian (Primary Agent & Studio Orchestrator)
        ├── Content Strategist   → Riset topik & skor kelayakan
        ├── Scriptwriter         → Menulis naskah narasi yang ramah awam
        ├── Visual Scriptwriter  → Merancang adegan, sudut kamera, & timing visual
        ├── Animation Producer   → Membuat animasi 2D/3D (Remotion & Three.js)
        ├── Audio & Video Editor → Mengatur suara, SFX, musik, subtitle, & rakitan akhir
        └── QA Specialist        → Pemeriksa kualitas independen (on-demand)
```

### Status Kesiapan Agen Saat Ini
Sesuai [`STUDIO_KNOWLEDGE/AGENT_REGISTRY.md`](STUDIO_KNOWLEDGE/AGENT_REGISTRY.md):
- **Sudah operasional & teruji (`operational`):** `content-strategist`, `scriptwriter`, `visual-scriptwriter`.
- **Sudah dikonfigurasi & menunggu verifikasi sesi (`configured`):** `brian`, `animation-producer`, `audio-video-editor`, `qa-specialist`.

---

## 3. Alur Produksi Video (10 Tahap)

Setiap episode diproduksi mengikuti alur berurutan yang jelas ([`STUDIO_KNOWLEDGE/PRODUCTION_STANDARDS.md`](STUDIO_KNOWLEDGE/PRODUCTION_STANDARDS.md)):

1. **Riset & Seleksi Topik** (`content-strategist`) — Menilai ide topik berdasarkan 8 kriteria (daya tarik, potensi visual, kejelasan untuk awam, kebenaran riset, dll.).
2. **Evaluasi & Persetujuan Proyek** (`brian` + Executive Producer) — Topik disetujui dan didaftarkan sebagai proyek resmi (`PRJ-YYYY-NNN`).
3. **Penulisan Naskah Narasi** (`scriptwriter`) — Menyusun naskah lisan yang natural, analogi yang tepat, serta petunjuk ekspresi suara (TTS).
4. **Perencanaan Visual & Shot** (`visual-scriptwriter`) — Memecah naskah menjadi panduan visual adegan demi adegan tanpa mengubah kata-kata naskah.
5. **Produksi Paralel:**
   - **Cabang Visual** (`animation-producer`) — Menyiapkan aset dan membuat kode animasi 2D/3D.
   - **Cabang Audio** (`audio-video-editor`) — Menyiapkan narasi suara, efek suara (SFX), musik, dan sinkronisasi waktu.
6. **Penggabungan & Rendering** (`animation-producer` / `audio-video-editor`) — Menggabungkan visual, audio, dan *caption* menjadi video utuh.
7. **Audit Kualitas (QA)** (`qa-specialist`) — Pemeriksaan independen untuk memastikan akurasi teknik, kejelasan cerita, serta kualitas audio/visual.
8. **Review Akhir** (`brian` → Executive Producer) — Hasil akhir diperiksa sebelum disahkan menjadi master final.
9. **Publikasi** (`brian`) — **Hanya** dilakukan setelah ada persetujuan eksplisit dari Executive Producer.
10. **Analisis Performa & Pembelajaran** (`brian` + `content-strategist`) — Mencatat performa konten untuk perbaikan episode berikutnya.

---

## 4. Struktur Folder & File Proyek

Berikut peta lengkap isi folder `ANIMATION_STUDIO/` agar mudah memahami fungsi setiap bagian:

```text
ANIMATION_STUDIO/
├── AGENTS.md                  # Aturan utama studio (hierarki, batas wewenang, keamanan)
├── README.md                  # Panduan pengenalan proyek (file ini)
├── .gitignore                 # Daftar file yang diabaikan Git (secret, node_modules, scratch)
│
├── .agents/
│   └── agents/                # Definisi & instruksi masing-masing agen AI (Brian + 6 spesialis)
│
├── STUDIO_KNOWLEDGE/          # "Buku Panduan" resmi studio
│   ├── STUDIO_CHARTER.md      # Piagam studio, filosofi kerja, & matriks persetujuan
│   ├── AGENT_REGISTRY.md      # Daftar peran agen AI & status pengujiannya
│   ├── CHANNEL_STRATEGY.md    # Strategi konten, target audiens, & sistem skor topik
│   └── PRODUCTION_STANDARDS.md# Standar ID, versi file, alur 10 tahap, & format laporan
│
├── OPERATIONS/                # "Meja Administrasi" untuk melacak operasional harian
│   ├── PROJECT_TRACKER.json   # Daftar proyek video (PRJ-YYYY-NNN)
│   ├── TASK_TRACKER.json      # Daftar tugas & progres pengerjaan (TSK-YYYY-NNN)
│   ├── DECISION_LOG.md        # Catatan keputusan penting studio (DEC-YYYY-NNN)
│   └── EXPENSE_LOG.csv        # Catatan biaya/pengeluaran (EXP-YYYY-NNN)
│
├── PROJECTS/                  # Folder kerja tiap episode (dibuat otomatis saat proyek disetujui)
│                              # Format: PROJECTS/PRJ-YYYY-NNN_<slug>/
│                              # Berisi 01_STRATEGY/ s.d. 06_QA/
│
├── REPORTS/
│   └── DAILY/                 # Laporan operasional harian (YYYY-MM-DD.md) & hasil smoke test
│
└── remotion/                  # Mesin animasi & rendering berbasis Remotion + React + Three.js
    ├── package.json           # Daftar dependensi (Remotion 4, React 19, Three.js, TypeScript)
    ├── remotion.config.ts     # Konfigurasi Remotion
    ├── src/                   # Kode komponen animasi 2D/3D & uji kesiapan (readiness)
    └── out/                   # Hasil render video (.mp4) dan pratinjau gambar (.png)
```

> **Catatan:** Jangan menaruh file dokumentasi biasa (seperti `README.md` atau catatan pribadi) di dalam folder `.agents/agents/`, karena folder tersebut dipindai khusus oleh sistem sebagai definisi agen AI.

---

## 5. Prinsip Utama & Tata Kelola

1. **Local-First & Terbuka:** Seluruh pengetahuan studio, status proyek, tugas, dan laporan disimpan sebagai file lokal yang mudah dibaca manusia (`Markdown`, `JSON`, `CSV`) dan dilacak dengan Git—tanpa server database eksternal.
2. **Tanpa Biaya Tanpa Izin (*Zero Unapproved Spend*):** Tidak ada integrasi layanan berbayar, API berbayar, atau pembelian aset yang boleh dilakukan tanpa persetujuan Executive Producer.
3. **Kontrol di Tangan Pemilik Studio:** Brian boleh mengelola tugas rutin harian secara mandiri, tetapi **wajib berhenti dan meminta persetujuan Executive Producer** untuk hal-hal strategis (greenlight proyek baru, perubahan aturan), finansial, legal/hak cipta, reputasi/publikasi publik, dan tindakan permanen (menghapus file, menimpa master final, `git push --force`).
4. **Standar Penamaan yang Rapi:**
   - Proyek: `PRJ-YYYY-NNN` (contoh: `PRJ-2026-001`)
   - Tugas: `TSK-YYYY-NNN`
   - Keputusan: `DEC-YYYY-NNN`
   - Pengeluaran: `EXP-YYYY-NNN`
   - Versi file produksi: `<PROJECT_ID>_<tipe>_v<NN>_<stage>.<ext>` (contoh: `PRJ-2026-001_script_v02_approved.md`)

---

## 6. Menjalankan Mesin Animasi (`remotion/`)

Folder `remotion/` berisi setup **Remotion 4** dengan dukungan animasi 2D dan 3D (`@remotion/three`, `three`, `@react-three/fiber`). Jika ingin membuka pratinjau animasi secara lokal:

```powershell
cd remotion
npx remotion studio
```

*(Pastikan dependensi di `remotion/` sudah terpasang via `npm install` jika dijalankan di komputer baru.)*

---

## 7. Referensi Dokumen Inti

| Dokumen | Fungsi |
| :--- | :--- |
| [`AGENTS.md`](AGENTS.md) | Aturan inti workspace untuk Brian dan seluruh subagen |
| [`STUDIO_KNOWLEDGE/STUDIO_CHARTER.md`](STUDIO_KNOWLEDGE/STUDIO_CHARTER.md) | Piagam studio, hierarki, & batas wewenang |
| [`STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md`](STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md) | Arah konten, pilar topik, & rubrik penilaian ide |
| [`STUDIO_KNOWLEDGE/PRODUCTION_STANDARDS.md`](STUDIO_KNOWLEDGE/PRODUCTION_STANDARDS.md) | Standar penamaan, alur 10 tahap, & aturan QA |
| [`STUDIO_KNOWLEDGE/AGENT_REGISTRY.md`](STUDIO_KNOWLEDGE/AGENT_REGISTRY.md) | Daftar agen AI dan status uji cobanya |
