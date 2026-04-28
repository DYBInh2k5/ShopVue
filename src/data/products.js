export const products = [
  {
    id: 1, name: 'Air Runner Pro', brand: 'Nike', price: 89.99, oldPrice: 149.99, discount: 40,
    rating: 4.8, reviews: 2400, category: 'Shoes', sizes: [38, 39, 40, 41, 42],
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80'
    ],
    description: 'Premium running shoes designed for maximum comfort and performance. Lightweight mesh upper with responsive cushioning for all-day wear.'
  },
  {
    id: 2, name: 'Urban Jacket', brand: 'Zara', price: 129.99, oldPrice: null, discount: null,
    rating: 4.5, reviews: 890, category: 'Clothing', sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80'
    ],
    description: 'Stylish urban jacket perfect for casual outings. Made from premium materials with a modern fit that suits any occasion.'
  },
  {
    id: 3, name: 'Leather Tote', brand: 'Coach', price: 199.99, oldPrice: 299.99, discount: 33,
    rating: 4.9, reviews: 1200, category: 'Accessories', sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80'
    ],
    description: 'Handcrafted genuine leather tote bag with spacious interior. Perfect for work or weekend adventures.'
  },
  {
    id: 4, name: 'Classic Shades', brand: 'Ray-Ban', price: 59.99, oldPrice: null, discount: null,
    rating: 4.3, reviews: 560, category: 'Accessories', sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80'
    ],
    description: 'Timeless sunglasses with UV400 protection. Lightweight frame with polarized lenses for crystal-clear vision.'
  },
  {
    id: 5, name: 'Slim Fit Chinos', brand: 'H&M', price: 49.99, oldPrice: 79.99, discount: 37,
    rating: 4.2, reviews: 340, category: 'Clothing', sizes: ['28', '30', '32', '34', '36'],
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80'
    ],
    description: 'Modern slim fit chinos crafted from stretch cotton blend. Versatile enough for office or casual wear.'
  },
  {
    id: 6, name: 'Gold Hoop Earrings', brand: 'Pandora', price: 39.99, oldPrice: null, discount: null,
    rating: 4.7, reviews: 780, category: 'Jewelry', sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80'
    ],
    description: '18k gold plated hoop earrings with a classic design. Hypoallergenic and suitable for sensitive skin.'
  },
  {
    id: 7, name: 'Sport Watch', brand: 'Casio', price: 149.99, oldPrice: 199.99, discount: 25,
    rating: 4.6, reviews: 1500, category: 'Accessories', sizes: ['One Size'],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80'
    ],
    description: 'Durable sport watch with 100m water resistance, stopwatch, and world time function.'
  },
  {
    id: 8, name: 'Floral Dress', brand: 'Mango', price: 69.99, oldPrice: null, discount: null,
    rating: 4.4, reviews: 420, category: 'Clothing', sizes: ['XS', 'S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80'
    ],
    description: 'Elegant floral midi dress with a flattering A-line silhouette. Perfect for summer occasions.'
  }
]

export const categories = ['All', 'Clothing', 'Shoes', 'Accessories', 'Jewelry']

export const banners = [
  { id: 1, title: 'Summer Collection 2025', subtitle: 'Up to 50% off selected items', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80' },
  { id: 2, title: 'New Shoe Arrivals', subtitle: 'Fresh styles just dropped', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80' },
  { id: 3, title: 'Accessories Sale', subtitle: 'Complete your look', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' }
]
