// Código de boa qualidade - Escalabilidade

interface User {
  id: string;
  email: string;
  name: string;
}

interface IUserRepository {
  addUser(user: User): Promise<void>;
  getUser(id: string): Promise<User | null>;
  getUserByEmail(email: string): Promise<User | null>;
  getUsersPaginated(page: number, pageSize: number): Promise<User[]>;
  deleteUser(id: string): Promise<void>;
}

/**
 * Repositório com suporte a paginação e índices.
 * Pronto para ser substituído por um banco de dados real.
 */
class UserRepository implements IUserRepository {
  // Índice por email para busca rápida
  private emailIndex: Map<string, string> = new Map();
  // Índice por ID
  private usersById: Map<string, User> = new Map();

  async addUser(user: User): Promise<void> {
    this.usersById.set(user.id, user);
    this.emailIndex.set(user.email, user.id);
  }

  async getUser(id: string): Promise<User | null> {
    return this.usersById.get(id) || null;
  }

  async getUserByEmail(email: string): Promise<User | null> {
    const id = this.emailIndex.get(email);
    if (!id) return null;
    return this.usersById.get(id) || null;
  }

  async getUsersPaginated(page: number, pageSize: number): Promise<User[]> {
    const start = (page - 1) * pageSize;
    const users = Array.from(this.usersById.values());
    return users.slice(start, start + pageSize);
  }

  async deleteUser(id: string): Promise<void> {
    const user = this.usersById.get(id);
    if (user) {
      this.emailIndex.delete(user.email);
      this.usersById.delete(id);
    }
  }

  getStats() {
    return {
      totalUsers: this.usersById.size,
      memoryUsage: `${(new Blob(
        [JSON.stringify(Array.from(this.usersById.values()))],
      ).size / 1024).toFixed(2)} KB`
    };
  }
}

/**
 * Manager escalável com paginação.
 */
class UserManager {
  constructor(private repository: IUserRepository) {}

  async addUser(user: User): Promise<void> {
    await this.repository.addUser(user);
  }

  async searchByEmail(email: string): Promise<User | null> {
    // Busca rápida com índice
    return this.repository.getUserByEmail(email);
  }

  async listUsers(page: number, pageSize: number): Promise<User[]> {
    // Paginação: nunca carrega tudo em memória
    return this.repository.getUsersPaginated(page, pageSize);
  }

  async removeUser(id: string): Promise<void> {
    await this.repository.deleteUser(id);
  }
}

// Uso escalável
async function example() {
  const repo = new UserRepository();
  const manager = new UserManager(repo);

  // Adiciona muitos usuários
  for (let i = 1; i <= 100000; i++) {
    await manager.addUser({
      id: `user-${i}`,
      email: `user${i}@example.com`,
      name: `User ${i}`
    });
  }

  console.log(repo.getStats());

  // Busca rápida por email (O(1) com índice)
  const user = await manager.searchByEmail('user50000@example.com');
  console.log('Usuário encontrado:', user?.name);

  // Lista com paginação
  const page1 = await manager.listUsers(1, 20);
  console.log('Página 1:', page1.length, 'usuários');
}

// Para escalabilidade maior, trocar UserRepository por DatabaseRepository
// que se conecta a PostgreSQL, MongoDB, etc.
