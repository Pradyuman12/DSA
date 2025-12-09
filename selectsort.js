let arr = [5, 10, 8, 6, 1];
let n = arr.length;
for (let i = 0; i < n; i++) {
  let minIndex = i;
  for (let j = i + 1; j < n; j++) {
    if (arr[minIndex] > arr[j]) minIndex = j;
  }
  if (minIndex !== i) {
    let temp = arr[minIndex];
    arr[minIndex] = arr[i];
    arr[i] = temp;
  }
}
console.log(arr);
