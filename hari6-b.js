//membuat fungsi hitungBanyakGanjil dengan param arr
function hitungBanyakGanjil(arr) {
//membuat var hasil = 0;
    let hasil =0;
//membuat loop for dengan i = 0, i < arr.length, i++
    for (let i = 0; i < arr.length; i++) {
//membuat percabangan if dengan kondisi arr[i] % 2 !==0
        if (arr[i] % 2 !==0) {         
//jika kondisi if terpenuhi hasil = hasil + 1
            hasil = hasil + 1;
        }
    }
//mengembalikan nilai hasil diluar perulangan
    return hasil;
}
console.log(hitungBanyakGanjil([1,2,3,4,5]));   //tebakan 3
console.log(hitungBanyakGanjil([1,3,5,7,9]));   //tebakan 5
console.log(hitungBanyakGanjil([2,4,6,8]));     //tebakan 0
console.log(hitungBanyakGanjil([-3,2]));        //tebakan 1
console.log(hitungBanyakGanjil([]));            //tebakan 0
