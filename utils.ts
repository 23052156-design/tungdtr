import { Restaurant, Review } from './types';

/**
 * Calculates the Weighted Rating (Bayesian Average) for a restaurant.
 * 
 * Formula: WR = (v / (v + m)) * R + (m / (v + m)) * C
 * 
 * @param rating (R) - Average rating of the restaurant
 * @param reviewCount (v) - Number of votes/reviews
 * @param globalAverage (C) - The mean vote across the whole report
 * @param minReviews (m) - Minimum votes required to be listed (smoothing factor)
 */
const calculateBayesianScore = (
  rating: number,
  reviewCount: number,
  globalAverage: number,
  minReviews: number = 10
): number => {
  return (
    (reviewCount / (reviewCount + minReviews)) * rating +
    (minReviews / (reviewCount + minReviews)) * globalAverage
  );
};

/**
 * Sorts a list of restaurants based on their Bayesian Average Score.
 * This ensures that a restaurant with 1 review of 5 stars does not rank higher
 * than a restaurant with 100 reviews of 4.8 stars.
 */
export const getSortedRestaurants = (restaurants: Restaurant[]): Restaurant[] => {
  if (restaurants.length === 0) return [];

  // 1. Calculate Global Average (C)
  // We sum up all ratings and divide by the number of restaurants.
  // In a real DB, this is usually a cached constant.
  const totalRating = restaurants.reduce((acc, r) => acc + r.rating, 0);
  const globalAverage = totalRating / restaurants.length;

  // 2. Minimum reviews threshold (m)
  // We set this to 10 to dampen outliers with very few reviews.
  const MIN_REVIEWS = 10;

  // 3. Map to include score and Sort
  const sorted = [...restaurants].map(restaurant => {
    // Default reviewCount to 0 if undefined
    const v = restaurant.reviewCount || 0; 
    const R = restaurant.rating;
    
    const score = calculateBayesianScore(R, v, globalAverage, MIN_REVIEWS);
    
    return {
      ...restaurant,
      score: score
    };
  }).sort((a, b) => {
    // Sort Descending by Score
    return (b.score || 0) - (a.score || 0);
  });

  return sorted;
};

/**
 * Helper to generate mock reviews for a restaurant.
 */
const generateMockReviews = (count: number, currentRating: number): Review[] => {
  const reviews: Review[] = [];
  const comments = [
    "Quán này ăn rất ngon, sẽ quay lại!",
    "Phục vụ hơi chậm nhưng đồ ăn chất lượng.",
    "Không gian thoáng mát, sạch sẽ.",
    "Giá cả hợp lý so với mặt bằng chung.",
    "Món tủ của mình mỗi khi lên phố.",
    "Hương vị đậm đà, đúng chuẩn Hà Nội.",
    "Quán hơi đông vào giờ cao điểm, phải đợi bàn.",
    "Nước dùng ngọt thanh, thịt tươi.",
    "Cô chủ quán nhiệt tình, dễ tính.",
    "Đáng đồng tiền bát gạo!"
  ];

  const userNames = ["Minh Anh", "Tuấn Hưng", "Hải Yến", "Đức Mạnh", "Thảo Ly", "Quang Huy", "Mai Phương", "Hoàng Nam"];

  for (let i = 0; i < Math.min(count, 15); i++) { // Limit to 15 mock reviews max for performance
    // Generate a rating close to the restaurant's average
    // Random deviation between -1 and +1
    let mockRating = Math.round(currentRating + (Math.random() * 2 - 1));
    if (mockRating > 5) mockRating = 5;
    if (mockRating < 1) mockRating = 1;

    reviews.push({
      id: `mock_${i}_${Date.now()}`,
      userName: userNames[Math.floor(Math.random() * userNames.length)],
      rating: mockRating,
      comment: comments[Math.floor(Math.random() * comments.length)],
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 10000000000))
    });
  }
  
  // Sort by newest
  return reviews.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

/**
 * Helper to hydrate mock data with realistic review counts AND mock reviews content.
 * (For demo purposes only)
 */
export const hydrateMockDataWithReviews = (restaurants: Restaurant[]): Restaurant[] => {
  return restaurants.map(r => {
    // If reviewCount is already set, keep it
    if (r.reviewCount !== undefined && r.reviews !== undefined) return r;

    let baseReviews = 0;
    
    // Heuristic: "Expensive" places usually have fewer reviews than "Cheap" street food.
    // Famous places (High rating) usually have more reviews.
    if (r.rating >= 4.7) {
        baseReviews = Math.floor(Math.random() * 500) + 200; // 200 - 700 reviews
    } else if (r.rating >= 4.5) {
        baseReviews = Math.floor(Math.random() * 200) + 50; // 50 - 250 reviews
    } else {
        baseReviews = Math.floor(Math.random() * 50) + 5; // 5 - 55 reviews
    }

    // Special case for our "New" restaurant context
    if (r.cuisine.includes('Mới') || r.cuisine.includes('Khuyến mãi')) {
        baseReviews = Math.floor(Math.random() * 10) + 1; // Very few reviews for new places
    }

    // Special case for very famous ones mentioned in prompts
    if (r.name.includes('Phở Thìn') || r.name.includes('Bát Đàn') || r.name.includes('Giảng')) {
        baseReviews += 800;
    }

    // Generate detail reviews based on the count
    const mockReviews = generateMockReviews(baseReviews, r.rating);

    return {
        ...r,
        reviewCount: baseReviews,
        reviews: mockReviews
    };
  });
};