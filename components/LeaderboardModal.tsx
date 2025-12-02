import React, { useState, useMemo } from 'react';
import { X, Trophy, Medal, Star, TrendingUp, ChevronRight } from 'lucide-react';
import { Restaurant } from '../types';
import { getSortedRestaurants } from '../utils';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  restaurants: Restaurant[];
  onViewRestaurant: (restaurant: Restaurant) => void;
}

const CATEGORIES = ['Tất cả', 'Phở', 'Bún chả', 'Cafe', 'Bánh mì', 'Lẩu', 'Ăn vặt', 'Cơm'];

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ 
  isOpen, 
  onClose, 
  restaurants,
  onViewRestaurant
}) => {
  const [activeCategory, setActiveCategory] = useState('Tất cả');

  // Filter and Sort Data
  const sortedData = useMemo(() => {
    let filtered = restaurants;
    if (activeCategory !== 'Tất cả') {
      filtered = restaurants.filter(r => 
        r.cuisine.some(c => c.toLowerCase().includes(activeCategory.toLowerCase()))
      );
    }
    // getSortedRestaurants already calculates score and sorts desc
    return getSortedRestaurants(filtered).slice(0, 20); // Top 20
  }, [restaurants, activeCategory]);

  if (!isOpen) return null;

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="text-yellow-500 fill-yellow-500" size={24} />;
      case 1: return <Medal className="text-gray-400 fill-gray-400" size={24} />;
      case 2: return <Medal className="text-orange-500 fill-orange-500" size={24} />;
      default: return <span className="font-bold text-gray-500 w-6 text-center">{index + 1}</span>;
    }
  };

  const getRankStyle = (index: number) => {
    switch (index) {
      case 0: return 'bg-yellow-50 border-yellow-200 shadow-sm transform scale-[1.02]';
      case 1: return 'bg-gray-50 border-gray-200';
      case 2: return 'bg-orange-50 border-orange-100';
      default: return 'bg-white border-transparent hover:bg-gray-50';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col h-[700px] max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-yellow-50 via-white to-white">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-full text-yellow-600 shadow-inner">
                 <Trophy size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800 tracking-tight">Bảng Xếp Hạng</h2>
                <p className="text-xs text-gray-500 font-medium">Top quán ngon & uy tín nhất dựa trên AI Ranking</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`
                  px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border
                  ${activeCategory === cat 
                    ? 'bg-gray-900 text-white border-gray-900 shadow-lg shadow-gray-200' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
          {sortedData.length > 0 ? (
            sortedData.map((restaurant, index) => (
              <div 
                key={restaurant.id}
                onClick={() => { onClose(); onViewRestaurant(restaurant); }}
                className={`
                  relative flex items-center gap-4 p-3 rounded-xl border transition-all cursor-pointer group
                  ${getRankStyle(index)}
                `}
              >
                {/* Rank */}
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center">
                  {getRankIcon(index)}
                </div>

                {/* Image */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                  <img src={restaurant.imageUrl} alt={restaurant.name} className="w-full h-full object-cover" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800 text-base truncate group-hover:text-primary-600 transition-colors">
                    {restaurant.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                    <span className="truncate max-w-[150px]">{restaurant.address}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="text-gray-600 font-medium">{restaurant.cuisine[0]}</span>
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded border border-gray-100 shadow-sm">
                       <Star size={10} className="text-yellow-500 fill-yellow-500" />
                       <span className="text-xs font-bold text-gray-700">{restaurant.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-gray-400">
                      <TrendingUp size={10} />
                      {restaurant.score ? `Điểm uy tín: ${restaurant.score.toFixed(2)}` : 'Đang cập nhật'}
                    </div>
                  </div>
                </div>

                {/* Action Arrow */}
                <div className="pr-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400">
                  <ChevronRight size={20} />
                </div>
              </div>
            ))
          ) : (
             <div className="text-center py-10 text-gray-400">
               <p>Chưa có dữ liệu xếp hạng cho danh mục này.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};