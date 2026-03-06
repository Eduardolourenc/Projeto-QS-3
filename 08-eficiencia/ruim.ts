// Código de má qualidade - Eficiência
function findDuplicate(arr: number[]): number[] {
  const duplicates = [];
  
  // O(n²) - compara cada elemento com todos os outros
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }
  
  return duplicates;
}

function sortAndSearch(arr: number[], target: number): boolean {
  // Ordena desnecessariamente
  arr.sort((a, b) => a - b);  // O(n log n)
  
  // Busca linear
  for (let i = 0; i < arr.length; i++) {  // O(n)
    if (arr[i] === target) {
      return true;
    }
  }
  
  return false;
}

// Com array grande: LENTÍSSIMO
const largeArray = Array.from({ length: 100000 }, (_, i) => i);
console.time('findDuplicate');
findDuplicate(largeArray);
console.timeEnd('findDuplicate');  // Milhares de ms
