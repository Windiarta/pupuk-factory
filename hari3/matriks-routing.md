# Draft Matriks Routing Model

Satu blok = satu tugas AI. Isi sesudah titik dua di baris **✏️** (baris lain = keterangan). **Model** = yang benar-benar tersedia (di kantor: gateway); **Bukti** = angka sendiri (H3S1, H3S2), bukan brosur. Ganti model = ubah 2 nilai (alamat + nama model), tanpa ubah kode.

## Triage: pesan/error → tiket
- Tahap ② · ringan · diatur di `triage/.env` `MODEL_NAME`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Batas token/run: tidak dibatasi (kode triage tidak mengirim batas token)
- ✏️ Bukti: H3S1-2: 3/3 jenis benar · rata-rata masuk 1.170, keluar 452 token/pesan · berpikir 1.007 dari 1.356 = 74%
- ✏️ Keputusan: turunkan tingkat (kandidat) · 74% token untuk berpikir pada tugas ringan → uji model ringan dulu sebelum diganti

## Agent: tiket → kode → PR
- Tahap ④ · sedang/kuat (+ tool calling) · diatur di `opencode.jsonc` `model` + secret `MODEL_API_KEY`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Batas token/run: `timeout-minutes` = 20 menit per langkah agent (job 30 menit)
- ✏️ Bukti: H3S2: PR #12 (`PPK-17`): masuk 18.315, cache baca 103.552, keluar 1.237 (berpikir 105 = 8%), langkah 8 · biaya $0.0038 · mutu: diff `handler.go` (404) + `terbaru_test.go` sesuai kriteria tiket, merged tanpa revisi
- ✏️ Keputusan: tetap · tool calling berhasil 100%, cache baca tinggi (103.552), % berpikir rendah (8%), biaya wajar ($0.0038/run)

## AI review: diff → saran
- Tahap ⑤ · sedang · diatur di variabel `AI_REVIEW_MODEL`, `AI_REVIEW_BASE_URL`, `AI_REVIEW_PARAM`
- ✏️ Model sekarang: deepseek-v4.1-flash-1017
- ✏️ Batas token/run: `MAX_TOKENS` = 16000 · timeout 8 menit
- ✏️ Bukti: footer PR #10: masuk 2.438, keluar 1.775 (berpikir 1.376 = 78%) · mutu: menemukan bug nyata panic slice kosong di `api-go/handler.go:25-27` + test kosong yang hilang
- ✏️ Keputusan: tetap · menemukan bug nyata; jangan matikan berpikir tanpa uji mutu (data trainer: −53% token, putusan berubah)

## Spec / desain (agent IDE, Hari 1)
- Tahap ③ · kuat · Kiro / Antigravity · batas = kredit, tidak terukur per token
- ✏️ Model sekarang: Kiro / Antigravity (agent IDE)
- ✏️ Keputusan: tetap

## Aturan eskalasi
- Mulai dari tingkat terendah yang lolos; naik satu tingkat bila gagal 2× berturut-turut (CI merah / ditolak reviewer).
- Turun tingkat bila N PR berturut-turut lolos tanpa rework dan biaya > ambang.
- Kurangi berpikir (`reasoning_effort`) **hanya** setelah mutu dibandingkan (contoh trainer: keluaran −53%, putusan review berubah).
- Model baru untuk agent wajib lolos uji tool calling (contoh trainer: 4 model gateway gagal).
- ✏️ Aturan tim Anda: mengganti model triage sekarang (`deepseek-v4.1-flash-1017`) ke model lebih ringan/murah hanya bila dua syarat terpenuhi: (1) hasil uji 14 pesan berlabel (`uji-model-triage.sh`) sama atau lebih baik (jenis% dan skor%), (2) biaya per 1.000 pesan lebih rendah; model agent baru hanya dipakai bila lolos uji tool calling dan lulus 2 PR uji tanpa CI gagal/revisi berat
