// Código de boa qualidade - Eficiência

/**
 * Encontra números duplicados usando Set.
 * Complexidade: O(n) - muito mais rápido!
 */
function findDuplicate(arr: number[]): number[] {
  const seen = new Set<number>();
  const duplicates = new Set<number>();
  
  for (const num of arr) {
    if (seen.has(num)) {
      duplicates.add(num);
    } else {
      seen.add(num);
    }
  }
  
  return Array.from(duplicates);
}

/**
 * Busca por elemento sem ordenar.
 * Usa Set para O(1) lookup em vez de O(n).
 */
function searchInArray(arr: number[], target: number): boolean {
  // Criar Set uma única vez: O(n)
  const set = new Set(arr);
  // Buscar: O(1)
  return set.has(target);
}

/**
 * Se precisar de múltiplas buscas, manter Set em cache
 */
class NumberSearcher {
  private numbersSet: Set<number>;

  constructor(arr: number[]) {
    // O(n) uma única vez
    this.numbersSet = new Set(arr);
  }

  search(target: number): boolean {
    // O(1) por busca
    return this.numbersSet.has(target);
  }

  // Permite adicionar números mantendo eficiência
  add(num: number): void {
    this.numbersSet.add(num);
  }
}

// Benchmark
const largeArray = Array.from({ length: 100000 }, (_, i) => i);

console.time('findDuplicate (otimizado)');
findDuplicate(largeArray);
console.timeEnd('findDuplicate (otimizado)');  // Alguns ms

console.time('searchInArray (otimizado)');
for (let i = 0; i < 10000; i++) {
  searchInArray(largeArray, 50000);
}
console.timeEnd('searchInArray (otimizado)');  // Alguns ms

// Com múltiplas buscas
const searcher = new NumberSearcher(largeArray);
console.time('múltiplas buscas');
for (let i = 0; i < 10000; i++) {
  searcher.search(50000);
}
console.timeEnd('múltiplas buscas');  // Muito rápido!
