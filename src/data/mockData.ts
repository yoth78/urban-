export interface Product {
  id: number;
  name: string;
  brand: string;
  vendorId?: number;
  category: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface BudgetTier {
  id: string;
  label: string;
  min?: number;
  max?: number;
  description: string;
}

export interface RecipientOption {
  id: string;
  label: string;
  icon: string;
  description: string;
}

export interface ThemeOption {
  id: string;
  name: string;
  icon: string;
}

export interface InspirationCollection {
  id: string;
  title: string;
  tag: string;
  priceLabel: string;
  budget: number;
  description: string;
  image: string;
  theme: string;
  recipient: string;
  itemIds: number[];
}

export interface SeasonalPackage {
  id: number;
  name: string;
  occasion: string;
  image: string;
  description: string;
  price: number;
  currency: string;
  items: { name: string; price: number }[];
}

export interface Vendor {
  id: number;
  brandName: string;
  contactName: string;
  category: string;
  tagline: string;
  story: string;
  mission: string;
  logo: string;
  location: string;
  instagram: string;
  phone: string;
  email: string;
  images: string[];
}

export interface Bazaar {
  id: number;
  name: string;
  slug: string;
  date: string;
  endDate?: string;
  location: string;
  city: string;
  description: string;
  image: string;
  vendorCount: number;
  status: 'upcoming' | 'ongoing' | 'past';
}

export interface CraftSession {
  id: number;
  name: string;
  slug: string;
  hostName: string;
  hostVendorId?: number;
  date: string;
  time: string;
  location: string;
  city: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'all_levels';
  capacity: number;
  seatsTaken: number;
  price: number;
  currency: string;
  image: string;
  description: string;
}

export interface MagazineArticle {
  id: number;
  title: string;
  quarter: string;
  category: string;
  readTime: string;
  excerpt: string;
  author: string;
  image: string;
  content?: string[];
}

export const RECIPIENTS: RecipientOption[] = [
  { id: 'for-her', label: 'For Her', icon: '🎁', description: 'Artisan skincare, handwoven scarves & delicate scents' },
  { id: 'for-him', label: 'For Him', icon: '🎁', description: 'Vegetable-tanned leather, rich roasts & clay drinkware' },
  { id: 'for-baby', label: 'For a Baby', icon: '👶', description: 'Soft organic cotton swaddles, mild balms & nursery keepsakes' },
  { id: 'for-partner', label: 'For My Partner', icon: '❤️', description: 'Romantic, warm & celebratory handcrafted tokens' },
  { id: 'for-family', label: 'For Family', icon: '👨‍👩‍👧', description: 'Ceremonial coffee wares, home spices & sharing linens' },
  { id: 'for-colleague', label: 'For a Colleague', icon: '👩‍💼', description: 'Refined desk journals, single-origin roasts & spiced tea' },
  { id: 'corporate', label: 'Corporate Gifts', icon: '🏢', description: 'Curated team and executive appreciation sets' },
  { id: 'for-friend', label: 'For a Friend', icon: '🎉', description: 'Joyful, playful finds from independent Addis makers' },
];

export const BUDGET_TIERS: BudgetTier[] = [
  { id: 'tier-500', label: 'Under 500 ETB', min: 0, max: 500, description: 'Charming artisan tokens & small treasures' },
  { id: 'tier-1000', label: '500 – 1,000 ETB', min: 500, max: 1000, description: 'Thoughtful pairs & everyday maker essentials' },
  { id: 'tier-2000', label: '1,000 – 2,000 ETB', min: 1000, max: 2000, description: 'Most popular · Handcrafted self-care & coffee sets' },
  { id: 'tier-5000', label: '2,000 – 5,000 ETB', min: 2000, max: 5000, description: 'Luxury woven textiles, fine leather & celebration crates' },
  { id: 'custom', label: 'Custom Budget', description: 'Set your exact custom spending target in ETB' },
];

export const THEMES: ThemeOption[] = [
  { id: 'birthday', name: 'Birthday', icon: '🎂' },
  { id: 'thank-you', name: 'Thank You', icon: '🙏' },
  { id: 'housewarming', name: 'Housewarming', icon: '🏡' },
  { id: 'new-baby', name: 'New Baby', icon: '👶' },
  { id: 'wedding', name: 'Wedding', icon: '💍' },
  { id: 'anniversary', name: 'Anniversary', icon: '💕' },
  { id: 'graduation', name: 'Graduation', icon: '🎓' },
  { id: 'get-well', name: 'Get Well Soon', icon: '💐' },
  { id: 'corporate', name: 'Corporate Gifts', icon: '🏢' },
  { id: 'holiday', name: 'Holiday Gifts', icon: '🎄' },
  { id: 'just-because', name: 'Just Because', icon: '✨' },
];

export const VENDORS: Vendor[] = [
  {
    id: 1,
    brandName: 'Keffa Botanicals',
    contactName: 'Saron Hailu',
    category: 'Skincare & Wellness',
    tagline: 'Handcrafted organic skincare with wild-harvested Ethiopian botanicals.',
    story: 'Founded in Addis Ababa by herbalist Saron Hailu, Keffa Botanicals draws inspiration from Keffa’s ancient wild forest flora. We sustainably harvest raw beeswax, highland lavender, and cold-pressed moringa oil to formulate clean, nourishing remedies with zero synthetics.',
    mission: 'Preserving indigenous botanical wisdom while creating conscious self-care rituals for contemporary living.',
    logo: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=300&q=80',
    location: 'Bole, Addis Ababa',
    instagram: '@keffabotanicals.et',
    phone: '+251 91 123 4567',
    email: 'saron@keffabotanicals.et',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1608248597359-5982848c1ea9?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 2,
    brandName: 'Entoto Clay Studio',
    contactName: 'Dawit Mekonnen',
    category: 'Ceramics & Pottery',
    tagline: 'Contemporary ceramic homeware shaped by hand in Addis Ababa.',
    story: 'Dawit Mekonnen apprenticed under third-generation master potters in central Ethiopia before opening his light-filled studio on the slopes of Mount Entoto. His drinkware, incense burners, and pour-over drippers fuse ancient coil-and-wheel techniques with Scandinavian-inspired minimal silhouettes.',
    mission: 'Elevating everyday Ethiopian coffee ceremonies into tactile mindful art.',
    logo: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80',
    location: 'Entoto, Addis Ababa',
    instagram: '@entotoclay',
    phone: '+251 92 234 5678',
    email: 'dawit@entotoclay.et',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 3,
    brandName: 'Sheba Weaves',
    contactName: 'Hanna Tadesse',
    category: 'Textiles & Weaving',
    tagline: 'Handspun Ethiopian cotton textiles with modern tibeb motifs.',
    story: 'Sheba Weaves is a female-led weaving atelier supporting over 30 traditional pit-loom artisans in Gulele and Addis Ababa. Using organic, rain-fed Ethiopian cotton spun on traditional drop spindles, Hanna reimagines heritage tibeb borders into luxurious scarves, throws, and kitchen linens.',
    mission: 'Providing dignified artisan livelihoods for female handweavers across generations.',
    logo: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=300&q=80',
    location: 'Gulele, Addis Ababa',
    instagram: '@shebaweaves',
    phone: '+251 91 345 6789',
    email: 'hanna@shebaweaves.et',
    images: [
      'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1601056639638-c53c44243615?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 4,
    brandName: 'Abyssinia Aromatics',
    contactName: 'Yared Kassaye',
    category: 'Candles & Fragrance',
    tagline: 'Soy wax candles infused with frankincense, myrrh, and roasted coffee.',
    story: 'Yared captures olfactory memories of Addis Ababa: the heady frankincense smoke of Sunday mornings, fresh roasting coffee beans over charcoal, and fragrant bergamot groves. Every candle is hand-poured into reusable amber jars using 100% natural soy wax.',
    mission: 'Transforming cherished cultural scent-scapes into sustainable home candles.',
    logo: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=300&q=80',
    location: 'Kazanchis, Addis Ababa',
    instagram: '@abyssinia.aromatics',
    phone: '+251 94 456 7890',
    email: 'yared@abyssiniaaromatics.et',
    images: [
      'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 5,
    brandName: 'Sidama Roast & Co.',
    contactName: 'Kaleb Girma',
    category: 'Food & Preserves',
    tagline: 'Micro-batch single origin specialty coffee from Sidama & Yirgacheffe.',
    story: 'Kaleb partners directly with smallholder coffee families across southern Ethiopia. Hand-sorted and roasted in micro batches, his beans celebrate vibrant jasmine floral bouquets, candied bergamot, and sweet stone fruit complexity.',
    mission: 'Direct-trade traceability celebrating Ethiopia as the birthplace of coffee.',
    logo: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=300&q=80',
    location: 'Piazza, Addis Ababa',
    instagram: '@sidamaroast',
    phone: '+251 91 567 8901',
    email: 'kaleb@sidamaroast.et',
    images: [
      'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 6,
    brandName: 'Balageru Leatherworks',
    contactName: 'Binyam Assefa',
    category: 'Leather Goods',
    tagline: 'Full-grain vegetable-tanned Ethiopian highland leather goods.',
    story: 'Working out of his Bole workshop, Binyam uses supple highland leather tanned with natural tree bark extracts. Every cut, stitch, and edge burnish is executed by hand to ensure pieces that gracefully develop an authentic golden patina over decades of use.',
    mission: 'Celebrating Ethiopia’s world-renowned highland leather through timeless craftsmanship.',
    logo: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=300&q=80',
    location: 'Bole Atlas, Addis Ababa',
    instagram: '@balageruleather',
    phone: '+251 93 678 9012',
    email: 'binyam@balageruleather.et',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 7,
    brandName: 'Addis Paper & Craft',
    contactName: 'Liya Bekele',
    category: 'Paper & Stationery',
    tagline: 'Handmade paper notebooks and botanical greeting cards.',
    story: 'Liya combines discarded post-harvest enset and banana fibers with recycled cotton rags to make tactile, archival rag paper. Her hand-stitched journals and botanical greeting cards bring back the joy of handwritten letters.',
    mission: 'Zero-waste eco-stationery handmade from Ethiopian agricultural fiber.',
    logo: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80',
    location: 'Old Airport, Addis Ababa',
    instagram: '@addispapercraft',
    phone: '+251 91 789 0123',
    email: 'liya@addispaper.et',
    images: [
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    vendorId: 1,
    name: 'Wild Honey & Beeswax Lip Salve',
    brand: 'Keffa Botanicals',
    category: 'Skincare & Wellness',
    price: 280,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    description: 'Organic Ethiopian honey and wild beeswax balm to replenish dry lips.',
    tags: ['for-her', 'for-friend', 'skincare', 'wellness', 'just-because'],
    isFeatured: true,
  },
  {
    id: 2,
    vendorId: 1,
    name: 'Highland Lavender Body Polish',
    brand: 'Keffa Botanicals',
    category: 'Skincare & Wellness',
    price: 480,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    description: 'Gentle exfoliating brown sugar scrub infused with Entoto lavender essential oil.',
    tags: ['for-her', 'for-partner', 'wellness', 'birthday'],
    isFeatured: true,
  },
  {
    id: 3,
    vendorId: 1,
    name: 'Moringa & Frankincense Facial Elixir',
    brand: 'Keffa Botanicals',
    category: 'Skincare & Wellness',
    price: 850,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1608248597359-5982848c1ea9?auto=format&fit=crop&w=600&q=80',
    description: 'Regenerative night oil with cold-pressed moringa and Tigray frankincense.',
    tags: ['for-her', 'luxury', 'skincare'],
  },
  {
    id: 4,
    vendorId: 2,
    name: 'Hand-Thrown Terracotta Espresso Cup',
    brand: 'Entoto Clay Studio',
    category: 'Ceramics & Pottery',
    price: 380,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    description: 'Warm terracotta cup with a creamy matte interior glaze, made for daily buna rituals.',
    tags: ['for-him', 'for-partner', 'coffee', 'ceramics', 'housewarming'],
    isFeatured: true,
  },
  {
    id: 5,
    vendorId: 2,
    name: 'Ceramic Pour-Over Coffee Dripper',
    brand: 'Entoto Clay Studio',
    category: 'Ceramics & Pottery',
    price: 750,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=600&q=80',
    description: 'Slow-craft pour over dripper cone crafted from volcanic Addis clay.',
    tags: ['for-him', 'coffee', 'ceramics', 'housewarming', 'corporate'],
  },
  {
    id: 6,
    vendorId: 2,
    name: 'Speckled Clay Incense Burner Bowl',
    brand: 'Entoto Clay Studio',
    category: 'Ceramics & Pottery',
    price: 490,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=600&q=80',
    description: 'Ancient Ethiopian etan smoking ritual vessel redesigned for contemporary homes.',
    tags: ['for-family', 'housewarming', 'ceramics'],
  },
  {
    id: 7,
    vendorId: 3,
    name: 'Handspun Cotton Kitchen Towels (Pair)',
    brand: 'Sheba Weaves',
    category: 'Textiles & Weaving',
    price: 620,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1601056639638-c53c44243615?auto=format&fit=crop&w=600&q=80',
    description: '100% Ethiopian organic cotton handspun and woven on traditional pit looms.',
    tags: ['for-family', 'housewarming', 'wedding', 'textiles'],
    isFeatured: true,
  },
  {
    id: 8,
    vendorId: 3,
    name: 'Fine Tibeb Border Cotton Scarf',
    brand: 'Sheba Weaves',
    category: 'Textiles & Weaving',
    price: 1250,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=600&q=80',
    description: 'Featherlight netela scarf detailed with intricate geometric saffron & gold weaving.',
    tags: ['for-her', 'wedding', 'anniversary', 'luxury', 'textiles'],
    isFeatured: true,
  },
  {
    id: 9,
    vendorId: 4,
    name: 'Buna & Cinnamon Hand-Poured Candle',
    brand: 'Abyssinia Aromatics',
    category: 'Candles & Fragrance',
    price: 580,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
    description: 'Pure soy wax candle with notes of freshly roasted Sidama beans and spicy cinnamon.',
    tags: ['for-friend', 'for-partner', 'housewarming', 'birthday', 'candles'],
    isFeatured: true,
  },
  {
    id: 10,
    vendorId: 4,
    name: 'Sacred Frankincense & Amber Candle',
    brand: 'Abyssinia Aromatics',
    category: 'Candles & Fragrance',
    price: 650,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
    description: 'Wild northern frankincense resin and golden amber in an amber apothecary jar.',
    tags: ['for-her', 'for-colleague', 'wellness', 'candles'],
  },
  {
    id: 11,
    vendorId: 5,
    name: 'Yirgacheffe Single-Origin Roast (250g)',
    brand: 'Sidama Roast & Co.',
    category: 'Coffee & Treats',
    price: 420,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&q=80',
    description: 'Grade 1 washed heirloom coffee with jasmine aroma and bright bergamot notes.',
    tags: ['for-him', 'for-colleague', 'corporate', 'coffee'],
    isFeatured: true,
  },
  {
    id: 12,
    vendorId: 5,
    name: 'Addis Spiced Herbal Tea Blend (100g)',
    brand: 'Sidama Roast & Co.',
    category: 'Coffee & Treats',
    price: 340,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    description: 'Korerima cardamom, highland ginger root, and cinnamon bark tisane blend.',
    tags: ['for-friend', 'for-family', 'wellness', 'tea'],
  },
  {
    id: 13,
    vendorId: 6,
    name: 'Hand-Stitched Leather Passport Wallet',
    brand: 'Balageru Leatherworks',
    category: 'Leather Goods',
    price: 1100,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    description: 'Full-grain vegetable-tanned Ethiopian highland leather with solid brass snap.',
    tags: ['for-him', 'corporate', 'graduation', 'leather'],
    isFeatured: true,
  },
  {
    id: 14,
    vendorId: 6,
    name: 'Braided Leather Key Fob with Brass Ring',
    brand: 'Balageru Leatherworks',
    category: 'Leather Goods',
    price: 360,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    description: 'Sturdy hand-braided leather keychain burnished with natural beeswax.',
    tags: ['for-him', 'for-colleague', 'housewarming', 'leather'],
  },
  {
    id: 15,
    vendorId: 7,
    name: 'Letterpress Botanical Greeting Cards (Set of 3)',
    brand: 'Addis Paper & Craft',
    category: 'Paper & Stationery',
    price: 320,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=600&q=80',
    description: 'Heavy cotton cardstock letterpressed with indigenous Ethiopian wildflowers.',
    tags: ['for-friend', 'for-colleague', 'stationery', 'thank-you'],
  },
  {
    id: 16,
    vendorId: 7,
    name: 'Handbound Linen Journal (Blank Pages)',
    brand: 'Addis Paper & Craft',
    category: 'Paper & Stationery',
    price: 690,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    description: 'Coptic stitch lay-flat diary bound in natural handwoven raw linen cloth.',
    tags: ['for-her', 'corporate', 'graduation', 'stationery'],
    isFeatured: true,
  },
];

export const INSPIRATION_COLLECTIONS: InspirationCollection[] = [
  {
    id: 'under-500',
    title: 'Gifts Under 500 ETB',
    tag: 'Pocket Delights',
    priceLabel: 'Under 500 ETB',
    budget: 500,
    description: 'Handcrafted tokens that make anyone smile without stretching the budget.',
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80',
    theme: 'Just Because',
    recipient: 'For a Friend',
    itemIds: [1],
  },
  {
    id: 'under-1000',
    title: 'Gifts Under 1,000 ETB',
    tag: 'Thoughtful Duos',
    priceLabel: 'Under 1,000 ETB',
    budget: 1000,
    description: 'Harmonious artisan pairings featuring warm scents and slow coffee essentials.',
    image: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=600&q=80',
    theme: 'Thank You',
    recipient: 'For a Colleague',
    itemIds: [4, 9],
  },
  {
    id: 'self-care',
    title: 'Self-Care Box',
    tag: 'Botanical Indulgence',
    priceLabel: '1,760 ETB',
    budget: 2000,
    description: 'Organic Entoto lavender scrub, wild honey lip salve, and sacred frankincense candle.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    theme: 'Birthday',
    recipient: 'For Her',
    itemIds: [1, 2, 10, 12],
  },
  {
    id: 'coffee-lovers',
    title: "Coffee Lover's Box",
    tag: 'Morning Ceremony',
    priceLabel: '1,380 ETB',
    budget: 2000,
    description: 'Specialty Yirgacheffe heirloom roast, terracotta cup, and artisanal coffee bean candle.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    theme: 'Housewarming',
    recipient: 'For My Partner',
    itemIds: [4, 9, 11],
  },
  {
    id: 'artisan-favorites',
    title: 'Artisan Favorites',
    tag: 'Maker Highlights',
    priceLabel: '2,020 ETB',
    budget: 2500,
    description: 'Handspun cotton tea towels, ceramic dripper, and full-grain leather key fob.',
    image: 'https://images.unsplash.com/photo-1601056639638-c53c44243615?auto=format&fit=crop&w=600&q=80',
    theme: 'Thank You',
    recipient: 'For Family',
    itemIds: [5, 7, 10],
  },
  {
    id: 'ethiopian-handmade',
    title: 'Ethiopian Handmade Collection',
    tag: 'Cultural Heritage',
    priceLabel: '2,320 ETB',
    budget: 3000,
    description: 'Fine Tibeb border cotton scarf, Yirgacheffe specialty coffee, and natural frankincense candle.',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=600&q=80',
    theme: 'Holiday Gifts',
    recipient: 'For Her',
    itemIds: [8, 10, 11],
  },
  {
    id: 'best-sellers',
    title: 'Best Sellers Box',
    tag: 'Crowd Pleasers',
    priceLabel: '1,630 ETB',
    budget: 2000,
    description: 'The top-rated artisan goods loved by the Urban Finds community.',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    theme: 'Birthday',
    recipient: 'For a Friend',
    itemIds: [9, 14, 16],
  },
  {
    id: 'corporate-appreciation',
    title: 'Corporate Appreciation Box',
    tag: 'Executive & Team',
    priceLabel: '2,530 ETB',
    budget: 3500,
    description: 'Full-grain leather passport wallet, artisan roast, and letterpress botanical card set.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    theme: 'Corporate Gifts',
    recipient: 'Corporate Gifts',
    itemIds: [11, 13, 15, 16],
  },
];

export const SEASONAL_PACKAGES: SeasonalPackage[] = [
  {
    id: 1,
    name: 'Fasika Easter Celebration Basket',
    occasion: 'Fasika',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    description: 'A joyful festive bundle curated for Ethiopian Easter, featuring hand-spun cotton textiles, traditional spices, artisan beeswax candles, and celebratory whole-bean coffee.',
    price: 2650,
    currency: 'ETB',
    items: [
      { name: 'Fine Tibeb Border Cotton Scarf', price: 1250 },
      { name: 'Buna & Cinnamon Candle', price: 580 },
      { name: 'Yirgacheffe Whole Bean (250g)', price: 420 },
      { name: 'Addis Spiced Chai Blend', price: 340 },
    ],
  },
  {
    id: 2,
    name: 'Artisan Morning Coffee Box',
    occasion: 'General',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'The ultimate ritual for coffee enthusiasts: hand-thrown ceramic espresso cups, single-origin Yirgacheffe roast, and artisanal cinnamon candle.',
    price: 1850,
    currency: 'ETB',
    items: [
      { name: 'Hand-Thrown Terracotta Cup (x2)', price: 760 },
      { name: 'Ceramic Pour-Over Dripper', price: 750 },
      { name: 'Yirgacheffe Coffee (250g)', price: 420 },
    ],
  },
  {
    id: 3,
    name: 'Addis Botanical Self-Care Box',
    occasion: 'Valentine’s',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    description: 'An oasis of tranquility featuring highland lavender body polish, wild honey lip salve, frankincense candle, and organic cotton towels.',
    price: 1980,
    currency: 'ETB',
    items: [
      { name: 'Highland Lavender Polish', price: 480 },
      { name: 'Sacred Frankincense Candle', price: 650 },
      { name: 'Handspun Cotton Towels', price: 620 },
      { name: 'Wild Honey Lip Salve', price: 280 },
    ],
  },
];

export const BAZAARS: Bazaar[] = [
  {
    id: 1,
    name: 'Addis Spring Makers Bazaar 2026',
    slug: 'addis-spring-makers-bazaar-2026',
    date: '2026-04-18',
    endDate: '2026-04-19',
    location: 'Friendship Park, Bole Road',
    city: 'Addis Ababa',
    description: 'Our premier open-air gathering featuring 45+ local artisans, live ceramic demonstrations, acoustic folk musicians, and seasonal Ethiopian gift boxes.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    vendorCount: 45,
    status: 'upcoming',
  },
  {
    id: 2,
    name: 'Hawassa Lakeside Craft Fair',
    slug: 'hawassa-lakeside-craft-fair',
    date: '2026-05-23',
    location: 'Lake Hawassa Promenade',
    city: 'Hawassa',
    description: 'Celebrating southern Ethiopian textile weavers, bamboo artisans, and Sidama coffee cooperatives beside the scenic lake shore.',
    image: 'https://images.unsplash.com/photo-1601056639638-c53c44243615?auto=format&fit=crop&w=800&q=80',
    vendorCount: 30,
    status: 'upcoming',
  },
  {
    id: 3,
    name: 'Adama Rift Valley Artisan Market',
    slug: 'adama-rift-valley-artisan-market',
    date: '2026-06-14',
    location: 'Adama Cultural Center Gardens',
    city: 'Adama',
    description: 'A vibrant weekend bazaar connecting traditional leather artisans, woodworkers, and ceramic studios from across Oromia and the Rift Valley.',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
    vendorCount: 28,
    status: 'upcoming',
  },
  {
    id: 4,
    name: 'Meskel Holiday Artisan Market',
    slug: 'meskel-artisan-market',
    date: '2025-09-25',
    location: 'Meskel Square Amphitheater',
    city: 'Addis Ababa',
    description: 'Commemorating the yellow Meskel daisy bloom with autumn textiles, hand-carved olive wood wares, and celebratory coffee gift sets.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    vendorCount: 40,
    status: 'past',
  },
  {
    id: 5,
    name: 'Gena Winter Craft Bazaar',
    slug: 'gena-winter-craft-bazaar',
    date: '2025-12-20',
    location: 'Hyatt Regency Courtyard',
    city: 'Addis Ababa',
    description: 'Warm spices, winter shawls, and bespoke holiday gift boxes presented in an intimate candlelit garden atmosphere.',
    image: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=800&q=80',
    vendorCount: 35,
    status: 'past',
  },
];

export const CRAFT_SESSIONS: CraftSession[] = [
  {
    id: 1,
    name: 'Hand-Built Terracotta Coffee Cup Workshop',
    slug: 'hand-built-terracotta-coffee-cup',
    hostName: 'Dawit Mekonnen (Entoto Clay Studio)',
    hostVendorId: 2,
    date: '2026-04-25',
    time: '10:00 AM – 1:00 PM',
    location: 'Urban Finds Studio, Bole',
    city: 'Addis Ababa',
    level: 'all_levels',
    capacity: 12,
    seatsTaken: 9,
    price: 1200,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    description: 'Learn ancient Ethiopian pinch and coil techniques to mold your very own personalized buna cup. Glazed and fired at the studio for collection within 10 days.',
  },
  {
    id: 2,
    name: 'Botanical Soy Candle Pouring & Scent Blending',
    slug: 'botanical-soy-candle-pouring',
    hostName: 'Yared Kassaye (Abyssinia Aromatics)',
    hostVendorId: 4,
    date: '2026-05-02',
    time: '2:00 PM – 5:00 PM',
    location: 'Urban Finds Studio, Bole',
    city: 'Addis Ababa',
    level: 'beginner',
    capacity: 15,
    seatsTaken: 11,
    price: 1450,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1508615039623-a25605d2b022?auto=format&fit=crop&w=800&q=80',
    description: 'Formulate your own custom scent using highland frankincense resin, crushed coffee beans, and dried cardamom. Pour and take home two 200g amber soy candles.',
  },
  {
    id: 3,
    name: 'Introduction to Pit-Loom Weaving & Tibeb Motifs',
    slug: 'intro-pit-loom-weaving',
    hostName: 'Hanna Tadesse (Sheba Weaves)',
    hostVendorId: 3,
    date: '2026-05-16',
    time: '10:00 AM – 2:00 PM',
    location: 'Gulele Weaving Compound',
    city: 'Addis Ababa',
    level: 'intermediate',
    capacity: 8,
    seatsTaken: 6,
    price: 1800,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
    description: 'Sit at an authentic pit loom alongside master female weavers. Learn the rhythm of shuttle throwing and create your own geometric cotton table runner.',
  },
  {
    id: 4,
    name: 'Highland Leathercraft: Stitching a Minimalist Wallet',
    slug: 'highland-leathercraft-wallet',
    hostName: 'Binyam Assefa (Balageru Leatherworks)',
    hostVendorId: 6,
    date: '2026-05-30',
    time: '1:00 PM – 4:30 PM',
    location: 'Urban Finds Workshop, Bole',
    city: 'Addis Ababa',
    level: 'all_levels',
    capacity: 10,
    seatsTaken: 7,
    price: 1650,
    currency: 'ETB',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
    description: 'Work with vegetable-tanned Ethiopian highland leather. Master saddle stitching, edge beveling, and wax burnishing to craft an enduring cardholder.',
  },
];

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 1,
    title: 'The Clay Whisperer of Mount Entoto: Dawit Mekonnen',
    quarter: 'Spring 2026 &middot; Issue No. 4',
    category: 'Maker Profile',
    readTime: '6 min read',
    excerpt: 'How one potter is preserving ancestral volcanic clay practices while shaping contemporary minimalist tableware for modern Addis kitchens.',
    author: 'Liya Tadesse',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'From Drop Spindles to Modern Looms: The Women of Sheba Weaves',
    quarter: 'Winter 2025 &middot; Issue No. 3',
    category: 'Craft & Heritage',
    readTime: '8 min read',
    excerpt: 'Inside the Gulele weaving cooperative where three generations of female artisans spin, dye, and weave sustainable organic netela shawls.',
    author: 'Kaleb Bekele',
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'The Art of Mindful Gifting: Beyond Mass Production',
    quarter: 'Autumn 2025 &middot; Issue No. 2',
    category: 'Design & Culture',
    readTime: '5 min read',
    excerpt: 'Why choosing hand-poured frankincense candles and single-origin coffee honors both the maker and the recipient in meaningful ways.',
    author: 'Eden Worku',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
  },
];

export const WRAPPING_OPTIONS = [
  { id: 'kraft', name: 'Classic Kraft Box', badge: 'Complimentary', icon: '📦', desc: 'Recycled rigid box with wood excelsior & dried botanical sprigs' },
  { id: 'forest', name: 'Luxury Matte Forest Box', badge: 'Premium', icon: '🌲', desc: 'Deep forest green keepsake box with gold embossed crest' },
  { id: 'basket', name: 'Handwoven Palm Basket', badge: 'Artisan Keepsake', icon: '🧺', desc: 'Traditional Ethiopian handwoven basket from female maker cooperatives' },
  { id: 'linen', name: 'Crisp White Linen Box', badge: 'Complimentary', icon: '🤍', desc: 'Clean textured linen finish with delicate tissue paper wrapping' },
];

export const CARD_OPTIONS = [
  { id: 'letterpress', name: 'Botanical Letterpress Card', icon: '🌿', desc: 'Debossed cotton card stock with wild coffee and eucalyptus motif' },
  { id: 'kraft-card', name: 'Handmade Kraft Card', icon: '📜', desc: 'Banana-fiber paper textured by Addis Paper & Craft artisans' },
  { id: 'gold-foil', name: 'Gold Foil Celebration Card', icon: '✨', desc: 'Shimmering metallic gold accents for milestone festivities' },
  { id: 'none', name: 'No Greeting Card', icon: '🕊️', desc: 'Just the wrapped gift box without an enclosed note card' },
];

export const RIBBON_SWATCHES = [
  { name: 'Forest Green', hex: '#1E3A2F' },
  { name: 'Burnt Orange', hex: '#C4622D' },
  { name: 'Satin Cream', hex: '#F7F3EE', border: true },
  { name: 'Warm Gold', hex: '#D4AF37' },
  { name: 'Deep Wine Red', hex: '#78281F' },
  { name: 'Natural Jute', hex: '#C39B77' },
];
