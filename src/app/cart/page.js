'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import { FaTrash, FaShoppingBag, FaArrowRight, FaShieldAlt } from 'react-icons/fa';

const CartPage = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Comprehensive Company Report - Vinamilk",
      type: "Digital PDF",
      price: 150,
      image: "https://vietnamcredit.com.vn/Media/Credit-Ratings.jpg"
    },
    {
      id: 2,
      name: "Industry Analysis: Vietnam Logistics 2024",
      type: "Digital PDF + Excel",
      price: 500,
      image: "https://vietnamcredit.com.vn/Media/Credit-Information.jpg"
    }
  ]);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const tax = subtotal * 0.1; // 10% VAT
  const total = subtotal + tax;

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <PageHeader title="Your Shopping Cart" />
      
      <div className="max-w-7xl mx-auto px-4 py-16">
        {items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
              <FaShoppingBag size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8">Looks like you haven't added any reports to your cart yet.</p>
            <Link href="/products" className="px-10 py-4 bg-brand-blue text-white font-bold rounded-xl hover:bg-[#0056b3] transition-all">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                <div className="p-8 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Cart Items ({items.length})</h2>
                  <span className="text-sm font-bold text-brand-blue">VietnamCredit Secure Checkout</span>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <div key={item.id} className="p-8 flex flex-col md:flex-row gap-6 items-center">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-50 flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 text-center md:text-left">
                        <h3 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h3>
                        <p className="text-gray-500 text-sm">{item.type}</p>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-xl font-bold text-brand-blue">
                          ${item.price.toLocaleString()}
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                        >
                          <FaTrash size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-brand-blue/5 border border-brand-blue/10 p-6 rounded-2xl flex items-center gap-4">
                <FaShieldAlt className="text-brand-blue text-2xl flex-shrink-0" />
                <p className="text-sm text-brand-blue/80">
                  <strong>Secure Checkout Guaranteed:</strong> All reports are digitally delivered within 24 hours of successful payment verification.
                </p>
              </div>
            </div>

            {/* Summary Card */}
            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-8 sticky top-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Order Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated VAT (10%)</span>
                  <span className="font-bold text-gray-900">${tax.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total Amount</span>
                  <span className="text-3xl font-bold text-brand-blue">${total.toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full py-5 bg-brand-blue text-white font-bold rounded-2xl hover:bg-[#0056b3] transition-all shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-3 active:scale-[0.98]">
                Checkout Now <FaArrowRight />
              </button>

              <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                <div className="flex items-center gap-3 text-xs text-gray-400 grayscale opacity-50">
                  <span className="font-bold">ACCEPTED:</span>
                  <span>VISA</span>
                  <span>MASTERCARD</span>
                  <span>PAYPAL</span>
                  <span>STRIPE</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;
