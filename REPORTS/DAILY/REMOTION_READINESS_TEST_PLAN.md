# ANIMATION_STUDIO — Remotion Readiness Test Plan

- **Document Status:** `proposed_awaiting_ep_approval`
- **Date:** `2026-12-03` (`UTC+07:00`)
- **Author:** Brian (Studio Manager & Chief Orchestrator)
- **Approved Stack Scope:** Remotion + React + SVG/CSS + Three.js (`@remotion/three`, `DEC-2026-009` — zero dependency changes, no Blender assumed)
- **Visual Reference:** *Car Differential* Blueprint (`TSK-2026-009`, `visual-scriptwriter`)
- **Workstation Baseline:** `15.7 GB` RAM total (`~1.8–2.2 GB` free at idle / `86%–92%` baseline usage during `TSK-2026-010`), Windows 11, `node`, `npm`, `ffmpeg` installed.

> **Governance Guardrail:** Planning document only. **No test code, render, agent creation, or dependency change is executed** until Executive Producer explicitly approves this plan.

---

## 1. Capability Separation Matrix (Current State)

| Kategori | Status & Detail Fakta |
| :--- | :--- |
| **Sudah Terbukti (`TSK-2026-010`)** | • Instalasi lokal bersih: `remotion@4.0.548`, `@remotion/cli`, `@remotion/player`, `@remotion/three`, `@remotion/captions`, `@remotion/media-utils`, `three@0.187.0`, `@react-three/fiber@9.8.2`, `react@19.3.1`, `typescript@7.0.2`.<br>• Type-check (`tsc --noEmit`) & discovery komposisi (`npx remotion compositions`).<br>• Render headless `360×640`, `30fps`, `2.00s` (`--concurrency=1`) untuk 2D (`SmokeTest2D`) dan 3D WebGL/ANGLE (`SmokeTest3D`), terverifikasi `ffprobe` dan inspeksi piksel still-frame.<br>• Startup server Remotion Studio (`npx remotion studio`) & bundling (`3642ms`). |
| **Perlu Diuji (Target Readiness Test)** | • Kualitas visual & ketajaman tipografi/garis di resolusi penuh **`1080×1920` (`9:16`)**.<br>• Animasi 2D/2.5D kompleks (*concentric arcs*, *dual-zone portal*, *callout badges*, *torque ribbons*).<br>• Mekanisme engineering Three.js (geometri gear prosedural, rotasi *dual-axis* deterministik `useCurrentFrame()`, koordinasi sudut kamera tanpa *clipping*).<br>• Kontinuitas kamera & perpindahan antar-shot (`<Sequence>` / `<Series>`).<br>• Integrasi multi-track audio (VO + BGM + SFX) & caption (`@remotion/captions`) dengan sinkronisasi presisi frame.<br>• Profil RAM & waktu render di workstation 16 GB pada `1080×1920`.<br>• Kemudahan revisi & *reusability* komponen lintas shot.<br>• *Interactive browser scrubbing* di Remotion Studio pada desktop lokal. |
| **Belum Didukung / Kesenjangan Eksternal** | • **TTS Voice Engine:** Belum dipilih/diinstal (`PRODUCTION_STANDARDS.md` §7) — Readiness Test akan memakai audio sintetis/placeholder lokal via `ffmpeg` (bukan suara TTS final).<br>• **Aset 3D CAD/Sculpted Kompleks:** Blender tidak terpasang (`NOT_FOUND`). Jika geometri prosedural Three.js tidak cukup detail untuk komponen organik/kompleks di masa depan, hal itu akan dicatat sebagai batas teknis tanpa mengasumsikan Blender wajib dipakai.<br>• **Pipeline Specialist Tahap Akhir:** `animation-producer`, `audio-video-editor`, dan `qa-specialist` belum dibuat (`not_configured`). |

---

## 2. Staged Test Plan (Bertahap — Prototype Kecil ke Kompleks)

Prinsip pengujian: **jangan langsung melakukan render `1080×1920` berdurasi penuh (`~62s`)**. Setiap tahap baru boleh naik skala setelah metrik RAM, waktu render, dan inspeksi visual tahap sebelumnya lulus.

### Stage R1 — 2D & 2.5D Schematic Animation (`SC01-SH02` Reference)
- **Tujuan:** Menguji animasi vektor SVG/CSS, *path drawing*, gauge rotasi, dan layout *safe-zone* Shorts.
- **Target Prototype:**
  - Komponen reusable: `<ConcentricTurnArcs />`, `<MechanicalCalloutBadge />`, `<ShortsSafeZoneGuide />`.
  - Langkah 1a: Render uji cepat **`540×960` (`0.5×`)**, `30fps`, `4.0s` (`120 frames`).
  - Langkah 1b: Naikkan ke **`1080×1920`**, `30fps`, `4.0s` (`120 frames`), `--concurrency=1`.
- **Variabel Diukur:** Waktu bundle, waktu render, RAM puncak, ketajaman garis/teks di `1080×1920`, dan kepatuhan safe-zone (`y: 14%–75%`, `x: 6%–86%`).

### Stage R2 — Three.js Engineering Mechanism & Dual-Axis Kinematics (`SC03` / `SC04` Reference)
- **Tujuan:** Menguji apakah Three.js prosedural (`<ThreeCanvas>`) sanggup memodelkan dan menganimasikan mekanisme gear *differential* secara akurat secara fisika tanpa *external 3D software*.
- **Target Prototype:**
  - Bangun modul prosedural Three.js sederhana (pinion + ring gear + carrier + cross-pin + 2 spider bevel-standin + 2 side gear dengan marker warna kontras).
  - Uji 3 mode kinematik via props (`mode: "straight" | "left_turn" | "ice_runaway"`) digerakkan 100% oleh `useCurrentFrame()` (dilarang `useFrame()`).
  - Langkah 2a: **`540×960`**, `30fps`, `4.0s` untuk verifikasi arah putar (`0°` vs `CCW` vs `CW`) & zero *clipping*.
  - Langkah 2b: **`1080×1920`**, `30fps`, `4.0s`, `--concurrency=1`.
- **Variabel Diukur:** Akurasi fisika antar-frame, kualitas *shading*/material di ANGLE WebGL, RAM puncak proses Chromium+WebGL, dan waktu render per frame.

### Stage R3 — Camera, Object Motion, Continuity & Reusability (`SC01` → `SC03` → `SC04` Reference)
- **Tujuan:** Menguji transisi kamera, kontinuitas posisi/warna antar-shot, serta kemudahan revisi komponen.
- **Target Prototype:**
  - Rangkai 3 shot pendek (`1080×1920`, `30fps`, total `6.0s` / `180 frames`): Transisi *top-down arc* (2D) → *cutaway* 3D (`<ThreeCanvas>`) → *Dual-Zone Portal* (Upper 3D Macro + Lower 2D Road/Tires).
  - Uji **Revision Test:** Ubah 1 parameter terpusat (misalnya kecepatan putar atau token warna *Cyan*→*Amber* atau durasi segmen) dan ukur waktu/kemudahan re-render.
- **Variabel Diukur:** Konsistensi arah gerak `+Y` & posisi kiri/kanan antar-cut, zero flicker saat transisi portal, serta jumlah file yang perlu disentuh saat revisi.

### Stage R4 — Multi-Track Audio (VO + BGM + SFX), Captions & Frame-Accurate Sync
- **Tujuan:** Menguji integrasi audio berlapis dan ketepatan sinkronisasi frame (`@remotion/captions`, `@remotion/media-utils`, `<Audio>`).
- **Target Prototype:**
  - Buat **aset audio uji lokal `$0`** memakai `ffmpeg` (1 track VO sintetis/speech-cadence tone dengan *marker* amplitudo jelas di detik ke-`1.0s`, `3.0s`, `5.0s`, 1 track BGM rendah `-24 dB`, dan 2 stem SFX *click/ping*).
  - Render **`1080×1920`**, `30fps`, `6.0s` dengan caption track aktif di zona aman bawah (`y: 75%–90%`).
- **Variabel Diukur:** Presisi frame antara trigger visual (misalnya flash badge/gear highlight) dan puncak *waveform* SFX/VO (`toleransi ≤ ±1 frame`), tidak ada *audio clipping* atau *desync* di `ffprobe`/MP4.

### Stage R5 — 1080×1920 Combined Stress Slice & Remotion Studio Interactive Scrubbing
- **Tujuan:** Menguji beban gabungan (2D + 3D + Audio + Captions) pada durasi menengah (`10–12s` / `300–360 frames`, `~20%` durasi pilot) untuk memproyeksikan kelayakan render `60s+` di workstation 16 GB.
- **Target Prototype:**
  - Render gabungan **`1080×1920`**, `30fps`, `10.0s` (`300 frames`), `--concurrency=1` (+ opsional uji mikro `60fps` `3.0s` bila RAM Stage R2/R5 aman).
  - Uji **Interactive Browser Scrubbing:** Jalankan `npx remotion studio` di desktop lokal dan minta verifikasi scrubbing timeline pada komposisi 3D + Audio.
- **Variabel Diukur:** RAM bebas minimum selama render (`harus tetap ≥ 1.0 GB` atau bebas OOM/swap crash), laju render (`detik render / detik video`), serta kelancaran scrubbing di Studio.

---

## 3. Acceptance Criteria (Pass / Fail Gates)

1. **2D & 2.5D Clarity:** Seluruh elemen SVG/CSS di `1080×1920` tajam tanpa blur/aliasing, dan tetap di dalam *safe zone* Shorts.
2. **Three.js Physics & Determinism:** Rotasi *dual-axis* gear prosedural konsisten, deterministik di setiap frame (`render frame N` identik saat di-scrub maupun di-render headless), tanpa kanvas kosong/hitam.
3. **Continuity & Reusability:** Perpindahan antar-shot mulus tanpa lompatan sumbu kiri/kanan; perubahan parameter durasi/warna dapat dilakukan dari config/props terpusat tanpa menulis ulang logika shot.
4. **AV Sync & Audio Mix:** Multi-track VO + BGM + SFX tercampur bersih di MP4 (`aac`, terverifikasi `ffprobe`), caption tidak menimpa visual inti, dan event visual selaras dengan *audio cue* dalam batas **`±1 frame`**.
5. **16 GB RAM Stability:** Seluruh render `1080×1920` (`--concurrency=1`) selesai dengan `exit code 0` tanpa OOM crash, dengan pencatatan eksplisit sisa RAM terendah dan proyeksi waktu render untuk video `60s`.
6. **Technical Honesty:** Keterbatasan geometri prosedural Three.js (jika ada) dan ketergantungan aset eksternal untuk proyek nyata didokumentasikan jujur.

---

## 4. Resource Estimation (Workstation 16 GB)

- **RAM:** Baseline terpakai `86%–92%` (`~1.8–2.2 GB` bebas). Wajib menutup aplikasi berat yang tidak perlu sebelum Stage R2/R5, dan wajib mengunci `--concurrency=1` (maksimal 1 tab headless Chromium).
- **Disk:** Output uji bertahap (`4s–10s` MP4 + still frames + audio uji) diperkirakan hanya **`< 50 MB`** total di `remotion/out/readiness/` (nol bloat permanen).
- **Waktu Eksekusi:**
  - Stage R1 (`4s` 2D): estimasi `~10–25 detik` render.
  - Stage R2 (`4s` 3D `1080×1920`): estimasi `~30–90 detik` render (bergantung beban WebGL ANGLE).
  - Stage R3–R5 (`6s–10s`): estimasi `~1–3 menit` per tahap.
  - Total waktu aktif seluruh 5 tahap (jika berjalan lancar): ~`15–25 menit` termasuk inspeksi piksel & metrik RAM.
- **Biaya:** **`$0.00`** (menggunakan paket terpasang & `ffmpeg` lokal).

---

## 5. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **OOM / RAM Habis di `1080×1920` WebGL** | Render gagal atau sistem melambat ekstrem | Selalu mulai dari `540×960`, pakai `--concurrency=1`, tutup app background agar free RAM ≥ `3 GB` sebelum R2/R5, dan batasi segmen uji `≤ 10s`. |
| **Keterbatasan Geometri Gear Prosedural Three.js** | Gigi bevel 3D kompleks sulit dimodelkan rapi hanya dengan kode TS | Gunakan geometri *bevel-standin* parametrik yang jujur secara kinematik untuk Readiness Test; jika butuh gigi bevel presisi di produksi nyata, catat sebagai batas teknis (opsi aset GLTF/CAD atau 2.5D fallback) tanpa memaksakan Blender sekarang. |
| **WebGL Render Nondeterministik** | Frame melompat saat scrubbing vs render | Larang `useFrame()` R3F dan CSS transitions; seluruh rotasi & kamera wajib diturunkan murni dari `useCurrentFrame()` + `interpolate()`. |
| **Loopback Sandbox Menghambat Studio Preview** | Brian tidak bisa menekan tombol UI browser di dalam sandbox | Jalankan server/preview atau minta EP melakukan scrubbing singkat di browser desktop (`localhost`) untuk verifikasi akhir Stage R5. |

---

## 6. Rekomendasi Urutan Pengujian

1. **R1 (2D/2.5D)** → Verifikasi layout `1080×1920` dan komponen SVG terlebih dahulu (risiko RAM terendah).
2. **R2 (Three.js 3D)** → Uji kinematik *dual-axis* & ukur lonjakan RAM ANGLE WebGL sedini mungkin.
3. **R3 (Continuity & Revision)** → Gabungkan R1 + R2 ke multi-shot & uji kemudahan revisi.
4. **R4 (Audio + Captions + Sync)** → Uji presisi frame AV sync dengan stem audio lokal.
5. **R5 (1080×1920 Stress Slice + Studio Scrubbing)** → Validasi gabungan akhir & proyeksi kapasitas workstation 16 GB.

---

## 7. Execution Log — Stage R1a (`ReadinessR1-540`)

- **Date:** `2026-12-03` (`12:04–12:09+07:00`)
- **Status:** **PASS**
- **Execution Mode:** `BypassSandbox: true` (explicitly approved by Executive Producer for Stage R1a only; pre-run free RAM was `4.08 GB` out of `15.71 GB`).
- **Bug Fixed During Execution:** Remotion rejected underscore in composition ID (`ReadinessR1_540`); updated `remotion/src/Root.tsx` to `ReadinessR1-540` and `ReadinessR1-1080`.
- **Render & Still Outputs:**
  - `remotion/out/readiness/r1-2d-540x960.mp4`: `260,575 bytes` (`R1A_RENDER_SEC=17.47s` total render+bundle, `--concurrency=1`)
  - `remotion/out/readiness/r1-2d-540x960-frame95.png`: `297,560 bytes`
- **`ffprobe` Verification:** `codec_name=h264`, `width=540`, `height=960`, `r_frame_rate=30/1`, `nb_frames=120`, `duration=4.000000`, `bit_rate=515556`.
- **Visual Inspection (`read_file` on `frame95.png`):** Crisp dark slate background, dashed `ShortsSafeZoneGuide` (`y: 14%–75%`, `x: 6%–86%`) containing all graphics cleanly, distinct `INNER WHEEL` vs `OUTER WHEEL` spoke angles, aligned radial sweep arm + ghosted car + concentric arcs, and legible badges (`SAME TIME`, `WIDER OUTER ARC`, `INNER ARC`). *Minor polish note:* `WIDER OUTER ARC` and `INNER ARC` badges slightly cross over their arc lines; reposition slightly if refined later.
- **Next Gate:** Stopped after Stage R1a per EP instruction; awaiting EP approval to proceed to **Stage R1b (`ReadinessR1-1080`, `1080×1920`)**.
