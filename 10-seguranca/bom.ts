// Código de boa qualidade - Segurança
import bcrypt from 'bcrypt';

/**
 * Interface para respostas de autenticação.
 * Nunca expõe dados sensíveis.
 */
interface LoginResponse {
  success: boolean;
  userId?: string;
  token?: string;
}

/**
 * Faz login com proteção contra SQL Injection.
 * Usa prepared statements e hash bcrypt para senha.
 */
async function loginUser(email: string, password: string): Promise<LoginResponse> {
  try {
    // Validar entrada
    if (!email || !password) {
      return { success: false };
    }

    // Usar prepared statement (parametrized query)
    // Exemplo com TypeORM/Prisma que escapam automaticamente
    const user = await database.query(
      'SELECT id, email, password_hash FROM users WHERE email = ?',
      [email]  // Parâmetro seguro
    );

    if (!user) {
      // Não revelar se email existe ou não
      return { success: false };
    }

    // Comparar hash com bcrypt (seguro)
    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return { success: false };
    }

    // Retornar apenas dados seguros (sem senha!)
    return {
      success: true,
      userId: user.id,
      token: generateSecureToken(user.id)
    };
  } catch (error) {
    console.error('Erro ao fazer login');
    return { success: false };  // Não expor detalhes de erro
  }
}

/**
 * Interface de dados do usuário expostos ao cliente.
 * Apenas informações públicas.
 */
interface PublicUserData {
  id: string;
  name: string;
  email: string;
  // SEM: password, ssn, phone, dados financeiros, etc.
}

/**
 * Obtém dados públicos do usuário.
 * Nunca expõe informações sensíveis.
 */
async function getUserPublicData(userId: string): Promise<PublicUserData | null> {
  try {
    // Validar entrada
    if (!userId || typeof userId !== 'string') {
      return null;
    }

    // Usar prepared statement
    const user = await database.query(
      'SELECT id, name, email FROM users WHERE id = ? AND deleted_at IS NULL',
      [userId]
    );

    return user || null;
  } catch (error) {
    console.error('Erro ao buscar usuário');
    return null;
  }
}

/**
 * Armazena password de forma segura usando bcrypt.
 */
async function storePassword(userId: string, password: string): Promise<void> {
  try {
    // Validar força da senha
    if (password.length < 8) {
      throw new Error('Senha muito fraca');
    }

    // Hash com salt (muito mais seguro)
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Usar prepared statement
    await database.query(
      'UPDATE users SET password_hash = ? WHERE id = ?',
      [passwordHash, userId]
    );
  } catch (error) {
    console.error('Erro ao armazenar senha');
    throw error;
  }
}

/**
 * Sanitiza input do usuário contra XSS.
 */
function handleUserInput(userInput: string): void {
  // Escapar HTML - previne XSS
  const sanitized = escapeHtml(userInput);
  
  // Ou usar textContent em vez de innerHTML
  document.getElementById('content')!.textContent = sanitized;
}

/**
 * Escapa caracteres perigosos de HTML.
 */
function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Valida e sanitiza inputs.
 */
function validateAndSanitize(input: any, expectedType: string): boolean {
  if (typeof input !== expectedType) {
    return false;
  }

  // Remover whitespace e validar tamanho
  const sanitized = (input as string).trim();
  if (sanitized.length === 0 || sanitized.length > 1000) {
    return false;
  }

  return true;
}
