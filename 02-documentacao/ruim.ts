// Código de má qualidade - Documentação
function calc(x: number, y: number) {
  const a = x * y;
  const b = x + y;
  return a / b;
}

class User {
  name: string;
  age: number;
  email: string;
  
  validate() {
    if (this.age < 0) return false;
    if (this.email.includes("@")) return true;
    return false;
  }
}

const user = new User();
console.log(user.validate());
