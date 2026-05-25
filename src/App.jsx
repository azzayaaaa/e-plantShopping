import { Link, Route, Routes } from "react-router-dom";
import AboutUs from "./AboutUs.jsx";
import CartItem from "./CartItem.jsx";
import ProductList from "./ProductList.jsx";

function LandingPage() {
  return (
    <>
      <main className="landing-page">
        <div className="landing-overlay">
          <section className="hero content-wrap" aria-labelledby="hero-title">
            <p className="eyebrow">Indoor plants delivered fresh</p>
            <h1 id="hero-title">Paradise Nursery</h1>
            <p className="hero-copy">
              Build a greener, calmer home with hand-selected plants for clean
              air, fragrance, and natural comfort.
            </p>
            <Link className="primary-button" to="/products">
              Get Started
            </Link>
          </section>
        </div>
      </main>
      <AboutUs />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
