import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import StockManagement from './components/StockManagement';
import SalesForm from './components/SalesForm';
import SalesHistory from './components/SalesHistory';
import { StockItem, SaleTransaction, Page } from './types';
import { storage } from './utils/storage';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [stock, setStock] = useState<StockItem[]>([]);
  const [sales, setSales] = useState<SaleTransaction[]>([]);

  useEffect(() => {
    const loadedStock = storage.getStock();
    const loadedSales = storage.getSales();
    setStock(loadedStock);
    setSales(loadedSales);
  }, []);

  const handleUpdateStock = (updatedStock: StockItem[]) => {
    setStock(updatedStock);
    storage.saveStock(updatedStock);
  };

  const handleRecordSale = (sale: SaleTransaction, updatedStock: StockItem[]) => {
    const updatedSales = [...sales, sale];
    setSales(updatedSales);
    setStock(updatedStock);
    storage.saveSales(updatedSales);
    storage.saveStock(updatedStock);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard stock={stock} sales={sales} />;
      case 'stock':
        return <StockManagement stock={stock} onUpdateStock={handleUpdateStock} />;
      case 'sales':
        return <SalesForm stock={stock} onRecordSale={handleRecordSale} />;
      case 'history':
        return <SalesHistory sales={sales} />;
      default:
        return <Dashboard stock={stock} sales={sales} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
