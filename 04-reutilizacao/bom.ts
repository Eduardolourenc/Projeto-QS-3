// Código de boa qualidade - Reutilização

interface Purchasable {
  price: number;
  quantity: number;
}

/**
 * Calcula o valor total de uma coleção de itens.
 * Reutilizável para qualquer tipo que tenha price e quantity.
 * 
 * @param items - Array de itens com preço e quantidade
 * @returns Valor total calculado
 */
function calculateTotalPrice<T extends Purchasable>(items: T[]): number {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Tipos específicos que reutilizam a interface
interface Order extends Purchasable {
  orderId: string;
}

interface InventoryItem extends Purchasable {
  sku: string;
}

interface WarehouseProduct extends Purchasable {
  warehouseId: number;
}

// Dados
const orders: Order[] = [
  { orderId: '001', price: 100, quantity: 2 },
  { orderId: '002', price: 50, quantity: 3 }
];

const inventory: InventoryItem[] = [
  { sku: 'ABC123', price: 200, quantity: 1 }
];

const warehouse: WarehouseProduct[] = [
  { warehouseId: 1, price: 75, quantity: 4 }
];

// Uso - mesma função para todos!
console.log(calculateTotalPrice(orders));
console.log(calculateTotalPrice(inventory));
console.log(calculateTotalPrice(warehouse));
