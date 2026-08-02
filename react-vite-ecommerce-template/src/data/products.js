// Mock product data
export const categories = {
  men: { id: 'men', name: 'Men', color: 'var(--color-men)' },
  women: { id: 'women', name: 'Women', color: 'var(--color-women)' },
  kids: { id: 'kids', name: 'Kids', color: 'var(--color-kids)' },
  jewelry: { id: 'jewelry', name: 'Jewelry', color: 'var(--color-jewelry)' }
};

export const products = [
  // Men's Clothing
  {
    id: 1,
    name: 'Classic Denim Jacket',
    price: 49.99,
    originalPrice: 79.99,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Blue', 'Black', 'Gray'],
    tags: ['jacket', 'denim', 'casual', 'trending'],
    rating: 4.5,
    reviews: 128,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 2,
    name: 'Slim Fit Chinos',
    price: 39.99,
    originalPrice: 59.99,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=800&q=80'
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: ['Khaki', 'Navy', 'Olive'],
    tags: ['pants', 'chinos', 'casual', 'office'],
    rating: 4.3,
    reviews: 95,
    inStock: true,
    isNew: true,
    isTrending: false,
    isBestSeller: false
  },
  {
    id: 3,
    name: 'Cotton T-Shirt Pack',
    price: 24.99,
    originalPrice: 34.99,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Black', 'Gray', 'Navy'],
    tags: ['tshirt', 'pack', 'basic', 'essential'],
    rating: 4.7,
    reviews: 203,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 4,
    name: 'Hooded Sweatshirt',
    price: 44.99,
    originalPrice: 64.99,
    category: 'men',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80',
      'https://images.unsplash.com/photo-1521223890152-f9cf7e2a0d43?w=800&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gray', 'Black', 'Navy'],
    tags: ['hoodie', 'sweatshirt', 'casual', 'warm'],
    rating: 4.6,
    reviews: 167,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: false
  },
  
  // Women's Clothing
  {
    id: 5,
    name: 'Floral Summer Dress',
    price: 54.99,
    originalPrice: 79.99,
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Floral Pink', 'Floral Blue', 'Floral Yellow'],
    tags: ['dress', 'summer', 'floral', 'trending'],
    rating: 4.8,
    reviews: 234,
    inStock: true,
    isNew: true,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 6,
    name: 'High-Waist Jeans',
    price: 59.99,
    originalPrice: 89.99,
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80'
    ],
    sizes: ['24', '26', '28', '30', '32'],
    colors: ['Light Blue', 'Dark Blue', 'Black'],
    tags: ['jeans', 'denim', 'high-waist', 'casual'],
    rating: 4.4,
    reviews: 189,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 7,
    name: 'Silk Blouse',
    price: 69.99,
    originalPrice: 99.99,
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['White', 'Black', 'Navy', 'Blush'],
    tags: ['blouse', 'silk', 'elegant', 'office'],
    rating: 4.6,
    reviews: 142,
    inStock: true,
    isNew: true,
    isTrending: false,
    isBestSeller: false
  },
  {
    id: 8,
    name: 'Knit Cardigan',
    price: 49.99,
    originalPrice: 69.99,
    category: 'women',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Gray', 'Pink'],
    tags: ['cardigan', 'knit', 'warm', 'casual'],
    rating: 4.5,
    reviews: 156,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: false
  },
  
  // Kids Clothing
  {
    id: 9,
    name: 'Kids Graphic Tee',
    price: 19.99,
    originalPrice: 29.99,
    category: 'kids',
    images: [
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80'
    ],
    sizes: ['4', '6', '8', '10', '12'],
    colors: ['Red', 'Blue', 'Yellow', 'Green'],
    tags: ['tshirt', 'kids', 'graphic', 'casual'],
    rating: 4.7,
    reviews: 98,
    inStock: true,
    isNew: true,
    isTrending: true,
    isBestSeller: false
  },
  {
    id: 10,
    name: 'Kids Denim Shorts',
    price: 24.99,
    originalPrice: 34.99,
    category: 'kids',
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80'
    ],
    sizes: ['4', '6', '8', '10', '12'],
    colors: ['Light Blue', 'Dark Blue'],
    tags: ['shorts', 'denim', 'kids', 'summer'],
    rating: 4.5,
    reviews: 76,
    inStock: true,
    isNew: false,
    isTrending: false,
    isBestSeller: true
  },
  
  // Jewelry
  {
    id: 11,
    name: 'Gold Chain Necklace',
    price: 89.99,
    originalPrice: 129.99,
    category: 'jewelry',
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
      'https://images.unsplash.com/photo-1603561596112-0a1327701aee?w=800&q=80'
    ],
    sizes: ['18"', '20"', '22"'],
    colors: ['Gold', 'Rose Gold', 'Silver'],
    tags: ['necklace', 'gold', 'chain', 'elegant'],
    rating: 4.9,
    reviews: 312,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 12,
    name: 'Diamond Stud Earrings',
    price: 199.99,
    originalPrice: 299.99,
    category: 'jewelry',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'
    ],
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['White Gold', 'Yellow Gold', 'Platinum'],
    tags: ['earrings', 'diamond', 'stud', 'luxury'],
    rating: 4.8,
    reviews: 267,
    inStock: true,
    isNew: true,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 13,
    name: 'Silver Bracelet Set',
    price: 59.99,
    originalPrice: 89.99,
    category: 'jewelry',
    images: [
      'https://images.unsplash.com/photo-1603561596112-0a1327701aee?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'
    ],
    sizes: ['Small', 'Medium', 'Large'],
    colors: ['Silver', 'Rose Gold'],
    tags: ['bracelet', 'silver', 'set', 'stackable'],
    rating: 4.6,
    reviews: 198,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: false
  },
  {
    id: 14,
    name: 'Pearl Drop Earrings',
    price: 79.99,
    originalPrice: 119.99,
    category: 'jewelry',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'
    ],
    sizes: ['Standard'],
    colors: ['White Pearl', 'Black Pearl', 'Pink Pearl'],
    tags: ['earrings', 'pearl', 'drop', 'classic'],
    rating: 4.7,
    reviews: 145,
    inStock: true,
    isNew: true,
    isTrending: false,
    isBestSeller: false
  },
  {
    id: 15,
    name: 'Tennis Bracelet',
    price: 149.99,
    originalPrice: 199.99,
    category: 'jewelry',
    images: [
      'https://images.unsplash.com/photo-1603561596112-0a1327701aee?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'
    ],
    sizes: ['6.5"', '7"', '7.5"', '8"'],
    colors: ['White Gold', 'Yellow Gold'],
    tags: ['bracelet', 'tennis', 'diamond', 'luxury'],
    rating: 4.9,
    reviews: 223,
    inStock: true,
    isNew: false,
    isTrending: true,
    isBestSeller: true
  },
  {
    id: 16,
    name: 'Vintage Ring Collection',
    price: 129.99,
    originalPrice: 179.99,
    category: 'jewelry',
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80'
    ],
    sizes: ['5', '6', '7', '8', '9'],
    colors: ['Gold', 'Silver', 'Rose Gold'],
    tags: ['ring', 'vintage', 'collection', 'elegant'],
    rating: 4.5,
    reviews: 178,
    inStock: true,
    isNew: true,
    isTrending: false,
    isBestSeller: false
  }
];

// Helper functions
export const getProductsByCategory = (category) => {
  if (!category) return products;
  return products.filter(p => p.category === category);
};

export const getProductById = (id) => {
  return products.find(p => p.id === parseInt(id));
};

export const getRelatedProducts = (productId, category, limit = 4) => {
  return products
    .filter(p => p.id !== productId && p.category === category)
    .slice(0, limit);
};

export const getTrendingProducts = (limit = 8) => {
  return products
    .filter(p => p.isTrending)
    .slice(0, limit);
};

export const getBestSellers = (limit = 8) => {
  return products
    .filter(p => p.isBestSeller)
    .slice(0, limit);
};

export const getNewProducts = (limit = 8) => {
  return products
    .filter(p => p.isNew)
    .slice(0, limit);
};

