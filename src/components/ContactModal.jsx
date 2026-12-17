'use client';

import React, { useState } from 'react';
import { IoClose } from 'react-icons/io5';

const ContactModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-all">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-brand-blue p-6 flex justify-between items-center text-white">
          <div>
            <h3 className="text-xl font-bold">Contact Us</h3>
            <p className="text-white/80 text-sm">Please fill out the form below</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <IoClose size={24} />
          </button>
        </div>

        <form className="p-8 space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); onClose(); }}>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Full Name</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all"
              placeholder="Enter your name"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all"
              placeholder="contact@vncredit.invalid"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700">Message</label>
            <textarea 
              rows="4"
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue outline-none transition-all resize-none"
              placeholder="How can we help you?"
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-brand-blue to-[#0056b3] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-brand-blue/30 active:scale-[0.98] transition-all"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
