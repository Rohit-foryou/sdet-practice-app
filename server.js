const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ---- Fake auth (matches the-internet.herokuapp convention you already used) ----
const VALID_USER = "tomsmith";
const VALID_PASS = "SuperSecretPassword!";
const TOKEN = "sdet-practice-token-123";

// ---- In-memory "database" ----
const seedProducts = () => [
  { id: 1, name: "Wireless Mouse", price: 799, category: "electronics", inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 3499, category: "electronics", inStock: true },
  { id: 3, name: "Coffee Mug", price: 299, category: "kitchen", inStock: false },
  { id: 4, name: "Notebook", price: 149, category: "stationery", inStock: true },
];
let products = seedProducts();
let nextId = 5;

// Reset endpoint — call this in test setup for a clean, predictable state
app.post("/api/reset", (req, res) => {
  products = seedProducts();
  nextId = 5;
  res.status(200).json({ message: "State reset" });
});

// ---- Auth ----
app.post("/api/login", (req, res) => {
  const { username, password } = req.body || {};
  if (username === VALID_USER && password === VALID_PASS) {
    return res.status(200).json({ token: TOKEN, username });
  }
  return res.status(401).json({ error: "Invalid credentials" });
});

const requireAuth = (req, res, next) => {
  const auth = req.headers["authorization"] || "";
  if (auth === `Bearer ${TOKEN}`) return next();
  return res.status(401).json({ error: "Missing or invalid token" });
};

// ---- Products API ----
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.status(200).json(product);
});

app.post("/api/products", requireAuth, (req, res) => {
  const { name, price, category } = req.body || {};
  if (!name || typeof price !== "number") {
    return res.status(400).json({ error: "name (string) and price (number) are required" });
  }
  const product = { id: nextId++, name, price, category: category || "uncategorized", inStock: true };
  products.push(product);
  res.status(201).json(product);
});

app.put("/api/products/:id", requireAuth, (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  const { name, price, category, inStock } = req.body || {};
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;
  if (inStock !== undefined) product.inStock = inStock;
  res.status(200).json(product);
});

app.delete("/api/products/:id", requireAuth, (req, res) => {
  const idx = products.findIndex((p) => p.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Product not found" });
  products.splice(idx, 1);
  res.status(204).send();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`SDET practice app running at http://localhost:${PORT}`);
});
