package main

import "testing"

func TestHitungDosis(t *testing.T) {
	sedang := HaraTanah{N: "sedang", P: "sedang", K: "sedang"}
	kasus := []struct {
		nama      string
		komoditas string
		luas      float64
		hara      HaraTanah
		ingin     Dosis
	}{
		{"padi 1 ha hara sedang", "padi", 1, sedang, Dosis{UreaKg: 250, SP36Kg: 100, KClKg: 75}},
		{"jagung 2 ha N rendah", "jagung", 2, HaraTanah{N: "rendah", P: "sedang", K: "sedang"}, Dosis{UreaKg: 750, SP36Kg: 300, KClKg: 200}},
		{"kedelai 0,5 ha K tinggi", "kedelai", 0.5, HaraTanah{N: "sedang", P: "sedang", K: "tinggi"}, Dosis{UreaKg: 25, SP36Kg: 50, KClKg: 28}},
		{"komoditas huruf besar tetap dikenali", "Padi", 1, sedang, Dosis{UreaKg: 250, SP36Kg: 100, KClKg: 75}},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			got, err := hitungDosis(k.komoditas, k.luas, k.hara)
			if err != nil {
				t.Fatalf("error tak terduga: %v", err)
			}
			if got != k.ingin {
				t.Errorf("dosis = %+v, ingin %+v", got, k.ingin)
			}
		})
	}
}

func TestHitungDosisInputSalah(t *testing.T) {
	sedang := HaraTanah{N: "sedang", P: "sedang", K: "sedang"}
	kasus := []struct {
		nama      string
		komoditas string
		hara      HaraTanah
		pesan     string
	}{
		{"komoditas tidak dikenal", "tebu", sedang, "Komoditas harus padi, jagung, atau kedelai"},
		{"komoditas kosong", "", sedang, "Komoditas harus padi, jagung, atau kedelai"},
		{"hara tidak dikenal", "padi", HaraTanah{N: "banyak", P: "sedang", K: "sedang"}, "Hara tanah N, P, dan K harus rendah, sedang, atau tinggi"},
		{"hara kosong", "padi", HaraTanah{}, "Hara tanah N, P, dan K harus rendah, sedang, atau tinggi"},
	}
	for _, k := range kasus {
		t.Run(k.nama, func(t *testing.T) {
			_, err := hitungDosis(k.komoditas, 1, k.hara)
			if err == nil || err.Error() != k.pesan {
				t.Errorf("error = %v, ingin %q", err, k.pesan)
			}
		})
	}
}

func TestHitungDosisLuasTidakValid(t *testing.T) {
	sedang := HaraTanah{N: "sedang", P: "sedang", K: "sedang"}
	for _, luas := range []float64{0, -1, -2.5} {
		_, err := hitungDosis("padi", luas, sedang)
		if err == nil || err.Error() != "Luas lahan harus lebih dari 0" {
			t.Errorf("luas %v: error = %v, ingin %q", luas, err, "Luas lahan harus lebih dari 0")
		}
	}
}

func TestHitungDosisLuasMaksimalDuaDesimal(t *testing.T) {
	sedang := HaraTanah{N: "sedang", P: "sedang", K: "sedang"}
	for _, luas := range []float64{1.25, 0.5, 12, 2.05} {
		if _, err := hitungDosis("padi", luas, sedang); err != nil {
			t.Errorf("luas %v seharusnya diterima, dapat error: %v", luas, err)
		}
	}
	for _, luas := range []float64{1.234, 0.005, 2.555} {
		_, err := hitungDosis("padi", luas, sedang)
		if err == nil || err.Error() != "Luas lahan maksimal 2 angka desimal" {
			t.Errorf("luas %v: error = %v, ingin %q", luas, err, "Luas lahan maksimal 2 angka desimal")
		}
	}
}

func TestJumlahKarung(t *testing.T) {
	kasus := map[int]int{0: 0, 1: 1, 50: 1, 51: 2, 120: 3, 250: 5}
	for kg, ingin := range kasus {
		if got := jumlahKarung(kg); got != ingin {
			t.Errorf("jumlahKarung(%d) = %d, ingin %d", kg, got, ingin)
		}
	}
}
