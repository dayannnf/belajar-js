// 4. Blok B: Ngoding dari Nol

// Soal: Buat fungsi hitungKemunculan(arr, x) yang mengembalikan berapa kali angka x muncul di arr.

// Aturan:

// Buka file baru hari4-b.js. Tulis dulu langkah algoritma dalam komentar //, minimal 4 baris (variabel apa yang dibuat, loop bagaimana, apa yang dibandingkan, apa yang di-return).
// Baru tulis kodenya di bawah komentar. Tidak boleh menyalin kerangka adaAngka. Tulis sendiri.
// Tes dengan ini, tulis tebakan hasilnya dulu di komentar:

//membuat function menampung parameter arr dan x
function hitungKemunculan(arr,x) {
//deklarasi var n untuk banyak kemunculan nilai x pada arr
let n = 0;
//buat loop dengan isi percabangan untuk mengecek eksistensi x pada arr
for (let i = 0; i < arr.length; i++) {
//percabangan if saat x sama dengan arr[i]
    if (x === arr[i]) {
        n = n+1;
        }
    }
    return n;
}
console.log(hitungKemunculan([1, 2, 2, 3, 2], 2)); // tebakan: 3
console.log(hitungKemunculan([5, 6, 7], 9));       // tebakan: 0
console.log(hitungKemunculan([], 1));              // tebakan: 0
console.log(hitungKemunculan([4, 4, 4], 4));       // tebakan: 3