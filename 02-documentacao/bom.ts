// Código de boa qualidade - Documentação

/**
 * Calcula a média harmônica entre dois números.
 * Fórmula: (x * y) / (x + y)
 * 
 * @param x - Primeiro número
 * @param y - Segundo número
 * @returns A média harmônica entre x e y
 * @throws Error se x + y = 0 (divisão por zero)
 */
function calculateHarmonicMean(x: number, y: number): number {
  const product = x * y;
  const sum = x + y;
  
  if (sum === 0) {
    throw new Error("A soma de x e y não pode ser zero");
  }
  
  return product / sum;
}

/**
 * Representa um usuário do sistema.
 */
class User {
  name: string;
  age: number;
  email: string;
  
  /**
   * Valida se os dados do usuário estão corretos.
   * 
   * Regras de validação:
   * - A idade deve ser maior ou igual a 0
   * - O email deve conter o caractere "@"
   * 
   * @returns true se os dados são válidos, false caso contrário
   */
  validate(): boolean {
    const ageIsValid = this.age >= 0;
    const emailIsValid = this.email.includes("@");
    
    return ageIsValid && emailIsValid;
  }
}

const user = new User();
console.log(user.validate());
