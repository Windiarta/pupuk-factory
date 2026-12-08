import { useCallback, useEffect, useRef, useState } from "react";
import { KOMODITAS, TINGKAT_HARA, validasiForm } from "./lib/validasi.mjs";
import { bacaAngka } from "./lib/angka.mjs";
import { formatKarung } from "./lib/format.mjs";
import {
  SakugaButton,
  SakugaInput,
  SakugaRadio,
  SakugaTabs,
  SakugaToast,
  SakugaTooltip,
} from "./components/SakugaControls.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";
const FORM_KOSONG = {
  nama_petani: "",
  komoditas: "padi",
  luas_ha: "",
  hara_tanah: { n: "sedang", p: "sedang", k: "sedang" },
};

const LABEL_KOMODITAS = KOMODITAS.map((k) => ({
  value: k,
  label: k.charAt(0).toUpperCase() + k.slice(1),
}));

const LABEL_HARA = TINGKAT_HARA.map((t) => ({
  value: t,
  label: t.charAt(0).toUpperCase() + t.slice(1),
}));

export default function App() {
  const [form, setForm] = useState(FORM_KOSONG);
  const [pesan, setPesan] = useState("");
  const [galatStatus, setGalatStatus] = useState(false);
  const [daftar, setDaftar] = useState([]);
  const [mengirim, setMengirim] = useState(false);

  const formRef = useRef(null);
  const submitBtnRef = useRef(null);
  const toastRef = useRef(null);

  const muat = useCallback(async () => {
    try {
      const res = await fetch(`${API}/rekomendasi`);
      if (!res.ok) throw new Error("fetch failed");
      setDaftar(await res.json());
    } catch {
      setGalatStatus(true);
      setPesan("API tidak bisa dihubungi. Pastikan api-go berjalan.");
    }
  }, []);

  useEffect(() => {
    muat();
  }, [muat]);

  async function kirim(e) {
    e.preventDefault();
    const galat = validasiForm(form);
    if (galat) {
      setGalatStatus(true);
      setPesan(galat);
      return;
    }

    setMengirim(true);
    try {
      const res = await fetch(`${API}/rekomendasi`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, luas_ha: bacaAngka(form.luas_ha) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setGalatStatus(true);
        setPesan(`Gagal: ${data.error}`);
        return;
      }
      const { urea, sp36, kcl } = data.karung;
      setGalatStatus(false);
      setPesan(
        `Rekomendasi #${data.id}: Urea ${urea} karung, SP-36 ${sp36} karung, KCl ${kcl} karung`,
      );
      submitBtnRef.current?.done();
      toastRef.current?.show(`Rekomendasi #${data.id} tersimpan!`);
      setForm(FORM_KOSONG);
      muat();
    } catch {
      setGalatStatus(true);
      setPesan("API tidak bisa dihubungi. Pastikan api-go berjalan.");
    } finally {
      setMengirim(false);
    }
  }

  function resetForm() {
    setForm(FORM_KOSONG);
    setPesan("");
    setGalatStatus(false);
  }

  const ubah = (k) => (nilai) => setForm((prev) => ({ ...prev, [k]: nilai }));
  const ubahHara = (k) => (nilai) =>
    setForm((prev) => ({
      ...prev,
      hara_tanah: { ...prev.hara_tanah, [k]: nilai },
    }));

  const totalLuas = daftar.reduce((acc, r) => acc + (Number(r.luas_ha) || 0), 0);

  return (
    <div className="page">
      <header className="hero">
        <div>
          <h1>Rekomendasi Dosis Pupuk</h1>
          <p className="hero-sub">
            Hitung kebutuhan Urea, SP-36, dan KCl dalam satuan karung 50 kg berdasarkan komoditas,
            luas lahan, dan uji hara tanah N/P/K.
          </p>
          <span className="notice">
            Angka dosis FIKTIF untuk latihan, bukan rekomendasi agronomi resmi.
          </span>
        </div>
        <SakugaTooltip
          label="Cara hitung dosis"
          text="Hara rendah = 1,25x, sedang = 1x, tinggi = 0,75x. 1 karung = 50 kg (dibulatkan ke atas)."
        />
      </header>

      <main className="layout">
        <section className="card" aria-label="Form rekomendasi dosis pupuk">
          <div className="card-head">
            <h2>Input Lahan &amp; Uji Hara</h2>
          </div>

          <form ref={formRef} onSubmit={kirim} className="form-grid">
            <div className="row-2">
              <div className="field">
                <label className="field-label">Nama petani</label>
                <SakugaInput
                  label="Nama petani"
                  placeholder="Contoh: Pak Tani"
                  value={form.nama_petani}
                  onChange={ubah("nama_petani")}
                  onEnter={() => formRef.current?.requestSubmit()}
                />
              </div>

              <div className="field">
                <label className="field-label">Luas lahan (ha)</label>
                <SakugaInput
                  label="Luas lahan (ha)"
                  placeholder="Contoh: 1.5"
                  value={form.luas_ha}
                  onChange={ubah("luas_ha")}
                  onEnter={() => formRef.current?.requestSubmit()}
                />
              </div>
            </div>

            <div className="field">
              <label className="field-label">Komoditas</label>
              <SakugaTabs
                label="Komoditas"
                options={LABEL_KOMODITAS}
                value={form.komoditas}
                onChange={ubah("komoditas")}
              />
            </div>

            <div className="field">
              <div className="field-label">
                <span>Hasil Uji Hara Tanah</span>
              </div>
              <div className="hara-grid">
                {[
                  { key: "n", title: "Hara N (Nitrogen)" },
                  { key: "p", title: "Hara P (Fosfor)" },
                  { key: "k", title: "Hara K (Kalium)" },
                ].map(({ key, title }) => (
                  <div className="hara-box" key={key}>
                    <p className="hara-title">{title}</p>
                    <SakugaRadio
                      label={title}
                      options={LABEL_HARA}
                      value={form.hara_tanah[key]}
                      onChange={ubahHara(key)}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="actions">
              <SakugaButton buttonRef={submitBtnRef} type="submit" disabled={mengirim}>
                {mengirim ? "Menghitung..." : "Hitung rekomendasi"}
              </SakugaButton>
              <SakugaButton variant="secondary" onClick={resetForm} disabled={mengirim}>
                Reset
              </SakugaButton>
            </div>
          </form>

          {pesan && (
            <div
              className={`status-banner${galatStatus ? " error" : ""}`}
              role="status"
              aria-live="polite"
            >
              {pesan}
            </div>
          )}
        </section>

        <section className="card" aria-label="Riwayat rekomendasi">
          <div className="card-head">
            <h2>Riwayat</h2>
            <SakugaButton variant="secondary" onClick={muat}>
              Muat ulang
            </SakugaButton>
          </div>

          {daftar.length > 0 && (
            <div className="summary-row">
              <span className="chip">{daftar.length} rekomendasi</span>
              <span className="chip">{totalLuas.toFixed(2).replace(/\.00$/, "")} ha total</span>
            </div>
          )}

          {daftar.length === 0 ? (
            <div className="empty-state">
              Belum ada riwayat rekomendasi. Isi form di sebelah untuk menghitung.
            </div>
          ) : (
            <ul className="history-list">
              {daftar.map((r) => (
                <li className="history-item" key={r.id}>
                  <div className="history-top">
                    <span>
                      #{r.id} {r.nama_petani || "(tanpa nama)"}
                    </span>
                    <span className="history-badge">
                      {r.komoditas} · {r.luas_ha} ha
                    </span>
                  </div>
                  <div className="history-karung">{formatKarung(r.karung)}</div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <SakugaToast toastRef={toastRef} />
    </div>
  );
}
