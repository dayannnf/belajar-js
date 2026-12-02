//fungsi untuk menelusuri x didalam array.
function adaAngka(arr,x) {
//pengulangan untuk mengecek x ada didalam arr
    for (let i = 0; i < arr.length; i++) {
//cek kondisi x ada didalam arr dan mengembalikan nilai true jika ada
        if (arr[i] === x) {
            return true         
        } 
    }
    return false;
}

console.log("adaAngka([4, 9, 2], 9) -> hasil:", adaAngka([4, 9, 2], 9), "| seharusnya: true");
console.log("adaAngka([4, 9, 2], 5) -> hasil:", adaAngka([4, 9, 2], 5), "| seharusnya: false");
console.log("adaAngka([], 1) -> hasil:", adaAngka([], 1), "| seharusnya: false");