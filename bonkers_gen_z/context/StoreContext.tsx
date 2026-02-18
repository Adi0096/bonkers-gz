import React, { createContext, useContext, useState, useEffect } from "react";
import { User, Product, CartItem, Order, Role } from "../types";
import { INITIAL_PRODUCTS, ADMIN_EMAIL, ADMIN_PASS } from "../constants";

const API = "http://localhost:8080";

interface StoreContextType {
  user: User | null;
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  users: User[];
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  addToCart: (product: Product, size: string) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, delta: number) => void;
  clearCart: () => void;
  createOrder: (details: { address: string; paymentMethod: string }) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  deleteUser: (userId: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("bonkers_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  /* PERSIST LOGIN */
  useEffect(() => {
    localStorage.setItem("bonkers_user", JSON.stringify(user));
  }, [user]);

  /* LOAD PRODUCTS */
  useEffect(() => {
    fetch(API + "/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(() => setProducts(INITIAL_PRODUCTS));
  }, []);

  /* LOAD USERS */
  useEffect(() => {
    fetch(API + "/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(() => console.log("Users load failed"));
  }, []);

  /* LOAD ORDERS */
  useEffect(() => {
    fetch(API + "/orders")
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(() => console.log("Orders load failed"));
  }, []);

  /* LOGIN */
  const login = async (email: string, pass: string) => {
    if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
      const adminUser = { id: "admin", name: "Super Admin", email, role: Role.ADMIN };
      setUser(adminUser);
      return true;
    }

    const existing = users.find((u: any) => u.email === email);
    if (existing) {
      setUser(existing);
      return true;
    }

    return false;
  };

  /* SIGNUP */
  const signup = async (name: string, email: string, pass: string) => {
    try {
      const res = await fetch(API + "/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password: pass })
      });

      if (!res.ok) throw new Error();

      alert("Signup successful");
      return true;
    } catch {
      alert("Signup failed");
      return false;
    }
  };

  /* LOGOUT */
  const logout = () => {
    setUser(null);
    setCart([]);
    localStorage.removeItem("bonkers_user");
  };

  /* CART */
  const addToCart = (product: Product, size: string) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id && p.selectedSize === size);

      if (existing) {
        return prev.map(p =>
          p.id === product.id && p.selectedSize === size
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }

      return [...prev, { ...product, selectedSize: size, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart(prev => prev.filter(p => !(p.id === productId && p.selectedSize === size)));
  };

  const updateCartQuantity = (productId: string, size: string, delta: number) => {
    setCart(prev =>
      prev.map(p =>
        p.id === productId && p.selectedSize === size
          ? { ...p, quantity: Math.max(1, p.quantity + delta) }
          : p
      )
    );
  };

  const clearCart = () => setCart([]);

  /* ✅ FIXED CREATE ORDER (NO LOGOUT) */
  const createOrder = async (details: { address: string; paymentMethod: string }) => {
    if (!user || cart.length === 0) return;

    const payload = {
      userId: user.id,
      items: cart,
      total: cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
    };

    try {
      const res = await fetch(API + "/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error();

      setCart([]);
      alert("Order placed successfully");

      // Update UI without reload
      const updatedOrders = await fetch(API + "/orders").then(r => r.json());
      setOrders(updatedOrders);

    } catch {
      alert("Order failed");
    }
  };

  /* PRODUCTS */
  const addProduct = async (product: Omit<Product, "id">) => {
    const res = await fetch(API + "/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    if (res.ok) {
      const updated = await fetch(API + "/products").then(r => r.json());
      setProducts(updated);
    }
  };

  const updateProduct = async (product: Product) => {
    await fetch(`${API}/products/${product.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    const updated = await fetch(API + "/products").then(r => r.json());
    setProducts(updated);
  };

  const deleteProduct = async (id: string) => {
    await fetch(`${API}/products/${id}`, { method: "DELETE" });

    const updated = await fetch(API + "/products").then(r => r.json());
    setProducts(updated);
  };

  const updateOrderStatus = async () => {};

  const deleteUser = async (userId: string) => {
    await fetch(`${API}/users/${userId}`, { method: "DELETE" });

    const updated = await fetch(API + "/users").then(r => r.json());
    setUsers(updated);
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        products,
        cart,
        orders,
        users,
        login,
        signup,
        logout,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        createOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        deleteUser
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
