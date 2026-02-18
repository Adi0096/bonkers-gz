import express from "express";
import cors from "cors";
import pool from "./db.js";


const app = express();

app.use(cors());
app.use(express.json());

/* ========================= PRODUCTS ========================= */
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1");
    res.json({ status: "DB OK", result: rows });
  } catch (err) {
    res.status(500).json({ status: "DB ERROR", error: err.message });
  }
});


/* GET PRODUCTS */
app.get("/products", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products");

    const safeRows = rows.map(p => ({
      id: String(p.id),
      name: p.name || "",
      category: p.category || "",
      sizes: p.sizes ? p.sizes.split(",") : [],
      price: Number(p.price) || 0,
      stock: Number(p.stock) || 0,
      image: p.image || ""
    }));

    res.json(safeRows);
  } catch (err) {
    console.error("PRODUCT FETCH ERROR:", err);
    res.status(500).json({ error: "Products DB error" });
  }
});

/* ADD PRODUCT */
app.post("/products", async (req, res) => {
  try {
    const { name, category, sizes, price, stock, image } = req.body;

    console.log("Incoming product:", req.body);

    await pool.query(
      "INSERT INTO products (name, category, sizes, price, stock, image) VALUES (?, ?, ?, ?, ?, ?)",
      [
        name,
        category,
        Array.isArray(sizes) ? sizes.join(",") : sizes,
        price || 0,
        stock || 0,
        image || ""
      ]
    );

    res.json({ status: "saved" });
  } catch (err) {
    console.error("PRODUCT INSERT ERROR:", err);
    res.status(500).json({ error: "Insert failed" });
  }
});

/* UPDATE PRODUCT */
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, sizes, price, stock, image } = req.body;

    await pool.query(
      "UPDATE products SET name=?, category=?, sizes=?, price=?, stock=?, image=? WHERE id=?",
      [
        name,
        category,
        Array.isArray(sizes) ? sizes.join(",") : sizes,
        price || 0,
        stock || 0,
        image || "",
        id
      ]
    );

    res.json({ status: "updated" });
  } catch (err) {
    console.error("PRODUCT UPDATE ERROR:", err);
    res.status(500).json({ error: "Update failed" });
  }
});

/* DELETE PRODUCT */
app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM products WHERE id=?", [id]);

    res.json({ status: "deleted" });
  } catch (err) {
    console.error("PRODUCT DELETE ERROR:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});


/* ========================= USERS ========================= */

/* GET USERS */
app.get("/users", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, name, email, role FROM users");

    const safeUsers = rows.map(u => ({
      id: String(u.id),
      name: u.name || "",
      email: u.email || "",
      role: u.role || "USER"
    }));

    res.json(safeUsers);
  } catch (err) {
    console.error("USERS FETCH ERROR:", err);
    res.status(500).json({ error: "Users DB error" });
  }
});

/* REGISTER USER */
app.post("/users", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("Incoming user:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const [existing] = await pool.query(
      "SELECT id FROM users WHERE email=?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ error: "Email already exists" });
    }

    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'USER')",
      [name, email, password]
    );

    res.json({ status: "registered" });
  } catch (err) {
    console.error("USER INSERT ERROR:", err);
    res.status(500).json({ error: "User insert failed" });
  }
});

/* DELETE USER */
app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM users WHERE id=?", [id]);

    res.json({ status: "deleted" });
  } catch (err) {
    console.error("USER DELETE ERROR:", err);
    res.status(500).json({ error: "User delete failed" });
  }
});


/* ========================= ORDERS ✅ FIXED ========================= */

/* GET ORDERS */
app.get("/orders", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM orders ORDER BY id DESC");

    const safeOrders = rows.map(o => ({
      id: String(o.id),
      userId: String(o.user_id),          // IMPORTANT
      items: JSON.parse(o.items || "[]"), // SAFE PARSE
      total: Number(o.total) || 0,
      status: o.status || "PLACED",
      createdAt: o.created_at
    }));

    res.json(safeOrders);
  } catch (err) {
    console.error("ORDERS FETCH ERROR:", err);
    res.status(500).json({ error: "Orders DB error" });
  }
});

/* CREATE ORDER */
app.post("/orders", async (req, res) => {
  try {
    const { userId, items, total } = req.body;

    console.log("Incoming order:", req.body);

    if (!userId || !items) {
      return res.status(400).json({ error: "Missing fields" });
    }

    await pool.query(
      "INSERT INTO orders (user_id, items, total, status, created_at) VALUES (?, ?, ?, 'PLACED', NOW())",
      [
        userId,
        JSON.stringify(items),
        total || 0
      ]
    );

    res.json({ status: "saved" });
  } catch (err) {
    console.error("ORDER INSERT ERROR:", err);
    res.status(500).json({ error: "Order insert failed" });
  }
});

/* UPDATE ORDER STATUS */
app.put("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await pool.query(
      "UPDATE orders SET status=? WHERE id=?",
      [status, id]
    );

    res.json({ status: "updated" });
  } catch (err) {
    console.error("ORDER UPDATE ERROR:", err);
    res.status(500).json({ error: "Order update failed" });
  }
});





/* ========================= SERVER ========================= */

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
