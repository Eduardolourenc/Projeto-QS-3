// Código de má qualidade - Manutenibilidade
class UserService {
  validateEmail(email: string): boolean {
    // Email validation logic (complexo)
    return email.includes('@');
  }

  validatePhone(phone: string): boolean {
    // Phone validation logic (complexo)
    return phone.length >= 10;
  }

  sendEmail(email: string, subject: string, body: string): void {
    // Email sending logic (complexo)
    console.log('Email enviado');
  }

  sendSMS(phone: string, message: string): void {
    // SMS sending logic (complexo)
    console.log('SMS enviado');
  }

  saveToDatabase(user: any): void {
    // Database save logic (complexo)
    console.log('Usuário salvo');
  }

  updateUserProfile(user: any): void {
    this.validateEmail(user.email);
    this.validatePhone(user.phone);
    this.sendEmail(user.email, 'Perfil atualizado', 'Seu perfil foi atualizado com sucesso');
    this.sendSMS(user.phone, 'Perfil atualizado');
    this.saveToDatabase(user);
  }
}

// Problema: muitas responsabilidades em uma classe
const userService = new UserService();
