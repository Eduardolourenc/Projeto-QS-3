// Código de má qualidade - Segurança
function loginUser(email: string, password: string): boolean {
  // SQL Injection! Concatenação direta
  const query = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;
  
  const result = executeQuery(query);
  return result.length > 0;
}

function getUserData(userId: string): void {
  // Acesso direto a propriedades do usuário sem verificação
  const user = database.query(`SELECT * FROM users WHERE id = ${userId}`);
  console.log('Email:', user.email);  // Exposição de dados
  console.log('Phone:', user.phone);
  console.log('SSN:', user.ssn);  // MUITO perigoso!
}

function storePassword(password: string): void {
  // Armazenar senha em plaintext!
  database.execute(`INSERT INTO users (password) VALUES ('${password}')`);
}

function handleUserInput(userInput: string): void {
  // XSS Vulnerability - executa JavaScript!
  document.getElementById('content').innerHTML = userInput;
}
