# Draft Blueprint 3 Lensa + Tangga Otonomi + Roadmap Rollout 15 → 80

Status: **draft**. Dasar: `docs/blueprint-software-factory.md` (8 tahap, Hari 2) + angka Hari 3.

## 1. Tangga otonomi (per tahap, bukan per orang)
| Tingkat | Arti |
|---|---|
| 0 | Manusia penuh |
| 1 | Agent menyarankan, manusia mengerjakan |
| 2 | Agent mengerjakan, gerbang manusia wajib |
| 3 | Gerbang hanya untuk risiko tinggi atau sampling |
| 4 | Otomatis dengan guardrail |

**Naik** = ada bukti dari lensa 📊 (mis. N PR berturut-turut tanpa rework, biaya di bawah ambang). **Turun otomatis** bila rework/biaya melewati ambang.

## 2. Blueprint 3 lensa (isi tiap sel dari angka/pengalaman latihan)
| Tahap | 💰 Biaya (model, token) | 🛡️ Risiko + gerbang ✋ | 📊 Bukti untuk naik | Tingkat sekarang (latihan) | Target 3 bulan | Syarat naik |
|---|---|---|---|---|---|---|
| ① Intake | ~0 (kode/Slack/Sentry) | data sensitif di laporan (nama petani tidak disaring) | % laporan lengkap & 0 PII | 0 (manusia/form bebas) | 1 (kode bot menyamarkan PII + cek kelengkapan) | ≥ 80% laporan lengkap + 0 PII di 20 tiket sampel |
| ② Triage | `deepseek-v4.1-flash-1017`: ~1.170 masuk, ~452 keluar (74% berpikir) | salah klasifikasi, prioritas berubah antar-run, prompt injection (uji PPK-10) | akurasi label vs koreksi manusia | 2 (bot usulkan, cek sampel/aturan) | 3 (gerbang hanya risiko tinggi) | ≥ 90% jenis/area benar pada 20 tiket + uji 14 pesan `uji-model-triage.sh` lolos |
| ③ Spec | kredit IDE (Hari 1) / bagian dari triage Sentry | kriteria tiket menebak (contoh "4xx" tanpa kode status pasti) | % tiket siap-agent tanpa dilengkapi manusia | 1 (manusia wajib cek kriteria tiket Sentry) | 2 (agent usulkan spec, manusia setujui) | ≥ 9 dari 10 tiket Sentry kriterianya tidak perlu diubah manusia |
| ④ Implement | `deepseek-v4.1-flash-1017`: $0.0038/run (18.315 masuk + 103.552 cache + 1.237 keluar, 8% berpikir); Cost/merged PR $0.0056 (n=1) | scope creep, salah tiket, hasil non-deterministik · guardrail: validasi tiket (`agent.yml:63`), langkah tolak, timeout 20m | accept rate 100% (5/5), rework 0% (0/5), median PR 4 mnt (`dashboard-v1.md`, n kecil) | 2 (agent kerja di branch draft PR, manusia review wajib) | 2 (tetap 2 untuk mayoritas tugas; 3 hanya untuk perubahan kecil teruji) | accept rate ≥ 80% dan 0 pelanggaran guardrail di ≥ 10 PR berturut-turut |
| ⑤ Verify | `deepseek-v4.1-flash-1017`: ~2.438 masuk, ~1.775 keluar (78% berpikir, PR #10) | positif palsu, saran diabaikan (PR #10 tetap merge meski AI review temukan panic) | temuan benar vs positif palsu | 2 (CI otomatis + AI review saran) | 3 (temuan berat memblokir merge kecuali di-override) | 0 temuan berat terlewat di 10 PR + positif palsu < 20% |
| ⑥ Review ✋ | waktu manusia (potongan terbesar lead time) | gerbang wajib (G2), tanpa branch protection (audit #18 ❌) | waktu review, rework | 1 (manusia review penuh dengan checklist) | 2 (AI review meringkas diff + cek checklist, manusia putuskan) | median waktu review < 4 jam & rework rate < 15% |
| ⑦ Merge & deploy ✋ | ~0 | persetujuan produksi (G3) belum dipasang di latihan | change failure rate (DORA) | 0 (manual, tanpa deploy pipeline) | 1 (pipeline deploy otomatis ke staging, produksi tetap approval G3) | environment protection aktif + release tagging (`SENTRY_RELEASE`) jalan |
| ⑧ Monitor | ~0 (Sentry + polling 60s) | auto-fix salah sasaran · diturunkan ke tangga 2 (`SENTRY_BUTUH_MANUSIA=true`, `BATAS_DISPATCH_PER_JAM=1`) | `GO-4` (`PPK-17`): lead time tiket 5 mnt 2 dtk, MTTR 5 mnt 23 dtk | 2 (bot lengkapi tiket, manusia pasang `siap-agent`) | 3 (otomatis untuk pola error berulang berisiko rendah) | ≥ 9 dari 10 tiket Sentry terakhir tidak perlu ubah kriteria & PR agent merged tanpa revisi |

## 3. Maturity ladder squad
| Level | Nama | Ciri | Bukti naik level |
|---|---|---|---|
| 1 | Co-pilot | AI di IDE, manusia memandu tiap langkah | — |
| 2 | Agent per tiket | AGENTS.md + spec, agent sampai PR, review checklist | ≥ 10 PR agent merged, accept rate ≥ 75% |
| 3 | Pipeline | triage + agent di CI + gerbang otomatis | berjalan ≥ 2 minggu, cost per merged PR terukur |
| 4 | Terkelola | routing model, budget per squad, dashboard rutin | laporan bulanan biaya + metrik |

## 4. Komponen rollout
- **Champion:** 1 orang per squad (peserta pelatihan) memegang keputusan naik tangga di squadnya.
- **Golden path:** repo template (AGENTS.md, steering, DoD, checklist, CI, `agent.yml`, `hari3/`) = syarat masuk level 2.
- **Enablement kit:** panduan ini, rekaman demo, contoh tiket, FAQ.
- **Multi project (pekerjaan platform):** workflow reusable · bot triage di server · GitHub App untuk bot · gateway model kantor.

## 5. Gelombang (isi)
| Gelombang | Squad | Mulai | Level target | Tahap yang dinaikkan | Ukuran berhasil | Champion |
|---|---|---|---|---|---|---|
| 1 | squad pilot (tim inti Pupuk Factory, ~5-10 dev) | Bulan 1 (Hari 1-30) | 3 | ③, ④, ⑤ (dengan gerbang ✋ tahap ⑧) | ≥ 10 PR agent merged, accept rate ≥ 75%, cost/PR & dashboard v2 terukur | `windiarta` |
| 2 | 2-3 squad layanan inti (~20-30 dev) | Bulan 2 (Hari 31-60) | 2 | ②, ③, ④ (via golden path + gateway) | semua repo punya `AGENTS.md` + checklist, 0 insiden secret/guardrail | champion tiap squad (ditunjuk akhir bln 1) |
| 3 | sisa squad menuju 80 developer | Bulan 3 (Hari 61-90) | 2 → 3 | ①-⑥ terstandar lewat reusable workflow | laporan bulanan biaya & metrik DORA aktif di seluruh squad | tim platform + champion squad |
