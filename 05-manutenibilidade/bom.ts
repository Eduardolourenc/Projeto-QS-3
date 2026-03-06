// Código de boa qualidade - Manutenibilidade

// Separação de responsabilidades - Cada classe faz uma coisa
interface IValidator {
  validate(input: string): boolean;
}

interface INotificationService {
  send(recipient: string, message: string): void;
}

interface IDatabase {
  save(data: any): void;
}

// Validadores especializados
class EmailValidator implements IValidator {
  validate(email: string): boolean {
    return email.includes('@') && email.includes('.');
  }
}

class PhoneValidator implements IValidator {
  validate(phone: string): boolean {
    return phone.length >= 10 && /^\d+$/.test(phone);
  }
}

// Serviços de notificação especializados
class EmailNotificationService implements INotificationService {
  send(email: string, message: string): void {
    console.log(`Email enviado para ${email}: ${message}`);
  }
}

class SMSNotificationService implements INotificationService {
  send(phone: string, message: string): void {
    console.log(`SMS enviado para ${phone}: ${message}`);
  }
}

// Persistência de dados
class UserDatabase implements IDatabase {
  save(user: any): void {
    console.log('Usuário salvo no banco de dados');
  }
}

// Serviço de usuário orquestra as dependências
class UserService {
  constructor(
    private emailValidator: IValidator,
    private phoneValidator: IValidator,
    private emailService: INotificationService,
    private smsService: INotificationService,
    private database: IDatabase
  ) {}

  updateUserProfile(user: any): void {
    // Valida
    this.emailValidator.validate(user.email);
    this.phoneValidator.validate(user.phone);

    // Notifica
    this.emailService.send(user.email, 'Perfil atualizado');
    this.smsService.send(user.phone, 'Perfil atualizado');

    // Persiste
    this.database.save(user);
  }
}

// Uso com injeção de dependência
const userService = new UserService(
  new EmailValidator(),
  new PhoneValidator(),
  new EmailNotificationService(),
  new SMSNotificationService(),
  new UserDatabase()
);
