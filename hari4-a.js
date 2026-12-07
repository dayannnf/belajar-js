function misteri(arr) {
  let hasil = 0;
  let prev = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > prev) {
      hasil = hasil + arr[i];
    } else if (arr[i] === prev) {
      hasil = hasil - 1;
    } else {
      prev = arr[i];
    }
  }
  return hasil;
}

console.log(misteri([3, 5, 5, 2, 4, 4, 1]));