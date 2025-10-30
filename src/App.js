import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';
import MainPage from './components/MainPage';
import SwipeListPage from './components/SwipeListPage';
import ReviewListPage from './components/ReviewListPage';
import AddProductPage from './components/AddProductPage';
import ListsPage from './components/ListsPage';
import ListDetailPage from './components/ListDetailPage';
import './App.css';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/swipe" element={<SwipeListPage />} />
            <Route path="/review" element={<ReviewListPage />} />
            <Route path="/add-product" element={<AddProductPage />} />
            <Route path="/lists" element={<ListsPage />} />
            <Route path="/list/:id" element={<ListDetailPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
