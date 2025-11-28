import React, { useState } from "react";
import { X, Minus, Plus, ShoppingCart as Cart, Paperclip } from "lucide-react";
import { useDispatch } from "react-redux";
import { closeDrawer } from "@/redux/slices/drawer-slice";

interface CartItem {
  id: number;
  name: string;
  price: number;
  weight: string;
  quantity: number;
  image: string;
}

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Lal Paka Tomato (Read Tomato)",
      price: 26,
      weight: "500 gm",
      quantity: 1,
      image: "🍅",
    },
    {
      id: 2,
      name: "Lal Paka Tomato (Read Tomato)",
      price: 26,
      weight: "500 gm",
      quantity: 1,
      image: "🍅",
    },
    {
      id: 3,
      name: "Lal Paka Tomato (Read Tomato)",
      price: 26,
      weight: "500 gm",
      quantity: 1,
      image: "🍅",
    },
  ]);

  const updateQuantity = (id: number, change: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const totalBDT = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalUSD = (totalBDT * 1.59).toFixed(2);

  return (
    <div
      
    >
      <div className="max-w-lg mx-auto bg-gray-50 min-h-screen p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Cart className="w-6 h-6" />
            <span className="text-lg font-semibold">
              {cartItems.length.toString().padStart(2, "0")} Items
            </span>
          </div>
          <button
            onClick={() => dispatch(closeDrawer())}
            className="text-red-500 flex items-center gap-2 hover:text-red-600"
          >
            <X className="w-5 h-5" />
            <span>Close</span>
          </button>
        </div>

        {/* Cart Items */}
        <div className="space-y-3 mb-24">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex gap-3">
                {/* Product Image */}
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center text-4xl flex-shrink-0">
                  {item.image}
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-sm leading-tight pr-2">
                      {item.name}
                    </h3>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-600 flex-shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-semibold">৳ {item.price}.</span>
                      <span className="text-gray-500 ml-1">
                        | {item.weight}
                      </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="text-cyan-500 hover:text-cyan-600 w-6 h-6 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="text-cyan-500 hover:text-cyan-600 w-6 h-6 flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 max-w-lg mx-auto">
          {/* Total */}
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-lg font-semibold">${totalUSD} USD</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Paperclip className="w-5 h-5 text-gray-700" />
            </button>
            <button className="flex-1 bg-orange-500 text-white rounded-lg h-12 font-semibold hover:bg-orange-600 transition-colors">
              Pay {totalBDT} BDT
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-3">
            Upload Prescriptions
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
