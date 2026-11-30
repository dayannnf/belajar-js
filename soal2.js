function isPalindrome(teks) {

    let bersih = teks.toLowerCase();
    bersih = bersih.replaceAll(" ","");
    let terbalik = bersih.split("").reverse().join("");
    return bersih === terbalik;
}

console.log(isPalindrome("Kasur Rusak"));
console.log(isPalindrome("Halo"));
