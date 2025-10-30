import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../AppContext';

function AddProductPage() {
  const navigate = useNavigate();
  const { addProduct } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Produce',
    image: '🛒'
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = [
    'Produce',
    'Dairy',
    'Meat',
    'Pantry',
    'Frozen',
    'Beverages',
    'Bakery',
    'Snacks'
  ];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Create new product
    const newProduct = {
      id: `product-${Date.now()}`,
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category,
      image: formData.image || '🛒'
    };

    // Add product to context
    addProduct(newProduct);

    // Show success message
    setShowSuccess(true);

    // Clear form and hide success message after delay
    setTimeout(() => {
      setFormData({
        name: '',
        description: '',
        category: 'Produce',
        image: '🛒'
      });
      setShowSuccess(false);
    }, 2000);
  };

  // Handle cancel
  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 pb-safe">
      <div className="max-w-lg mx-auto">
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-4 p-4 bg-gray-900 text-white rounded-2xl text-center shadow-sm">
            ✓ Product added successfully!
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleCancel}
            className="text-gray-600 active:text-gray-900 transition-colors"
          >
            Cancel
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            Add Product
          </h1>
          <div className="w-16"></div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-50 border rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none transition ${
                  errors.name ? 'border-red-400' : 'border-gray-200'
                }`}
                placeholder="e.g., Organic Apples"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none transition resize-none"
                placeholder="e.g., Fresh organic apples from local farms"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-50 border rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none transition ${
                  errors.category ? 'border-red-400' : 'border-gray-200'
                }`}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-500">{errors.category}</p>
              )}
            </div>

            {/* Image/Emoji */}
            <div>
              <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
                Image (Emoji)
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 outline-none transition"
                  placeholder="Paste emoji here"
                  maxLength="2"
                />
                <div className="text-5xl">{formData.image}</div>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Paste an emoji to represent this product (e.g., 🍎 🥛 🥩)
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-gray-900 active:bg-gray-800 text-white font-medium py-4 px-6 rounded-2xl transition-colors duration-150"
              >
                Add Product
              </button>
            </div>
          </form>
        </div>

        {/* Helper Text */}
        <div className="mt-4 text-center">
          <p className="text-gray-500 text-sm">
            Added products will be available when creating lists
          </p>
        </div>
      </div>
    </div>
  );
}

export default AddProductPage;
