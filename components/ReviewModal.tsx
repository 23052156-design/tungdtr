import React, { useState } from 'react';
import { X, Star, MessageSquare, Send } from 'lucide-react';
import { Restaurant, Review } from '../types';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  restaurant: Restaurant | null;
  onAddReview: (restaurantId: string, rating: number, comment: string) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ isOpen, onClose, restaurant, onAddReview }) => {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState<number>(0);

  if (!isOpen || !restaurant) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      onAddReview(restaurant.id, rating, comment);
      setComment('');
      setRating(5);
    }
  };

  const reviews = restaurant.reviews || [];

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Đánh giá & Bình luận</h2>
            <p className="text-sm text-gray-500 truncate max-w-xs">{restaurant.name}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-white rounded-full text-gray-400 hover:text-gray-600 border border-gray-200 shadow-sm">
            <X size={20} />
          </button>
        </div>

        {/* Reviews List */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50">
          {reviews.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <MessageSquare size={48} className="mb-3 opacity-20" />
              <p>Chưa có đánh giá nào.</p>
              <p className="text-xs">Hãy là người đầu tiên review quán này!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-xs">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{review.userName}</p>
                        <p className="text-[10px] text-gray-400">
                          {review.timestamp.toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          size={12} 
                          className={star <= review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 p-2 rounded-lg">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Review Form */}
        <div className="p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-sm font-medium text-gray-600 mr-2">Chấm điểm:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110 focus:outline-none"
                >
                  <Star 
                    size={24} 
                    className={`transition-colors ${
                      star <= (hoverRating || rating) 
                        ? "fill-yellow-400 text-yellow-400" 
                        : "text-gray-300"
                    }`} 
                  />
                </button>
              ))}
              <span className="text-sm font-bold text-yellow-500 w-6 text-center">{hoverRating || rating}</span>
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Viết cảm nhận của bạn về quán..."
                className="w-full bg-gray-100 border-none rounded-full py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-primary-200 focus:bg-white transition-all outline-none"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <button 
                type="submit"
                disabled={!comment.trim()}
                className={`
                  absolute right-1 top-1 p-2 rounded-full transition-colors
                  ${comment.trim() 
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};