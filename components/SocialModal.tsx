import React, { useState } from 'react';
import { X, UserPlus, Users, Check, UserCheck, MessageCircle, Share2, MapPin } from 'lucide-react';
import { UserProfile, SharedActivity, Restaurant } from '../types';

interface SocialModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserProfile[];
  onUpdateStatus: (userId: string, newStatus: UserProfile['status']) => void;
  sharedActivities: SharedActivity[];
  restaurants: Restaurant[];
}

export const SocialModal: React.FC<SocialModalProps> = ({ 
  isOpen, 
  onClose, 
  users, 
  onUpdateStatus, 
  sharedActivities,
  restaurants
}) => {
  const [activeTab, setActiveTab] = useState<'suggestions' | 'friends' | 'requests' | 'shared'>('suggestions');

  if (!isOpen) return null;

  // Filter lists
  const suggestions = users.filter(u => u.status === 'none' || u.status === 'pending_sent');
  const friends = users.filter(u => u.status === 'friend');
  const requests = users.filter(u => u.status === 'pending_received');

  const renderSharedItem = (activity: SharedActivity) => {
    const friend = users.find(u => u.id === activity.fromUserId);
    const restaurant = restaurants.find(r => r.id === activity.restaurantId);
    
    if (!friend || !restaurant) return null;

    return (
      <div key={activity.id} className="bg-white p-3 rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
        <div className="flex items-center gap-2 mb-2">
          <img src={friend.avatar} alt={friend.name} className="w-8 h-8 rounded-full border border-gray-200" />
          <div className="flex-1">
            <p className="text-sm text-gray-800">
              <span className="font-semibold">{friend.name}</span> đã chia sẻ với bạn
            </p>
            <p className="text-[10px] text-gray-400">
              {activity.timestamp.toLocaleDateString()} lúc {activity.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </p>
          </div>
        </div>

        {activity.message && (
          <div className="bg-gray-50 p-2 rounded-lg text-xs text-gray-600 mb-2 italic">
            "{activity.message}"
          </div>
        )}

        <div className="flex gap-3 bg-orange-50/50 p-2 rounded-lg border border-orange-100">
           <img src={restaurant.imageUrl} alt={restaurant.name} className="w-16 h-16 rounded-md object-cover flex-shrink-0" />
           <div className="flex-1 min-w-0 flex flex-col justify-center">
             <h4 className="font-bold text-gray-800 text-sm truncate">{restaurant.name}</h4>
             <p className="text-xs text-gray-500 flex items-center gap-1 truncate">
               <MapPin size={10} /> {restaurant.address}
             </p>
             <span className="text-[10px] text-orange-600 font-medium bg-orange-100 px-1.5 py-0.5 rounded self-start mt-1">
               {restaurant.cuisine[0]}
             </span>
           </div>
        </div>
      </div>
    );
  };

  const renderUserCard = (user: UserProfile) => (
    <div key={user.id} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-white hover:border-primary-100 hover:shadow-sm transition-all">
      <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover border border-gray-200" />
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 text-sm truncate">{user.name}</h4>
        <p className="text-xs text-gray-500 truncate">{user.bio}</p>
        <div className="flex flex-wrap gap-1 mt-1">
          {user.favoriteCuisine.slice(0, 2).map((tag, i) => (
            <span key={i} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{tag}</span>
          ))}
        </div>
      </div>
      
      <div className="flex-shrink-0">
        {user.status === 'none' && (
          <button 
            onClick={() => onUpdateStatus(user.id, 'pending_sent')}
            className="p-2 bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
            title="Kết bạn"
          >
            <UserPlus size={18} />
          </button>
        )}
        {user.status === 'pending_sent' && (
          <span className="text-xs font-medium text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100">
            Đã gửi
          </span>
        )}
        {user.status === 'pending_received' && (
          <div className="flex gap-2">
             <button 
              onClick={() => onUpdateStatus(user.id, 'friend')}
              className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-100 transition-colors"
              title="Chấp nhận"
            >
              <Check size={18} />
            </button>
            <button 
              onClick={() => onUpdateStatus(user.id, 'none')}
              className="p-2 bg-red-50 text-red-600 rounded-full hover:bg-red-100 transition-colors"
              title="Từ chối"
            >
              <X size={18} />
            </button>
          </div>
        )}
        {user.status === 'friend' && (
           <button 
            className="p-2 bg-gray-50 text-gray-400 rounded-full cursor-default"
            title="Bạn bè"
          >
            <UserCheck size={18} />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col h-[600px] max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gradient-to-r from-orange-50 to-white">
          <div className="flex items-center gap-2">
            <div className="bg-primary-100 p-2 rounded-lg text-primary-600">
               <Users size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">Hội Ăn Uống</h2>
              <p className="text-xs text-gray-500">Tìm bạn & Chia sẻ quán ngon</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex p-2 gap-1 bg-gray-50 border-b border-gray-100 overflow-x-auto no-scrollbar">
          {[
            { id: 'suggestions', label: 'Gợi ý', count: suggestions.length },
            { id: 'requests', label: 'Lời mời', count: requests.length },
            { id: 'friends', label: 'Bạn bè', count: friends.length },
            { id: 'shared', label: 'Được Share', count: sharedActivities.length, icon: Share2 },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`
                flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all relative whitespace-nowrap flex items-center justify-center gap-1
                ${activeTab === tab.id 
                  ? 'bg-white text-primary-600 shadow-sm ring-1 ring-gray-200' 
                  : 'text-gray-500 hover:bg-gray-100'
                }
              `}
            >
              {tab.icon && <tab.icon size={14} />}
              {tab.label}
              {tab.count > 0 && tab.id !== 'suggestions' && tab.id !== 'shared' && (
                 <span className="ml-1 px-1.5 py-0.5 bg-red-500 text-white text-[10px] rounded-full">
                   {tab.count}
                 </span>
              )}
               {tab.id === 'shared' && tab.count > 0 && (
                 <span className="ml-1 px-1.5 py-0.5 bg-blue-500 text-white text-[10px] rounded-full">
                   {tab.count}
                 </span>
              )}
            </button>
          ))}
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/30">
          {activeTab === 'suggestions' && (
            suggestions.length > 0 ? suggestions.map(renderUserCard) : <p className="text-center text-gray-500 text-sm py-10">Không có gợi ý nào mới.</p>
          )}

          {activeTab === 'requests' && (
            requests.length > 0 ? requests.map(renderUserCard) : (
              <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                <MessageCircle size={40} className="mb-2 opacity-20" />
                <p className="text-sm">Chưa có lời mời nào</p>
              </div>
            )
          )}

          {activeTab === 'friends' && (
            friends.length > 0 ? friends.map(renderUserCard) : (
              <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                <Users size={40} className="mb-2 opacity-20" />
                <p className="text-sm">Bạn chưa có bạn bè nào.</p>
                <button onClick={() => setActiveTab('suggestions')} className="text-primary-600 text-sm mt-2 font-medium hover:underline">
                  Tìm bạn ngay
                </button>
              </div>
            )
          )}

          {activeTab === 'shared' && (
            sharedActivities.length > 0 ? sharedActivities.map(renderSharedItem) : (
              <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                <Share2 size={40} className="mb-2 opacity-20" />
                <p className="text-sm">Chưa có quán nào được chia sẻ.</p>
              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
};