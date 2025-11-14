import React, { useState, createContext, useContext } from 'react';
import { ShoppingCart, Menu, X, Search, User, Heart, ChevronRight, Minus, Plus, Trash2, Star } from 'lucide-react';
import logo from '../assets/logo-large.png';
import heroImg from '../assets/hero.jpg';

// Context for Cart Management
const CartContext = createContext();

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, size) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === size);
      if (existing) {
        return prev.map(item =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, size, quantity: 1 }];
    });
  };

  const removeFromCart = (id, size) => {
    setCart(prev => prev.filter(item => !(item.id === id && item.size === size)));
  };

  const updateQuantity = (id, size, quantity) => {
    if (quantity === 0) {
      removeFromCart(id, size);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === id && item.size === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

// Sample Product Data
const products = [
  {
    id: 1,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t1.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 2,
    name: 'Gold Edition Tee',
    price: 59.99,
    image: '../assets/t4.jpg',
    category: 'Women',
    description: 'Limited edition gold print on premium fabric',
    rating: 4.9,
    reviews: 89
  },
  {
    id: 3,
    name: 'Minimal Lion Tee',
    price: 44.99,
    image: '../assets/t2.jpg',
    category: 'Unisex',
    description: 'Minimalist outline design for everyday wear',
    rating: 4.7,
    reviews: 156
  },
  {
    id: 4,
    name: 'Pride Collection Tee',
    price: 54.99,
    image: '../assets/t4.jpg',
    category: 'Men',
    description: 'Bold statement piece with heritage design',
    rating: 4.9,
    reviews: 203
  },
  {
    id: 5,
    name: 'Oversized Lion Tee',
    price: 64.99,
    image: '../assets/t5.jpg',
    category: 'Unisex',
    description: 'Relaxed fit with large centered logo',
    rating: 4.6,
    reviews: 78
  },
  {
    id: 6,
    name: 'Vintage Lion Tee',
    price: 52.99,
    image: '../assets/t6.jpg',
    category: 'Women',
    description: 'Distressed look with vintage gold finish',
    rating: 4.8,
    reviews: 142
  },
  {
    id: 7,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t7.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 8,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t8.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 9,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t9.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 10,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t10.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 11,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t11.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 12,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/t12.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 13,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/l1.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 14,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/l2.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 15,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/l3.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  {
    id: 16,
    name: 'Classic Lion Tee',
    price: 49.99,
    image: '../assets/l4.jpg',
    category: 'Men',
    description: 'Premium cotton tee with embroidered lion logo',
    rating: 4.8,
    reviews: 124
  },
  
  
];

// Header Component
const Header = ({ onNavigate, currentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className="bg-black border-b border-yellow-600/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button onClick={() => onNavigate('home')} className="flex items-center space-x-3 hover:opacity-80 transition">
            {/* <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-8 h-8">
                <path d="M50 30 L55 35 60 30 60 45 65 50 60 55 60 70 55 70 50 65 45 70 40 70 40 55 35 50 40 45 40 30 45 35 50 30" 
                      fill="black" stroke="black" strokeWidth="2"/>
              </svg>
            </div> */}
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-lg flex items-center justify-center"><img src={logo} alt="" /></div>
            
            <span className="text-2xl font-bold text-yellow-500">TRIPLESTICH</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => onNavigate('home')} className={`${currentPage === 'home' ? 'text-yellow-500' : 'text-gray-300'} hover:text-yellow-500 transition font-medium`}>Home</button>
            <button onClick={() => onNavigate('products')} className={`${currentPage === 'products' ? 'text-yellow-500' : 'text-gray-300'} hover:text-yellow-500 transition font-medium`}>Shop</button>
            <button className="text-gray-300 hover:text-yellow-500 transition font-medium">Collections</button>
            <button className="text-gray-300 hover:text-yellow-500 transition font-medium">About</button>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:block text-gray-300 hover:text-yellow-500 transition p-2">
              <Search size={20} />
            </button>
            <button className="text-gray-300 hover:text-yellow-500 transition p-2">
              <User size={20} />
            </button>
            <button className="text-gray-300 hover:text-yellow-500 transition p-2">
              <Heart size={20} />
            </button>
            <button onClick={() => onNavigate('cart')} className="relative text-gray-300 hover:text-yellow-500 transition p-2">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-gray-300 hover:text-yellow-500 transition p-2">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button onClick={() => { onNavigate('home'); setMenuOpen(false); }} className="block w-full text-left text-gray-300 hover:text-yellow-500 py-2">Home</button>
            <button onClick={() => { onNavigate('products'); setMenuOpen(false); }} className="block w-full text-left text-gray-300 hover:text-yellow-500 py-2">Shop</button>
            <button className="block w-full text-left text-gray-300 hover:text-yellow-500 py-2">Collections</button>
            <button className="block w-full text-left text-gray-300 hover:text-yellow-500 py-2">About</button>
          </div>
        )}
      </div>
    </header>
  );
};

// Hero Section
const Hero = ({ onNavigate }) => {
  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-black py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full">
              <span className="text-yellow-500 text-sm font-medium">NEW COLLECTION 2025</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
              Unleash Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600"> Inner Lion</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-lg">
              Premium quality t-shirts crafted for those who dare to stand out. Embrace your pride with our exclusive designs.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => onNavigate('products')} className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition transform hover:scale-105">
                Shop Collection
              </button>
              <button className="px-8 py-4 bg-white/5 text-white font-medium rounded-lg border border-yellow-500/30 hover:bg-white/10 transition">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="relative min-h-[28rem]">
            <div className="relative z-10 h-full">
              <img
                src={heroImg}
                alt="Hero"
                className="w-full h-full rounded-2xl shadow-2xl object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-yellow-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Product Card Component
const ProductCard = ({ product, onNavigate }) => {
  return (
    <div onClick={() => onNavigate('product', product.id)} className="group cursor-pointer bg-gradient-to-b from-gray-900 to-black rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition transform hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-black">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
        <div className="absolute top-4 right-4 bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
          NEW
        </div>
      </div>
      <div className="p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-yellow-500 font-medium uppercase tracking-wide">{product.category}</span>
          <div className="flex items-center space-x-1">
            <Star size={14} className="fill-yellow-500 text-yellow-500" />
            <span className="text-sm text-gray-400">{product.rating}</span>
          </div>
        </div>
        <h3 className="text-lg font-bold text-white group-hover:text-yellow-500 transition">{product.name}</h3>
        <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="text-2xl font-bold text-yellow-500">${product.price}</span>
          <button className="text-sm text-gray-300 hover:text-yellow-500 flex items-center space-x-1">
            <span>View</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

// Home Page
const HomePage = ({ onNavigate }) => {
  return (
    <div className="bg-black min-h-screen">
      <Hero onNavigate={onNavigate} />
      
      {/* Featured Products */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">Featured Collection</h2>
            <p className="text-gray-400 text-lg">Discover our most popular designs</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map(product => (
              <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => onNavigate('products')} className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-black border-t border-yellow-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Premium Quality</h3>
              <p className="text-gray-400">100% organic cotton, ethically sourced</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Secure Payment</h3>
              <p className="text-gray-400">Safe and encrypted transactions</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">Free Shipping</h3>
              <p className="text-gray-400">On orders over $100</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Products Page
const ProductsPage = ({ onNavigate }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Men', 'Women', 'Unisex'];

  const filteredProducts = filter === 'All' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="bg-black min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">Shop Collection</h1>
          <p className="text-gray-400 text-lg">Premium t-shirts for every style</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-3 rounded-lg font-medium transition ${
                filter === cat
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                  : 'bg-gray-900 text-gray-300 hover:text-yellow-500 border border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Product Detail Page
const ProductDetailPage = ({ productId, onNavigate }) => {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const product = products.find(p => p.id === productId);

  if (!product) return <div className="text-white">Product not found</div>;

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    alert('Added to cart!');
  };

  return (
    <div className="bg-black min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => onNavigate('products')} className="flex items-center text-gray-400 hover:text-yellow-500 mb-8">
          <ChevronRight size={20} className="rotate-180" />
          <span className="ml-2">Back to Shop</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-900 border border-gray-800">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-lg overflow-hidden bg-gray-900 border border-gray-800 cursor-pointer hover:border-yellow-500 transition">
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <span className="text-yellow-500 text-sm font-medium uppercase tracking-wide">{product.category}</span>
              <h1 className="text-4xl font-bold text-white mt-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mt-4">
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={18} className={`${i <= Math.floor(product.rating) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-600'}`} />
                  ))}
                </div>
                <span className="text-gray-400">{product.rating} ({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="text-4xl font-bold text-yellow-500">${product.price}</div>

            <p className="text-gray-400 text-lg leading-relaxed">{product.description}</p>

            {/* Size Selection */}
            <div>
              <label className="text-white font-medium mb-3 block">Select Size</label>
              <div className="grid grid-cols-6 gap-3">
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg font-medium transition ${
                      selectedSize === size
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black'
                        : 'bg-gray-900 text-gray-300 hover:text-yellow-500 border border-gray-800'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-white font-medium mb-3 block">Quantity</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 bg-gray-900 text-white rounded-lg hover:bg-gray-800 border border-gray-800 flex items-center justify-center"
                >
                  <Minus size={20} />
                </button>
                <span className="text-2xl font-bold text-white w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 bg-gray-900 text-white rounded-lg hover:bg-gray-800 border border-gray-800 flex items-center justify-center"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 pt-4">
              <button onClick={handleAddToCart} className="flex-1 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition transform hover:scale-105">
                Add to Cart
              </button>
              <button className="w-16 h-16 bg-gray-900 text-gray-300 rounded-lg hover:text-yellow-500 border border-gray-800 flex items-center justify-center">
                <Heart size={24} />
              </button>
            </div>

            {/* Product Details */}
            <div className="border-t border-gray-800 pt-6 space-y-4">
              <div className="flex justify-between text-gray-400">
                <span>Material:</span>
                <span className="text-white">100% Organic Cotton</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Care:</span>
                <span className="text-white">Machine wash cold</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping:</span>
                <span className="text-white">Free on orders over $100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Cart Page
const CartPage = ({ onNavigate }) => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="bg-black min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <ShoppingCart size={64} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
            <p className="text-gray-400 mb-8">Add some premium tees to get started</p>
            <button onClick={() => onNavigate('products')} className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition">
              Shop Collection
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div key={`${item.id}-${item.size}-${index}`} className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                <div className="flex gap-6">
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-black flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">{item.name}</h3>
                        <p className="text-sm text-gray-400">Size: {item.size}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id, item.size)} className="text-gray-400 hover:text-red-500 transition">
                        <Trash2 size={20} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 flex items-center justify-center"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="w-8 h-8 bg-gray-800 text-white rounded hover:bg-gray-700 flex items-center justify-center"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="text-xl font-bold text-yellow-500">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-6 border border-gray-800 sticky top-24">
              <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-white">{cartTotal > 100 ? 'Free' : '$9.99'}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span className="text-white">${(cartTotal * 0.1).toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-white">Total</span>
                    <span className="text-2xl font-bold text-yellow-500">
                      ${(cartTotal + (cartTotal > 100 ? 0 : 9.99) + cartTotal * 0.1).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
              <button onClick={() => onNavigate('checkout')} className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition transform hover:scale-105 mb-4">
                Proceed to Checkout
              </button>
              <button onClick={() => onNavigate('products')} className="w-full py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Checkout Page
const CheckoutPage = ({ onNavigate }) => {
  const { cart, cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Order placed successfully! 🎉');
    clearCart();
    onNavigate('home');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (cart.length === 0) {
    onNavigate('cart');
    return null;
  }

  return (
    <div className="bg-black min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-white mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Information */}
              <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                <h2 className="text-xl font-bold text-white mb-4">Contact Information</h2>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                />
              </div>

              {/* Shipping Address */}
              <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                <h2 className="text-xl font-bold text-white mb-4">Shipping Address</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="md:col-span-2 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                  <input
                    type="text"
                    name="zip"
                    placeholder="ZIP code"
                    value={formData.zip}
                    onChange={handleChange}
                    required
                    className="md:col-span-2 px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-6 border border-gray-800">
                <h2 className="text-xl font-bold text-white mb-4">Payment Information</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    name="cardNumber"
                    placeholder="Card number"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="expiry"
                      placeholder="MM/YY"
                      value={formData.expiry}
                      onChange={handleChange}
                      required
                      className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                    />
                    <input
                      type="text"
                      name="cvv"
                      placeholder="CVV"
                      value={formData.cvv}
                      onChange={handleChange}
                      required
                      className="px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500"
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-lg hover:from-yellow-400 hover:to-yellow-500 transition transform hover:scale-105">
                Complete Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-b from-gray-900 to-black rounded-xl p-6 border border-gray-800 sticky top-24">
              <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
              <div className="space-y-4 mb-4 max-h-64 overflow-y-auto">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${item.size}-${index}`} className="flex gap-3 pb-4 border-b border-gray-800">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-black flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-white">{item.name}</h4>
                      <p className="text-xs text-gray-400">Size: {item.size} | Qty: {item.quantity}</p>
                      <p className="text-sm font-bold text-yellow-500 mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 pt-4 border-t border-gray-700">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-white">{cartTotal > 100 ? 'Free' : '$9.99'}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span className="text-white">${(cartTotal * 0.1).toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-700">
                  <span className="text-lg font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-yellow-500">
                    ${(cartTotal + (cartTotal > 100 ? 0 : 9.99) + cartTotal * 0.1).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-black border-t border-yellow-600/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-yellow-500 font-bold text-lg mb-4">Triplestich</h3>
            <p className="text-gray-400 text-sm">Premium t-shirts for those who dare to stand out.</p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button className="hover:text-yellow-500 transition">Men</button></li>
              <li><button className="hover:text-yellow-500 transition">Women</button></li>
              <li><button className="hover:text-yellow-500 transition">Unisex</button></li>
              <li><button className="hover:text-yellow-500 transition">Collections</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button className="hover:text-yellow-500 transition">About Us</button></li>
              <li><button className="hover:text-yellow-500 transition">Contact</button></li>
              <li><button className="hover:text-yellow-500 transition">Careers</button></li>
              <li><button className="hover:text-yellow-500 transition">Press</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button className="hover:text-yellow-500 transition">FAQ</button></li>
              <li><button className="hover:text-yellow-500 transition">Shipping</button></li>
              <li><button className="hover:text-yellow-500 transition">Returns</button></li>
              <li><button className="hover:text-yellow-500 transition">Size Guide</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© 2025 Triplestich. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);

  const handleNavigate = (page, productId = null) => {
    setCurrentPage(page);
    setSelectedProductId(productId);
    window.scrollTo(0, 0);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-black">
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'products' && <ProductsPage onNavigate={handleNavigate} />}
        {currentPage === 'product' && <ProductDetailPage productId={selectedProductId} onNavigate={handleNavigate} />}
        {currentPage === 'cart' && <CartPage onNavigate={handleNavigate} />}
        {currentPage === 'checkout' && <CheckoutPage onNavigate={handleNavigate} />}
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;