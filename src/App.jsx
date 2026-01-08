import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header/Header";
import ProductsSection from "./Components/Sections/Section2/Section2";
import Cart from "./assets/Pages/Cart/Cart";
import Home from "./assets/Pages/Home";
import ProductsPage from "./assets/Pages/ProductsPage/ProductsPage";
import ProductDetailsPage from "./Components/ProductDetailsPage/ProductDetailsPage";
import ModernFooter from "./Components/Footer/Footer";
import { CartProvider } from "./Components/CartContext/CartContext";
import "./App.scss";
function App() {
  return (
    <CartProvider>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ProductsSection" element={<ProductsSection />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route
              path="/product/:productId"
              element={<ProductDetailsPage />}
            />

            <Route path="/cart" element={<Cart />} />
          </Routes>
        </main>
        <ModernFooter />
      </div>
    </CartProvider>
  );
}

export default App;
