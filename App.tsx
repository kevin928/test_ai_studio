import React, { useState, useMemo } from 'react';
import { MENU_ITEMS } from './constants';
import { Category, CartItem, MenuItem } from './types';
import ProductModal from './components/ProductModal';
import GeminiChef from './components/GeminiChef';

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.DANBING);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const categories = Object.values(Category);

  const handleProductClick = (item: MenuItem) => {
    setSelectedProduct(item);
    setIsModalOpen(true);
  };

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen pb-20 sm:pb-0 bg-primary-50/50">
      
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-100">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-200">
              早
            </div>
            <div>
               <h1 className="font-bold text-gray-800 text-lg leading-tight">早安晨之美</h1>
               <p className="text-xs text-gray-500">美好的一天從這裡開始</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
               onClick={() => setIsAiOpen(true)}
               className="p-2 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
               title="Ask AI"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        
        {/* Category Filter */}
        <div className="max-w-4xl mx-auto overflow-x-auto no-scrollbar py-2 px-4 flex gap-3">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all
                ${activeCategory === cat 
                  ? 'bg-gray-800 text-white shadow-md' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-400'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              onClick={() => handleProductClick(item)}
              className="bg-white rounded-xl shadow-sm border border-orange-50 overflow-hidden cursor-pointer hover:shadow-md transition-shadow flex sm:flex-col h-28 sm:h-auto"
            >
              <div className="w-28 sm:w-full h-full sm:h-48 shrink-0">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-800 line-clamp-1">{item.name}</h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-bold text-primary-600">${item.price}</span>
                  <div className="w-6 h-6 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Cart Drawer / Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-fade-in-right">
            <div className="p-4 border-b flex items-center justify-between bg-gray-50">
              <h2 className="text-lg font-bold text-gray-800">購物車</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-200 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <p>購物車是空的</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 text-primary-600 font-medium hover:underline"
                  >
                    去點餐
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.cartId} className="flex gap-3 bg-white p-3 rounded-lg border border-gray-100 shadow-sm">
                     <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 bg-gray-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                     </div>
                     <div className="flex-1">
                       <div className="flex justify-between items-start">
                         <h4 className="font-bold text-gray-800">{item.name}</h4>
                         <button onClick={() => removeFromCart(item.cartId)} className="text-gray-400 hover:text-red-500">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                             <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                           </svg>
                         </button>
                       </div>
                       <p className="text-xs text-gray-500 mt-1">
                          {Object.entries(item.selectedModifiers)
                            .flatMap(([_, opts]) => opts)
                            .join(', ')}
                       </p>
                       <div className="flex justify-between items-center mt-2">
                         <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">x{item.quantity}</span>
                         <span className="font-bold text-gray-800">${item.totalPrice}</span>
                       </div>
                     </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 bg-white border-t space-y-3">
                 <div className="flex justify-between text-gray-600">
                   <span>小計</span>
                   <span>${cartTotal}</span>
                 </div>
                 <div className="flex justify-between text-xl font-bold text-gray-800">
                   <span>總計</span>
                   <span>${cartTotal}</span>
                 </div>
                 <button 
                  onClick={() => alert(`訂單已送出！總金額 $${cartTotal}\n廚房正在為您準備美味早餐！`)}
                  className="w-full bg-primary-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-primary-200 hover:bg-primary-700 active:scale-[0.98] transition-all"
                 >
                   前往結帳
                 </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating Cart Button (Mobile Only, hidden when cart open) */}
      {!isCartOpen && cartCount > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:hidden z-20">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-gray-900 text-white py-3 px-5 rounded-full shadow-xl flex items-center justify-between animate-bounce-small"
          >
             <div className="flex items-center gap-2">
                <div className="bg-primary-500 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                  {cartCount}
                </div>
                <span className="font-bold">查看購物車</span>
             </div>
             <span className="font-bold">${cartTotal}</span>
          </button>
        </div>
      )}

      <ProductModal 
        item={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        onAddToCart={addToCart}
      />

      <GeminiChef
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
      />
      
    </div>
  );
}

export default App;
