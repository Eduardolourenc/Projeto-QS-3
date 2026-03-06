// Código de boa qualidade - Legibilidade
function sumElementsGreaterThanThreshold(numbers: number[], threshold: number): number {
  let sumOfLargeNumbers = 0;
  
  for (let number of numbers) {
    if (number > threshold) {
      sumOfLargeNumbers += number;
    }
  }
  
  return sumOfLargeNumbers;
}

const numberArray = [10, 5, 8, 15, 20];
const minimumThreshold = 10;
const result = sumElementsGreaterThanThreshold(numberArray, minimumThreshold);
console.log(result);
