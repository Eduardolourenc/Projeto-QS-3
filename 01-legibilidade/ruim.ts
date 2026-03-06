// Código de má qualidade - Legibilidade
function c(a: number[], b: number): number {
  let x = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] > b) {
      x += a[i];
    }
  }
  return x;
}

const arr = [10, 5, 8, 15, 20];
const t = 10;
console.log(c(arr, t));
