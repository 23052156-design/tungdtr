import React from 'react';
import { X, MapPin, ExternalLink } from 'lucide-react';
import { Restaurant } from '../types';

interface MapModalProps {
  restaurant: Restaurant | null;
  onClose: () => void;
}

export const MapModal: React.FC<MapModalProps> = ({ restaurant, onClose }) => {
  if (!restaurant) return null;

  // Create a search query for the iframe
  const query = encodeURIComponent(`${restaurant.name} ${restaurant.address} Hà Nội`);
  const mapSrc = `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col h-[500px]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <MapPin size={18} className="text-primary-600" />
              {restaurant.name}
            </h2>
            <p className="text-sm text-gray-500 truncate max-w-xs">{restaurant.address}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors shadow-sm border border-gray-100"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Map Iframe */}
        <div className="flex-1 bg-gray-100 relative">
          <iframe 
            width="100%" 
            height="100%" 
            src={mapSrc} 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0}
            title={restaurant.name}
            className="w-full h-full"
          ></iframe>
          
          {/* Overlay info if iframe fails or looks generic */}
          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
             <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-lg text-xs text-gray-500 border border-gray-200 inline-block pointer-events-auto">
               * Bản đồ hiển thị theo địa chỉ quán
             </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-end gap-3">
           <button 
            onClick={onClose}
            className="px-4 py-2 text-gray-600 font-medium text-sm hover:bg-gray-50 rounded-lg transition-colors"
          >
            Đóng
          </button>
          <a 
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-primary-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
          >
            <ExternalLink size={16} />
            Mở Google Maps chỉ đường
          </a>
        </div>
      </div>
    </div>
  );
};