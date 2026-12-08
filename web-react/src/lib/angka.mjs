// Membaca angka dari teks yang diketik pengguna di form.
// Koma desimal (1,5) dibaca sama dengan titik (1.5), kebiasaan pengguna di Indonesia.
// Teks kosong atau bukan angka → NaN (validasi yang memutuskan pesan errornya).

export function bacaAngka(teks) {
  const t = String(teks ?? "").trim();
  if (t === "") return NaN;
  return Number(t.replace(",", "."));
}

// maksimalDuaDesimal: true bila angka punya paling banyak 2 angka di belakang koma.
// Toleransi kecil menyerap galat pembulatan float (mis. 0,1 × 100 = 10,000000000000002).
export function maksimalDuaDesimal(angka) {
  return Math.abs(angka * 100 - Math.round(angka * 100)) < 1e-9;
}
