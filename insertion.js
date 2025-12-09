let arr = [10, 5, 4, 8, 9, 1, 2];
let n = arr.length;
let i = 0;
while (i < arr.length - 1) {
  j = 0;
  while (j < arr.length - 1 - i) {
    if (arr[j + 1] < arr[j]) {
      let temp = arr[j + 1];
      arr[j + 1] = arr[j];
      arr[j] = temp;
    }
    j++;
  }
  i++;
}
console.log(arr);
