// Código de boa qualidade - Testabilidade

interface IUserRepository {
  saveUser(user: User): Promise<void>;
}

interface IEmailService {
  sendWelcomeEmail(user: User): Promise<void>;
}

interface User {
  name: string;
  email: string;
}

// Implementação real do repositório
class UserRepository implements IUserRepository {
  constructor(private connectionString: string) {}

  async saveUser(user: User): Promise<void> {
    // Implementação real do banco de dados
    console.log(`Salvando usuário: ${user.name}`);
  }
}

// Implementação real do serviço de email
class EmailService implements IEmailService {
  async sendWelcomeEmail(user: User): Promise<void> {
    // Implementação real de envio de email
    console.log(`Email enviado para ${user.email}`);
  }
}

// Controller que recebe dependências injetadas
class UserController {
  constructor(
    private userRepository: IUserRepository,
    private emailService: IEmailService
  ) {}

  async createUser(name: string, email: string): Promise<void> {
    const user: User = { name, email };
    await this.userRepository.saveUser(user);
    await this.emailService.sendWelcomeEmail(user);
  }
}

// === TESTES COM MOCKS ===

// Mock do repositório para testes
class MockUserRepository implements IUserRepository {
  savedUsers: User[] = [];

  async saveUser(user: User): Promise<void> {
    this.savedUsers.push(user);
  }
}

// Mock do serviço de email para testes
class MockEmailService implements IEmailService {
  sentEmails: User[] = [];

  async sendWelcomeEmail(user: User): Promise<void> {
    this.sentEmails.push(user);
  }
}

// Testes fáceis de executar sem dependências externas
async function testCreateUser() {
  const mockRepo = new MockUserRepository();
  const mockEmail = new MockEmailService();
  const controller = new UserController(mockRepo, mockEmail);

  await controller.createUser('João', 'joao@email.com');

  // Verificações
  console.log('Usuário salvo:', mockRepo.savedUsers.length === 1);
  console.log('Email enviado:', mockEmail.sentEmails.length === 1);
  console.log('Email correto:', mockEmail.sentEmails[0].email === 'joao@email.com');
}

// Uso em produção
const prodController = new UserController(
  new UserRepository('prod_connection_string'),
  new EmailService()
);
