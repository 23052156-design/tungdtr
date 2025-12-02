import React, { useState } from 'react';
import { X, Send, Search } from 'lucide-react';
import { UserProfile, Restaurant } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  restaurant: Restaurant | null;
  friends: UserProfile[];
  onConfirmShare: (friendId: string, message: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, restaurant, friends, onConfirmShare }) => {
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen || !restaurant) return null;

  const filteredFriends = friends.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleShare = () => {
    if (selectedFriendId) {
      onConfirmShare(selectedFriendId, message);
      // Reset
      setSelectedFriendId(null);
      setMessage('');
      setSearchTerm('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h3 className="font-bold text-gray-800">Chia sẻ quán ngon</h3>
            <p className="text-xs text-primary-600 font-medium truncate max-w-[200px]">{restaurant.name}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          {friends.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-sm">
              Bạn chưa có bạn bè nào để chia sẻ.<br/>
              Hãy kết bạn trong mục Cộng đồng nhé!
            </div>
          ) : (
            <>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Tìm bạn bè..." 
                  className="w-full bg-gray-100 rounded-lg pl-9 pr-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary-300"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                {filteredFriends.map(friend => (
                  <div 
                    key={friend.id}
                    onClick={() => setSelectedFriendId(friend.id)}
                    className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors border ${
                      selectedFriendId === friend.id 
                        ? 'bg-primary-50 border-primary-200' 
                        : 'hover:bg-gray-50 border-transparent'
                    }`}
                  >
                    <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${selectedFriendId === friend.id ? 'text-primary-800' : 'text-gray-700'}`}>
                        {friend.name}
                      </p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      selectedFriendId === friend.id ? 'border-primary-500 bg-primary-500' : 'border-gray-300'
                    }`}>
                      {selectedFriendId === friend.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Lời nhắn (Tùy chọn)</label>
                <textarea 
                  className="w-full border border-gray-200 rounded-lg p-2 text-sm focus:ring-1 focus:ring-primary-300 outline-none resize-none"
                  rows={2}
                  placeholder="Quán này ngon lắm, hôm nào đi không?"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                ></textarea>
              </div>
            </>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <button 
            onClick={handleShare}
            disabled={!selectedFriendId}
            className={`
              w-full py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-all
              ${selectedFriendId 
                ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-200' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            <Send size={16} />
            Gửi ngay
          </button>
        </div>
      </div>
    </div>
  );
};