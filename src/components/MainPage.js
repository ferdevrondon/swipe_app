import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Plus, List } from 'lucide-react';
import { useApp } from '../AppContext';

function MainPage() {
  const navigate = useNavigate();
  const { products, shoppingLists } = useApp();

  return (
    <div className="min-h-screen bg-gray-50 safe-area-inset">
      <div className="max-w-lg mx-auto px-4 py-8">
        {/* Title */}
        <div className="text-center mb-8 pt-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Grocery Swipe
          </h1>
          <p className="text-gray-500 text-sm">Swipe to create your shopping list</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <p className="text-gray-500 text-xs mb-1">Saved Lists</p>
            <p className="text-2xl font-semibold text-gray-900">{shoppingLists.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <p className="text-gray-500 text-xs mb-1">Products</p>
            <p className="text-2xl font-semibold text-gray-900">{products.length}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/swipe')}
            className="w-full bg-gray-900 active:bg-gray-800 text-white font-medium py-4 px-6 rounded-2xl shadow-sm transition-colors duration-150 flex items-center justify-center gap-3"
          >
            <ShoppingCart size={22} />
            Create New List
          </button>

          <button
            onClick={() => navigate('/lists')}
            className="w-full bg-white active:bg-gray-50 text-gray-900 font-medium py-4 px-6 rounded-2xl shadow-sm border border-gray-200 transition-colors duration-150 flex items-center justify-center gap-3"
          >
            <List size={22} />
            View My Lists
          </button>

          <button
            onClick={() => navigate('/add-product')}
            className="w-full bg-white active:bg-gray-50 text-gray-900 font-medium py-4 px-6 rounded-2xl shadow-sm border border-gray-200 transition-colors duration-150 flex items-center justify-center gap-3"
          >
            <Plus size={22} />
            Add New Product
          </button>
        </div>
      </div>
    </div>
  );
}

export default MainPage;
