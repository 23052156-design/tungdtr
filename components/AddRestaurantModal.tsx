import React, { useState, useEffect } from 'react';
import { X, MapPin, Search, ExternalLink } from 'lucide-react';
import { District, PriceRange, Restaurant } from '../types';

interface AddRestaurantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (restaurant: Restaurant) => void;
}

export const AddRestaurantModal: React.FC<AddRestaurantModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState<Partial<Restaurant>>({
    name: '',
    address: '',
    district: 'Hoàn Kiếm',
    priceRange: 'medium',
    cuisine: [],
    rating: 5,
    googleMapsUrl: '',
  });
  const [tagInput, setTagInput] = useState('');
  const [showMapPreview, setShowMapPreview] = useState(false);

  // Reset check map when address changes
  useEffect(() => {
    setShowMapPreview(false);
  }, [formData.address, formData.name]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.address) {
      onAdd({
        ...formData,
        id: Date.now().toString(),
        cuisine: formData.cuisine?.length ? formData.cuisine : ['Món ăn'],
      } as Restaurant);
      onClose();
      // Reset form
      setFormData({
        name: '',
        address: '',
        district: 'Hoàn Kiếm',
        priceRange: 'medium',
        cuisine: [],
        rating: 5,
        googleMapsUrl: '',
      });
      setTagInput('');
      setShowMapPreview(false);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim()) {
      setFormData(prev => ({
        ...prev,
        cuisine: [...(prev.cuisine || []), tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleSearchOnMap = () => {
    const query = encodeURIComponent(`${formData.name} ${formData.address} Hà Nội`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const getMapSrc = () => {
    const query = encodeURIComponent(`${formData.address} Hà Nội`);
    return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 flex-shrink-0">
          <h2 className="text-lg font-bold text-gray-800">Thêm Quán Ăn Mới</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        
        <div className="overflow-y-auto p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tên quán <span className="text-red-500">*</span></label>
              <input 
                required
                type="text" 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none"
                placeholder="Ví dụ: Phở Thìn"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Khu vực</label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white"
                  value={formData.district}
                  onChange={e => setFormData({...formData, district: e.target.value as District})}
                >
                  {['Hoàn Kiếm', 'Ba Đình', 'Đống Đa', 'Hai Bà Trưng', 'Cầu Giấy', 'Tây Hồ', 'Thanh Xuân', 'Khác'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Mức giá</label>
                 <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white"
                  value={formData.priceRange}
                  onChange={e => setFormData({...formData, priceRange: e.target.value as PriceRange})}
                >
                  <option value="cheap">Bình dân (Cheap)</option>
                  <option value="medium">Trung bình (Medium)</option>
                  <option value="expensive">Sang trọng (Expensive)</option>
                </select>
              </div>
            </div>

            {/* Address Section with Map Check */}
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center justify-between">
                  <span>Địa chỉ <span className="text-red-500">*</span></span>
                  {formData.address && (
                     <button 
                      type="button" 
                      onClick={() => setShowMapPreview(true)}
                      className="text-xs text-primary-600 font-medium hover:underline flex items-center gap-1"
                    >
                      <MapPin size={12} /> Kiểm tra vị trí
                    </button>
                  )}
                </label>
                <input 
                  required
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none"
                  placeholder="Số 13 Lò Đúc..."
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
              </div>

              {/* Map Preview Iframe */}
              {showMapPreview && formData.address && (
                <div className="w-full h-32 rounded-lg overflow-hidden border border-gray-200 relative animate-in fade-in zoom-in-95 duration-200">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={getMapSrc()} 
                    frameBorder="0" 
                    scrolling="no" 
                    title="Map Preview"
                    className="opacity-90 hover:opacity-100 transition-opacity"
                  ></iframe>
                  <div className="absolute bottom-1 right-1 bg-white/80 text-[10px] px-2 py-0.5 rounded text-gray-500">
                    Xem trước
                  </div>
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-sm font-medium text-gray-700">Link Google Maps (Chính xác nhất)</label>
                  <button 
                    type="button" 
                    onClick={handleSearchOnMap}
                    className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 bg-blue-50 px-2 py-1 rounded"
                    disabled={!formData.name && !formData.address}
                  >
                    <Search size={12} /> Tìm & Copy Link
                  </button>
                </div>
                <div className="relative">
                  <input 
                    type="text" 
                    className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-400 focus:border-primary-400 outline-none text-sm"
                    placeholder="Dán link Google Maps vào đây (https://goo.gl/maps/...)"
                    value={formData.googleMapsUrl}
                    onChange={e => setFormData({...formData, googleMapsUrl: e.target.value})}
                  />
                  <ExternalLink size={14} className="absolute left-2.5 top-3 text-gray-400" />
                </div>
                <p className="text-[10px] text-gray-500 mt-1">
                  * Tìm quán trên Google Maps, chọn "Chia sẻ" và sao chép liên kết dán vào đây để chỉ đường chính xác 100%.
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Thể loại (Món ăn)</label>
              <div className="flex gap-2 mb-2">
                <input 
                  type="text" 
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Ví dụ: Phở, Bún chả..."
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                />
                <button 
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 font-medium text-sm"
                >
                  Thêm
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.cuisine?.map((tag, idx) => (
                  <span key={idx} className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs flex items-center gap-1">
                    {tag}
                    <button type="button" onClick={() => setFormData(prev => ({...prev, cuisine: prev.cuisine?.filter(t => t !== tag)}))}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200"
              >
                Hoàn tất
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};