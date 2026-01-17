const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory database (simple for project)
let products = [
  {
    id: 1,
    name: "Matte Lipstick",
    brand: "Glamify",
    category: "Lips",
    price: 1200,
    imageUrl:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=60",
  },
  {
    id: 2,
    name: "Liquid Foundation",
    brand: "GlowPro",
    category: "Face",
    price: 2500,
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjw9V1_RR3O73JTtpeZObiRQFZt7x0s-tcig&s"
  },
  {
    id: 3,
    name: "Eyeshadow Palette",
    brand: "ColorMuse",
    category: "Eyes",
    price: 2200,
    imageUrl:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=60",
  },
];

// GET: fetch all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// POST: add a product
app.post("/api/products", (req, res) => {
  const { name, brand, category, price, imageUrl } = req.body;

  // validation
  if (!name || !brand || !category || price === undefined) {
    return res.status(400).json({
      message: "name, brand, category, price are required",
    });
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ message: "price must be a positive number" });
  }

  const newProduct = {
    id: products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1,
    name,
    brand,
    category,
    price: numericPrice,
    imageUrl:
      imageUrl?.trim() ||
      "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=60",
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// DELETE: delete a product by id
app.delete("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = products.length;

  products = products.filter((p) => p.id !== id);

  if (products.length === before) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ message: "Deleted successfully" });
});

const PORT = 3980;
app.listen(PORT, () => {
  console.log(`Backend running: http://localhost:${PORT}`);
});