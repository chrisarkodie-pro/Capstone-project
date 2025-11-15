import { StockItem, SaleTransaction } from '../types';

const STOCK_KEY = 'restaurant_stock';
const SALES_KEY = 'restaurant_sales';

export const storage = {
  getStock: (): StockItem[] => {
    const data = localStorage.getItem(STOCK_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveStock: (stock: StockItem[]): void => {
    localStorage.setItem(STOCK_KEY, JSON.stringify(stock));
  },

  getSales: (): SaleTransaction[] => {
    const data = localStorage.getItem(SALES_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveSales: (sales: SaleTransaction[]): void => {
    localStorage.setItem(SALES_KEY, JSON.stringify(sales));
  },

  clearAll: (): void => {
    localStorage.removeItem(STOCK_KEY);
    localStorage.removeItem(SALES_KEY);
  }
};
