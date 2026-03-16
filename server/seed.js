const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  // ── Electronics ──────────────────────────────────────────────
  {
    name: 'Apple AirPods Pro (2nd Generation)',
    description: 'Experience wireless freedom with Apple AirPods Pro. Featuring Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio. Up to 30 hours total listening time with MagSafe Charging Case.',
    price: 249.99, category: 'Electronics', image: 'https://picsum.photos/seed/airpods/600/600', stock: 50, rating: 4.8, numReviews: 1240, featured: true,
  },
  {
    name: 'Samsung 4K QLED Smart TV 55"',
    description: 'Immerse yourself in stunning visuals with this 55-inch Samsung QLED 4K TV. Quantum Dot technology delivers over a billion shades of color. Smart TV features with built-in streaming apps and voice control.',
    price: 899.99, category: 'Electronics', image: 'https://picsum.photos/seed/tv55/600/600', stock: 20, rating: 4.6, numReviews: 856, featured: true,
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling with two chips and eight microphones. Up to 30 hours battery life with quick charge. Crystal clear hands-free calling and Alexa voice control.',
    price: 349.99, category: 'Electronics', image: 'https://picsum.photos/seed/headphones/600/600', stock: 35, rating: 4.9, numReviews: 2103, featured: false,
  },
  {
    name: 'Apple MacBook Air M2',
    description: 'Supercharged by M2 chip with an 8-core CPU and up to 10-core GPU. Strikingly thin design with a 13.6-inch Liquid Retina display. Up to 18 hours battery life.',
    price: 1199.99, category: 'Electronics', image: 'https://picsum.photos/seed/macbook/600/600', stock: 15, rating: 4.9, numReviews: 3421, featured: true,
  },
  {
    name: 'iPad Pro 12.9" M2',
    description: 'The ultimate iPad experience. M2 chip, ProMotion 120Hz display, Apple Pencil hover, and Wi-Fi 6E. The thinnest Apple product ever made.',
    price: 1099.99, category: 'Electronics', image: 'https://picsum.photos/seed/ipadpro/600/600', stock: 22, rating: 4.8, numReviews: 1876, featured: true,
  },
  {
    name: 'Dell XPS 15 Laptop',
    description: 'Stunning OLED display, 13th Gen Intel Core i9, 32GB RAM, NVIDIA GeForce RTX 4070. Precision-engineered for creators and professionals.',
    price: 2199.99, category: 'Electronics', image: 'https://picsum.photos/seed/dellxps/600/600', stock: 10, rating: 4.7, numReviews: 932, featured: false,
  },
  {
    name: 'PlayStation 5 Console',
    description: 'Experience lightning-fast loading with the ultra-high-speed SSD, deeper immersion with the DualSense controller, and stunning visuals at up to 8K.',
    price: 499.99, category: 'Electronics', image: 'https://picsum.photos/seed/ps5/600/600', stock: 8, rating: 4.9, numReviews: 5621, featured: true,
  },
  {
    name: 'GoPro HERO12 Black',
    description: 'The most powerful GoPro yet. 5.3K60 video, 27MP photos, HyperSmooth 6.0 stabilization, waterproof to 33ft. Perfect for all your adventures.',
    price: 399.99, category: 'Electronics', image: 'https://picsum.photos/seed/gopro/600/600', stock: 40, rating: 4.7, numReviews: 1543, featured: false,
  },
  {
    name: 'Bose SoundLink Flex Bluetooth Speaker',
    description: 'Waterproof, dustproof, and built for the outdoors. Surprisingly deep, clear, and loud sound from a compact design. 12-hour battery life.',
    price: 149.99, category: 'Electronics', image: 'https://picsum.photos/seed/bosespeaker/600/600', stock: 60, rating: 4.6, numReviews: 2341, featured: false,
  },
  {
    name: 'Apple Watch Series 9',
    description: 'The most advanced Apple Watch yet. S9 chip, brighter always-on display, Double Tap gesture, and the most accurate fitness tracking.',
    price: 399.99, category: 'Electronics', image: 'https://picsum.photos/seed/applewatch/600/600', stock: 45, rating: 4.8, numReviews: 4123, featured: true,
  },
  {
    name: 'Canon EOS R50 Mirrorless Camera',
    description: 'Compact, versatile, and ideal for content creators. 24.2MP APS-C sensor, 4K video, Dual Pixel CMOS AF II, and RF mount compatibility.',
    price: 679.99, category: 'Electronics', image: 'https://picsum.photos/seed/canonr50/600/600', stock: 18, rating: 4.7, numReviews: 876, featured: false,
  },
  {
    name: 'LG 27" 4K UHD Monitor',
    description: 'IPS panel with 4K UHD resolution, AMD FreeSync, and HDR10. Slim bezel design perfect for multi-monitor setups. USB-C connectivity.',
    price: 449.99, category: 'Electronics', image: 'https://picsum.photos/seed/lgmonitor/600/600', stock: 30, rating: 4.5, numReviews: 1102, featured: false,
  },

  // ── Clothing ──────────────────────────────────────────────────
  {
    name: "Levi's 501 Original Fit Jeans",
    description: "The iconic 501 Original Fit jeans. The original blue jean since 1873. Sits at waist with a straight leg and original button fly. 100% cotton denim.",
    price: 69.99, category: 'Clothing', image: 'https://picsum.photos/seed/jeans/600/600', stock: 120, rating: 4.5, numReviews: 4521, featured: false,
  },
  {
    name: 'Nike Air Max 270 Running Shoes',
    description: "Nike's first lifestyle Air Max shoe with an impressive large Max Air unit in the heel. Lightweight mesh upper for breathability. Foam midsole for incredible comfort.",
    price: 149.99, category: 'Clothing', image: 'https://picsum.photos/seed/nikeshoes/600/600', stock: 80, rating: 4.7, numReviews: 2876, featured: true,
  },
  {
    name: 'Patagonia Down Sweater Jacket',
    description: '800-fill-power RDS-certified traceable down. Slim-fitting design with a helmet-compatible hood. Stuffs into its own chest pocket for easy packing.',
    price: 279.99, category: 'Clothing', image: 'https://picsum.photos/seed/jacket/600/600', stock: 45, rating: 4.8, numReviews: 1567, featured: false,
  },
  {
    name: 'Adidas Ultraboost 23 Sneakers',
    description: 'Responsive BOOST midsole, Primeknit+ upper, and Continental rubber outsole. The pinnacle of running comfort for both performance and everyday wear.',
    price: 189.99, category: 'Clothing', image: 'https://picsum.photos/seed/adidas/600/600', stock: 65, rating: 4.8, numReviews: 3210, featured: true,
  },
  {
    name: 'Ralph Lauren Classic Polo Shirt',
    description: 'The timeless polo shirt crafted from soft, breathable mesh pique cotton. Embroidered Polo Pony at chest. Available in a wide range of colors.',
    price: 89.99, category: 'Clothing', image: 'https://picsum.photos/seed/polo/600/600', stock: 150, rating: 4.6, numReviews: 5432, featured: false,
  },
  {
    name: 'The North Face Thermoball Hoodie',
    description: 'Lightweight synthetic insulation that retains warmth even when wet. Packable into hand pocket. Perfect mid-layer for cold-weather adventures.',
    price: 199.99, category: 'Clothing', image: 'https://picsum.photos/seed/northface/600/600', stock: 55, rating: 4.7, numReviews: 1893, featured: false,
  },
  {
    name: 'Ray-Ban Wayfarer Classic Sunglasses',
    description: 'The most recognizable style in the history of eyewear. Crystal lens for superior optics. Sturdy acetate frame. UV400 protection.',
    price: 179.99, category: 'Clothing', image: 'https://picsum.photos/seed/rayban/600/600', stock: 90, rating: 4.7, numReviews: 6712, featured: true,
  },
  {
    name: 'Champion Reverse Weave Hoodie',
    description: 'Iconic heavyweight fleece with reverse weave construction to reduce shrinkage. Ribbed side panels for mobility. Classic Champion C logo.',
    price: 64.99, category: 'Clothing', image: 'https://picsum.photos/seed/champion/600/600', stock: 110, rating: 4.5, numReviews: 3241, featured: false,
  },
  {
    name: 'New Balance 990v5 Sneakers',
    description: 'Made in the USA. Premium ENCAP midsole with pigskin and mesh upper. The gold standard for everyday comfort and classic athletic style.',
    price: 184.99, category: 'Clothing', image: 'https://picsum.photos/seed/newbalance/600/600', stock: 40, rating: 4.9, numReviews: 2109, featured: false,
  },

  // ── Books ─────────────────────────────────────────────────────
  {
    name: 'Atomic Habits by James Clear',
    description: "The #1 New York Times bestseller. An easy and proven way to build good habits and break bad ones. James Clear reveals practical strategies for remarkable results.",
    price: 16.99, category: 'Books', image: 'https://picsum.photos/seed/atomichabits/600/600', stock: 200, rating: 4.9, numReviews: 12453, featured: true,
  },
  {
    name: 'The Psychology of Money',
    description: 'Timeless lessons on wealth, greed, and happiness by Morgan Housel. 19 short stories exploring the strange ways people think about money and how to make smarter financial decisions.',
    price: 14.99, category: 'Books', image: 'https://picsum.photos/seed/psychmoney/600/600', stock: 150, rating: 4.8, numReviews: 8912, featured: false,
  },
  {
    name: 'Clean Code by Robert C. Martin',
    description: 'A handbook of agile software craftsmanship. Learn to write clean, maintainable, professional-grade code. Essential reading for every software developer.',
    price: 39.99, category: 'Books', image: 'https://picsum.photos/seed/cleancode/600/600', stock: 75, rating: 4.7, numReviews: 5234, featured: false,
  },
  {
    name: 'The Pragmatic Programmer',
    description: 'Your journey to mastery. Covers career development, architectural techniques, and the use of practical tools. The book that changed the way programmers think about their craft.',
    price: 49.99, category: 'Books', image: 'https://picsum.photos/seed/pragprog/600/600', stock: 90, rating: 4.8, numReviews: 4312, featured: true,
  },
  {
    name: 'Thinking, Fast and Slow',
    description: 'Daniel Kahneman exposes the two systems that drive the way we think. Engaging, clear, and provocative — a must-read for understanding human decision-making.',
    price: 17.99, category: 'Books', image: 'https://picsum.photos/seed/thinkingfast/600/600', stock: 130, rating: 4.8, numReviews: 9876, featured: false,
  },
  {
    name: 'Deep Work by Cal Newport',
    description: 'Rules for focused success in a distracted world. Learn to cultivate the ability to perform professional activities in a state of distraction-free concentration.',
    price: 15.99, category: 'Books', image: 'https://picsum.photos/seed/deepwork/600/600', stock: 160, rating: 4.7, numReviews: 7123, featured: false,
  },
  {
    name: 'The Lean Startup by Eric Ries',
    description: 'How today\'s entrepreneurs use continuous innovation to create radically successful businesses. A methodology for developing businesses and products that aims to shorten product development cycles.',
    price: 18.99, category: 'Books', image: 'https://picsum.photos/seed/leanstartup/600/600', stock: 120, rating: 4.6, numReviews: 6234, featured: false,
  },
  {
    name: 'System Design Interview – Volume 1',
    description: 'An insider guide to acing system design interviews at top tech companies. Covers design of URL shorteners, Instagram, YouTube, and more with clear, structured explanations.',
    price: 35.99, category: 'Books', image: 'https://picsum.photos/seed/sysdesign/600/600', stock: 85, rating: 4.9, numReviews: 3412, featured: true,
  },

  // ── Home ──────────────────────────────────────────────────────
  {
    name: 'Dyson V15 Detect Cordless Vacuum',
    description: 'The most powerful, intelligent Dyson cordless vacuum. Laser technology reveals hidden dust on hard floors. HEPA filtration captures 99.99% of particles. Up to 60 minutes runtime.',
    price: 749.99, category: 'Home', image: 'https://picsum.photos/seed/dysonvacuum/600/600', stock: 25, rating: 4.8, numReviews: 3421, featured: true,
  },
  {
    name: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker',
    description: '7-in-1 multi-use programmable pressure cooker, slow cooker, rice cooker, steamer, saute, yogurt maker, and warmer. 6 Qt capacity with 14 one-touch programs.',
    price: 89.99, category: 'Home', image: 'https://picsum.photos/seed/instantpot/600/600', stock: 60, rating: 4.7, numReviews: 9876, featured: false,
  },
  {
    name: 'Nespresso Vertuo Next Coffee Machine',
    description: 'Brew 5 different cup sizes at the touch of a button. Centrifusion technology extracts the perfect espresso or coffee. Includes 12 Nespresso capsules to get started.',
    price: 179.99, category: 'Home', image: 'https://picsum.photos/seed/nespresso/600/600', stock: 40, rating: 4.7, numReviews: 4532, featured: true,
  },
  {
    name: 'KitchenAid Stand Mixer 5qt',
    description: 'The iconic stand mixer with 10 speeds for nearly any task or recipe. Includes flat beater, dough hook, wire whip, and pouring shield. Over 15 attachments available.',
    price: 449.99, category: 'Home', image: 'https://picsum.photos/seed/kitchenaid/600/600', stock: 20, rating: 4.9, numReviews: 8765, featured: true,
  },
  {
    name: 'Philips Hue Smart Bulb Starter Kit',
    description: 'Control your lights from anywhere with the Philips Hue app. 16 million colors and shades of white. Works with Alexa, Google Assistant, and Apple HomeKit.',
    price: 79.99, category: 'Home', image: 'https://picsum.photos/seed/philipshue/600/600', stock: 75, rating: 4.6, numReviews: 3241, featured: false,
  },
  {
    name: 'Casper Original Foam Mattress Queen',
    description: 'Supportive yet pressure-relieving foam layers designed for all sleep positions. Breathable open-cell foam keeps you cool all night. 100-night free trial.',
    price: 995.99, category: 'Home', image: 'https://picsum.photos/seed/casper/600/600', stock: 12, rating: 4.7, numReviews: 2134, featured: false,
  },
  {
    name: 'Vitamix 5200 Blender',
    description: 'Professional-grade blender with aircraft-grade stainless steel blades. Variable speed control for complete customization. Self-cleaning in 30–60 seconds.',
    price: 549.99, category: 'Home', image: 'https://picsum.photos/seed/vitamix/600/600', stock: 18, rating: 4.8, numReviews: 5432, featured: false,
  },
  {
    name: 'Roomba i7+ Robot Vacuum',
    description: 'Empties itself for up to 60 days, learns your home\'s layout, and suggests cleaning schedules based on your routine. Works with Alexa and Google Assistant.',
    price: 599.99, category: 'Home', image: 'https://picsum.photos/seed/roomba/600/600', stock: 22, rating: 4.6, numReviews: 4312, featured: true,
  },

  // ── Sports ────────────────────────────────────────────────────
  {
    name: 'Peloton Bike+',
    description: 'The ultimate at-home fitness experience. Auto-Follow resistance, 360° rotating touchscreen, Apple GymKit integration. Access to thousands of live and on-demand classes.',
    price: 2495.99, category: 'Sports', image: 'https://picsum.photos/seed/peloton/600/600', stock: 6, rating: 4.8, numReviews: 3214, featured: true,
  },
  {
    name: 'Wilson Pro Staff RF97 Tennis Racket',
    description: "Roger Federer's signature racket. 97 sq in head size, 18x20 string pattern, and 340g weight for ultimate control. Braided graphite/Kevlar construction.",
    price: 249.99, category: 'Sports', image: 'https://picsum.photos/seed/tennis/600/600', stock: 30, rating: 4.8, numReviews: 1432, featured: false,
  },
  {
    name: 'Manduka PRO Yoga Mat',
    description: 'The gold standard yoga mat. Lifetime guarantee, 6mm cushioning, closed-cell surface prevents moisture absorption, and provides superior grip.',
    price: 149.99, category: 'Sports', image: 'https://picsum.photos/seed/yogamat/600/600', stock: 70, rating: 4.7, numReviews: 2876, featured: false,
  },
  {
    name: 'Hydro Flask 32oz Water Bottle',
    description: 'TempShield double-wall vacuum insulation keeps drinks cold for 24 hours and hot for 12 hours. BPA-free, phthalate-free, and dishwasher safe.',
    price: 49.99, category: 'Sports', image: 'https://picsum.photos/seed/hydroflask/600/600', stock: 200, rating: 4.8, numReviews: 15432, featured: true,
  },

  // ── Beauty ────────────────────────────────────────────────────
  {
    name: 'Dyson Airwrap Multi-Styler',
    description: 'Style and dry hair simultaneously with no extreme heat. Uses Coanda effect to attract and wrap hair. Includes multiple attachments for curls, waves, and smoothing.',
    price: 599.99, category: 'Beauty', image: 'https://picsum.photos/seed/airwrap/600/600', stock: 15, rating: 4.7, numReviews: 4231, featured: true,
  },
  {
    name: 'La Mer Crème de la Mer Moisturizer',
    description: 'The legendary moisturizer powered by the miracle broth. Renews and restores the look of skin, helps heal dryness. Luxurious cream texture.',
    price: 345.00, category: 'Beauty', image: 'https://picsum.photos/seed/lamer/600/600', stock: 25, rating: 4.6, numReviews: 1876, featured: false,
  },
  {
    name: 'Foreo Luna 4 Face Massager',
    description: 'Swedish innovation in facial cleansing. T-Sonic pulsations deep cleanse pores 35x better than manual cleansing. Hypoallergenic silicone, 650 uses per charge.',
    price: 219.99, category: 'Beauty', image: 'https://picsum.photos/seed/foreo/600/600', stock: 35, rating: 4.7, numReviews: 2341, featured: false,
  },
];

const seedDatabase = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`\nSeeded ${createdProducts.length} products successfully:\n`);

    const categories = {};
    createdProducts.forEach((p) => {
      if (!categories[p.category]) categories[p.category] = [];
      categories[p.category].push(`  - ${p.name} ($${p.price})`);
    });
    Object.entries(categories).forEach(([cat, products]) => {
      console.log(`[${cat}]`);
      products.forEach(p => console.log(p));
    });

    mongoose.connection.close();
    console.log('\nDone! Omar\'s Store is stocked up.');
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
