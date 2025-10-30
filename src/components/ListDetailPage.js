import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Printer } from 'lucide-react';
import { useApp } from '../AppContext';

function ListDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { shoppingLists, deleteShoppingList } = useApp();

  // Find the specific list
  const list = shoppingLists.find(l => l.id === id);

  // Format date nicely
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Handle delete with confirmation
  const handleDelete = () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${list.name}"? This action cannot be undone.`
    );
    
    if (confirmed) {
      deleteShoppingList(list.id);
      navigate('/lists');
    }
  };

  // Handle print
  const handlePrint = () => {
    window.print();
  };

  // List not found
  if (!list) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            List not found
          </h2>
          <p className="text-gray-500 mb-6 text-sm">
            This list doesn't exist or has been deleted.
          </p>
          <button
            onClick={() => navigate('/lists')}
            className="bg-gray-900 active:bg-gray-800 text-white font-medium py-3 px-6 rounded-2xl transition-colors duration-150 inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} />
            Back to Lists
          </button>
        </div>
      </div>
    );
  }

  // Group items by category (optional enhancement)
  const groupedItems = list.items.reduce((acc, item) => {
    const category = item.product.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {});

  const categories = Object.keys(groupedItems).sort();

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 pb-safe">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6 print:hidden">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => navigate('/lists')}
              className="text-gray-600 active:text-gray-900 transition-colors flex items-center gap-1"
            >
              <ArrowLeft size={20} />
              Lists
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="text-gray-600 active:text-gray-900 transition-colors"
              >
                <Printer size={22} />
              </button>
              <button
                onClick={handleDelete}
                className="text-gray-600 active:text-red-500 transition-colors"
              >
                <Trash2 size={22} />
              </button>
            </div>
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {list.name}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span>{list.items.length} item{list.items.length !== 1 ? 's' : ''}</span>
            <span>•</span>
            <span>{formatDate(list.createdAt)}</span>
          </div>
        </div>
        
        {/* Print Header - Only visible when printing */}
        <div className="hidden print:block mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {list.name}
          </h1>
          <p className="text-sm text-gray-600">
            {list.items.length} items • {formatDate(list.createdAt)}
          </p>
        </div>

        {/* Items List - Grouped by Category */}
        <div className="space-y-6 mb-24 print:mb-0">
          {categories.map(category => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 px-2">
                {category}
              </h3>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 print:shadow-none">
                {groupedItems[category].map((item, index) => (
                  <div
                    key={item.productId || index}
                    className="flex items-center justify-between py-3 px-4"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-2xl flex-shrink-0">{item.product.image}</span>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-900 truncate">
                          {item.product.name}
                        </p>
                        {item.product.description && (
                          <p className="text-xs text-gray-500 truncate">
                            {item.product.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0 ml-3">
                      <p className="text-sm font-semibold text-gray-900">
                        ×{item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default ListDetailPage;
