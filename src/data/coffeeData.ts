export type MenuCategory = 'All' | 'Signature Espresso' | 'Botanical & Iced' | 'Artisan Bakery'

export interface MenuItem {
  id: string
  name: string
  category: Exclude<MenuCategory, 'All'>
  price: number
  description: string
  tastingNotes: string
  badge: string
  image: string
  customizableMilk: boolean
}

export interface ExperienceChapter {
  number: string
  title: string
  subtitle: string
  description: string
  detail: string
  image: string
}

export interface SpacePhoto {
  id: string
  title: string
  caption: string
  tag: string
  image: string
  aspectClass: string
  parallaxSpeed: number
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  rating: number
  favoriteOrder: string
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Signature Espresso',
    price: 5.5,
    description:
      'Double ristretto of our shade-grown Ethiopian blend folded beneath velvet microfoam and toasted hazelnut crema.',
    tastingNotes: 'Roasted Hazelnut · Cacao · Bergamot',
    badge: 'House Classic',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=85',
    customizableMilk: true,
  },
  {
    id: 'spanish-latte',
    name: 'Spanish Latte',
    category: 'Signature Espresso',
    price: 6.25,
    description:
      'Silky condensed milk kissed with Madagascar vanilla, swirled slowly with rich botanical-roast espresso.',
    tastingNotes: 'Sweet Cream · Brown Sugar · Espresso',
    badge: 'Guest Favorite',
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=900&q=85',
    customizableMilk: true,
  },
  {
    id: 'iced-caramel-latte',
    name: 'Iced Caramel Latte',
    category: 'Botanical & Iced',
    price: 6.5,
    description:
      'Chilled double espresso poured over crystal ice, oat milk, and house-made sea-salted burnt caramel.',
    tastingNotes: 'Salted Caramel · Toasted Oat · Bright Crema',
    badge: 'Chilled Signature',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85',
    customizableMilk: true,
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'Botanical & Iced',
    price: 6.75,
    description:
      'First-harvest ceremonial Uji matcha hand-whisked with bamboo chasen over creamy steamed botanical oat milk.',
    tastingNotes: 'Sweet Umami · Fresh Meadow · Silky Oat',
    badge: '100% Ceremonial',
    image: 'https://images.unsplash.com/photo-1775804608860-cca4677a5fa8?auto=format&fit=crop&w=900&q=85',
    customizableMilk: true,
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'Signature Espresso',
    price: 4.5,
    description:
      'Pure, expressive double shot extracted at 9 bars into mineral-filtered spring water for a clean, floral finish.',
    tastingNotes: 'Dark Fig · Cedar · Molasses',
    badge: 'Single Origin',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85',
    customizableMilk: false,
  },
  {
    id: 'mocha',
    name: 'Mocha',
    category: 'Signature Espresso',
    price: 6.0,
    description:
      '72% single-estate stone-ground cacao melted directly into hot espresso, crowned with cocoa-dusted silk foam.',
    tastingNotes: 'Dark Cacao · Cherry · Warm Spice',
    badge: 'Organic Cacao',
    image: 'https://images.unsplash.com/photo-1544517175-98e4cc2b461b?auto=format&fit=crop&w=900&q=85',
    customizableMilk: true,
  },
  {
    id: 'croissants',
    name: 'Croissants',
    category: 'Artisan Bakery',
    price: 4.75,
    description:
      '72-hour cold-fermented French cultured butter laminated into shatteringly crisp, golden honeycomb layers.',
    tastingNotes: 'Cultured Butter · Honey Crust · Warm Crumb',
    badge: 'Baked 6 AM Daily',
    image: 'https://images.unsplash.com/photo-1649261124662-1a490c51f28d?auto=format&fit=crop&w=900&q=85',
    customizableMilk: false,
  },
  {
    id: 'chocolate-brownies',
    name: 'Chocolate Brownies',
    category: 'Artisan Bakery',
    price: 5.25,
    description:
      'Deeply fudgy espresso-infused dark chocolate squares finished with flaky Maldon sea salt and roasted nibs.',
    tastingNotes: 'Espresso Fudge · Flaky Salt · Cacao Nib',
    badge: 'Small Batch',
    image: 'https://images.unsplash.com/photo-1534352211968-8d25dbe0e951?auto=format&fit=crop&w=900&q=85',
    customizableMilk: false,
  },
]

export const EXPERIENCE_CHAPTERS: ExperienceChapter[] = [
  {
    number: '01',
    title: 'Shade-Grown Origins',
    subtitle: 'Cultivated Beneath Forest Canopies',
    description:
      'Every Green & Bean harvest begins at 1,850 meters under native shade trees. Slower cherry maturation concentrates natural sugars, bright floral aromatics, and clean botanical sweetness.',
    detail: 'Direct-trade farms in Yirgacheffe & Huila · 100% Rainforest Canopy',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '02',
    title: 'Precision Botanical Roasting',
    subtitle: 'Small-Batch Drum Craft',
    description:
      'Our roasters coax caramelization without bitterness—balancing velvety coffee-brown body with delicate notes of cardamom blossom, toasted almond, and stone fruit.',
    detail: 'Roasted every Tuesday & Friday · Zero synthetic flavorings',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=1200&q=85',
  },
  {
    number: '03',
    title: 'The Morning Ritual',
    subtitle: 'Extracted to Order, Never Rushed',
    description:
      'From mineral-balanced water chemistry to hand-whisked Uji matcha and slow pour-overs, every cup is prepared as a calming sensory pause in your day.',
    detail: '93°C Precision Extraction · Handmade Stoneware Service',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85',
  },
]

export const SPACE_GALLERY: SpacePhoto[] = [
  {
    id: 'botanical-bar',
    title: 'The Botanical Espresso Bar',
    caption: 'Fluted forest-green tile, warm travertine stone, and brass taps beneath trailing philodendrons.',
    tag: 'Coffee Bar',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85',
    aspectClass: 'aspect-[4/5]',
    parallaxSpeed: -24,
  },
  {
    id: 'sunlit-atrium',
    title: 'Morning Sun & Living Greenery',
    caption: 'Floor-to-ceiling south windows bathing indoor olive trees, ferns, and warm walnut tables in golden light.',
    tag: 'Indoor Garden',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
    aspectClass: 'aspect-[4/3]',
    parallaxSpeed: 28,
  },
  {
    id: 'walnut-lounges',
    title: 'Warm Timber & Quiet Corners',
    caption: 'Handcrafted white-oak and walnut seating designed for slow mornings, conversation, and unhurried focus.',
    tag: 'Cozy Seating',
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=85',
    aspectClass: 'aspect-[3/4]',
    parallaxSpeed: -18,
  },
  {
    id: 'evening-amber',
    title: 'Golden Hour Atmosphere',
    caption: 'Soft linen pendants, natural foliage accents, and the gentle hum of vinyl and steamed milk.',
    tag: 'Roastery Lounge',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85',
    aspectClass: 'aspect-[16/11]',
    parallaxSpeed: 20,
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Stepping into Green & Bean feels like walking into a sunlit greenhouse that happens to pull the finest espresso in the city. Their Spanish Latte with oat milk is pure silk.',
    author: 'Clara Vance',
    role: 'Architectural Photographer',
    rating: 5,
    favoriteOrder: 'Spanish Latte & Croissant',
  },
  {
    id: 't2',
    quote:
      'You taste the care in every detail—the ceramic cups, the lush greenery around every table, and a ceremonial Matcha Latte that tastes genuinely vibrant rather than sugary.',
    author: 'Julian Mercer',
    role: 'Botanical Ceramicist',
    rating: 5,
    favoriteOrder: 'Ceremonial Matcha Latte',
  },
  {
    id: 't3',
    quote:
      'My morning sanctuary. The Iced Caramel Latte balances smoky roasted espresso with warm sea-salt caramel, and the sea-salt chocolate brownies are unforgettable.',
    author: 'Elena Rostova',
    role: 'Creative Director',
    rating: 5,
    favoriteOrder: 'Iced Caramel Latte & Brownie',
  },
  {
    id: 't4',
    quote:
      'Rarely does a specialty roastery feel this warm and unpretentious. Whether it is a crisp morning Americano or an afternoon Mocha, every cup feels thoughtfully crafted.',
    author: 'Marcus Sterling',
    role: 'Landscape Architect',
    rating: 5,
    favoriteOrder: 'Double Americano',
  },
]
