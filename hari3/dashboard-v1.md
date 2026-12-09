# Dashboard metrik v1 (draft)

Dibuat 2026-12-09 dari `hari3/pr.json` (12 PR). Ulangi: `node hari3/metrik.mjs hari3/pr.json > hari3/dashboard-v1.md`.

> **⚠️ n kecil:** angka ini menunjukkan **cara mengukur**, belum membuktikan 2–3x. Lead time ikut menghitung jam tunggu manusia (istirahat, malam).

| Metrik | agent CI | tiket lain (manusia / IDE / kunci) |
|---|---|---|
| Jumlah PR | 5 | 0 |
| Merged / ditutup / terbuka | 5 / 0 / 0 | 0 / 0 / 0 |
| Accept rate (merged ÷ selesai) | 100% (5/5) | - |
| Rework rate (commit setelah review manusia) | 0% (0/5) | - |
| Median lead time PR (dibuka → merge) | 4 mnt | - |
| Cost per merged PR (agent + AI review + triage) | $0.0056 (n=1) | tidak terukur (kredit IDE) |

PR tidak dihitung di tabel: **uji** 2 · **infra** 5 (patch, konfigurasi, dokumen).

## Biaya per komponen

| Komponen | Run | Token masuk | Cache baca | Token keluar (berpikir) | Biaya USD |
|---|---|---|---|---|---|
| ai-review | 8 | 54792 | 0 | 32137 (87%) | 0.0275 |
| agent | 1 | 18315 | 103552 | 1237 (8%) | 0.0038 |
| triage | 4 | 3732 | 1152 | 2113 (75%) | 0.0018 |

## DORA (belum bisa dihitung di latihan)

| Metrik | Data yang dibutuhkan | Sumber di Pupuk |
|---|---|---|
| Frekuensi deploy | catatan deploy per hari/minggu | pipeline deploy |
| Lead time perubahan | commit → berjalan di produksi | git + deploy |
| Change failure rate | deploy yang memicu error/rollback | deploy + Sentry |
| Waktu pemulihan (MTTR) | error pertama → Resolved | Sentry (contoh manual di bawah) |

## Catatan manual (isi sendiri)

- Lead time tiket (Linear: dibuat → Done) untuk 2 tiket: `PPK-17` (Hari 3, dengan gerbang ✋) `02:57:06Z → 03:02:08Z` = **5 mnt 2 dtk** · `PPK-16` (Hari 2, tanpa gerbang) `07:15:22Z → 07:23:30Z` = **8 mnt 8 dtk** *(catatan: pada latihan kedua tiket diproses langsung tanpa antrean manusia)*.
- MTTR 1 issue Sentry (First seen → Resolved): `GO-4` (`PPK-17`) `02:56:45Z → 03:02:08Z` = **5 mnt 23 dtk** · gerbang manusia `~1 mnt 19 dtk` · agent `2 mnt 24 dtk` · review+merge `56 dtk` · lain-lain (deteksi Sentry + polling bot) `~44 dtk`.
- Membaca angka (2–3 kalimat per butir):
  - **Agent CI vs tiket lain:** seluruh 5 PR tiket di repo latihan dikerjakan oleh `agent CI` dengan median lead time PR **4 menit** (accept rate 100%, 5/5), sedangkan kelompok *tiket lain* kosong (`0`) karena tiket Hari 1 sudah di-merge sebelum fitur/PR tercatat sebagai branch tiket di sini; nilai 4 menit di kelas tidak mencakup waktu tunggu manusia (istirahat/malam) dan n masih kecil.
  - **Rework:** `rework rate = 0% (0/5)` karena semua PR agent langsung memenuhi kriteria tanpa commit tambahan setelah review manusia — terbantu oleh gerbang manusia ✋ pada `PPK-17` yang meluruskan kriteria ("4xx" → `404` + `200`).
  - **Gerbang ✋ H3-0.3 & DORA:** gerbang ✋ hanya menambah **~1 mnt 19 dtk** namun mencegah agent menebak status error (`400`/`204` vs `404`). Tiga dari 4 metrik DORA belum bisa dihitung karena latihan berhenti di merge tanpa deploy produksi; di kantor, perlu catatan deploy otomatis + `SENTRY_RELEASE` + penggabungan PR + Sentry mingguan oleh pemilik pipeline.
  - **Hari 1 vs pipeline Hari 2–3:** keuntungan terpenting pipeline CI adalah **biaya per tiket terukur** (`$0.0056/merged PR`, bukan kredit IDE) dan **aturan dipaksakan secara teknis** (tolak file aturan & validasi tiket Done `PPK-1` sebelum model berjalan); namun **IDE tetap lebih cocok** untuk eksplorasi desain, pemecahan masalah kompleks, dan tiket yang belum jelas.

