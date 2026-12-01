function tambah(a,b) {
    return a+b;
}
console.log("hasil output function tambah ");

console.log(tambah(2,3));
console.log(tambah(10,30));
console.log(tambah(25,13));

function kurang(a,b) {
    return a-b;
}
console.log("hasil output function kurang ");

console.log(kurang(2,3));
console.log(kurang(10,30));
console.log(kurang(25,13));

function kali(a,b) {
    return a*b;    
}
console.log("hasil output function kali ");
console.log("kali(3, 4) -> hasil:", kali(3, 4), "| seharusnya: 12");
console.log("kali(5, 0) -> hasil:", kali(5, 0), "| seharusnya: 0");

function bagi(a,b) {
    return a/b;    
}
console.log("hasil output function bagi ");
console.log("bagi(10, 5) -> hasil:", bagi(10, 5), "| seharusnya: 2");
console.log("bagi(15, 3) -> hasil:", bagi(15, 3), "| seharusnya: 5");