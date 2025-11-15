import { useState } from 'react';
import { SaleTransaction } from '../types';
import { formatCurrency, formatDate } from '../utils/helpers';

interface SalesHistoryProps {
  sales: SaleTransaction[];
}

export default function SalesHistory({ sales }: SalesHistoryProps) {
  const [expandedSale, setExpandedSale] = useState<string | null>(null);

  const sortedSales = [...sales].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const toggleExpand = (saleId: string) => {
    setExpandedSale(expandedSale === saleId ? null : saleId);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Sales History</h2>
        <div className="text-sm text-gray-600">
          Total Sales: {sales.length}
        </div>
      </div>

      {sales.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <p className="text-gray-500 text-lg">No sales recorded yet</p>
          <p className="text-gray-400 text-sm mt-2">Sales will appear here once you record them</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedSales.map(sale => (
                  <>
                    <tr key={sale.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {formatDate(sale.timestamp)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {sale.items.length} item{sale.items.length > 1 ? 's' : ''}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                        {formatCurrency(sale.totalAmount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button
                          onClick={() => toggleExpand(sale.id)}
                          className="text-blue-600 hover:text-blue-800 font-medium"
                        >
                          {expandedSale === sale.id ? 'Hide' : 'Show'} Details
                        </button>
                      </td>
                    </tr>
                    {expandedSale === sale.id && (
                      <tr>
                        <td colSpan={4} className="px-6 py-4 bg-gray-50">
                          <div className="space-y-2">
                            <h4 className="font-semibold text-gray-900 mb-3">Sale Items:</h4>
                            {sale.items.map((item, index) => (
                              <div key={index} className="flex justify-between items-center p-3 bg-white border border-gray-200 rounded-lg">
                                <div>
                                  <div className="font-medium text-gray-900">{item.stockItemName}</div>
                                  <div className="text-sm text-gray-600">
                                    Quantity: {item.quantity} @ {formatCurrency(item.price)} each
                                  </div>
                                </div>
                                <div className="font-semibold text-gray-900">
                                  {formatCurrency(item.quantity * item.price)}
                                </div>
                              </div>
                            ))}
                            <div className="flex justify-between items-center pt-3 border-t border-gray-300">
                              <span className="font-bold text-gray-900">Total:</span>
                              <span className="text-lg font-bold text-green-600">
                                {formatCurrency(sale.totalAmount)}
                              </span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {sales.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Summary Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600">Total Transactions</div>
              <div className="text-2xl font-bold text-blue-600">{sales.length}</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-600">Total Revenue</div>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(sales.reduce((sum, sale) => sum + sale.totalAmount, 0))}
              </div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <div className="text-sm text-gray-600">Average Sale</div>
              <div className="text-2xl font-bold text-purple-600">
                {formatCurrency(sales.reduce((sum, sale) => sum + sale.totalAmount, 0) / sales.length)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
