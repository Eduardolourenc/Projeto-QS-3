// Código de má qualidade - Testabilidade
class UserRepository {
  saveUser(user: any): void {
    // Dependência fixa - difícil de testar
    const db = new DatabaseConnection('localhost', 'root', 'password');
    db.execute(`INSERT INTO users VALUES ('${user.name}', '${user.email}')`);
  }
}

class EmailService {
  sendWelcomeEmail(user: any): void {
    // Dependência fixa - vai realmente enviar email!
    const mailer = new GmailSender();
    mailer.send(user.email, 'Bem-vindo!', 'Obrigado por se registrar');
  }
}

class UserController {
  private repo = new UserRepository();
  private emailService = new EmailService();

  createUser(name: string, email: string): void {
    const user = { name, email };
    this.repo.saveUser(user);
    this.emailService.sendWelcomeEmail(user);
  }
}

// Impossível testar sem:
// 1. Banco de dados real
// 2. Conexão de email real
// 3. Modificar o código
