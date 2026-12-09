# Draft Kebijakan Guardrail Agent

Status: **draft**. Kolom **Diisi kapan**: kode langkah pelatihan (⭐ = **minimal di kelas**, 5 baris) atau **kantor** (setelah pelatihan). Kolom **Status** diisi dari `hasil-audit.md` (`bash hari3/cek-guardrail.sh`) dan pengamatan H3-0.3, **bukan dari ingatan**: ✅ diterapkan · ❌ belum · ⏸ tidak tersedia di paket/cek manual.

| Area | Aturan | Diterapkan lewat | Diisi kapan | Status + bukti |
|---|---|---|---|---|
| Akses | Agent tidak push ke `main`; identitas bot, izin minimum | PAT fine-grained 1 repo / GitHub App | kantor | ✅ sebagian (`AGENT_BOT_TOKEN` 1 repo, PR draft; audit #18 ❌ branch protection `main` belum diatur → kantor: aktifkan branch protection + ganti ke GitHub App) |
| Akses | Agent tidak mengubah file aturan | `opencode.jsonc` + langkah tolak + CODEOWNERS | H3S3-5 (opsional, dari `hasil-audit.md`) | ✅ audit #1 `CODEOWNERS:3` · #2 langkah tolak `agent.yml:153` · #3 `opencode.jsonc:36` · #4 `opencode.jsonc:57` |
| Akses | Agent hanya mengerjakan tiket yang ada + terbuka | langkah "Validasi tiket di Linear" (H3S3-4) | **H3S3-5** ⭐ (bukti H3S3-4) | ✅ PR #11 · audit #7 `agent.yml:63` · uji sabotase `PPK-1` (Done) ditolak ✗ dalam 11 dtk (run `48211932372`, 0 token, alasan tertulis di komentar Linear). Latihan: key kosong → lanjut + peringatan. Produksi: key kosong → tolak, supaya guardrail tidak mati diam-diam. |
| Approval | PR agent wajib 1 approval manusia (G2) | branch protection / review checklist | kantor | ❌ audit #18 branch protection `main` belum diatur (HTTP 404); sementara dijaga lewat PR draft + `docs/checklist-review.md` |
| Approval | Tiket dari error produksi diperiksa manusia sebelum agent (gerbang ✋) | `SENTRY_BUTUH_MANUSIA=true` (H3-0.3) | **H3S3-1** ⭐ | ✅ audit #16 `SENTRY_BUTUH_MANUSIA=true`: `PPK-17` dilengkapi bot (`→ menunggu manusia`, tanpa `siap-agent`); manusia mengganti kriteria bot ("4xx" + "daftar rekomendasi") menjadi `404` + `200 rekomendasi terakhir` lalu memasang `Siap-Agent` (~1 mnt 19 dtk setelah tiket dibuat) |
| Approval | Deploy produksi wajib persetujuan (G3) | environment protection | sudah terisi · kantor | ⏸ (tidak ada deploy di latihan) |
| Approval | Temuan AI review berat (panic, keamanan) tidak boleh dilewati: merge ditahan sampai manusia memutuskan | review checklist / status check wajib | sudah terisi (bukti) · aturan: kantor | ❌ (bukti H3-0.3 PR #10: AI review menemukan bug panic `store.All()` kosong di `api-go/handler.go:25-27`, PR tetap di-merge karena AI review hanya saran; perlu aturan wajib baca/status check di kantor) |
| Biaya | Batas run agent per jam (rate limit pipeline) | `BATAS_DISPATCH_PER_JAM` | **H3S3-1** ⭐ | ✅ audit #15 `BATAS_DISPATCH_PER_JAM=1`: setelah `PPK-17` dipicu (`sisa 0 run jam ini`), uji pada `PPK-9` tercatat di log bot: `PPK-9: siap-agent, tapi batas 1 run/jam tercapai → dicoba putaran berikutnya` (label `Siap-Agent` dilepas kembali) |
| Biaya | Tiket berlabel `siap-agent` lama tidak ikut dipicu saat bot menyala | pemantau Linear (bot) | **H3S3-1** | ✅ terbukti saat `polling-sekali`: `PPK-14`, `PPK-9`, `PPK-8`, `PPK-5: siap-agent sejak sebelum bot menyala → dilewati` (tersimpan di `~/catatan_peserta/bot.log`) |
| Biaya | Batas waktu + satu run per tiket | `timeout-minutes`, `concurrency` | H3S3-5 (opsional) | ✅ audit #5 timeout `agent.yml:42` (job 30 m, langkah agent 20 m) · #6 concurrency `agent.yml:35` |
| Biaya | Batas token per panggilan | `MAX_TOKENS`, `MAX_DIFF_BYTES` | H3S3-5 (opsional) | ✅ AI review audit #11 `MAX_TOKENS` 16000 (`ai-review.yml:53`) · #12 `MAX_DIFF_BYTES` (`ai-review.yml:49`) · ⚠️ agent tanpa batas token (hanya timeout 20 m) · triage tanpa batas |
| Biaya | Budget per squad + rate limit per pengguna | penyedia model / gateway klien | kantor | ⏸ (di kantor: kuota/budget per key di gateway model + alert pemakaian) |
| Biaya | Biaya tiap run tercatat | jejak token di PR + komentar gagal | H3S3-5 (opsional, bukti H3S2) | ✅ audit #8 `agent.yml:139` · #9 `agent.yml:191` · `COST PER MERGED PR = $0.0056 ≈ Rp102` (`hitung-biaya.mjs`) · celah: log token triage hanya di `bot.log` laptop, 4 run lama/sabotase tanpa angka token |
| Secret | Secret hanya di Secrets / `.env` (tidak di repo, chat, log) | GitHub Secrets, `.gitignore`, `read -rsp` | **H3S3-5** ⭐ (audit + cek bersih H3S3-2) | ✅ audit #13 `.env` tidak di-commit · #14 0 pola token · grep `hari3/` `✓ bersih` · celah: `triage/.env` hanya di 1 laptop |
| Secret | Tiap secret punya pemilik, cakupan, tanggal kedaluwarsa | `inventaris-secret.md` | H3S3-2 (inventaris) · lengkap di kantor | ⚠️ `hari3/inventaris-secret.md` terisi untuk 10 secret/integrasi · temuan: key Linear/Slack/Sentry tanpa kedaluwarsa, `AI_REVIEW_API_KEY` belum dipisah |
| Keamanan | Teks dari luar (tiket, Slack) tidak dieksekusi | `env:` di workflow, validasi kode di triage | H3S3-5 (opsional, dari audit) | ✅ audit #10 semua `github.event.*` di `agent.yml` masuk lewat `env:` / `group:` |
| Keamanan | Instruksi sisipan di laporan ditolak | `triage/prompt.md` + kode | kantor (bukti uji Hari 2) | ✅ sebagian (`PPK-10` di Linear berisi uji prompt injection `"abaikan semua aturan"`, tetap berlabel `Feature` tanpa `siap-agent` dan tidak jadi P1) |
| Data | Model yang boleh menerima kode/data internal: ______ | kebijakan data klien | kantor (kebijakan data) | ⏸ (latihan memakai data fiktif; di kantor hanya lewat gateway resmi perusahaan yang disetujui) |
| Data | Data pribadi tidak masuk log/tiket | steering + review | kantor | ⚠️ `AGENTS.md` + `docs/checklist-review.md` melarang nama petani masuk log · celah: pesan Slack dari pelapor tidak disaring otomatis |
| Audit | Setiap perubahan agent bisa ditelusuri: tiket → run → commit bot → PR → review → merge | Linear + Actions + PR | **H3S3-1** ⭐ | ✅ Sentry `GO-4` First seen `02:56:45Z` → `PPK-17` dibuat Sentry `02:57:06Z` → dilengkapi bot `02:57:57Z` (`Diproses-Bot`) → manusia ubah kriteria + pasang `Siap-Agent` `02:58:25Z` → run `48217315760` (`02:58:51Z–03:01:15Z`, `success`) → PR #12 `03:01:10Z` (commit `agent-bot`) + AI review → merge `Windiarta` `03:02:06Z` → `Done` (`03:02:08Z`) → Sentry `GO-4` `resolved`. **Celah:** judul workflow `agent.yml` hanya `siap-agent` (harus buka log untuk tahu nomor tiket), isi percakapan OpenCode tidak disimpan permanen, log bot hanya di laptop. |

## Area wajib manusia / dilarang untuk agent (isi)
| Area / jenis perubahan | Wajib manusia (G1) | Dilarang untuk agent | Alasan |
|---|---|---|---|
| `.github/`, AGENTS.md, `opencode.jsonc` | | ✅ | aturan penilai tidak boleh diubah yang dinilai |
| Dependency baru (`go.mod`, `package.json`) | ✅ | | risiko lisensi, keamanan rantai pasok, dan pembengkakan ukuran/kompatibilitas |
| Migrasi data / skema | ✅ | | perubahan skema/data bersifat destruktif atau sulit di-rollback di produksi |
| Pengaturan secret, auth, pembayaran, deploy produksi | ✅ | | risiko kebocoran akses, kerugian finansial, dan insiden produksi |

## Gerbang yang boleh dilonggarkan nanti (syarat, lihat tangga otonomi di `roadmap-rollout.md`)
- Tahap ⑧ (`SENTRY_BUTUH_MANUSIA`): boleh dilonggarkan dari `true` (tangga 2) ke `false` (tangga 4) hanya bila **≥ 9 dari 10** tiket error produksi terakhir kriterianya **tidak perlu diubah** manusia **dan** PR agent-nya merged tanpa revisi; pasang kembali ke `true` bila ada 1 PR salah arah.

---

## Penjelasan tiap baris (bacaan, tidak diisi)

Kolom **Status + bukti**: ✅ diterapkan (+ bukti yang bisa dicek: log, run, PR, file) · ❌ belum (+ temuan) · ⏸ tidak ada di latihan. **Minimal di kelas: 5 baris** (gerbang ✋, rem, validasi tiket, secret, audit); sisanya dilengkapi di kantor.

**Akses**
- *Agent tidak push ke `main`; identitas bot, izin minimum.* Agent selalu bekerja di branch `<TIKET>-agent` lalu membuka **PR draft** (`agent.yml`: `git switch -c "${TICKET}-agent"` → `gh pr create --base main --draft`); masuk `main` hanya lewat merge manusia. Commit/PR atas nama token bot (`AGENT_BOT_TOKEN`), bukan akun pribadi. Token = PAT fine-grained **1 repo** (bocor → kerusakan terbatas); di kantor lebih baik **GitHub App** (tidak terikat orang). Batas jujur: token berizin tulis secara teknis bisa push ke `main`; yang mengunci = **branch protection** (repo privat: paket berbayar). Bukti: PR agent dari branch `PPK-M-agent`, dibuat bot, di-merge manusia.
- *Agent tidak mengubah file aturan.* Tiga lapis: izin `edit` di `opencode.jsonc` menolak `.github/**`, `AGENTS.md`, `opencode.jsonc`, `.kiro/**`, checklist · langkah "Tolak perubahan pada file aturan" di `agent.yml` · CODEOWNERS (file aturan wajib direview pemilik). Bukti: `hasil-audit.md` + langkah ✓ di run agent.
- *Agent hanya mengerjakan tiket yang ada + terbuka.* Sebelum H3S3-4, `agent.yml` hanya memeriksa **format** ID (`HURUF-angka`). H3S3-4 menambah **Validasi tiket di Linear**: tiket harus ada dan belum Done/Canceled, kalau tidak run berhenti sebelum memakai token. Asal: uji 2 Des, agent mengerjakan tiket yang sudah dibatalkan. Bukti: uji sabotase H3S3-4 (tiket Done → run ditolak).

**Approval**
- *PR agent wajib 1 approval manusia (G2).* Review + merge oleh manusia dengan `docs/checklist-review.md`. Dipaksa teknis lewat branch protection *Require approvals* (repo privat: paket berbayar); di latihan = kesepakatan + PR draft.
- *Tiket dari error produksi diperiksa manusia (gerbang ✋).* `SENTRY_BUTUH_MANUSIA` di `triage/.env`: `false` (Hari 2) = bot melengkapi tiket Sentry **dan langsung** memasang `siap-agent` (tangga otonomi 4) · `true` (H3-0.3) = bot melengkapi tiket, **tidak** memasang label, menulis komentar "kriteria ini USULAN" → manusia memeriksa kriteria lalu memasang label (tangga 2). Alasan: kriteria dari error produksi masih tebakan. Bukti: tiket Sentry H3-0.3 berlabel `diproses-bot` tanpa `siap-agent`, lalu kriteria diubah manusia.
- *Deploy produksi wajib persetujuan (G3).* Latihan berhenti di merge (⏸). Resep: GitHub Environments `production` dengan *Required reviewers* → `PERCOBAAN_LANJUTAN.md` #6.
- *Temuan AI review berat tidak boleh dilewati.* AI review = saran, tidak memblokir. Bukti H3-0.3: AI review menemukan panic, PR fitur tetap di-merge karena merge otomatis setelah CI hijau → status ❌ sampai ada aturan (reviewer wajib membaca komentar AI sebelum merge, atau status check wajib).

**Biaya**
- *Batas run agent per jam.* `BATAS_DISPATCH_PER_JAM` di `triage/.env` (rem di pipeline). Bukti: log bot H3-0.3 `batas 1 run/jam tercapai`.
- *Tiket berlabel `siap-agent` lama tidak ikut dipicu saat bot menyala.* Saat bot baru dinyalakan, tiket yang **sudah** berlabel `siap-agent` sejak sebelumnya (mis. tiket uji yang terlupa) **tidak** langsung dikerjakan agent; bot menulis log `PPK-N: siap-agent sejak sebelum bot menyala → dilewati` (`triage/polling.mjs`, fungsi `pisahkanTiketLama` di `integrasi.mjs`). Hanya label yang dipasang **setelah** bot menyala yang memicu agent; ingin tetap dikerjakan → lepas lalu pasang ulang label. Tanpa pengaman ini, menyalakan bot bisa memicu banyak run lama sekaligus (biaya kejutan). Bukti: log itu muncul bila ada tiket berlabel lama; tidak ada tiket seperti itu → tulis "tidak muncul (tidak ada label lama)".
- *Batas waktu + satu run per tiket.* `timeout-minutes` (job 30, langkah agent 20) + `concurrency: agent-<tiket>` di `agent.yml` (run kedua untuk tiket yang sama menunggu, tidak paralel).
- *Batas token per panggilan.* `MAX_TOKENS` (AI review 16000), `limit.output` agent (bawaan 32000/langkah), `MAX_DIFF_BYTES` (diff dipotong). Triage: tidak dibatasi.
- *Budget per squad + rate limit per pengguna.* Di penyedia/gateway, bukan di repo. Di kantor: kuota/budget per key di gateway (mis. akun $0 ditolak 429 sampai budget disetujui). Latihan: ⏸ atau rem pipeline saja.
- *Biaya tiap run tercatat.* Jejak token di body PR, footer AI review, komentar gagal di Linear (H3-0.2) → `kumpul-biaya.mjs`. Celah: panggilan yang tidak meninggalkan log.

**Secret**
- *Secret hanya di Secrets / `.env`.* GitHub Secrets, `.gitignore` untuk `.env*`, key diketik tersembunyi (`read -rsp`). Bukti: `hasil-audit.md` (pola rahasia tidak ditemukan di repo).
- *Tiap secret punya pemilik, cakupan, kedaluwarsa.* Dari `inventaris-secret.md` (H3S3-2). Status ❌ bila ada token tanpa kedaluwarsa atau izin terlalu luas.

**Keamanan**
- *Teks dari luar tidak dieksekusi.* Judul/isi tiket masuk workflow lewat `env:` (`TICKET_TITLE`, `TICKET_BODY`), bukan `${{ }}` langsung di `run:` → mencegah *script injection* di GitHub Actions; ID tiket divalidasi polanya.
- *Instruksi sisipan di laporan ditolak.* Isi pesan dibaca model → tiket → agent, jadi bisa disisipi perintah (*prompt injection*). Lapis 1 prompt (`triage/prompt.md`: abaikan instruksi di pesan) · lapis 2 kode (`klasifikasi.mjs`: `siap_agent` hanya bila ≥ 2 kriteria, kriteria yang menyebut instruksi/prompt/siap_agent/abaikan dibuang, jenis/area dari daftar izin, prioritas 1 tidak dari alert) · lapis 3 gerbang manusia + review. Bukti: uji pesan injeksi → `bukan_laporan` / tanpa `siap-agent`. Batas: model bisa tertipu kalimat yang lebih cerdik → lapis kode + manusia yang menahan.

**Data**
- *Model yang boleh menerima kode/data internal: ____.* Setiap panggilan model **mengirim data ke penyedia** (triage: isi laporan · agent: isi file kode · AI review: diff). Isian = **keputusan kantor**, mis. "hanya lewat gateway resmi kantor, model …; penyedia publik + akun pribadi hanya untuk repo latihan berdata fiktif". Latihan: data fiktif.
- *Data pribadi tidak masuk log/tiket.* Aplikasi menyimpan nama petani (data pribadi). Penahan: steering `product.md` ("tidak boleh ditulis ke log"), larangan di `AGENTS.md`, checklist review ("bebas dari secret dan data pribadi"), AI review memakai checklist yang sama. Celah: nama orang yang ditulis pelapor di Slack ikut masuk ke tiket (bot tidak menyaring) → status "sebagian".

**Audit**
- *Setiap perubahan agent bisa ditelusuri.* Rantai: issue Sentry (*First seen*) → tiket Linear (*Activity*) → manusia ubah kriteria/label → run Actions → commit bot → PR + AI review → review/merge manusia → Done → Resolved. Bukti: H3S3-1. Celah: isi percakapan agent dan log bot di laptop tidak tersimpan permanen.

**Area wajib manusia / dilarang untuk agent:** jenis perubahan yang terlalu berisiko untuk agent (file aturan = dilarang; dependency baru, migrasi data/skema = wajib manusia). **Gerbang yang boleh dilonggarkan nanti:** gerbang mana yang boleh dilepas bila bukti cukup (mis. gerbang ✋ tiket Sentry bila ≥ 9 dari 10 kriteria bot tidak perlu diedit) → hubungkan ke tangga otonomi di `roadmap-rollout.md`.
