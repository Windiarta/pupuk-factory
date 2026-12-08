# Draft Blueprint Software Factory

Status: **draft** (diisi di H2S1, dirapikan setelah Hari 2/3).

**Apa ini:** rancangan bagaimana **alur blueprint** di bawah akan dipakai di **tim kerja Anda di kantor**, bukan untuk kelas. Untuk tiap tahap: cara kerja tim **sekarang**, rencana **target** (alur yang dirakit di latihan sebagai contoh), **siapa** yang bertanggung jawab, dan **di mana manusia wajib memutuskan**.

```
① Intake → ② Triage → ③ Spec → ④ Implement → ⑤ Verify → ⑥ Review ✋ → ⑦ Merge & deploy ✋ → ⑧ Monitor → (kembali ke ①)
```

Isi tabel di bawah. Belum tahu caranya? Baca **Cara mengisi** di bagian bawah file ini.

| Tahap | Alat di latihan | Sekarang di tim Anda | Target di tim Anda | Pemilik (peran) | Gate ✋ |
|---|---|---|---|---|---|
| ① Intake: laporan masuk | Slack `#bug-report` | | | | |
| ② Triage: laporan → tiket | bot `triage/` + model AI → Linear | | | | |
| ③ Spec: apa yang benar | kriteria di tiket · Kiro spec · AGENTS.md, steering, ADR | | | | |
| ④ Implement: tiket → kode | agent OpenCode di GitHub Actions (`agent.yml`) | | | | |
| ⑤ Verify: cek otomatis | `ci.yml` (build, test, SAST) + `ai-review.yml` | | | | |
| ⑥ Review: keputusan | PR GitHub + `docs/checklist-review.md` | | | | |
| ⑦ Merge & deploy | `gh pr merge` (sesudah merge: jalur rilis tim) | | | | |
| ⑧ Monitor: error produksi | Sentry → Slack → kembali ke ② | | | | |

## Cara mengisi (baca sebelum mengisi tabel)

**Langkah singkat (±15 menit):**
1. Baca skema alur blueprint di atas (penjelasan lengkap: panduan H2S1 langkah 1).
2. Isi tabel **baris demi baris**, dari ① sampai ⑧.
3. Untuk setiap baris, isi 4 kolom kosong dengan **1–2 kalimat pendek**.
4. Tidak tahu? Tulis **"belum tahu, perlu tanya"**. Itu jawaban yang sah.
5. Simpan file. Jangan commit dulu (ikut commit di H2S2-1).

**Arti tiap kolom:**

| Kolom | Pertanyaan yang dijawab | Contoh untuk ① Intake |
|---|---|---|
| **Alat di latihan** | *(sudah terisi, jangan diubah)* Alat apa yang dipakai di kelas | Slack `#bug-report` |
| **Sekarang di tim Anda** | Di kantor, **hari ini**, tahap ini dikerjakan bagaimana? Pakai alat apa? Masalahnya apa? | Laporan lewat WhatsApp ke developer tertentu, sering tanpa langkah reproduksi |
| **Target di tim Anda** | Kalau alur blueprint dipakai di kantor, tahap ini nanti seperti apa? | Satu channel laporan + format: apa dilakukan, apa terjadi, apa diharapkan |
| **Pemilik (peran)** | **Jabatan/peran** siapa yang bertanggung jawab? (bukan nama orang) | Tech lead squad |
| **Gate ✋** | Apakah manusia **wajib memutuskan** di tahap ini? Kalau tidak ada, tulis `—` | — |

**Pertanyaan pemancing bila buntu:**
- ① ② "Kalau ada bug hari ini, siapa yang tahu pertama, lewat apa, dan dicatat di mana?"
- ③ "Bagaimana developer tahu hasil yang benar itu seperti apa?"
- ④ ⑤ "Siapa menulis kode? Apakah test dijalankan otomatis?"
- ⑥ ⑦ "Siapa memeriksa kode sebelum naik? Siapa yang boleh menaikkan ke produksi?"
- ⑧ "Bagaimana kami tahu ada error di produksi?"

**Tips kolom Target:** salin isi *Alat di latihan*, lalu ganti alatnya dengan alat di kantor (mis. Slack → Teams, Linear → Jira, model latihan → AI gateway kantor). Bagian yang di latihan masih di **laptop** (bot triage ②) → targetnya di server yang selalu menyala.

**Tanda selesai:**
- [ ] 8 baris terisi, minimal kolom *Sekarang* dan *Target*
- [ ] Kolom *Pemilik* berisi peran, bukan nama orang
- [ ] Ada gate ✋ minimal di ⑥ Review dan ⑦ Merge & deploy

Contoh lengkap yang sudah terisi: `less ~/dokumen_peserta/kunci/H2S1/docs/blueprint-software-factory.md`

## Lapisan lintas-tahap (diisi di Hari 3)
- **Model & biaya:** → `hari3/`
- **Governance:** → `hari3/kebijakan-guardrail.md`
- **Metrik:** → `hari3/metrik.mjs`
