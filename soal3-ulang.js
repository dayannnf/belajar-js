function secondLargest(arr) {
    let terbesar = -Infinity;
    let kedua = -Infinity;
    for (let i = 0; i < arr.length; i++) {
        // tulis dua pintu sendiri: if dan else if
        //jika arr[i] lebih besar dari terbesar maka terbesar = arr[i]
        if (arr[i] > terbesar) {
            kedua = terbesar;
            terbesar = arr[i];
            
            
        //jika arr[i] kurang dari terbesar dan arr[i] lebih besar dari kedua maka kedua = arr[i] 
        } else if (arr[i]<terbesar && arr[i]>kedua) {
            kedua = arr[i];
        }
    }
    // tulis penanganan null dan return sendiri
    if (kedua === -Infinity) {
        return null;
    }
    return kedua;
}

console.log("[4, 9, 2, 9, 7] -> hasil:", secondLargest([4, 9, 2, 9, 7]), "| seharusnya: 7");
console.log("[2, 2, 1] -> hasil:", secondLargest([2, 2, 1]), "| seharusnya: 1");
console.log("[5, 5, 5] -> hasil:", secondLargest([5, 5, 5]), "| seharusnya: null");
console.log("[3] -> hasil:", secondLargest([3]), "| seharusnya: null");