import React from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const { state, dispatch } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, quantity });
  };

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', productId });
  };

  const deliveryCharge = state.total >= 500 ? 0 : 50;
  const finalTotal = state.total + deliveryCharge;

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-600 mb-4">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Add some medicines and health products to get started</p>
            <button
              onClick={() => onNavigate('shop')}
              className="bg-[#249CF3] hover:bg-[#051356] text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
            >
              <ArrowLeft className="mr-2 w-5 h-5" />
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate('shop')}
            className="flex items-center text-[#249CF3] hover:text-[#051356] mb-4 transition-colors"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Continue Shopping
          </button>
          <h1 className="text-3xl font-bold text-[#051356]">Shopping Cart</h1>
          <p className="text-gray-600 mt-2">{state.items.length} items in your cart</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              {state.items.map((item) => (
                <div key={item.product.id} className="p-6 border-b border-gray-200 last:border-b-0">
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-[#051356] text-lg">{item.product.name}</h3>
                      <p className="text-gray-600 text-sm">{item.product.brand} • {item.product.category}</p>
                      <p className="text-[#249CF3] font-semibold mt-1">{formatPrice(item.product.price)}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="mt-4 flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      {item.quantity} × {formatPrice(item.product.price)}
                    </span>
                    <span className="font-semibold text-[#051356]">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-bold text-[#051356] mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">{formatPrice(state.total)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery Charges</span>
                  <span className="font-medium">
                    {deliveryCharge === 0 ? (
                      <span className="text-green-600">FREE</span>
                    ) : (
                      formatPrice(deliveryCharge)
                    )}
                  </span>
                </div>

                {state.total < 500 && (
                  <div className="text-sm text-[#249CF3] bg-blue-50 p-3 rounded-lg">
                    Add {formatPrice(500 - state.total)} more for free delivery!
                  </div>
                )}

                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-[#051356]">Total</span>
                    <span className="text-[#051356]">{formatPrice(finalTotal)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('checkout')}
                className="w-full bg-[#249CF3] hover:bg-[#051356] text-white py-3 rounded-lg font-semibold mt-6 transition-colors"
              >
                Proceed to Checkout
              </button>

              {/* Delivery Info */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-[#051356] mb-2">Delivery Information</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Free delivery for orders ≥ ₹500</li>
                  <li>• Same day delivery available</li>
                  <li>• Delivery within 10km radius</li>
                  <li>• Cash on Delivery available</li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="mt-4 p-4 bg-[#5CEAD2] bg-opacity-20 rounded-lg">
                <h3 className="font-semibold text-[#051356] mb-2">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-2">Contact us for any assistance</p>
                <button
                  onClick={() => window.open('https://wa.me/919995566455?text=I need help with my cart', '_blank')}
                  className="text-[#249CF3] hover:text-[#051356] font-medium text-sm transition-colors"
                >
                  WhatsApp: +91 99955 66455
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;