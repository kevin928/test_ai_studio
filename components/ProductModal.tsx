import React, { useState, useEffect } from 'react';
import { MenuItem, ModifierGroup, CartItem } from '../types';

interface ProductModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ item, isOpen, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<Record<string, string[]>>({});
  const [currentPrice, setCurrentPrice] = useState(0);

  useEffect(() => {
    if (isOpen && item) {
      setQuantity(1);
      // Initialize required modifiers with first option
      const initialModifiers: Record<string, string[]> = {};
      item.modifierGroups?.forEach(group => {
        if (group.required && group.type === 'single' && group.options.length > 0) {
          initialModifiers[group.id] = [group.options[0].name];
        } else {
          initialModifiers[group.id] = [];
        }
      });
      setSelectedModifiers(initialModifiers);
      setCurrentPrice(item.price);
    }
  }, [isOpen, item]);

  useEffect(() => {
    if (!item) return;
    let price = item.price;
    
    // Calculate modifier costs
    item.modifierGroups?.forEach(group => {
      const selectedNames = selectedModifiers[group.id] || [];
      selectedNames.forEach(name => {
        const option = group.options.find(opt => opt.name === name);
        if (option) {
          price += option.priceDelta;
        }
      });
    });

    setCurrentPrice(price * quantity);
  }, [selectedModifiers, quantity, item]);

  if (!isOpen || !item) return null;

  const handleModifierChange = (group: ModifierGroup, optionName: string, isChecked: boolean) => {
    setSelectedModifiers(prev => {
      const currentSelection = prev[group.id] || [];
      
      if (group.type === 'single') {
        // Radio behavior
        return { ...prev, [group.id]: [optionName] };
      } else {
        // Checkbox behavior
        if (isChecked) {
          return { ...prev, [group.id]: [...currentSelection, optionName] };
        } else {
          return { ...prev, [group.id]: currentSelection.filter(n => n !== optionName) };
        }
      }
    });
  };

  const handleAddToCart = () => {
    const finalCartItem: CartItem = {
      ...item,
      cartId: Math.random().toString(36).substr(2, 9),
      selectedModifiers,
      totalPrice: currentPrice,
      quantity
    };
    onAddToCart(finalCartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden animate-fade-in-up">
        
        {/* Header Image */}
        <div className="h-48 w-full relative shrink-0">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-3 right-3 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{item.name}</h2>
            <p className="text-gray-500 text-sm mt-1">{item.description}</p>
            <p className="text-primary-600 font-bold text-lg mt-2">${item.price}</p>
          </div>

          {/* Modifiers */}
          {item.modifierGroups?.map(group => (
            <div key={group.id} className="space-y-3">
              <div className="flex justify-between items-center bg-gray-50 px-3 py-1 rounded">
                <span className="font-semibold text-gray-700">{group.name}</span>
                {group.required && <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">必選</span>}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {group.options.map(option => {
                   const isSelected = (selectedModifiers[group.id] || []).includes(option.name);
                   return (
                    <label 
                      key={option.name} 
                      className={`
                        cursor-pointer border rounded-lg p-3 flex flex-col justify-center items-center text-center transition-all
                        ${isSelected ? 'border-primary-500 bg-primary-50 text-primary-700 ring-1 ring-primary-500' : 'border-gray-200 hover:border-primary-200'}
                      `}
                    >
                      <input 
                        type={group.type === 'single' ? 'radio' : 'checkbox'}
                        name={group.id}
                        className="sr-only"
                        checked={isSelected}
                        onChange={(e) => handleModifierChange(group, option.name, e.target.checked)}
                      />
                      <span className="font-medium">{option.name}</span>
                      {option.priceDelta > 0 && (
                        <span className="text-xs text-primary-600 mt-1">+${option.priceDelta}</span>
                      )}
                    </label>
                   );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer - Fixed */}
        <div className="p-4 border-t bg-white shrink-0 space-y-3">
          <div className="flex items-center justify-between bg-gray-50 p-2 rounded-xl">
             <span className="text-sm font-medium text-gray-500 ml-2">數量</span>
             <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="text-lg font-bold text-gray-800 w-6 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                >
                  +
                </button>
             </div>
          </div>
          
          <button 
            onClick={handleAddToCart}
            className="w-full bg-primary-600 text-white py-3.5 rounded-xl font-bold text-lg shadow-lg shadow-primary-200 hover:bg-primary-700 active:scale-[0.98] transition-all flex justify-between px-6 items-center"
          >
            <span>加入購物車</span>
            <span>${currentPrice}</span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductModal;
