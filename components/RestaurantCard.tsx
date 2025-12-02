import React from 'react';
import { Restaurant } from '../types';
import { MapPin, Star, Navigation, Map, Share2, Users, MessageSquare } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onViewMap: (restaurant: Restaurant) => void;
  onShare: (restaurant: Restaurant) => void;
  onReview?: (restaurant: Restaurant) => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onViewMap, onShare, onReview }) => {
  const priceDisplay = {
    cheap: '₫',
    medium: '₫₫',
    expensive: '₫₫₫',
  };

  const colors = [
    'bg-red-100 text-red-600',
    'bg-orange-100 text-orange-600',
    'bg-yellow-100 text-yellow-700',
    'bg-green-100 text-green-600',
    'bg-blue-100 text-blue-600',
  ];

  const handleDirections = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (restaurant.googleMapsUrl) {
      // Use the specific provided URL for accuracy
      window.open(restaurant.googleMapsUrl, '_blank');
    } else {
      // Fallback to search query
      const query = encodeURIComponent(`${restaurant.name} ${restaurant.address} Hà Nội`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
    }
  };

  // Format review count (e.g., 1200 -> 1.2k)
  const formatReviewCount = (count?: number) => {
    if (!count) return '0 đánh giá';
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k đánh giá`;
    }
    return `${count} đánh giá`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full relative">
      <div className="h-40 overflow-hidden relative bg-gray-200 flex-shrink-0">
        {restaurant.imageUrl ? (
          <img 
            src={restaurant.imageUrl} 
            alt={restaurant.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary-100 text-primary-400">
            <span className="text-4xl font-bold opacity-20">FOOD</span>
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-gray-700 flex items-center gap-1 shadow-sm">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          {restaurant.rating.toFixed(1)}
        </div>
        
        {/* Share Button Overlay */}
        <button 
          onClick={() => onShare(restaurant)}
          className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full text-gray-600 hover:text-primary-600 shadow-sm transition-colors z-10"
          title="Chia sẻ với bạn bè"
        >
          <Share2 size={16} />
        </button>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-800 text-lg leading-tight line-clamp-1">{restaurant.name}</h3>
          <span className="text-xs font-medium text-gray-400 border border-gray-200 px-1.5 py-0.5 rounded flex-shrink-0 ml-2">
            {priceDisplay[restaurant.priceRange]}
          </span>
        </div>
        
        <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-1">
          <MapPin size={14} className="flex-shrink-0" />
          <span className="truncate">{restaurant.address}, {restaurant.district}</span>
        </div>

        {/* Social Proof / Review Count */}
        <div className="flex items-center gap-1 text-xs text-gray-400 mb-3">
          <Users size={12} />
          <span>{formatReviewCount(restaurant.reviewCount)}</span>
          {restaurant.cuisine.includes('Mới') && (
             <span className="ml-1 text-green-600 font-medium bg-green-50 px-1 rounded">Mới</span>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {restaurant.cuisine.map((tag, idx) => (
            <span 
              key={idx} 
              className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-md ${colors[idx % colors.length]}`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-50 flex gap-2">
          <button 
            onClick={() => onReview && onReview(restaurant)}
            className="flex items-center justify-center gap-1 py-2 px-2 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium hover:bg-yellow-100 transition-colors"
            title="Xem đánh giá"
          >
            <MessageSquare size={16} />
          </button>

          <button 
            onClick={() => onViewMap(restaurant)}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            <Map size={16} />
            Vị trí
          </button>
          <button 
            onClick={handleDirections}
            className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            <Navigation size={16} />
            Đường đi
          </button>
        </div>
      </div>
    </div>
  );
};