# Draft Inventaris Secret

Status: **draft**. Diisi dari `~/catatan_peserta/catatan-akun.md` **tanpa nilai** (nama + izin + pemilik saja).
⚠️ Sebelum commit: `grep -rnE 'github_pat_[A-Za-z0-9]{10}|ghp_[A-Za-z0-9]{20}|sk[-_][A-Za-z0-9]{20}|lin_api_[A-Za-z0-9]{10}|xox[abp]-[0-9]|xapp-[0-9]|dapi[0-9a-f]{20}' hari3/ || echo "✓ bersih"`

| # | Nama | Disimpan di | Dipakai oleh | Izin (cakupan) | Pemilik | Kedaluwarsa | Cara cabut |
|---|---|---|---|---|---|---|---|
| 1 | `AGENT_BOT_TOKEN` | GitHub secret | `agent.yml` (push + PR) | repo `Windiarta/pupuk-factory` saja: Contents RW, Pull requests RW, Metadata R | `windiarta` | 30 hari (cek di GitHub Fine-grained tokens) | GitHub → Settings → Developer settings → Fine-grained tokens → Revoke |
| 2 | `MODEL_API_KEY` | GitHub secret | agent (+ AI review karena `AI_REVIEW_API_KEY` belum dipasang) | key penyedia model (`api.pupuk.ai`) | `windiarta` | belum tercatat (cek di dashboard penyedia/PINTER) → **temuan** | dashboard penyedia model → cabut/rotasi key |
| 2b | `AI_REVIEW_API_KEY` (opsional, Hari 3) | GitHub secret *(belum dipasang)* | AI review (key terpisah per tugas) | saat ini berbagi `MODEL_API_KEY` | `windiarta` | — | dashboard penyedia model |
| 3 | `LINEAR_AGENT_CI_KEY` | GitHub secret | `agent.yml` (kabar gagal, validasi tiket) | Read + Create comments · team Pupuk Factory saja | `windiarta` | tidak ada (Linear tanpa kedaluwarsa) → **temuan** | Linear → Settings → Security & access → Revoke |
| 4 | `GITHUB_DISPATCH_TOKEN` | `triage/.env` (laptop) | bot → picu agent | repo `Windiarta/pupuk-factory` saja: Contents RW | `windiarta` | 30 hari (cek di GitHub Fine-grained tokens) | GitHub → Settings → Developer settings → Fine-grained tokens → Revoke |
| 5 | `LINEAR_API_KEY` | `triage/.env` (laptop) | bot → buat/lengkapi tiket | Read + Create and update issues + Create comments · team Pupuk Factory | `windiarta` | tidak ada → **temuan** | Linear → Settings → Security & access → Revoke |
| 6 | `MODEL_API_KEY` (triage) | `triage/.env` (laptop) | bot → klasifikasi | key penyedia model (`api.pupuk.ai`) | `windiarta` | belum tercatat → **temuan** | dashboard penyedia model |
| 7 | `SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN` | `triage/.env` (laptop) | bot Slack | bot: `channels:history`, `chat:write` · app: `connections:write` | `windiarta` | tidak ada (Slack) → **temuan** | api.slack.com/apps → app `triage-pupuk` → Revoke / hapus app |
| 8 | `SENTRY_TOKEN` | `triage/.env` (laptop) | bot → baca stack trace | `event:read` saja (terbukti API `/projects/` ditolak 403) | `windiarta` | tidak ada → **temuan** | Sentry → Settings → Account → API → Personal Tokens → Remove |
| 9 | DSN Sentry | shell (tidak disimpan) | api-go | kirim error saja | `windiarta` | — | Sentry → Settings → Projects → Client Keys → revoke/rotate |
| 10 | Integrasi pihak ketiga (Linear Code, Sentry ↔ Linear/Slack, Slack app) | akun SaaS | sinkron status, tiket, kartu | izin diminta vs dibutuhkan: perlu cek berkala di halaman Integrations | `windiarta` | tidak ada | halaman Integrations tiap layanan → Uninstall |

## Temuan (isi)
- **Token yang izinnya lebih luas dari kebutuhan / berbagi key:** `AI_REVIEW_API_KEY` belum dipasang sehingga AI review masih berbagi `MODEL_API_KEY` dengan agent; bila salah satu bocor atau melebihi kuota, keduanya terdampak.
- **Token tanpa tanggal kedaluwarsa:** key Linear (`LINEAR_API_KEY`, `LINEAR_AGENT_CI_KEY`), token Slack (`SLACK_BOT_TOKEN`, `SLACK_APP_TOKEN`), dan `SENTRY_TOKEN` tidak memiliki tanggal kedaluwarsa otomatis → perlu jadwal rotasi berkala (mis. tiap 90 hari) dan daftar centang pencabutan pasca-pelatihan.
- **Secret yang hanya ada di laptop satu orang:** 6 secret di `triage/.env` hanya berada di laptop lokal → bila laptop hilang/rusak atau pemilik cuti, bot berhenti atau berisiko bocor. Untuk produksi, bot harus dipindah ke server/container dengan secret manager.
- **Contoh nyata latihan:** `SENTRY_TOKEN` berhasil dibuktikan berizin minimum (`event:read` saja, endpoint proyek ditolak); token GitHub fine-grained membatasi akses ke 1 repo saja (`Windiarta/pupuk-factory`).
