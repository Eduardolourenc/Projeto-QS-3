// Código de má qualidade - Escalabilidade
class UserManager {
  private users: any[] = [];  // Tudo em memória!

  addUser(user: any): void {
    this.users.push(user);
  }

  getAllUsers(): any[] {
    return this.users;  // Carrega TUDO em memória
  }

  findUserByEmail(email: string): any {
    // Busca linear em tudo
    return this.users.find(u => u.email === email);
  }

  deleteUser(email: string): void {
    const index = this.users.findIndex(u => u.email === email);
    this.users.splice(index, 1);  // Operação cara
  }
}

// Com 10 usuários: OK
// Com 1 milhão de usuários: CRASH (sem memória suficiente)
// Sem índices: busca em 1 milhão de usuários é LENTA

const userManager = new UserManager();
