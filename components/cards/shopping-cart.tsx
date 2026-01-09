/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import { X, Minus, Plus, ShoppingCart as CartIcon, Paperclip } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { closeDrawer } from "@/redux/slices/drawer-slice";
import { increaseQty, decreaseQty, removeItem } from "@/redux/slices/cart-slice";

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalBDT = useSelector((state: RootState) => state.cart.totalPrice);
  const totalQty = useSelector((state: RootState) => state.cart.totalQuantity);
  const isCartOpen = useSelector((state: RootState) => state.drawer.isOpen);

  // Hide completely if cart is closed
  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      <div className="absolute top-[132px] right-0 bottom-0 bg-[#f5f6f6] shadow-lg rounded-tl-2xl transform transition-transform duration-300 overflow-y-auto w-full lg:w-[400px] flex flex-col">
        
        {/* Header */}
        <div className="mx-4 mt-4 px-4 py-3 bg-white rounded-t-xl flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <CartIcon className="w-6 h-6" />
            <span className="text-lg font-semibold">{String(totalQty).padStart(2, "0")} Items</span>
          </div>
          <button
            onClick={() => dispatch(closeDrawer())}
            className="text-black hover:text-red-600 flex items-center gap-2"
          >
            <X className="w-5 h-5 text-red-500" />
            <span>Close</span>
          </button>
        </div>

        {/* Cart Items (scrollable) */}
        <div className="px-4 mt-4 space-y-3 flex-1 overflow-y-auto pb-40">
          {cartItems.map((item) => (
            <div key={item.id} className="px-4 py-3 bg-white rounded-xl shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14">
                  <img className="w-full h-full object-contain" src={item.image} alt={item.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-sm leading-tight pr-2">{item.name}</h3>
                    <button
                      onClick={() => dispatch(removeItem(item.id))}
                      className="text-red-500 hover:text-red-600 flex-shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-semibold">৳ {item.price}</span>
                      <span className="text-gray-500 ml-1">| {item.weight}</span>
                    </div>
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-2 py-1">
                      <button
                        onClick={() => dispatch(decreaseQty(item.id))}
                        className="text-cyan-500 hover:text-cyan-600 w-6 h-6 flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(increaseQty(item.id))}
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
          {cartItems.length === 0 && (
            <p className="text-center text-gray-500 mt-10">Your cart is empty.</p>
          )}
        </div>

        {/* Bottom Section (fixed) */}
        <div className="px-4 py-3 fixed bottom-0 left-0 right-0 bg-white">
          <div className="text-base font-medium flex justify-between items-center">
            <span>Total</span>
            <span>৳ {totalBDT.toFixed(2)}</span>
          </div>
          <p className="mt-3 text-xs text-[#6E6E6E] font-medium">Upload Prescriptions</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center w-full h-12 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Paperclip className="w-5 h-5 text-gray-700" />
            </button>
            <button className="flex-1 bg-[#FC6609] text-white rounded-lg h-12 font-semibold hover:bg-orange-600 transition-colors">
              Pay {totalBDT} BDT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
