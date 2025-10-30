import React, { createContext, useContext, useState } from 'react';
import { initialProducts } from './dummyData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [shoppingLists, setShoppingLists] = useState([]);

  const addProduct = (product) => {
    setProducts(prevProducts => [...prevProducts, product]);
  };

  const deleteProduct = (id) => {
    setProducts(prevProducts => prevProducts.filter(product => product.id !== id));
  };

  const addShoppingList = (list) => {
    setShoppingLists(prevLists => [...prevLists, list]);
  };

  const deleteShoppingList = (id) => {
    setShoppingLists(prevLists => prevLists.filter(list => list.id !== id));
  };

  const updateShoppingList = (id, updatedList) => {
    setShoppingLists(prevLists =>
      prevLists.map(list => (list.id === id ? updatedList : list))
    );
  };

  const value = {
    products,
    shoppingLists,
    addProduct,
    deleteProduct,
    addShoppingList,
    deleteShoppingList,
    updateShoppingList
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
