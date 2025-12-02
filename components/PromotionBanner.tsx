import React from 'react';
import { Flame, ArrowRight, UtensilsCrossed } from 'lucide-react';

interface PromotionBannerProps {
  onAction?: () => void;
}

export const PromotionBanner: React.FC<PromotionBannerProps> = ({ onAction }) => {
  return (
    <div className="mb-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-600 via-orange-600 to-amber-500 text-white shadow-xl shadow-orange-200 border border-orange-400/30">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-yellow-400/20 rounded-full blur-2xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="relative p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex-1 z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-yellow-400 text-red-900 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Flame size={12} fill="currentColor" />
              HOT DEAL
            </span>
            <span className="bg-white/20 backdrop-blur-md text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider border border-white/30">
              #ThachThucViGiac
            </span>
          </div>
          
          <h3 className="text-xl sm:text-3xl font-extrabold mb-3 leading-tight drop-shadow-sm">
            Kèo thơm cùng phố: <br className="hidden sm:block" />
            <span className="text-yellow-200">Tân binh</span> liệu có ngon hơn <span className="text-yellow-200">lão làng</span>?
          </h3>
          
          <p className="text-orange-50 text-sm sm:text-base max-w-xl font-medium leading-relaxed">
            Foodmap mời bạn deal hời để so sánh thử. Vẫn món tủ ấy nhưng là một trải nghiệm hoàn toàn mới ngay bên cạnh quán quen.
          </p>
        </div>
        
        <div className="flex-shrink-0 z-10 w-full md:w-auto">
          <button 
            onClick={onAction}
            className="w-full md:w-auto whitespace-nowrap bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-sm sm:text-base shadow-lg hover:bg-orange-50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group ring-4 ring-white/20 cursor-pointer active:scale-95"
          >
            <UtensilsCrossed size={18} />
            Thử là mê
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-white/80 text-[10px] text-center mt-3 font-medium">
            *Số lượng ưu đãi có hạn
          </p>
        </div>
      </div>
    </div>
  );
};