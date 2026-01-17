import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Admin from "./pages/Admin.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">MakeupStore</div>

        <nav className="navlinks">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer">© {new Date().getFullYear()} MakeupStore</footer>
    </div>
  );
}