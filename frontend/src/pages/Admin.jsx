import { useEffect, useState } from "react";

const API_BASE = "http://localhost:3980/api";

export default function Admin() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  async function fetchProducts() {
    const res = await fetch(`${API_BASE}/products`);
    const data = await res.json();
    setProducts(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function addProduct(e) {
    e.preventDefault();

    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          brand,
          category,
          price: Number(price),
          imageUrl,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.message || "Add failed");
        return;
      }

      setName("");
      setBrand("");
      setCategory("");
      setPrice("");
      setImageUrl("");

      fetchProducts();
    } catch (e) {
      console.error(e);
      alert("Add request failed");
    }
  }

  async function deleteProduct(id) {
    const ok = confirm("Delete this product?");
    if (!ok) return;

    try {
      const res = await fetch(`${API_BASE}/products/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json();
        alert(err.message || "Delete failed");
        return;
      }
      fetchProducts();
    } catch (e) {
      console.error(e);
      alert("Delete request failed");
    }
  }

  return (
    <div>
      <h2>Admin Panel</h2>

      <form className="card" onSubmit={addProduct}>
        <h3>Add Product</h3>

        <input
          placeholder="Name (e.g., Lip Gloss)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Brand (e.g., MayBeauty)"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
        <input
          placeholder="Category (Face, Eyes, Lips)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          placeholder="Price (e.g., 1500)"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input
          placeholder="Image URL (optional)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <button className="btn" type="submit">
          Add
        </button>

        <p className="muted" style={{ marginTop: 10 }}>
          Tip: Image URL ke liye Unsplash image link use kar lo.
        </p>
      </form>

      <div className="card">
        <div className="row">
          <h3>Manage Products</h3>
          <button className="btn secondary" onClick={fetchProducts}>
            Fetch
          </button>
        </div>

        {products.map((p) => (
          <div className="listItem" key={p.id}>
            <div className="listLeft">
              <img className="thumb" src={p.imageUrl} alt={p.name} />
              <div>
                <b>{p.name}</b> <span className="muted">({p.brand})</span>
                <div className="muted">
                  {p.category} • Rs {p.price}
                </div>
              </div>
            </div>

            <button className="btn danger" onClick={() => deleteProduct(p.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}