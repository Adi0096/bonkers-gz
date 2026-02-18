import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button, Input, Card, Badge } from '../components/UI';
import { Product, User, Order } from '../types';
import { Trash2, Package, Users, ShoppingCart, Plus, X, Upload, Edit2 } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { products, users, orders, addProduct, updateProduct, deleteProduct, deleteUser, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState<'PRODUCTS' | 'USERS' | 'ORDERS'>('PRODUCTS');
  
  // New Product State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', price: 0, category: '', description: '', stock: 0, image: '', sizes: []
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'OS', '38', '39', '40', '41', '42'];
  
  // Get existing categories for suggestions
  const existingCategories = Array.from(new Set(products.map(p => p.category)));

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price && newProduct.sizes && newProduct.sizes.length > 0) {
      if (editingId) {
        // Update existing
        updateProduct({
          ...newProduct,
          id: editingId,
          image: newProduct.image || 'https://picsum.photos/400/500?random=' + Math.random()
        } as Product);
      } else {
        // Create new
        addProduct({
          ...newProduct,
          image: newProduct.image || 'https://picsum.photos/400/500?random=' + Math.random() // Fallback if no image
        } as Omit<Product, 'id'>);
      }
      closeModal();
    } else {
      alert("Please fill all fields and select at least one size.");
    }
  };

  const openEditModal = (product: Product) => {
    setNewProduct({ ...product });
    setEditingId(product.id);
    setShowAddModal(true);
  };

  const closeModal = () => {
    setShowAddModal(false);
    setEditingId(null);
    setNewProduct({ name: '', price: 0, category: '', description: '', stock: 0, image: '', sizes: [] });
  };

  const toggleSize = (size: string) => {
    setNewProduct(prev => {
      const currentSizes = prev.sizes || [];
      if (currentSizes.includes(size)) {
        return { ...prev, sizes: currentSizes.filter(s => s !== size) };
      } else {
        return { ...prev, sizes: [...currentSizes, size] };
      }
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-dark text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
          <h1 className="text-3xl md:text-5xl font-black uppercase text-hotpink tracking-tighter">
            Command Center
          </h1>
          <div className="text-right">
             <div className="text-xs text-gray-500 uppercase tracking-widest">System Status</div>
             <div className="text-acid font-mono">ONLINE // ADMIN_MODE</div>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <Button 
            variant={activeTab === 'PRODUCTS' ? 'primary' : 'outline'} 
            onClick={() => setActiveTab('PRODUCTS')}
            className="whitespace-nowrap"
          >
            <Package size={18} className="inline mr-2" /> Products ({products.length})
          </Button>
          <Button 
            variant={activeTab === 'USERS' ? 'primary' : 'outline'} 
            onClick={() => setActiveTab('USERS')}
            className="whitespace-nowrap"
          >
            <Users size={18} className="inline mr-2" /> Users ({users.length})
          </Button>
          <Button 
            variant={activeTab === 'ORDERS' ? 'primary' : 'outline'} 
            onClick={() => setActiveTab('ORDERS')}
            className="whitespace-nowrap"
          >
            <ShoppingCart size={18} className="inline mr-2" /> Orders ({orders.length})
          </Button>
        </div>

        {/* Content */}
        <div className="bg-surface border-2 border-white/10 p-6 shadow-neo-white/5 min-h-[500px]">
          
          {/* PRODUCTS TAB */}
          {activeTab === 'PRODUCTS' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold uppercase">Inventory</h2>
                <Button onClick={() => setShowAddModal(true)} variant="secondary">
                  <Plus size={18} className="inline mr-1" /> Add Product
                </Button>
              </div>

              {showAddModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                  <div className="bg-dark border-2 border-acid p-6 max-w-lg w-full shadow-neo-acid relative max-h-[90vh] overflow-y-auto">
                    <button onClick={closeModal} className="absolute top-4 right-4 text-white hover:text-red-500"><X /></button>
                    <h3 className="text-xl font-bold mb-4 text-acid uppercase">
                      {editingId ? 'Edit Asset' : 'New Asset'}
                    </h3>
                    <form onSubmit={handleSaveProduct} className="space-y-4">
                      <Input label="Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} required />
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="Price" type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: parseFloat(e.target.value)})} required />
                        <Input label="Stock" type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: parseInt(e.target.value)})} required />
                      </div>
                      
                      {/* Category Input with Datalist */}
                      <div>
                        <Input 
                          label="Category" 
                          list="categories"
                          value={newProduct.category} 
                          onChange={e => setNewProduct({...newProduct, category: e.target.value})} 
                          required 
                        />
                        <datalist id="categories">
                          {existingCategories.map(cat => <option key={cat} value={cat} />)}
                          <option value="T-Shirts & Tops" />
                          <option value="Jeans & Bottoms" />
                          <option value="Accessories" />
                          <option value="Footwear" />
                        </datalist>
                      </div>
                      
                      {/* Sizes */}
                      <div>
                        <label className="font-bold text-sm uppercase text-acid mb-2 block">Available Sizes</label>
                        <div className="flex flex-wrap gap-2">
                          {availableSizes.map(size => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => toggleSize(size)}
                              className={`px-3 py-1 text-xs font-bold border ${
                                newProduct.sizes?.includes(size)
                                ? 'bg-acid text-black border-acid'
                                : 'bg-transparent text-gray-500 border-gray-700 hover:border-white'
                              }`}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Image Upload */}
                      <div>
                        <label className="font-bold text-sm uppercase text-acid mb-2 block">Product Image</label>
                        
                        {/* URL Input */}
                        <Input 
                          placeholder="Or paste image URL..." 
                          value={newProduct.image} 
                          onChange={e => setNewProduct({...newProduct, image: e.target.value})}
                          className="mb-2"
                        />

                        {/* File Upload */}
                        <div className="border-2 border-dashed border-white/20 p-4 text-center cursor-pointer hover:bg-white/5 relative">
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="flex flex-col items-center gap-2 text-gray-400">
                            <Upload size={24} />
                            <span className="text-xs uppercase">Click or Drag to Upload</span>
                          </div>
                        </div>

                        {/* Preview */}
                        {newProduct.image && (
                          <div className="mt-2 relative w-20 h-20 border border-white/20">
                            <img src={newProduct.image} alt="Preview" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="font-bold text-sm uppercase text-acid">Description</label>
                        <textarea 
                          className="bg-surface border-2 border-white/20 p-2 text-white focus:border-acid focus:outline-none focus:shadow-[4px_4px_0px_0px_#ccff00] transition-all" 
                          rows={3}
                          value={newProduct.description}
                          onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                        />
                      </div>
                      <Button fullWidth type="submit">{editingId ? 'Update Asset' : 'Create Asset'}</Button>
                    </form>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-white/20 text-gray-400 uppercase text-sm">
                      <th className="p-3">Image</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Sizes</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-3"><img src={p.image} alt="" className="w-10 h-10 object-cover border border-white/20"/></td>
                        <td className="p-3 font-bold">{p.name}</td>
                        <td className="p-3 text-sm font-mono">{p.category}</td>
                        <td className="p-3 text-xs font-mono max-w-[150px]">{p.sizes.join(', ')}</td>
                        <td className="p-3 text-acid font-mono">${p.price}</td>
                        <td className="p-3 font-mono">{p.stock}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => openEditModal(p)} 
                              className="text-acid hover:text-white p-2 border border-acid/30 hover:bg-acid/10"
                              title="Edit"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button 
                              onClick={() => deleteProduct(p.id)} 
                              className="text-red-500 hover:text-red-400 p-2 border border-red-500/30 hover:bg-red-500/10"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'USERS' && (
            <div>
              <h2 className="text-2xl font-bold uppercase mb-6">User Database</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-white/20 text-gray-400 uppercase text-sm">
                      <th className="p-3">ID</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-3 font-mono text-xs">{u.id}</td>
                        <td className="p-3 font-bold">{u.name}</td>
                        <td className="p-3">{u.email}</td>
                        <td className="p-3"><Badge color={u.role === 'ADMIN' ? 'pink' : 'blue'}>{u.role}</Badge></td>
                        <td className="p-3">
                           {u.role !== 'ADMIN' && (
                            <button onClick={() => deleteUser(u.id)} className="text-red-500 hover:text-red-400">
                              <Trash2 size={16} />
                            </button>
                           )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'ORDERS' && (
            <div>
              <h2 className="text-2xl font-bold uppercase mb-6">Order Log</h2>
              <div className="space-y-4">
                {orders.length === 0 && <p className="text-gray-500">No orders logged.</p>}
                {orders.map(order => (
                  <div key={order.id} className="border border-white/10 p-4 bg-black/20">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-hotpink font-mono font-bold">#{order.id}</div>
                        <div className="text-sm text-gray-400">{new Date(order.createdAt).toLocaleString()}</div>
                        <div className="text-sm mt-1">User: {order.userEmail}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-acid">${order.total.toFixed(2)}</div>
                        <div className="mt-2 space-x-2">
                           {['PENDING', 'SHIPPED', 'DELIVERED'].map((status) => (
                             <button 
                                key={status}
                                onClick={() => updateOrderStatus(order.id, status as any)}
                                className={`text-[10px] uppercase px-2 py-1 border ${order.status === status ? 'bg-white text-black border-white' : 'text-gray-500 border-gray-700 hover:border-white'}`}
                             >
                               {status}
                             </button>
                           ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm border-t border-white/5 pt-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-gray-400">
                          <span>{item.quantity}x {item.name} <span className="text-acid ml-1 text-xs">[{item.selectedSize}]</span></span>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};