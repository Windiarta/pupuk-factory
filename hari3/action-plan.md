# Draft Action Plan Pasca Pelatihan (30/60/90 hari)

Status: **draft**. Dijalankan tim sendiri. Tiap aksi punya pemilik + ukuran selesai yang bisa dicek.

| # | Hari | Aksi | Tahap / lensa | Pemilik | Target tanggal | Ukuran selesai |
|---|---|---|---|---|---|---|
| 1 | 30 | `AGENTS.md` + steering + `docs/checklist-review.md` (golden path) di repo pilot | ③ ⑥ | `windiarta` (champion pilot) | 2027-01-08 | file golden path di-merge ke `main` + branch protection aktif |
| 2 | 30 | 10 tiket pertama dikerjakan agent + review checklist + lengkapi bukti guardrail | ④ ⑥ · 📊 | `windiarta` + reviewer squad | 2027-01-08 | 10 PR merged, accept/rework rate & temuan AI review tercatat |
| 3 | 30 | Inventaris secret + izin minimum + rotasi/kedaluwarsa + pisahkan `AI_REVIEW_API_KEY` | 🛡️ | `windiarta` + tim security/platform | 2027-01-08 | `inventaris-secret.md` tanpa ❌ + key `LINEAR_AGENT_CI_KEY` kosong → fail-closed di `agent.yml` |
| 4 | 60 | Agent di CI untuk `siap-agent` (+ validasi tiket, `BATAS_DISPATCH_PER_JAM`, bot triage di server, GitHub App) | ④ · 🛡️ | tim platform + champion | 2027-02-07 | bot berjalan di server (bukan laptop), ≥ 1 PR otomatis/minggu, audit `cek-guardrail.sh` 0 ❌ |
| 5 | 60 | Model per tugas lewat gateway kantor + uji model ringan triage (`uji-model-triage.sh`) + budget/rate limit | 💰 | tim platform + `windiarta` | 2027-02-07 | matriks routing v2 terisi, model triage hemat terbukti ≥ 90% akurat, alert budget aktif |
| 6 | 60 | `metrik.mjs` + `hitung-biaya.mjs` + catatan rilis/Sentry tiap minggu | 📊 | pemilik pipeline | 2027-02-07 | dashboard v2 rutin mingguan dengan metrik DORA lengkap |
| 7 | 90 | Tinjau tangga otonomi: evaluasi apakah tahap ⑧ (`SENTRY_BUTUH_MANUSIA`) atau ④ boleh naik/turun | semua | champion | 2027-03-09 | keputusan tertulis + bukti angka ≥ 10 tiket terakhir |
| 8 | 90 | Gelombang 2 squad (2-3 squad) mulai memakai golden path & reusable workflow | rollout | champion gelombang 2 + platform | 2027-03-09 | seluruh squad gelombang 2 berada di level 2 |
