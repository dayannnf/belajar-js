function misteri2(arr) {
  let a = arr[0];
  let b = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > a) {
      a = arr[i];
      b = i;
    }
  }
  return b;
}
console.log(misteri2([4, 9, 2, 9, 7]));