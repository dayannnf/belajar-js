//buat function misteri
function misteri(arr) {
//buat var hasil,count dengan value 0
  let hasil = 0;
  let count = 0;
  //buat perulangan for dimulai i dari 0, diulang sebnayak panjang array, i increment.
  for (let i = 0; i < arr.length; i++) {
    //percabangan dengan kondisi arr[i] mod 2 adalah nol
    if (arr[i] % 2 === 0) {
      //menjalankan hasil di tambah dengan nilai arr[i] 
      hasil = hasil + arr[i];
      //jika tidak memenuhi syarat if maka count = count + 1
    } else {
      count = count + 1;
    }
  }
  return hasil;
}

console.log(misteri([3, 4, 7, 10]));