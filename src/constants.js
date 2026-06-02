// ─── Real Store Info ─────────────────────────────────────────────────
export const STORE = {
  name: 'Kabayan Oriental Market',
  tagline: 'Filipino & Asian Grocery Store',
  address: '6513 14th St W #141',
  city: 'Bradenton',
  state: 'FL',
  zip: '34207',
  fullAddress: '6513 14th St W #141, Bradenton, FL 34207',
  phone: '+1 (727) 481-8655',
  phoneRaw: '7274818655',
  email: 'kabayan@example.com',
  facebook: 'https://www.facebook.com/kabayanorientalmarket/',
  googleMapsUrl: 'https://maps.google.com/?q=6513+14th+St+W+%23141+Bradenton+FL+34207',
  lat: 27.4244773,
  lng: -82.5744442,
  logoUrl: 'https://storage.googleapis.com/grazecart-images-prod/kabayanorientalmarket/images/1760643691_68f14a6bbc75c.jpg',
};

// Real hours from Yelp listing
export const HOURS = [
  { day: 'Monday',    hours: 'Closed',           open: false },
  { day: 'Tuesday',   hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Wednesday', hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Thursday',  hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Friday',    hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Saturday',  hours: '9:30 AM – 7:30 PM', open: true },
  { day: 'Sunday',    hours: '11:00 AM – 6:00 PM', open: true },
];

export const CATEGORIES = [
  { name: 'Filipino Products',    icon: '🇵🇭', desc: 'Imported direct from the Philippines' },
  { name: 'Asian Snacks',         icon: '🍘', desc: 'Chips, crackers, candies & more' },
  { name: 'Fresh Vegetables',     icon: '🥬', desc: 'Daily fresh Asian produce' },
  { name: 'Frozen Foods',         icon: '❄️', desc: 'Ready meals & frozen seafood' },
  { name: 'Rice & Noodles',       icon: '🍚', desc: 'Premium jasmine, pandan & specialty' },
  { name: 'Sauces & Condiments',  icon: '🫙', desc: 'Fish sauce, vinegar, banana ketchup' },
  { name: 'Seafood',              icon: '🦐', desc: 'Fresh & dried seafood selections' },
  { name: 'Beverages',            icon: '🧃', desc: 'Juices, teas & Filipino drinks' },
  { name: 'Bakery Products',      icon: '🍞', desc: 'Pan de sal, ensaymada & more' },
  { name: 'Household Essentials', icon: '🧹', desc: 'Cleaning & household supplies' },
];

export const BESTSELLERS = [
  { name: 'Lucky Me Instant Noodles',  price: '$1.29', tag: 'Best Seller',  emoji: '🍜' },
  { name: 'Pancit Canton',             price: '$1.49', tag: 'Popular',       emoji: '🍝' },
  { name: 'Jasmine Rice 25lb',         price: '$24.99', tag: 'Top Pick',     emoji: '🍚' },
  { name: 'Jufran Banana Ketchup',     price: '$3.99', tag: 'Classic',       emoji: '🫙' },
  { name: 'Coconut Vinegar',           price: '$2.79', tag: 'Authentic',     emoji: '🥥' },
  { name: 'Patis Fish Sauce',          price: '$2.49', tag: 'Essential',     emoji: '🐟' },
  { name: 'Sky Flakes Crackers',       price: '$2.99', tag: 'Snack Fave',    emoji: '🍪' },
  { name: 'Chicharon (Pork Rinds)',    price: '$4.99', tag: 'Local Fave',    emoji: '🐷' },
];

// Real reviews from customer feedback
export const REVIEWS = [
  {
    name: 'Verified Customer',
    avatar: 'VC',
    stars: 5,
    text: 'Fantastic Philippine grocery store! Clean, friendly and well stocked! Tapioca pearls for boba tea, ube condensed milk, pancit noodles, halo-halo ingredients and so much more!',
    source: 'Google',
  },
  {
    name: 'Local Shopper',
    avatar: 'LS',
    stars: 5,
    text: 'Brand new and a one stop shop! Almost complete of authentic PINOY delicacies! From danggit to lechon! Best pinoy store in FLORIDA. Complete and affordable!',
    source: 'Google',
  },
  {
    name: 'Filipino Community',
    avatar: 'FC',
    stars: 5,
    text: 'Great Filipino Market! They have all kinds of Filipino staples. Owners were very accommodating and super friendly! All staple Filipino foods are available!',
    source: 'Yelp',
  },
  {
    name: 'Repeat Visitor',
    avatar: 'RV',
    stars: 5,
    text: 'Their halo-halo during summer satisfied my cravings for Philippine dessert. The owner couples maintain the entire store clean and organized. Very nice people!',
    source: 'Google',
  },
];

export const ALL_PRODUCTS = [
  // Filipino Food
  { name: 'Lumpia Wrappers',         cat: 'Filipino Food',       price: '$2.99', emoji: '🥚' },
  { name: 'Dried Mango (Cebu)',      cat: 'Filipino Food',       price: '$6.99', emoji: '🥭' },
  { name: 'Jasmine Rice 10lb',       cat: 'Filipino Food',       price: '$12.99', emoji: '🍚' },
  { name: 'Turon Mix Kit',           cat: 'Filipino Food',       price: '$5.99', emoji: '🍌' },
  { name: 'Pancit Bihon Noodles',    cat: 'Filipino Food',       price: '$2.49', emoji: '🍝' },
  { name: 'Ube Condensed Milk',      cat: 'Filipino Food',       price: '$3.99', emoji: '🟣' },
  { name: 'Sago Pearls',             cat: 'Filipino Food',       price: '$2.29', emoji: '⚪' },
  { name: 'Bagoong Shrimp Paste',    cat: 'Filipino Food',       price: '$4.49', emoji: '🍤' },
  // Korean
  { name: 'Gochujang Paste',         cat: 'Korean Products',     price: '$5.99', emoji: '🌶️' },
  { name: 'Samyang Ramen 5pk',       cat: 'Korean Products',     price: '$8.99', emoji: '🍜' },
  { name: 'Bibimbap Sauce',          cat: 'Korean Products',     price: '$4.49', emoji: '🌿' },
  { name: 'Kimchi 1lb',              cat: 'Korean Products',     price: '$6.99', emoji: '🥬' },
  // Japanese
  { name: 'Nori Seaweed Snack',      cat: 'Japanese Products',   price: '$3.49', emoji: '🌊' },
  { name: 'Kewpie Mayonnaise',       cat: 'Japanese Products',   price: '$4.99', emoji: '🥛' },
  { name: 'Miso Paste 500g',         cat: 'Japanese Products',   price: '$5.49', emoji: '🍵' },
  // Chinese
  { name: 'Hoisin Sauce',            cat: 'Chinese Products',    price: '$3.79', emoji: '🫙' },
  { name: 'Oyster Sauce 500ml',      cat: 'Chinese Products',    price: '$3.29', emoji: '🦪' },
  // Frozen
  { name: 'Frozen Lechon Kawali',    cat: 'Frozen Goods',        price: '$12.99', emoji: '🥩' },
  { name: 'Frozen Steamed Buns',     cat: 'Frozen Goods',        price: '$7.99', emoji: '🥟' },
  { name: 'Frozen Spring Rolls',     cat: 'Frozen Goods',        price: '$6.49', emoji: '🌯' },
  // Snacks
  { name: 'Prawn Crackers',          cat: 'Snacks',              price: '$2.49', emoji: '🦐' },
  { name: 'Chicharon Bulaklak',      cat: 'Snacks',              price: '$5.99', emoji: '🐷' },
  { name: 'Tapioca Pearls (Boba)',   cat: 'Snacks',              price: '$3.99', emoji: '⚫' },
  // Beverages
  { name: 'Calamansi Juice 1L',      cat: 'Beverages',           price: '$4.99', emoji: '🍋' },
  { name: 'Barley Tea 40pk',         cat: 'Beverages',           price: '$6.49', emoji: '🍵' },
  { name: 'Gulaman Jelly Drink',     cat: 'Beverages',           price: '$1.99', emoji: '🧊' },
  // Cooking
  { name: 'Coconut Milk 400ml',      cat: 'Cooking Essentials',  price: '$1.99', emoji: '🥥' },
  { name: 'Soy Sauce (Toyo) 1L',    cat: 'Cooking Essentials',  price: '$3.29', emoji: '🍶' },
  { name: 'Canned Jackfruit',        cat: 'Cooking Essentials',  price: '$2.99', emoji: '🟢' },
];

export const PRODUCT_CATS = [
  'All', 'Filipino Food', 'Korean Products', 'Japanese Products',
  'Chinese Products', 'Frozen Goods', 'Snacks', 'Beverages', 'Cooking Essentials',
];

export const GALLERY_ITEMS = [
  { label: 'Store Entrance',      emoji: '🏪', bg: '#FFF3E0', desc: 'Welcoming storefront at Sarabay Plaza' },
  { label: 'Fresh Produce',       emoji: '🥬', bg: '#E8F5E9', desc: 'Daily fresh Asian vegetables & fruits' },
  { label: 'Filipino Aisle',      emoji: '🇵🇭', bg: '#FCE4EC', desc: 'Authentic imported Filipino products' },
  { label: 'Snacks & Candy',      emoji: '🍿', bg: '#FFF8E1', desc: 'Hundreds of Asian snack varieties' },
  { label: 'Rice Section',        emoji: '🍚', bg: '#E3F2FD', desc: 'Jasmine, pandan & specialty rice bags' },
  { label: 'Frozen Foods',        emoji: '❄️', bg: '#E0F7FA', desc: 'Frozen meats, seafood & ready meals' },
  { label: 'Beverages Aisle',     emoji: '🧃', bg: '#F3E5F5', desc: 'Juices, teas & Filipino drinks' },
  { label: 'Hot Food Counter',    emoji: '🍱', bg: '#EFEBE9', desc: 'Fresh Filipino dishes made daily' },
  { label: 'Baked Goods',         emoji: '🍞', bg: '#E8EAF6', desc: 'Pan de sal, ensaymada & desserts' },
];

export const NAV_LINKS = ['Home', 'About', 'Products', 'Gallery', 'Contact'];

export const WHY_CHOOSE = [
  {
    icon: '🌏',
    title: 'Authentic Imported Products',
    desc: 'Genuine items sourced directly from the Philippines, Korea, Japan, and across Asia. We never compromise on authenticity.',
  },
  {
    icon: '🤝',
    title: 'Friendly Family Service',
    desc: 'Filipino-owned and operated. Our owner couple is known for their warmth and willingness to help every customer find exactly what they need.',
  },
  {
    icon: '📦',
    title: 'Fresh Weekly Inventory',
    desc: 'New stock arrives regularly. Fresh produce, imported arrivals, and seasonal Filipino specialties keep our shelves full and exciting.',
  },
  {
    icon: '📍',
    title: 'Convenient Bradenton Location',
    desc: 'Located at Sarabay Plaza, 6513 14th St W #141, with easy parking and central access — serving the entire Sarasota/Bradenton area.',
  },
];
