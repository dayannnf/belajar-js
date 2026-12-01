// Mendefinisikan fungsi bernama secondLargest. "arr" adalah wadah untuk array yang dikirim saat fungsi dipanggil
function secondLargest(arr) {

    // Variabel juara 1. Awalnya -Infinity = "belum ada juara"
    let terbesar = -Infinity;
    // Variabel juara 2. Awalnya juga "belum ada juara"
    let kedua = -Infinity;

    // Loop: i mulai dari 0, jalan selama i < jumlah elemen, i naik 1 tiap putaran
    for (let i = 0; i < arr.length; i++) {

        // Pintu 1: angka ini mengalahkan juara 1?
        if (arr[i] > terbesar) {
            kedua = terbesar;      // juara 1 lama turun jadi juara 2 (harus SEBELUM baris di bawah)
            terbesar = arr[i];     // angka baru jadi juara 1

        // Pintu 2: tidak mengalahkan juara 1, tapi...
        // ...lebih besar dari juara 2 DAN lebih kecil dari juara 1 (bukan kembaran juara 1)
        } else if (arr[i] > kedua && arr[i] < terbesar) {
            kedua = arr[i];        // angka ini jadi juara 2
        }
    }                              // akhir loop, kembali ke atas dengan i berikutnya
    console.log("terbesar:", terbesar, "| kedua:", kedua);
    // Setelah semua elemen diperiksa: kalau juara 2 tidak pernah terisi...
    if (kedua === -Infinity) {
        return null;               // ...kirim null dan fungsi BERHENTI di sini
    }
    return kedua;         // kalau terisi, kirim angkanya dan fungsi selesai
}

// Tes 1: array biasa dengan angka kembar. Harus 7
console.log("Tes 1 [4, 9, 2, 9, 7] -> hasil:", secondLargest([4, 9, 2, 9, 7]), "| seharusnya: 7");
console.log("Tes 1 [2,2,1] -> hasil:", secondLargest([2,2,1]));
// Tes 2: semua angka sama, juara 2 tidak ada. Harus null
console.log("Tes 2 [5, 5, 5]       -> hasil:", secondLargest([5, 5, 5]), "| seharusnya: null");
// Tes 3: elemen cuma satu, juara 2 tidak ada. Harus null
console.log("Tes 3 [3]             -> hasil:", secondLargest([3]), "| seharusnya: null");