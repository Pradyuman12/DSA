//let prompt = require("prompt-syc")();
/*let n = 5;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n - i; j++) {
    process.stdout.write(" ");
  }
  for (let j = 1; j <= i; j++) {
    process.stdout.write("* ");
  }
  console.log();
}*/

let n = 5;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= 2 * n - 1; j++) {
    if (j == i || i + j == 2 * n) {
      process.stdout.write("*");
    } else {
      process.stdout.write(" ");
    }
  }

  console.log();
}
