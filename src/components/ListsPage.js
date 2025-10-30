import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus } from 'lucide-react';
import { useApp } from '../AppContext';

function ListsPage() {
  const navigate = useNavigate();
  const { shoppingLists, deleteShoppingList } = useApp();

  // Format date nicely
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  // Handle delete with confirmation
  const handleDelete = (list) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${list.name}"? This action cannot be undone.`
    );
    
    if (confirmed) {
      deleteShoppingList(list.id);
    }
  };

  // Handle view list
  const handleView = (listId) => {
    navigate(`/list/${listId}`);
  };

  // Sort lists by creation date (newest first)
  const sortedLists = [...shoppingLists].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 pb-safe">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate('/')}
              className="text-gray-600 active:text-gray-900 transition-colors"
            >
              Back
            </button>
            <h1 className="text-lg font-semibold text-gray-900">
              My Lists
            </h1>
            <button
              onClick={() => navigate('/swipe')}
              className="text-gray-900 active:text-gray-600 transition-colors"
            >
              <Plus size={24} />
            </button>
          </div>
        </div>

        {/* Lists Display */}
        {sortedLists.length === 0 ? (
          // Empty State
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No lists yet
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Create your first list to get started!
            </p>
            <button
              onClick={() => navigate('/swipe')}
              className="bg-gray-900 active:bg-gray-800 text-white font-medium py-3 px-6 rounded-2xl transition-colors duration-150 inline-flex items-center gap-2"
            >
              <Plus size={20} />
              Create First List
            </button>
          </div>
        ) : (
          // Lists
          <div className="space-y-3">
            {sortedLists.map((list) => (
              <div
                key={list.id}
                onClick={() => handleView(list.id)}
                className="bg-white active:bg-gray-50 rounded-2xl shadow-sm border border-gray-100 p-4 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 truncate flex-1">
                    {list.name}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(list);
                    }}
                    className="p-2 text-gray-400 active:text-red-500 transition-colors flex-shrink-0"
                    aria-label="Delete list"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{list.items.length} item{list.items.length !== 1 ? 's' : ''}</span>
                  <span>•</span>
                  <span>{formatDate(list.createdAt)}</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default ListsPage;
