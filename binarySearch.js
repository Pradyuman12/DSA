function binarySearch(arr, target) {
  let last = arr.length - 1;
  let fast = 0;
  while (fast <= last) {
    let mid = Math.floor((last + fast) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] > target) {
      last = mid - 1;
    } else {
      fast = mid + 1;
    }
  }
  return -1;
}
let arr = [2, 5, 8, 7, 9, 6, 15, 41];

console.log(binarySearch(arr, 15));
