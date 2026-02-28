'use client';
import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const phoneNumber = '2349133767432'; // Replace with actual number
  const message = encodeURIComponent('Hello! I found you on CutPro and I would like to book a haircut appointment.');

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-8 right-6 z-50 flex flex-col items-center gap-1 group transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      {/* Tooltip */}
      <div className="bg-dark-900 text-white text-xs px-3 py-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap border border-dark-700 mb-1">
        Chat on WhatsApp
      </div>

      {/* Button */}
      <div className="relative">
        {/* Pulse rings */}
        <div className="absolute inset-0 rounded-full bg-green-500/30 animate-ping" />
        <div className="absolute inset-0 rounded-full bg-green-500/20 animate-pulse" style={{ animationDelay: '0.5s' }} />

        <div className="relative w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:scale-110 active:scale-95 transition-transform duration-200 border-2 border-green-300/30">
          <FaWhatsapp className="text-white text-2xl" />
        </div>
      </div>

      {/* Label */}
      <div className="bg-green-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full shadow animate-bounce-slow">
        Contact Me
      </div>
    </a>
  );
}
