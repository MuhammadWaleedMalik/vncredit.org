'use client';

import React, { useState } from 'react';
import { IoLogoWhatsapp, IoCall } from 'react-icons/io5';
import { FaQuestionCircle } from 'react-icons/fa';
import ContactModal from './ContactModal';

const FloatingActions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Floating Left: Questions */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-8 left-8 z-[90] bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 font-bold group"
      >
        <FaQuestionCircle className="text-xl animate-pulse" />
        <span>Questions</span>
      </button>

      {/* Floating Right: Call */}
      <a 
        href="tel:+84981861066"
        className="fixed bottom-8 right-8 z-[90] bg-gradient-to-r from-green-500 to-emerald-600 text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
      >
        <IoCall size={28} className="group-hover:rotate-12 transition-transform" />
      </a>

      <ContactModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default FloatingActions;
