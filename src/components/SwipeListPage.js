import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';
import ProductCard from './ProductCard';

function SwipeListPage() {
  const navigate = useNavigate();
  const { products } = useApp();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentList, setCurrentList] = useState([]);
  const [currentQuantity, setCurrentQuantity] = useState(1);

  // Handle skip - move to next product
  const handleSkip = () => {
    if (currentIndex < products.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentQuantity(1);
    }
  };

  // Handle add - add product to list and move to next
  const handleAdd = () => {
    const product = products[currentIndex];
    const quantity = currentQuantity > 0 ? currentQuantity : 1;
    
    const newItem = {
      productId: product.id,
      quantity: quantity,
      product: product
    };
    
    setCurrentList([...currentList, newItem]);
    
    if (currentIndex < products.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Move to end state
      setCurrentIndex(currentIndex + 1);
    }
    
    setCurrentQuantity(1);
  };

  // Handle quantity change
  const handleQuantityChange = (newQuantity) => {
    setCurrentQuantity(newQuantity);
  };

  // Handle finish list
  const handleFinishList = () => {
    navigate('/review', { state: { currentList } });
  };

  // No products available
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No products available
          </h2>
          <p className="text-gray-500 mb-6">
            Add some products first!
          </p>
          <button
            onClick={() => navigate('/add-product')}
            className="bg-gray-900 active:bg-gray-800 text-white font-medium py-3 px-6 rounded-2xl transition-colors duration-150"
          >
            Add Products
          </button>
        </div>
      </div>
    );
  }

  // All products reviewed
  if (currentIndex >= products.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            All products reviewed!
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            You added <span className="font-semibold text-gray-900">{currentList.length}</span> item{currentList.length !== 1 ? 's' : ''} to your list
          </p>
          <button
            onClick={handleFinishList}
            className="bg-gray-900 active:bg-gray-800 text-white font-medium py-4 px-8 rounded-2xl shadow-sm transition-colors duration-150"
          >
            Finish List
          </button>
        </div>
      </div>
    );
  }

  const currentProduct = products[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 pb-safe">
      <div className="max-w-lg mx-auto">
        {/* Header - Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 active:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <p className="text-sm font-medium text-gray-600">
              {currentIndex + 1} of {products.length}
            </p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-gray-900 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / products.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Stacked Cards */}
        <div className="mb-6 relative" style={{ minHeight: '600px' }}>
          {/* Card Stack - Show next 2 cards behind */}
          {currentIndex + 2 < products.length && (
            <div 
              className="absolute inset-0 pointer-events-none transition-all duration-300 ease-out"
              style={{
                transform: 'scale(0.92) translateY(16px)',
                opacity: 0.3,
                zIndex: 1
              }}
            >
              <ProductCard
                product={products[currentIndex + 2]}
                quantity={1}
                onQuantityChange={() => {}}
                onSkip={() => {}}
                onAdd={() => {}}
              />
            </div>
          )}
          
          {currentIndex + 1 < products.length && (
            <div 
              className="absolute inset-0 pointer-events-none transition-all duration-300 ease-out"
              style={{
                transform: 'scale(0.96) translateY(8px)',
                opacity: 0.6,
                zIndex: 2
              }}
            >
              <ProductCard
                product={products[currentIndex + 1]}
                quantity={1}
                onQuantityChange={() => {}}
                onSkip={() => {}}
                onAdd={() => {}}
              />
            </div>
          )}
          
          {/* Current Card */}
          <div className="relative" style={{ zIndex: 3 }}>
            <ProductCard
              product={currentProduct}
              quantity={currentQuantity}
              onQuantityChange={handleQuantityChange}
              onSkip={handleSkip}
              onAdd={handleAdd}
            />
          </div>
        </div>

        {/* Finish List Button */}
        <div className="text-center">
          <button
            onClick={handleFinishList}
            className="text-gray-600 active:text-gray-900 font-medium py-3 px-6 rounded-2xl transition-colors duration-150"
          >
            Finish List ({currentList.length})
          </button>
        </div>
      </div>
    </div>
  );
}

export default SwipeListPage;
