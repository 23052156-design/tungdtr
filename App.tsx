import React, { useState, useEffect, useRef } from 'react';
import { Message, Restaurant, District, PriceRange, UserProfile, SharedActivity, Review } from './types';
import { sendMessageToGemini } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { RestaurantCard } from './components/RestaurantCard';
import { AddRestaurantModal } from './components/AddRestaurantModal';
import { MapModal } from './components/MapModal';
import { SocialModal } from './components/SocialModal';
import { ShareModal } from './components/ShareModal';
import { ShareAppModal } from './components/ShareAppModal';
import { ReviewModal } from './components/ReviewModal';
import { PromotionBanner } from './components/PromotionBanner';
import { LeaderboardModal } from './components/LeaderboardModal';
import { Map, Search, Plus, Filter, Sparkles, X, Menu, Users, Share2, Trophy } from 'lucide-react';
import { getSortedRestaurants, hydrateMockDataWithReviews } from './utils';

// Mock Data - Expanded List
const INITIAL_RESTAURANTS: Restaurant[] = [
  // --- KÈO THƠM SO SÁNH ---
  { id: 'new_1', name: 'Phở Sạch 15 Lò Đúc', address: '15 Lò Đúc', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Phở', 'Khuyến mãi', 'Mới'], rating: 4.8, reviewCount: 5, imageUrl: 'https://images.unsplash.com/photo-1541095058452-4a95995631e8?auto=format&fit=crop&q=80&w=800', description: 'Tân binh mới nổi ngay cạnh Phở Thìn, đang có deal dùng thử cực hời.' },
  { id: '1', name: 'Phở Thìn', address: '13 Lò Đúc', district: 'Hai Bà Trưng', priceRange: 'medium', cuisine: ['Phở', 'Ăn sáng'], rating: 4.5, reviewCount: 2450, imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&q=80&w=800' },
  
  // Hoàn Kiếm - Classics
  { id: '21', name: 'Phở Gia Truyền Bát Đàn', address: '49 Bát Đàn', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Phở', 'Xếp hàng'], rating: 4.9, reviewCount: 3100, imageUrl: 'https://images.unsplash.com/photo-1599021406647-7389c8369527?auto=format&fit=crop&q=80&w=800' },
  { id: '7', name: 'Phở 10 Lý Quốc Sư', address: '10 Lý Quốc Sư', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Phở', 'Đặc sản'], rating: 4.7, reviewCount: 1800, imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
  { id: '2', name: 'Bún Chả Hương Liên', address: '24 Lê Văn Hưu', district: 'Hai Bà Trưng', priceRange: 'medium', cuisine: ['Bún chả', 'Nem', 'Obama'], rating: 4.8, reviewCount: 5000, imageUrl: 'https://images.unsplash.com/photo-1594834749740-74b3f6764be4?auto=format&fit=crop&q=80&w=800' },
  { id: '22', name: 'Bún Chả Đắc Kim', address: '1 Hàng Mành', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bún chả', 'Nem'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&q=80&w=800' },
  { id: '6', name: 'Chả Cá Lã Vọng', address: '14 Chả Cá', district: 'Hoàn Kiếm', priceRange: 'expensive', cuisine: ['Chả cá', 'Đặc sản'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800' },
  { id: '23', name: 'Chả Cá Thăng Long', address: '21 Đường Thành', district: 'Hoàn Kiếm', priceRange: 'expensive', cuisine: ['Chả cá', 'Gia đình'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1601314167156-df523363e800?auto=format&fit=crop&q=80&w=800' },

  // Street Food & Snacks
  { id: '24', name: 'Cháo Sườn Sụn Huyền Anh', address: '14 Đồng Xuân', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Cháo', 'Ăn đêm'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1560963689-02e078c1d3c0?auto=format&fit=crop&q=80&w=800' },
  { id: '4', name: 'Bánh Mì Dân Tổ', address: 'Ngã 3 Cao Thắng', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bánh mì', 'Ăn đêm'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1541533848490-bc9c15663d6d?auto=format&fit=crop&q=80&w=800' },
  { id: '25', name: 'Bánh Mì Phố Huế', address: '118 Phố Huế', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Bánh mì', 'Sáng'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1548650394-4d115e8f4900?auto=format&fit=crop&q=80&w=800' },
  { id: '26', name: 'Nộm Long Vi Dung', address: '23 Hồ Hoàn Kiếm', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Nộm', 'Ăn vặt'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1518110925495-5026b42b7816?auto=format&fit=crop&q=80&w=800' },
  { id: '9', name: 'Kem Tràng Tiền', address: '35 Tràng Tiền', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Kem', 'Ăn vặt'], rating: 4.8, reviewCount: 8000, imageUrl: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&q=80&w=800' },
  { id: '27', name: 'Kem Thủy Tạ', address: '1 Lê Thái Tổ', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Kem', 'View hồ'], rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1505394033641-40c6ad1178d1?auto=format&fit=crop&q=80&w=800' },
  { id: '28', name: 'Hoa Quả Dầm Hoa Bé', address: '17 Tô Tịch', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Hoa quả', 'Tráng miệng'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=800' },
  { id: '10', name: 'Phở Cuốn Hưng Bền', address: '33 Ngũ Xã', district: 'Ba Đình', priceRange: 'medium', cuisine: ['Phở cuốn', 'Đồ ăn vặt'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800' },
  { id: '29', name: 'Bánh Tôm Hồ Tây', address: '1 Thanh Niên', district: 'Tây Hồ', priceRange: 'expensive', cuisine: ['Bánh tôm', 'Đặc sản', 'View đẹp'], rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1635362391696-180424578b86?auto=format&fit=crop&q=80&w=800' },

  // Noodles (Bún/Miến/Xôi)
  { id: '8', name: 'Xôi Yến', address: '35B Nguyễn Hữu Huân', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Xôi', 'Ăn sáng', 'Ăn đêm'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1626804475297-411d876b306d?auto=format&fit=crop&q=80&w=800' },
  { id: '30', name: 'Xôi Cát Lâm', address: '24B Đường Thành', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Xôi', 'Ăn đêm'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1600847959929-c09a341b8089?auto=format&fit=crop&q=80&w=800' },
  { id: '11', name: 'Bún Ốc Cô Huệ', address: '43 Nguyễn Siêu', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bún ốc', 'Sáng'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1516684669134-de6d7c477439?auto=format&fit=crop&q=80&w=800' },
  { id: '31', name: 'Bún Ốc Thúy', address: '11 Ngõ Chợ Đồng Xuân', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bún ốc', 'Chuối đậu'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1606525437679-037aca74a3e9?auto=format&fit=crop&q=80&w=800' },
  { id: '32', name: 'Bún Thang Bà Đức', address: '48 Cầu Gỗ', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bún thang', 'Đặc sản'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800' },
  { id: '33', name: 'Miến Lươn Đông Thịnh', address: '87 Hàng Điếu', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Miến lươn', 'Súp lươn'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800' },
  { id: '34', name: 'Bún Riêu Cua Hàng Bạc', address: '11 Hàng Bạc', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bún riêu', 'Sáng'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&q=80&w=800' },
  { id: '35', name: 'Mỳ Vằn Thắn Bình Tây', address: '54 Hàng Chiếu', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Mỳ vằn thắn', 'Sủi cảo'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800' },
  { id: '16', name: 'Bún Chả Sinh Từ', address: '2 Nguyễn Phong Sắc', district: 'Cầu Giấy', priceRange: 'medium', cuisine: ['Bún chả', 'Trưa'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1533630654593-b222d5d44449?auto=format&fit=crop&q=80&w=800' },
  { id: '36', name: 'Bún Cá Sâm Cây Si', address: '5 Ngõ Trung Yên', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bún cá', 'Trưa'], rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800' },
  { id: '37', name: 'Bánh Cuốn Thanh Vân', address: '12 Hàng Gà', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bánh cuốn', 'Gà tần'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1616035905156-5e4c6c117d3d?auto=format&fit=crop&q=80&w=800' },

  // Coffee & Dessert
  { id: '3', name: 'Cà Phê Giảng', address: '39 Nguyễn Hữu Huân', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Cafe', 'Cafe trứng'], rating: 4.9, reviewCount: 6500, imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800' },
  { id: '38', name: 'Cafe Đinh', address: '13 Đinh Tiên Hoàng', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Cafe', 'Cafe trứng'], rating: 4.7, reviewCount: 3000, imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800' },
  { id: '39', name: 'Loading T Café', address: '8 Chân Cầm', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Cafe', 'Vintage'], rating: 4.9, imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800' },
  { id: '40', name: 'Cộng Cà Phê', address: '116 Cầu Gỗ', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Cafe', 'Cốt dừa'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1507133750069-41d571dd83f9?auto=format&fit=crop&q=80&w=800' },
  { id: '14', name: 'Chè Thái Ý Phương', address: '108 Hàng Bông', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Chè', 'Ăn vặt'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800' },
  { id: '41', name: 'Chè Bốn Mùa', address: '4 Hàng Cân', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Chè', 'Truyền thống'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1594910609312-747f42657e28?auto=format&fit=crop&q=80&w=800' },
  
  // International / Modern / Expensive
  { id: '5', name: 'Pizza 4P\'s', address: '11B Tràng Tiền', district: 'Hoàn Kiếm', priceRange: 'expensive', cuisine: ['Pizza', 'Đồ Âu'], rating: 4.9, reviewCount: 4200, imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800' },
  { id: '42', name: 'El Gaucho Steakhouse', address: '11 Tràng Tiền', district: 'Hoàn Kiếm', priceRange: 'expensive', cuisine: ['Bít tết', 'Sang trọng'], rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800' },
  { id: '13', name: 'Meat Plus', address: '73 Trích Sài', district: 'Tây Hồ', priceRange: 'expensive', cuisine: ['Nướng', 'Hàn Quốc'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=800' },
  { id: '43', name: 'Kichi Kichi', address: '17T4 Hoàng Đạo Thúy', district: 'Thanh Xuân', priceRange: 'medium', cuisine: ['Lẩu', 'Băng chuyền'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1555554317-7669d5433830?auto=format&fit=crop&q=80&w=800' },
  { id: '44', name: 'Manwah', address: 'Center Point Lê Văn Lương', district: 'Thanh Xuân', priceRange: 'expensive', cuisine: ['Lẩu', 'Đài Loan'], rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1584213768297-c87cb73c333f?auto=format&fit=crop&q=80&w=800' },

  // Other Districts / Specialties
  { id: '45', name: 'Vịt Quay Jacky', address: '77 Đặng Văn Ngữ', district: 'Đống Đa', priceRange: 'cheap', cuisine: ['Vịt', 'Mỳ vịt'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1627993074092-1e967a62799b?auto=format&fit=crop&q=80&w=800' },
  { id: '15', name: 'Bún Đậu Trung Hương', address: '49 Ngõ Phất Lộc', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bún đậu', 'Trưa'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcf8?auto=format&fit=crop&q=80&w=800' },
  { id: '17', name: 'Vịt 29', address: '104 C9 Tô Hiệu', district: 'Cầu Giấy', priceRange: 'medium', cuisine: ['Vịt quay', 'Ăn tối'], rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1516762396459-705b0f19616e?auto=format&fit=crop&q=80&w=800' },
  { id: '18', name: 'Nét Huế', address: 'D2 Giảng Võ', district: 'Ba Đình', priceRange: 'medium', cuisine: ['Huế', 'Bún bò'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1616669927926-7243b940026e?auto=format&fit=crop&q=80&w=800' },
  { id: '46', name: 'Cơm Sườn Đào Duy Từ', address: '47 Đào Duy Từ', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Cơm', 'Sườn nướng'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&q=80&w=800' },
  { id: '47', name: 'Lòng Rán Nhất Quán', address: '23 Nguyễn Siêu', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Nhậu', 'Lòng'], rating: 4.0, imageUrl: 'https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&q=80&w=800' },
  { id: '19', name: 'Bánh Cuốn Bà Hoành', address: '66 Tô Hiến Thành', district: 'Hai Bà Trưng', priceRange: 'medium', cuisine: ['Bánh cuốn', 'Sáng'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&q=80&w=800' },
  { id: '48', name: 'Bánh Giò Thụy Khuê', address: '5 Thụy Khuê', district: 'Tây Hồ', priceRange: 'cheap', cuisine: ['Bánh giò', 'Ăn chiều'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1626505708891-b1e4f4b9f2c2?auto=format&fit=crop&q=80&w=800' },
  { id: '49', name: 'Chả Rươi Hưng Thịnh', address: '1 Hàng Chiếu', district: 'Hoàn Kiếm', priceRange: 'expensive', cuisine: ['Đặc sản', 'Mùa vụ'], rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1567332766858-a2926715c029?auto=format&fit=crop&q=80&w=800' },
  { id: '20', name: 'Cơm Rang Dưa Bò', address: '8 Ngõ Tràng Tiền', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Cơm rang', 'Trưa'], rating: 4.0, imageUrl: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3b?auto=format&fit=crop&q=80&w=800' },
  { id: '50', name: 'Bít Tết Hòe Nhai', address: '6 Hòe Nhai', district: 'Ba Đình', priceRange: 'cheap', cuisine: ['Bít tết', 'Bánh mì'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1589182373726-e4f6d65d8c36?auto=format&fit=crop&q=80&w=800' },
  
  // === NEW 30 RESTAURANTS ===
  { id: '51', name: 'Phở Gà Nguyệt', address: '5 Phủ Doãn', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Phở gà', 'Trộn'], rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1599021406647-7389c8369527?auto=format&fit=crop&q=80&w=800' },
  { id: '52', name: 'Bún Đậu Cây Đa', address: '235B Thụy Khuê', district: 'Tây Hồ', priceRange: 'cheap', cuisine: ['Bún đậu', 'Trưa'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcf8?auto=format&fit=crop&q=80&w=800' },
  { id: '53', name: 'Bánh Mì Trâm', address: '252 Hàng Bông', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bánh mì', 'Sốt vang'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1541533848490-bc9c15663d6d?auto=format&fit=crop&q=80&w=800' },
  { id: '54', name: 'Cafe Lâm', address: '60 Nguyễn Hữu Huân', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Cafe', 'Cổ'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800' },
  { id: '55', name: 'Nem Chua Nướng Ấu Triệu', address: '10 Ấu Triệu', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Nem chua', 'Ăn vặt'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800' },
  { id: '56', name: 'Cháo 37', address: '37 Trần Nhân Tông', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Cháo', 'Tim gan'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1560963689-02e078c1d3c0?auto=format&fit=crop&q=80&w=800' },
  { id: '57', name: 'Mỳ Gà Tần Hàng Bồ', address: '24 Hàng Bồ', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Gà tần', 'Mỳ'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1616035905156-5e4c6c117d3d?auto=format&fit=crop&q=80&w=800' },
  { id: '58', name: 'Bún Ốc Nguội Ô Quan Chưởng', address: '1 Hàng Chiếu', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bún ốc', 'Đặc sản'], rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1606525437679-037aca74a3e9?auto=format&fit=crop&q=80&w=800' },
  { id: '59', name: 'Bún Bò Huế O Xuân', address: '3 Quang Trung', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bún bò', 'Huế'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800' },
  { id: '60', name: 'Bánh Đúc Nóng Lê Ngọc Hân', address: '8 Lê Ngọc Hân', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Bánh đúc', 'Chiều'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=800' },
  { id: '61', name: 'Caramen Hàng Than', address: '29 Hàng Than', district: 'Ba Đình', priceRange: 'cheap', cuisine: ['Caramen', 'Kem'], rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800' },
  { id: '62', name: 'Sữa Chua Thạch Lá Nếp', address: '5 Đinh Liệt', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Sữa chua', 'Ăn vặt'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800' },
  { id: '63', name: 'Ốc Hạnh', address: '38 Ngô Sĩ Liên', district: 'Đống Đa', priceRange: 'medium', cuisine: ['Ốc', 'Hải sản'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800' },
  { id: '64', name: 'Miến Trộn Mực Ngõ Trung Yên', address: '1 Ngõ Trung Yên', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Miến', 'Mực'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=800' },
  { id: '65', name: 'Bánh Gối Lý Quốc Sư', address: '52 Lý Quốc Sư', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bánh gối', 'Rán'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1541533848490-bc9c15663d6d?auto=format&fit=crop&q=80&w=800' },
  { id: '66', name: 'Phở Chiên Phồng Ngũ Xã', address: '10 Ngũ Xã', district: 'Ba Đình', priceRange: 'medium', cuisine: ['Phở cuốn', 'Phở chiên'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&q=80&w=800' },
  { id: '67', name: 'Lẩu Ếch Ngân Béo', address: '43 Trúc Bạch', district: 'Ba Đình', priceRange: 'medium', cuisine: ['Lẩu', 'Ếch'], rating: 4.1, imageUrl: 'https://images.unsplash.com/photo-1584213768297-c87cb73c333f?auto=format&fit=crop&q=80&w=800' },
  { id: '68', name: 'Bò Nướng Xuân Xuân', address: '47 Mã Mây', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Nướng', 'Bò'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&q=80&w=800' },
  { id: '69', name: 'Cháo Trai Trần Xuân Soạn', address: '26 Trần Xuân Soạn', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Cháo', 'Trai'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1560963689-02e078c1d3c0?auto=format&fit=crop&q=80&w=800' },
  { id: '70', name: 'Cơm Đảo Gà Rang', address: '24 Tống Duy Tân', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Cơm', 'Đêm'], rating: 4.2, imageUrl: 'https://images.unsplash.com/photo-1604908177453-7462950a6a3b?auto=format&fit=crop&q=80&w=800' },
  { id: '71', name: 'Bún Riêu Trang', address: '23 Nguyễn Siêu', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bún riêu', 'Sáng'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&q=80&w=800' },
  { id: '72', name: 'Bánh Cuốn Gia Truyền', address: '14 Hàng Gà', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Bánh cuốn', 'Sáng'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1616035905156-5e4c6c117d3d?auto=format&fit=crop&q=80&w=800' },
  { id: '73', name: 'Mỳ Chinh', address: '20 Hàng Vôi', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Mỳ', 'Tim cật'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800' },
  { id: '74', name: 'Xôi Bà Sòn', address: '44 Cầu Gỗ', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Xôi', 'Tối'], rating: 4.6, imageUrl: 'https://images.unsplash.com/photo-1626804475297-411d876b306d?auto=format&fit=crop&q=80&w=800' },
  { id: '75', name: 'Nộm Mai Nga', address: '25 Hàm Long', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Nộm', 'Bò khô'], rating: 4.3, imageUrl: 'https://images.unsplash.com/photo-1518110925495-5026b42b7816?auto=format&fit=crop&q=80&w=800' },
  { id: '76', name: 'Bánh Mì Lan Ông', address: '20 Chả Cá', district: 'Hoàn Kiếm', priceRange: 'cheap', cuisine: ['Bánh mì', 'Pate'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1548650394-4d115e8f4900?auto=format&fit=crop&q=80&w=800' },
  { id: '77', name: 'Chè Mười Sáu', address: '16 Ngô Thì Nhậm', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Chè', 'Cổ truyền'], rating: 4.7, imageUrl: 'https://images.unsplash.com/photo-1594910609312-747f42657e28?auto=format&fit=crop&q=80&w=800' },
  { id: '78', name: 'Cà Phê Thái', address: '27 Triệu Việt Vương', district: 'Hai Bà Trưng', priceRange: 'cheap', cuisine: ['Cafe', 'Vỉa hè'], rating: 4.4, imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800' },
  { id: '79', name: 'Bún Cá Văn', address: '174 Quán Thánh', district: 'Ba Đình', priceRange: 'medium', cuisine: ['Bún cá', 'Sáng'], rating: 4.5, imageUrl: 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800' },
  { id: '80', name: 'Phở Bò Khôi Hói', address: '50C Hàng Vải', district: 'Hoàn Kiếm', priceRange: 'medium', cuisine: ['Phở', 'Lõi rùa'], rating: 4.8, imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800' },
];

const INITIAL_USERS: UserProfile[] = [
  { id: '1', name: 'Hùng Foodie', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100', bio: 'Đam mê Phở và đồ nước.', favoriteCuisine: ['Phở', 'Bún riêu'], status: 'none' },
  { id: '2', name: 'Lan Anh', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100', bio: 'Thích lê la cà phê phố cổ.', favoriteCuisine: ['Cafe', 'Bánh ngọt'], status: 'pending_received' },
  { id: '3', name: 'Minh Tuấn', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100', bio: 'Truy tìm quán nướng ngon bổ rẻ.', favoriteCuisine: ['Nướng', 'Lẩu'], status: 'none' },
  { id: '4', name: 'Chi Nguyễn', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=100', bio: 'Ăn vặt là chân ái.', favoriteCuisine: ['Nem chua', 'Chè'], status: 'friend' },
  { id: '5', name: 'Hoàng Long', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=100', bio: 'Reviewer nghiệp dư.', favoriteCuisine: ['Pizza', 'Burger'], status: 'none' },
];

// Mock Shared Items (Restaurants shared TO the current user)
const INITIAL_SHARED: SharedActivity[] = [
  { id: 's1', fromUserId: '4', restaurantId: '3', timestamp: new Date(Date.now() - 86400000), message: 'Cà phê trứng ở đây đỉnh lắm!' },
  { id: 's2', fromUserId: '4', restaurantId: '10', timestamp: new Date(Date.now() - 172800000), message: 'Hôm nào đi ăn phở cuốn không?' },
];

const App: React.FC = () => {
  // App State
  // Initialize with hydrated data (random reviews added)
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => hydrateMockDataWithReviews(INITIAL_RESTAURANTS));
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [selectedPrice, setSelectedPrice] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isShareAppModalOpen, setIsShareAppModalOpen] = useState(false);
  
  // Social State
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);
  const [sharedActivities, setSharedActivities] = useState<SharedActivity[]>(INITIAL_SHARED);

  // Map, Share, Review & Leaderboard Modal State
  const [selectedRestaurantForMap, setSelectedRestaurantForMap] = useState<Restaurant | null>(null);
  const [selectedRestaurantForShare, setSelectedRestaurantForShare] = useState<Restaurant | null>(null);
  const [selectedRestaurantForReview, setSelectedRestaurantForReview] = useState<Restaurant | null>(null);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  // Chat/AI State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Chào bạn! Tôi là trợ lý ẩm thực Hà Nội. Bạn cần tìm đường đến quán nào hay muốn gợi ý món ngon?',
      timestamp: new Date(),
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Toast Timer
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Filter Logic with Sorting
  useEffect(() => {
    let result = restaurants;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(r => 
        r.name.toLowerCase().includes(query) || 
        r.cuisine.some(c => c.toLowerCase().includes(query)) ||
        r.address.toLowerCase().includes(query)
      );
    }

    if (selectedDistrict !== 'All') {
      result = result.filter(r => r.district === selectedDistrict);
    }

    if (selectedPrice !== 'All') {
      result = result.filter(r => r.priceRange === selectedPrice);
    }

    // Apply Bayesian Sorting Algorithm
    const sortedResult = getSortedRestaurants(result);

    setFilteredRestaurants(sortedResult);
  }, [restaurants, searchQuery, selectedDistrict, selectedPrice]);

  // Add Restaurant
  const handleAddRestaurant = (newRestaurant: Restaurant) => {
    setRestaurants([newRestaurant, ...restaurants]);
    setToastMessage("Đã thêm quán mới thành công!");
  };

  // Add Review Logic
  const handleAddReview = (restaurantId: string, rating: number, comment: string) => {
    const updatedRestaurants = restaurants.map(r => {
      if (r.id === restaurantId) {
        const currentCount = r.reviewCount || 0;
        const currentReviews = r.reviews || [];
        
        // Calculate new average rating
        const newRating = ((r.rating * currentCount) + rating) / (currentCount + 1);
        
        const newReview: Review = {
          id: Date.now().toString(),
          userName: 'Bạn', // User name hardcoded for now
          rating: rating,
          comment: comment,
          timestamp: new Date(),
        };

        return {
          ...r,
          rating: newRating,
          reviewCount: currentCount + 1,
          reviews: [newReview, ...currentReviews]
        };
      }
      return r;
    });

    setRestaurants(updatedRestaurants);
    // Update the selected restaurant in modal to show new review immediately
    const updatedRest = updatedRestaurants.find(r => r.id === restaurantId);
    if (updatedRest) setSelectedRestaurantForReview(updatedRest);
    
    setToastMessage("Cảm ơn đánh giá của bạn!");
  };

  // Social Logic
  const handleUpdateUserStatus = (userId: string, newStatus: UserProfile['status']) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: newStatus } : u));
    if (newStatus === 'pending_sent') setToastMessage("Đã gửi lời mời kết bạn.");
    if (newStatus === 'friend') setToastMessage("Đã trở thành bạn bè!");
  };

  const handleShareRestaurant = (friendId: string, message: string) => {
    // In a real app, this would trigger an API call.
    // Here we just simulate success.
    setToastMessage(`Đã chia sẻ quán ăn với ${users.find(u => u.id === friendId)?.name}!`);
    setSelectedRestaurantForShare(null);
  };

  // Promotion Click
  const handlePromotionClick = () => {
    setSearchQuery('Lò Đúc');
    setSelectedDistrict('All');
    setSelectedPrice('All');
    setToastMessage('Đã tìm thấy "kèo thơm" tại Lò Đúc!');
    
    // Smooth scroll to top
    const mainElement = document.querySelector('main');
    if (mainElement) mainElement.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // NEW: Home Click Handler
  const handleHomeClick = () => {
    setSearchQuery('');
    setSelectedDistrict('All');
    setSelectedPrice('All');
    setToastMessage('Đã trở về trang chủ');
    
    // Smooth scroll to top
    const mainElement = document.querySelector('main');
    if (mainElement) mainElement.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Chat Logic
  useEffect(() => {
    if (isChatOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatOpen]);

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date(),
    };
    setChatMessages(prev => [...prev, userMessage]);
    setIsChatLoading(true);

    try {
      const apiHistory = chatMessages
        .filter(m => !m.isError)
        .map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      
      const responseText = await sendMessageToGemini(text, apiHistory, restaurants);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date(),
      };
      setChatMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setChatMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: 'Xin lỗi, tôi gặp sự cố kết nối tới hệ thống bản đồ.',
        timestamp: new Date(),
        isError: true,
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const friendRequestCount = users.filter(u => u.status === 'pending_received').length;
  const sharedCount = sharedActivities.length;

  return (
    <div className="flex h-screen bg-gray-50 flex-col overflow-hidden">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] animate-in fade-in slide-in-from-top-4">
          <div className="bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium flex items-center gap-2">
            <Sparkles size={16} className="text-yellow-400" />
            {toastMessage}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 z-20 shadow-sm flex-shrink-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors"
            title="Mở bộ lọc"
          >
             <Menu size={20} />
          </button>
          
          {/* Home Button Icon */}
          <button 
            onClick={handleHomeClick}
            className="bg-gradient-to-tr from-primary-500 to-primary-600 text-white p-2 rounded-lg shadow-primary-200 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer group"
            title="Trang chủ"
          >
            <Map size={20} className="group-hover:rotate-3 transition-transform" />
          </button>
          
          <div onClick={handleHomeClick} className="cursor-pointer group">
            <h1 className="text-xl font-bold text-gray-800 tracking-tight group-hover:text-primary-700 transition-colors">Hanoi Food Map</h1>
            <p className="hidden sm:block text-[10px] text-gray-500 font-medium tracking-wide">KHÁM PHÁ & CHỈ ĐƯỜNG</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="relative hidden md:block w-64">
            <input 
              type="text" 
              placeholder="Tìm món, tên quán..." 
              className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary-200 focus:bg-white transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>

          <button 
            onClick={() => setIsLeaderboardOpen(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full hover:text-yellow-600 transition-colors"
            title="Bảng Xếp Hạng"
          >
            <Trophy size={20} />
          </button>

          <button 
            onClick={() => setIsShareAppModalOpen(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"
            title="Chia sẻ ứng dụng"
          >
            <Share2 size={20} />
          </button>

          <button 
            onClick={() => setIsSocialModalOpen(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full relative"
            title="Kết bạn"
          >
            <Users size={20} />
            {(friendRequestCount > 0 || sharedCount > 0) && (
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {friendRequestCount + sharedCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-700 transition-colors shadow-lg shadow-gray-200"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Thêm quán</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Sidebar Filters */}
        <aside className={`
          absolute lg:relative z-40 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out flex flex-col
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:hidden'}
        `}>
          <div className="p-5 flex-1 overflow-y-auto">
            <div className="flex items-center gap-2 mb-6 text-gray-400 uppercase text-xs font-bold tracking-wider">
              <Filter size={12} />
              Bộ Lọc
            </div>

            <div className="mb-8">
              <h3 className="font-semibold text-gray-800 mb-3">Khu vực</h3>
              <div className="space-y-2">
                {['All', 'Hoàn Kiếm', 'Ba Đình', 'Đống Đa', 'Hai Bà Trưng', 'Cầu Giấy', 'Tây Hồ'].map(district => (
                  <label key={district} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`
                      w-4 h-4 rounded-full border flex items-center justify-center transition-colors
                      ${selectedDistrict === district ? 'border-primary-500 bg-primary-500' : 'border-gray-300 group-hover:border-primary-400'}
                    `}>
                      {selectedDistrict === district && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                    <input 
                      type="radio" 
                      name="district" 
                      className="hidden" 
                      checked={selectedDistrict === district}
                      onChange={() => setSelectedDistrict(district)}
                    />
                    <span className={`text-sm ${selectedDistrict === district ? 'text-primary-700 font-medium' : 'text-gray-600'}`}>
                      {district === 'All' ? 'Tất cả' : district}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Mức giá</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'All', label: 'Tất cả' },
                  { id: 'cheap', label: '$ Bình dân' },
                  { id: 'medium', label: '$$ Vừa phải' },
                  { id: 'expensive', label: '$$$ Sang trọng' }
                ].map((price) => (
                  <button
                    key={price.id}
                    onClick={() => setSelectedPrice(price.id)}
                    className={`
                      px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border
                      ${selectedPrice === price.id 
                        ? 'bg-primary-50 border-primary-200 text-primary-700' 
                        : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                      }
                    `}
                  >
                    {price.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t border-gray-100 bg-gray-50/50">
             <div className="text-xs text-center text-gray-400">
               © 2024 Hanoi Food Map
             </div>
          </div>
        </aside>

        {/* Main Content Grid */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8" onClick={() => window.innerWidth < 1024 && setIsSidebarOpen(false)}>
          
          {/* Mobile Search - Visible only on small screens */}
          <div className="md:hidden mb-6 relative">
            <input 
                type="text" 
                placeholder="Tìm món, tên quán..." 
                className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary-200 outline-none shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-3.5 text-gray-400" size={16} />
          </div>

          <PromotionBanner onAction={handlePromotionClick} />

          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {selectedDistrict === 'All' ? 'Tất cả khu vực' : `Khu vực ${selectedDistrict}`}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                 <p className="text-gray-500 text-sm">Tìm thấy {filteredRestaurants.length} địa điểm ngon</p>
                 <span className="text-gray-300 text-xs">|</span>
                 <p className="text-xs text-primary-600 bg-primary-50 px-2 py-0.5 rounded-full font-medium">
                   Sắp xếp: Phổ biến & Chất lượng (AI Ranking)
                 </p>
              </div>
            </div>
          </div>

          {filteredRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredRestaurants.map(restaurant => (
                <RestaurantCard 
                  key={restaurant.id} 
                  restaurant={restaurant} 
                  onViewMap={(r) => setSelectedRestaurantForMap(r)}
                  onShare={(r) => setSelectedRestaurantForShare(r)}
                  onReview={(r) => setSelectedRestaurantForReview(r)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="bg-gray-100 p-4 rounded-full mb-4 text-gray-400">
                <Search size={32} />
              </div>
              <h3 className="text-lg font-medium text-gray-900">Không tìm thấy quán nào</h3>
              <p className="text-gray-500 text-sm max-w-xs mx-auto mt-2">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm của bạn.</p>
              <button 
                onClick={() => {setSelectedDistrict('All'); setSelectedPrice('All'); setSearchQuery('');}}
                className="mt-4 text-primary-600 font-medium text-sm hover:underline"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </main>

        {/* AI Chat Toggle Button */}
        <button 
          onClick={() => setIsChatOpen(true)}
          className={`
            fixed bottom-6 right-6 z-30 flex items-center gap-2 bg-primary-600 text-white p-4 rounded-full shadow-xl shadow-primary-500/30 hover:bg-primary-700 transition-transform hover:scale-105
            ${isChatOpen ? 'hidden' : 'flex'}
          `}
        >
          <Sparkles size={20} className="animate-pulse" />
          <span className="font-semibold pr-1">Hỏi AI & Chỉ đường</span>
        </button>

        {/* AI Chat Drawer */}
        <div className={`
          fixed inset-y-0 right-0 z-40 w-full sm:w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-gray-100 flex flex-col
          ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}
        `}>
          <div className="p-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center gap-2">
              <Sparkles size={18} />
              <h3 className="font-bold">Trợ lý Ẩm thực</h3>
            </div>
            <button onClick={() => setIsChatOpen(false)} className="p-1 hover:bg-white/20 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {chatMessages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isChatLoading && (
              <div className="text-xs text-gray-500 italic ml-2">AI đang tìm kiếm thông tin...</div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="border-t border-gray-200">
            <ChatInput onSend={handleSendMessage} isLoading={isChatLoading} />
          </div>
        </div>

      </div>

      <AddRestaurantModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddRestaurant} 
      />

      <MapModal 
        restaurant={selectedRestaurantForMap} 
        onClose={() => setSelectedRestaurantForMap(null)} 
      />

      <ReviewModal 
        isOpen={!!selectedRestaurantForReview}
        onClose={() => setSelectedRestaurantForReview(null)}
        restaurant={selectedRestaurantForReview}
        onAddReview={handleAddReview}
      />

      <SocialModal 
        isOpen={isSocialModalOpen}
        onClose={() => setIsSocialModalOpen(false)}
        users={users}
        onUpdateStatus={handleUpdateUserStatus}
        sharedActivities={sharedActivities}
        restaurants={restaurants}
      />

      <ShareModal
        isOpen={!!selectedRestaurantForShare}
        onClose={() => setSelectedRestaurantForShare(null)}
        restaurant={selectedRestaurantForShare}
        friends={users.filter(u => u.status === 'friend')}
        onConfirmShare={handleShareRestaurant}
      />

      <ShareAppModal
        isOpen={isShareAppModalOpen}
        onClose={() => setIsShareAppModalOpen(false)}
      />

      <LeaderboardModal 
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        restaurants={restaurants}
        onViewRestaurant={(r) => {
          setSelectedRestaurantForMap(r);
          // Optional: Scroll to it or something? For now just showing map is a good action
        }}
      />
    </div>
  );
};

export default App;