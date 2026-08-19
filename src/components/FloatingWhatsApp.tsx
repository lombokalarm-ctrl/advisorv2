import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/mockData';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = customMsg.trim() || 'Halo Lombok Advisor, saya ingin info seputar paket wisata Lombok.';
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 rounded-2xl bg-white shadow-2xl border border-[#e4dfd5] overflow-hidden animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="bg-[#006765] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-white">
                  LA
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#25D366] rounded-full border-2 border-[#006765]" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-none">Lombok Advisor Support</h4>
                <span className="text-xs text-[#a0dfdd] mt-1 block">Online • Respon Cepat</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#f8f6f0] space-y-3">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-sm text-[#1c1c18] border border-[#eee8dc]">
              <p className="font-medium text-[#006765] text-xs mb-1">Customer Care</p>
              Halo! Mau liburan atau butuh sewa mobil di Lombok? Silakan tanyakan rencana trip Anda di sini. Kami siap membantu dengan itinerary terbaik! 🌴
            </div>

            {/* Quick action chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                'Paket Honeymoon 3D2N',
                'Sewa Mobil + Driver',
                'Snorkeling Gili Trawangan',
                'Custom Itinerary Keluarga'
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setCustomMsg(`Halo, saya tertarik dengan ${chip}. Boleh minta info detail & pricelist-nya?`)}
                  className="text-xs bg-white hover:bg-[#006765] hover:text-white text-[#444848] px-2.5 py-1 rounded-full border border-[#ded8cb] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-[#eee8dc] flex items-center gap-2">
            <input
              type="text"
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              placeholder="Tulis pesan Anda..."
              className="flex-1 text-sm px-3 py-2 bg-[#f4f1ea] rounded-xl border border-transparent focus:border-[#006765] focus:outline-none"
            />
            <button
              type="submit"
              className="p-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl shadow-sm transition-all shrink-0"
              aria-label="Kirim ke WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button
        id="floating-whatsapp-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
        aria-label="Chat WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current animate-bounce" />
        <span className="font-bold text-sm hidden sm:inline-block">Tanya Kami di WA</span>
      </button>
    </div>
  );
};
