function terkecil(arr) {
    let kecil = Infinity;        // Infinity = angka terbesar yang mungkin, jadi angka pertama pasti lebih kecil
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < kecil) {               // kalau arr[i] lebih KECIL dari kecil
            kecil = arr[i];         // simpan arr[i] ke kecil (satu tanda =)
        }
    }
    return kecil;
}

console.log("terkecil([8, 3, 6]) -> hasil:", terkecil([8, 3, 6]), "| seharusnya: 3");
console.log("terkecil([4]) -> hasil:", terkecil([4]), "| seharusnya: 4");

function hitungGenap(arr) {
    let jumlah = 0;              // penghitung, awalnya 0
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {               // kalau arr[i] genap. 
            jumlah = jumlah + 1;                  // tambah jumlah 1. Pola sama seperti total = total + angka[i]
        }
    }
    return jumlah;
}

console.log("hitungGenap([1, 2, 4, 5]) -> hasil:", hitungGenap([1, 2, 4, 5]), "| seharusnya: 2");
console.log("hitungGenap([1, 3]) -> hasil:", hitungGenap([1, 3]), "| seharusnya: 0");
