// Código de má qualidade - Robustez
function processPayment(amount: number, cardNumber: string): void {
  const price = amount;
  const card = cardNumber;
  
  // Sem validação nenhuma
  console.log(`Processando pagamento de ${price} com cartão ${card}`);
  
  // Sem tratamento de erro
  const response = fetch('https://api.payment.com/charge', {
    method: 'POST',
    body: JSON.stringify({ amount: price, card: card })
  });
}

function divideNumbers(a: number, b: number): number {
  return a / b;  // E se b for 0?
}

function getUserData(userId: any): void {
  const user = JSON.parse(userId);  // E se userId não for JSON válido?
  console.log(user.name);  // E se user.name não existir?
}

// Uso
processPayment(-100, '1234');  // Valor negativo!
console.log(divideNumbers(10, 0));  // Divisão por zero!
getUserData('invalid json');
