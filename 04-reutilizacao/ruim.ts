// Código de má qualidade - Reutilização
function calculateTotalSalesPrice(orders: any[]): number {
  let total = 0;
  for (let order of orders) {
    total += order.price * order.quantity;
  }
  return total;
}

function calculateTotalInventoryPrice(items: any[]): number {
  let total = 0;
  for (let item of items) {
    total += item.price * item.quantity;
  }
  return total;
}

function calculateTotalWarehousePrice(products: any[]): number {
  let total = 0;
  for (let product of products) {
    total += product.price * product.quantity;
  }
  return total;
}

// Uso
const orders = [{ price: 100, quantity: 2 }, { price: 50, quantity: 3 }];
const inventory = [{ price: 200, quantity: 1 }];
const warehouse = [{ price: 75, quantity: 4 }];

console.log(calculateTotalSalesPrice(orders));
console.log(calculateTotalInventoryPrice(inventory));
console.log(calculateTotalWarehousePrice(warehouse));
