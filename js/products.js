const PRODUCTS_DATA = [
  {
    id: 'prod-1',
    name: 'Custom Engraved Wooden Keepsake Box',
    category: 'Souvenirs',
    occasion: 'Anniversary',
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.9,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80',
    badge: 'Best Seller',
    isPersonalized: true,
    description: 'Handcrafted from solid walnut wood with intricate floral laser engraving. Ideal for storing cherished memories, wedding rings, or handwritten notes.'
  },
  {
    id: 'prod-2',
    name: 'Personalized Metallic Gold Photo Frame',
    category: 'Birthday Gifts',
    occasion: 'Birthday',
    price: 28.50,
    originalPrice: 35.00,
    rating: 4.8,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    badge: 'Top Rated',
    isPersonalized: true,
    description: 'Custom photo frame with custom date and message brass plate inscription. Brushed brass rim with anti-reflective glass display.'
  },
  {
    id: 'prod-3',
    name: 'Artisan Handcrafted Ceramic Coffee Mug Set',
    category: 'Souvenirs',
    occasion: 'Wedding',
    price: 39.99,
    originalPrice: 49.99,
    rating: 4.7,
    reviewsCount: 65,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    badge: 'Handmade',
    isPersonalized: true,
    description: 'Pairs of rustic ceramic mugs with customized initials stamped on the handles. Microwave & dishwasher safe.'
  },
  {
    id: 'prod-4',
    name: 'Deluxe Crystal Engraved Wine Glasses',
    category: 'Anniversary Gifts',
    occasion: 'Anniversary',
    price: 52.00,
    originalPrice: 65.00,
    rating: 4.95,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular',
    isPersonalized: true,
    description: 'Set of 2 lead-free crystal wine glasses with precision diamond-etched names and anniversary year.'
  },
  {
    id: 'prod-5',
    name: 'Monogram Leather Wallet & Keychain Combo',
    category: 'Corporate Gifts',
    occasion: 'Corporate',
    price: 45.00,
    originalPrice: 55.00,
    rating: 4.85,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    badge: 'Customizable',
    isPersonalized: true,
    description: 'Full-grain Italian leather bifold wallet with custom foil-stamped initials, matching metallic keychain.'
  },
  {
    id: 'prod-6',
    name: 'Luxury Botanical Scented Candle Gift Basket',
    category: 'Festival Collections',
    occasion: 'Festival',
    price: 59.99,
    originalPrice: 74.99,
    rating: 4.9,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
    badge: 'Gift Set',
    isPersonalized: true,
    description: 'Hand-poured organic soy wax candles with lavender, amber, and vanilla essential oils in a decorative gift basket.'
  },
  {
    id: 'prod-7',
    name: 'Handcrafted Vintage Wooden Music Box',
    category: 'Souvenirs',
    occasion: 'Birthday',
    price: 32.99,
    originalPrice: 40.00,
    rating: 4.75,
    reviewsCount: 76,
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80',
    badge: 'Unique',
    isPersonalized: true,
    description: 'Custom melody wooden music box with customized inner lid inscription and hand-crank movement.'
  },
  {
    id: 'prod-8',
    name: 'Custom Night Sky Star Map Acrylic Plaque',
    category: 'Personalized Gifts',
    occasion: 'Anniversary',
    price: 42.50,
    originalPrice: 50.00,
    rating: 4.98,
    reviewsCount: 312,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending',
    isPersonalized: true,
    description: 'Exact astronomical star alignment from your special date and city, UV printed on thick crystal acrylic.'
  },
  {
    id: 'prod-9',
    name: 'Executive Engraved Fountain Pen Set',
    category: 'Corporate Gifts',
    occasion: 'Corporate',
    price: 49.00,
    originalPrice: 60.00,
    rating: 4.65,
    reviewsCount: 45,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=800&q=80',
    badge: 'New',
    isPersonalized: true,
    description: 'Weighted brass body fountain pen with gold nib and custom laser name engraving in a presentation gift box.'
  }
];

const REVIEWS_DATA = [
  {
    id: 1,
    name: 'Sophia Martinez',
    role: 'Verified Buyer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'The custom engraved wooden keepsake box exceeded all my expectations! The detail on the wood is breathtaking and the packaging felt so luxurious.',
    date: '2 days ago'
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'Corporate Client',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'Ordered 50 personalized leather wallets for our annual company retreat. Every single gift arrived impeccably packed with flawless monogramming!',
    date: '1 week ago'
  },
  {
    id: 3,
    name: 'Emma & Liam Watson',
    role: 'Newlyweds',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    text: 'The crystal wine glasses with our wedding date etched on them are now our prized possession. Fast shipping and unbelievable craftsmanship!',
    date: '2 weeks ago'
  }
];
