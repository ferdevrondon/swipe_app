import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Edit2, Plus } from 'lucide-react';
import { useApp } from '../AppContext';
import ProductRow from './ProductRow';

function ReviewListPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { addShoppingList } = useApp();

  const initialList = location.state?.currentList || [];
  
  const [listItems, setListItems] = useState(initialList);
  const [listName, setListName] = useState('My Shopping List');
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(listName);
  const [showSuccess, setShowSuccess] = useState(false);

  // Handle quantity change for an item
  const handleQuantityChange = (item, newQuantity) => {
    setListItems(prevItems =>
      prevItems.map(i =>
        i.productId === item.productId
          ? { ...i, quantity: newQuantity }
          : i
      )
    );
  };

  // Handle delete item
  const handleDelete = (item) => {
    setListItems(prevItems =>
      prevItems.filter(i => i.productId !== item.productId)
    );
  };

  // Handle name change for custom products
  const handleNameChange = (item, newName) => {
    setListItems(prevItems =>
      prevItems.map(i =>
        i.productId === item.productId
          ? { ...i, product: { ...i.product, name: newName } }
          : i
      )
    );
  };

  // Add custom product
  const handleAddCustomProduct = () => {
    const newCustomItem = {
      productId: `custom-${Date.now()}`,
      quantity: 1,
      product: {
        id: `custom-${Date.now()}`,
        name: '',
        description: 'Custom item',
        image: '📝',
        category: 'Custom'
      },
      isCustom: true
    };
    setListItems([...listItems, newCustomItem]);
  };

  // Save list name
  const handleSaveListName = () => {
    setListName(tempName);
    setIsEditingName(false);
  };


  // Validate list before saving
  const validateList = () => {
    if (listItems.length === 0) {
      alert('Cannot save an empty list. Add at least one item.');
      return false;
    }

    // Check if any custom products have empty names
    const hasEmptyCustomNames = listItems.some(
      item => item.isCustom && (!item.product.name || item.product.name.trim() === '')
    );

    if (hasEmptyCustomNames) {
      alert('Please fill in all custom product names before saving.');
      return false;
    }

    return true;
  };

  // Save list
  const handleSaveList = () => {
    if (!validateList()) {
      return;
    }

    const newList = {
      id: crypto.randomUUID ? crypto.randomUUID() : `list-${Date.now()}`,
      name: listName,
      items: listItems,
      createdAt: new Date().toISOString()
    };

    addShoppingList(newList);
    setShowSuccess(true);

    // Navigate after showing success message
    setTimeout(() => {
      navigate('/lists');
    }, 1000);
  };

  // Go back without saving
  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 pb-safe">
      <div className="max-w-2xl mx-auto">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-4 p-4 bg-gray-900 text-white rounded-2xl text-center shadow-sm">
            ✓ List saved successfully!
          </div>
        )}

        {/* Header with Editable List Name */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleBack}
              className="text-gray-600 active:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            {isEditingName ? (
              <button
                onClick={handleSaveListName}
                className="text-gray-900 font-medium active:text-gray-600 transition-colors"
              >
                Done
              </button>
            ) : (
              <button
                onClick={() => {
                  setTempName(listName);
                  setIsEditingName(true);
                }}
                className="text-gray-600 active:text-gray-900 transition-colors"
              >
                <Edit2 size={20} />
              </button>
            )}
          </div>
          
          {isEditingName ? (
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSaveListName()}
              className="text-2xl font-bold text-gray-900 border-b-2 border-gray-900 outline-none px-2 text-center w-full mb-3"
              autoFocus
            />
          ) : (
            <h1 className="text-2xl font-bold text-gray-900 text-center mb-3">{listName}</h1>
          )}

          {/* Summary */}
          <p className="text-center text-gray-500 text-sm">
            {listItems.length} item{listItems.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* List Items */}
        {listItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">📝</div>
            <p className="text-gray-500 mb-4">No items yet</p>
            <button
              onClick={handleAddCustomProduct}
              className="bg-gray-900 active:bg-gray-800 text-white font-medium py-3 px-6 rounded-2xl transition-colors duration-150 inline-flex items-center gap-2"
            >
              <Plus size={20} />
              Add Item
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-2 mb-4">
              {listItems.map((item) => (
                <ProductRow
                  key={item.productId}
                  item={item}
                  onQuantityChange={handleQuantityChange}
                  onDelete={handleDelete}
                  isCustom={item.isCustom}
                  onNameChange={handleNameChange}
                />
              ))}
            </div>

            {/* Add Custom Product Button */}
            <button
              onClick={handleAddCustomProduct}
              className="w-full bg-white active:bg-gray-50 text-gray-600 font-medium py-4 px-4 rounded-2xl transition-colors duration-150 flex items-center justify-center gap-2 border border-gray-200 border-dashed"
            >
              <Plus size={20} />
              Add Custom Item
            </button>
          </>
        )}

        {/* Save Button - Fixed at bottom */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 safe-area-inset-bottom">
          <div className="max-w-2xl mx-auto">
            <button
              onClick={handleSaveList}
              disabled={listItems.length === 0}
              className={`w-full font-medium py-4 px-8 rounded-2xl transition-colors duration-150 ${
                listItems.length === 0
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-900 active:bg-gray-800 text-white'
              }`}
            >
              Save List
            </button>
          </div>
        </div>
        
        {/* Spacer for fixed button */}
        <div className="h-24"></div>
      </div>
    </div>
  );
}

export default ReviewListPage;
