import React from 'react';
import { X } from 'lucide-react';

function ProductRow({ item, onQuantityChange, onDelete, isCustom = false, onNameChange }) {
  const { quantity, product } = item;

  return (
    <div className="flex items-center gap-3 p-4 bg-white active:bg-gray-50 rounded-2xl border border-gray-100 transition-colors">
      {/* Product Name or Input */}
      <div className="flex-1 flex items-center gap-3 min-w-0">
        {isCustom ? (
          <>
            <input
              type="text"
              value={product.name}
              onChange={(e) => onNameChange && onNameChange(item, e.target.value)}
              placeholder="Product name"
              className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none text-sm"
            />
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full whitespace-nowrap">
              Custom
            </span>
          </>
        ) : (
          <div className="flex items-center gap-3 min-w-0">
            {product.image && (
              <span className="text-2xl flex-shrink-0">{product.image}</span>
            )}
            <div className="min-w-0">
              <p className="font-medium text-gray-900 truncate">{product.name}</p>
              {product.description && (
                <p className="text-xs text-gray-500 truncate">{product.description}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quantity Input */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <input
          id={`qty-${item.productId}`}
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => onQuantityChange(item, parseInt(e.target.value) || 1)}
          className="w-16 px-2 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none text-center text-sm font-medium"
        />
      </div>

      {/* Delete Button */}
      <button
        onClick={() => onDelete(item)}
        className="p-2 bg-gray-100 active:bg-gray-200 text-gray-600 rounded-xl transition-colors flex items-center justify-center flex-shrink-0"
        aria-label="Delete item"
      >
        <X size={18} />
      </button>
    </div>
  );
}

export default ProductRow;
