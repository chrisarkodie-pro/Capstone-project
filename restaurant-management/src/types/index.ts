export interface StockItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  price: number;
  category: string;
  lowStockThreshold: number;
  lastUpdated: string;
}

export interface SaleItem {
  stockItemId: string;
  stockItemName: string;
  quantity: number;
  price: number;
}

export interface SaleTransaction {
  id: string;
  items: SaleItem[];
  totalAmount: number;
  timestamp: string;
}

export type Page = 'dashboard' | 'stock' | 'sales' | 'history';
