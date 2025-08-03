// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useCartPersistence } from './hooks/useCartPersistence';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CartFlyout from './components/CartFlyot';
import './App.css';
import WishlistPage from './pages/WishlistPage';

function App() {
  useCartPersistence(); // Initialize cart persistence

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/wishlist" element={<WishlistPage />} />
          </Routes>
        </main>
        <CartFlyout />
      </div>
    </Router>
  );
}

export default App;