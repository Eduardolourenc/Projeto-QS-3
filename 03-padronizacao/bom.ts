// Código de boa qualidade - Padronização
import axios from 'axios';

/**
 * Busca dados de um usuário pela ID.
 * @param userId - ID do usuário a buscar
 * @returns Promise com os dados do usuário
 */
async function fetchUserData(userId: number): Promise<any> {
  const baseUrl = 'https://api.example.com/users';
  const url = `${baseUrl}/${userId}`;
  
  try {
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error(`Erro ao buscar usuário ${userId}:`, error);
    throw error;
  }
}

/**
 * Representa um produto no sistema.
 */
class Product {
  private id: number;
  private name: string;
  private price: number;

  constructor(id: number, name: string, price: number) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getId(): number {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getPrice(): number {
    return this.price;
  }

  setPrice(newPrice: number): void {
    if (newPrice < 0) {
      throw new Error("Preço não pode ser negativo");
    }
    this.price = newPrice;
  }
}

export { fetchUserData, Product };
