//mendeklarasikan var angka untuk array dan total untuk wadah penjumlahan array angka 
    let angka = [3,5,7];
    let total = 0;
//loop untuk menjumlahkan angka didalam array, dimulai i = 0, di ulang sebanyak length angka, i naik 1 tiap putaran
    for (let i = 0; i < angka.length; i++) {
        total = total+angka[i] //menjumlahkan nilai akhir total dengan indeks array angka baru
    }
  console.log("total:", total, "| seharusnya: 15"); // mengeluarkan output hasil akhir total