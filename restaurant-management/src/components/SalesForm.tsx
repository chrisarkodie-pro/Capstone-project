import { useState } from 'react';
import { StockItem, SaleItem, SaleTransaction } from '../types';
import { generateId, formatCurrency } from '../utils/helpers';

interface SalesFormProps {
  stock: StockItem[];
  onRecordSale: (sale: SaleTransaction, updatedStock: StockItem[]) => void;
}

export default function SalesForm({ stock, onRecordSale }: SalesFormProps) {
  const [selectedItems, setSelectedItems] = useState<SaleItem[]>([]);
  const [currentItem, setCurrentItem] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState('');

  const availableStock = stock.filter(item => item.quantity > 0);

  const handleAddItem = () => {
    if (!currentItem || !currentQuantity) return;

    const stockItem = stock.find(item => item.id === currentItem);
    if (!stockItem) return;

    const quantity = parseFloat(currentQuantity);
    if (quantity <= 0 || quantity > stockItem.quantity) {
      alert(`Invalid quantity. Available: ${stockItem.quantity} ${stockItem.unit}`);
      return;
    }

    const existingItem = selectedItems.find(item => item.stockItemId === currentItem);
    if (existingItem) {
      const totalQuantity = existingItem.quantity + quantity;
      if (totalQuantity > stockItem.quantity) {
        alert(`Total quantity exceeds available stock. Available: ${stockItem.quantity} ${stockItem.unit}`);
        return;
      }
      setSelectedItems(selectedItems.map(item =>
        item.stockItemId === currentItem
          ? { ...item, quantity: totalQuantity }
          : item
      ));
    } else {
      setSelectedItems([
        ...selectedItems,
        {
          stockItemId: stockItem.id,
          stockItemName: stockItem.name,
          quantity,
          price: stockItem.price
        }
      ]);
    }

    setCurrentItem('');
    setCurrentQuantity('');
  };

  const handleRemoveItem = (stockItemId: string) => {
    setSelectedItems(selectedItems.filter(item => item.stockItemId !== stockItemId));
  };

  const handleCompleteSale = () => {
    if (selectedItems.length === 0) {
      alert('Please add at least one item to the sale');
      return;
    }

    const totalAmount = selectedItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

    const sale: SaleTransaction = {
      id: generateId(),
      items: selectedItems,
      totalAmount,
      timestamp: new Date().toISOString()
    };

    const updatedStock = stock.map(stockItem => {
      const saleItem = selectedItems.find(item => item.stockItemId === stockItem.id);
      if (saleItem) {
        return {
          ...stockItem,
          quantity: stockItem.quantity - saleItem.quantity,
          lastUpdated: new Date().toISOString()
        };
      }
      return stockItem;
    });

    onRecordSale(sale, updatedStock);
    setSelectedItems([]);
    alert('Sale recorded successfully!');
  };

  const totalAmount = selectedItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Record Sale</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Add Items to Sale</h3>
          
          {availableStock.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No stock available. Please add stock items first.</p>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Item</label>
                <select
                  value={currentItem}
                  onChange={(e) => setCurrentItem(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose an item...</option>
                  {availableStock.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.name} - {item.quantity} {item.unit} available @ {formatCurrency(item.price)}/{item.unit}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={currentQuantity}
                  onChange={(e) => setCurrentQuantity(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter quantity"
                />
              </div>

              <button
                onClick={handleAddItem}
                disabled={!currentItem || !currentQuantity}
                className="w-full px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add to Sale
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Current Sale</h3>
          
          {selectedItems.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No items added yet</p>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                {selectedItems.map(item => (
                  <div key={item.stockItemId} className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900">{item.stockItemName}</div>
                      <div className="text-sm text-gray-600">
                        {item.quantity} × {formatCurrency(item.price)} = {formatCurrency(item.quantity * item.price)}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item.stockItemId)}
                      className="ml-4 text-red-600 hover:text-red-800 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xl font-bold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-green-600">{formatCurrency(totalAmount)}</span>
                </div>
                <button
                  onClick={handleCompleteSale}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors shadow-md"
                >
                  Complete Sale
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
