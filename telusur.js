function f(arr) {
    let x = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            x = x + arr[i];
        }
    }
    return x;
}
console.log(f([1, 2, 3, 4]));
console.log(f([5, 7]));
console.log(f([]));