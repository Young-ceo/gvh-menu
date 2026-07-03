'use client';

import { useState } from 'react';
import { toggleMenuItemAvailability, addMenuItem, addCategory, deleteMenuItem, deleteCategory } from '@/lib/actions';
import { Power, Plus, Trash2, UtensilsCrossed, PackageOpen, ChevronDown, ChevronUp } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string | null;
  isAvailable: boolean;
  categoryId: string;
}

interface Category {
  id: string;
  name: string;
  order: number;
  menuItems: MenuItem[];
}

export default function AdminDashboard({ initialCategories }: { initialCategories: any[] }) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);

  const handleToggle = async (itemId: string, currentStatus: boolean) => {
    const newStatus = !currentStatus;
    
    // Optimistic update
    setCategories(prev => prev.map(cat => ({
      ...cat,
      menuItems: cat.menuItems.map(item => 
        item.id === itemId ? { ...item, isAvailable: newStatus } : item
      )
    })));

    try {
      await toggleMenuItemAvailability(itemId, newStatus);
    } catch (error) {
      // Revert if error
      setCategories(prev => prev.map(cat => ({
        ...cat,
        menuItems: cat.menuItems.map(item => 
          item.id === itemId ? { ...item, isAvailable: currentStatus } : item
        )
      })));
      alert('Failed to update status');
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    
    await addCategory(newCategoryName, categories.length);
    setNewCategoryName('');
    setIsAddingCategory(false);
    window.location.reload(); // Simple way to refresh for now
  };

  const handleDeleteItem = async (id: string) => {
    if (confirm('Are you sure you want to delete this item?')) {
      await deleteMenuItem(id);
      window.location.reload();
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm('Are you sure you want to delete this category and all its items?')) {
      await deleteCategory(id);
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Kitchen Dashboard</h1>
            <p className="text-gray-500">Manage daily menu availability</p>
          </div>
          <button 
            onClick={() => setIsAddingCategory(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Plus size={20} />
            Add Category
          </button>
        </header>

        {isAddingCategory && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-indigo-100 mb-8">
            <h2 className="text-lg font-semibold mb-4">New Category</h2>
            <form onSubmit={handleAddCategory} className="flex gap-4">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Category Name (e.g., Desserts)"
                className="flex-grow border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                autoFocus
              />
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg">Add</button>
              <button type="button" onClick={() => setIsAddingCategory(false)} className="bg-gray-100 text-gray-600 px-6 py-2 rounded-lg">Cancel</button>
            </form>
          </div>
        )}

        <div className="space-y-8">
          {categories.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <PackageOpen className="mx-auto text-gray-300 mb-4" size={48} />
              <p className="text-gray-500">No categories found. Start by adding one!</p>
            </div>
          )}

          {categories.map((category) => (
            <div key={category.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800">{category.name}</h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">{category.menuItems.length} items</span>
                  <button 
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 gap-4">
                  {category.menuItems.map((item) => (
                    <div 
                      key={item.id} 
                      className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                        item.isAvailable ? 'border-gray-100 bg-white' : 'border-red-100 bg-red-50/30'
                      }`}
                    >
                      <div className="flex-grow">
                        <div className="flex items-center gap-3">
                          <h3 className={`font-semibold ${item.isAvailable ? 'text-gray-800' : 'text-gray-400'}`}>
                            {item.name}
                          </h3>
                          <span className="text-sm text-gray-500">${item.price}</span>
                        </div>
                        {item.description && <p className="text-sm text-gray-400 mt-1">{item.description}</p>}
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className="flex flex-col items-end">
                          <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${
                            item.isAvailable ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                          </span>
                          <button
                            onClick={() => handleToggle(item.id, item.isAvailable)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                              item.isAvailable ? 'bg-green-500' : 'bg-gray-300'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                item.isAvailable ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => handleDeleteItem(item.id)}
                          className="text-gray-300 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <AddItemForm categoryId={category.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AddItemForm({ categoryId }: { categoryId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    imageUrl: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    await addMenuItem({
      ...formData,
      categoryId,
    });
    
    setFormData({ name: '', price: '', description: '', imageUrl: '' });
    setIsOpen(false);
    window.location.reload();
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-gray-200 text-gray-500 hover:border-indigo-300 hover:text-indigo-600 transition-all group"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        Add Item
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 border-2 border-indigo-100 rounded-xl bg-indigo-50/30 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Item Name</label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            placeholder="e.g., Margherita Pizza"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price ($)</label>
          <input
            required
            type="number"
            step="0.01"
            value={formData.price}
            onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
            placeholder="0.00"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          placeholder="Brief description of the dish..."
          rows={2}
        />
      </div>
      <div>
        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image URL (Optional)</label>
        <input
          type="url"
          value={formData.imageUrl}
          onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          placeholder="https://images.unsplash.com/..."
        />
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <button 
          type="button" 
          onClick={() => setIsOpen(false)}
          className="px-4 py-2 text-sm font-medium text-gray-600"
        >
          Cancel
        </button>
        <button 
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
        >
          Save Item
        </button>
      </div>
    </form>
  );
}
