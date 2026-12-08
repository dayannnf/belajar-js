    //buat function jumlah ganjil dengan param arr
function jumlahGanjil(arr) {
    //buat var hasil dengan nilai 0
let hasil =0;
    //buat perulangan for dengan nilai i = 0,mengulang sebanyak arr.length,i increment
for (let i = 0; i < arr.length; i++) {
    //percabangan if dengan kondisi jika arr[i] % 2 !== 0 menentukan ganjil atau genapnya nilai arr[i] 
    if (arr[i] % 2 !== 0) {
    //maka akan menjalankan hasil = hasil + arr[i] untuk menjumlahkan angka ganjil 
        hasil = hasil +arr[i]
        }
    }
    //diluar perulangan untuk mencegah berhentinya function ketika melakukan loop return hasil 
return hasil;
}   
    //output angka,
    //jumlahGanjil([1, 2, 3, 4, 5]) 1,3 dan 5 ganjil kemudian dijumlah dan hasilnya adalah 9
console.log(jumlahGanjil([1, 2, 3, 4, 5]));
    //jumlahGanjil([2, 4, 6]), tidak ada angka ganjil hasilnya 0
console.log(jumlahGanjil([2, 4, 6]));

    //jumlahGanjil([]), tidak ada isi array hasilnya 0
console.log(jumlahGanjil([]));

    //jumlahGanjil([7]), 7 ganjil hasilnya 7
console.log(jumlahGanjil([7]));
 //jumlahGanjil([-3,2]), -3 ganjil hasilnya -3
console.log(jumlahGanjil([-3,2]));

