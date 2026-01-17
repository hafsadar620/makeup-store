import { useEffect, useState } from "react";

const API_ORIGIN = "http://localhost:3980";
const API_BASE = `${API_ORIGIN}/api`;

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/products`);
      const data = await res.json();
      setProducts(data);
    } catch (e) {
      console.error(e);
      alert("Fetch failed. Backend on port 3980 running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <div className="row">
        <h2>Products</h2>
        <button className="btn" onClick={fetchProducts}>
          Fetch Products
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <div className="grid">
        {products.map((p) => (
          <div className="product" key={p.id}>
            <img className="productImg" src={p.imageUrl} alt={p.name} />
            <div className="productBody">
              <div className="productTop">
                <h3 className="productTitle">{p.name}</h3>
                <span className="pill">{p.category}</span>
              </div>
              <p className="muted">Brand: {p.brand}</p>
              <p className="price">Rs {p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}