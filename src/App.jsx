
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import QuoteCart from './pages/QuoteCart';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/design/pharma-pavilion"
            element={<ProductDetail />}
          />

          <Route
            path="/quote"
            element={<QuoteCart />}
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
