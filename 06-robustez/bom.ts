// Código de boa qualidade - Robustez

/**
 * Processa pagamento com validação completa.
 * @throws Error se os dados forem inválidos
 */
async function processPayment(amount: number, cardNumber: string): Promise<void> {
  // Validação de entrada
  if (amount <= 0) {
    throw new Error("Valor do pagamento deve ser maior que 0");
  }

  if (!cardNumber || cardNumber.length < 13) {
    throw new Error("Número de cartão inválido");
  }

  // Sanitizar dados sensíveis para logging
  const maskedCard = cardNumber.slice(-4).padStart(cardNumber.length, '*');
  console.log(`Processando pagamento de R$ ${amount.toFixed(2)} com cartão ${maskedCard}`);

  try {
    const response = await fetch('https://api.payment.com/charge', {
      method: 'POST',
      body: JSON.stringify({ amount, card: cardNumber })
    });

    if (!response.ok) {
      throw new Error(`Falha no pagamento: ${response.statusText}`);
    }

    console.log("Pagamento processado com sucesso");
  } catch (error) {
    console.error("Erro ao processar pagamento:", error);
    throw new Error("Falha ao processar o pagamento. Tente novamente.");
  }
}

/**
 * Divide dois números com tratamento de divisão por zero.
 */
function divideNumbers(a: number, b: number): number {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error("Ambos os parâmetros devem ser números");
  }

  if (b === 0) {
    throw new Error("Divisão por zero não é permitida");
  }

  return a / b;
}

/**
 * Obtém dados de usuário com parsing seguro.
 */
function getUserData(userJsonString: string): { name: string } {
  try {
    const user = JSON.parse(userJsonString);

    if (!user.name || typeof user.name !== 'string') {
      throw new Error("Nome de usuário não encontrado ou inválido");
    }

    return user;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error("JSON inválido fornecido");
    }
    throw error;
  }
}

// Uso seguro
try {
  processPayment(100, '4532111111111111');
  console.log(divideNumbers(10, 2));
  console.log(getUserData('{"name": "João"}'));
} catch (error) {
  console.error("Erro:", error);
}
