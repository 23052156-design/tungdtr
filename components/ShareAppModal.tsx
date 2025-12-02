import React, { useState } from 'react';
import { X, Copy, Check, Share2, Facebook, MessageCircle } from 'lucide-react';

interface ShareAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShareAppModal: React.FC<ShareAppModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const currentUrl = window.location.href;

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[70] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="flex items-center gap-2">
            <Share2 size={20} />
            <h2 className="text-lg font-bold">Chia sẻ Hanoi Food Map</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded-full transition-colors text-white">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-gray-600 text-sm mb-4 text-center">
            Mời bạn bè cùng khám phá ẩm thực Hà Nội! <br/>
            Sao chép đường dẫn dưới đây để gửi cho họ.
          </p>

          {/* URL Input */}
          <div className="relative mb-6">
            <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl overflow-hidden p-1">
              <input 
                type="text" 
                value={currentUrl} 
                readOnly
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm text-gray-600 px-3 outline-none"
              />
              <button 
                onClick={handleCopy}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${copied 
                    ? 'bg-green-500 text-white shadow-green-200' 
                    : 'bg-white text-gray-700 shadow-sm hover:bg-gray-50'
                  }
                `}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Đã chép' : 'Sao chép'}
              </button>
            </div>
          </div>

          {/* Fake Social Buttons (Simulated) */}
          <div className="grid grid-cols-2 gap-3">
             <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#1877F2] text-white rounded-xl hover:opacity-90 transition-opacity font-medium text-sm shadow-sm">
                <Facebook size={18} fill="currentColor" />
                Facebook
             </button>
             <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#0068FF] text-white rounded-xl hover:opacity-90 transition-opacity font-medium text-sm shadow-sm">
                <MessageCircle size={18} fill="currentColor" />
                Zalo
             </button>
          </div>
           <p className="text-[10px] text-gray-400 text-center mt-3">
             * Các nút mạng xã hội là giả lập giao diện.
           </p>
        </div>
      </div>
    </div>
  );
};
