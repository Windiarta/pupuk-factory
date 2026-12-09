# Draft Model Biaya per PR

Status: **draft**. Angka dari `node hari3/hitung-biaya.mjs` (H3S2). n kecil → **cara menghitung**, bukan perkiraan biaya Pupuk.
Yang diisi: (1) tabel *Angka dari latihan* · (2) 3 baris di bawahnya · (3) *Yang belum terhitung* (tambah temuan sendiri, opsional) · (4) *Dua cara hemat*. Contoh terisi + cara menghitung: 🔑 `~/dokumen_peserta/kunci/H3S2/model-biaya.md`.

## Rumus
```
biaya panggilan  = masuk × harga input + cache baca × harga cache + keluar (termasuk berpikir) × harga output
biaya PR         = agent (semua run, termasuk yang gagal) + AI review (semua run, termasuk rerun)
cost per merged PR = Σ biaya PR (merged + ditutup) ÷ jumlah PR merged + triage per pesan
biaya bulanan    = cost per merged PR × PR agent per developer per bulan × jumlah developer
```

## Angka dari latihan (isi)
Salin bagian **"Tabel siap tempel"** dari keluaran `node hari3/hitung-biaya.mjs` (H3S2-3) → **timpa tabel kosong di bawah ini** (kolomnya sama persis).

| Komponen | Run | Token rata-rata | % berpikir | Biaya/run (USD) | Porsi dari biaya PR |
|---|---|---|---|---|---|
| triage | 4 | masuk 933 + cache 288, keluar 528 | 75% | $0.0005/pesan | 8% |
| agent | 1 | masuk 18.315 + cache 103.552, keluar 1.237 | 8% | $0.0038 | 68% |
| AI review | 8 | masuk 6.849, keluar 4.017 | 87% | $0.0034 | 24% |
| **Cost per merged PR** | | | | **$0.0056 ≈ Rp102** | 100% |

Harga dari `harga.csv` (sumber + tanggal): `deepseek-v4.1-flash-1017` · 2026-11-24 · contoh trainer: halaman harga SumoPod (harga diskon)
Asumsi proyeksi: 8 PR agent/developer/bulan · kurs 18200
Proyeksi: 15 developer = $0.6695 ≈ Rp12.184/bulan · 80 developer = $3.5704 ≈ Rp64.982/bulan.

## Yang belum terhitung
- 4 run agent gagal/dibatalkan tanpa angka token (`PPK-1` uji sabotase `48211932372` berhenti sebelum agent = 0 token, plus 3 run gagal/batal Hari 2 sebelum pencatat token dipasang).
- Run agent gagal tanpa PR (angka ada di komentar ⚠️ tiket Linear / Job summary) → tambahkan baris manual di `biaya-run.csv`.
- Kredit agent IDE (Kiro, Antigravity) Hari 1: satuan kredit, bukan token.
- Waktu manusia (review, melengkapi tiket): biasanya **lebih mahal** dari token.

## Dua cara hemat untuk repo ini (isi, dengan alasan dari angka)
Pilih komponen yang porsinya besar atau token/berpikirnya boros (lihat tabel di atas), lalu isi 5 kolom: cara · komponen · perkiraan hemat (pakai angka) · risiko ke mutu · cara membuktikan.

| Cara | Komponen | Perkiraan hemat | Risiko ke mutu | Cara membuktikan |
|---|---|---|---|---|
| 1. Ganti ke model non-berpikir / lebih ringan (`gpt-6-luna`) | triage + AI review | triage 75% berpikir & AI review 87% berpikir (PR #10: 78%); memangkas porsi berpikir bisa menurunkan biaya AI review/triage ±30–50% (±$0.0006–$0.0009 per PR) | sedang–tinggi pada AI review (data trainer: −53% token mengubah putusan review); rendah pada triage bila diuji dulu | jalankan `uji-model-triage.sh` (14 pesan berlabel) untuk triage, dan bandingkan 5 PR nyata pada AI review sebelum pindah permanen |
| 2. Jaga prompt caching + pangkas konteks (`AGENTS.md` ringkas, `MAX_DIFF_BYTES`) + kriteria jelas di gerbang ✋ | agent (68% biaya PR) | cache baca agent sudah 103.552 vs masuk 18.315 (tanpa cache token masuk akan ~6,6× lebih mahal); mengurangi 1 kali rework/retry menghemat 1× run agent ($0.0038/run) | rendah bila ringkasan aturan tetap jelas dan kriteria tiket spesifik (status + output pasti) | pantau kolom `cache_baca` dan `rework rate` di `biaya-run.csv` & `metrik.mjs` selama 10 PR berikutnya |

Pilihan yang dibahas di kelas: prompt caching (kolom cache baca) · context pruning (`MAX_DIFF_BYTES`, AGENTS.md ringkas) · batching (triage beberapa pesan sekaligus) · sub-agent (tugas kecil → model murah) · tiket lebih jelas (rework berkurang) · `reasoning_effort`.
