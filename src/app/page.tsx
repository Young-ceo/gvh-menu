'use client';

import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { Utensils, ShieldCheck, Smartphone, Settings } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const menuUrl = `${origin}/menu`;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-orange-500 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block p-3 bg-white/20 rounded-2xl mb-6">
            <Utensils size={48} />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            Digital Menu for Your Restaurant
          </h1>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
            Scan. View. Order. A seamless dining experience for your customers and effortless management for your kitchen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/menu" 
              className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg"
            >
              View Public Menu
            </Link>
            <Link 
              href="/admin" 
              className="bg-orange-600 text-white border-2 border-orange-400 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-700 transition-colors shadow-lg"
            >
              Staff Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* QR Code Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          <div className="p-8 md:p-12 flex-grow">
            <h2 className="text-3xl font-bold mb-4">Print Your Table QR Code</h2>
            <p className="text-gray-600 mb-8">
              Place this QR code on your tables. Customers can scan it with their phones to see what's cooking today.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-1 rounded-full text-orange-600 mt-1">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="font-semibold">Real-time Updates</h4>
                  <p className="text-sm text-gray-500">Kitchen staff can toggle availability instantly.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 p-1 rounded-full text-orange-600 mt-1">
                  <Smartphone size={18} />
                </div>
                <div>
                  <h4 className="font-semibold">No App Required</h4>
                  <p className="text-sm text-gray-500">Works directly in the mobile browser.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-orange-50 p-12 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-orange-100">
            {origin && (
              <>
                <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
                  <QRCodeSVG value={menuUrl} size={200} />
                </div>
                <p className="text-orange-600 font-mono text-sm">{menuUrl}</p>
                <button 
                  onClick={() => window.print()} 
                  className="mt-6 text-orange-600 font-bold flex items-center gap-2 hover:underline"
                >
                  <Settings size={18} />
                  Print QR Flyer
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Utensils size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Beautiful Menu</h3>
            <p className="text-gray-500">Clean, mobile-first design that highlights your dishes and their availability.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Instant Management</h3>
            <p className="text-gray-500">One-tap availability toggles for your kitchen staff when items run out.</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Smartphone size={32} />
            </div>
            <h3 className="text-xl font-bold mb-3">Zero Friction</h3>
            <p className="text-gray-500">No physical menus to clean or print. Save paper and keep things hygienic.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
