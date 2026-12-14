import type {
  GalleryPhoto,
  GuestReview,
  MenuCategory,
  MenuItem,
  SpecialOffer,
} from '../types';

export const IMAGES = {
  heroFineDining: '/src/assets/images/hero_fine_dining_1797228474552.jpg',
  storyChefHearth: '/src/assets/images/story_chef_hearth_1797228475451.jpg',
  royalBiriyani: '/src/assets/images/dish_royal_biriyani_1797228476082.jpg',
  tandoorGrill: '/src/assets/images/dish_tandoor_grill_1797228474802.jpg',
  artisanMain: '/src/assets/images/dish_artisan_main_1797228476782.jpg',
  goldDessert: '/src/assets/images/dish_gold_dessert_1797228477158.jpg',
} as const;

export const RESTAURANT_PROFILE = {
  brandName: 'Maison Aurelia',
  tagline: 'Contemporary Hearth & Heritage Gastronomy',
  sampleNotice:
    'Sample restaurant details, illustrative menu items, and sample prices are provided below and can be replaced directly with your live venue configuration.',
  addressLine1: '142 Mercer Terrace, SoHo',
  addressLine2: 'New York, NY 10012 (Sample Flagship Address)',
  coordinates: { lat: 40.7235, lng: -73.9993 },
  phoneDisplay: '+1 (212) 555-0194',
  phoneHref: 'tel:+12125550194',
  whatsappHref:
    'https://wa.me/12125550194?text=Hello%20Maison%20Aurelia%2C%20I%20would%20like%20assistance%20with%20a%20reservation%20or%20private%20dining%20inquiry.',
  email: 'concierge@maisonaurelia.example',
  instagramHref: 'https://instagram.com',
  facebookHref: 'https://facebook.com',
  hours: [
    { days: 'Tuesday – Thursday', time: '12:00 PM – 10:30 PM' },
    { days: 'Friday – Saturday', time: '12:00 PM – 11:30 PM' },
    { days: 'Sunday', time: '11:30 AM – 10:00 PM' },
    { days: 'Monday', time: 'Closed for Pantry Prep' },
  ],
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All Items',
  'Starters',
  'Soups',
  'Biriyani',
  'Main Course',
  'Indian Cuisine',
  'Chinese Cuisine',
  'Grilled & BBQ',
  'Burgers & Sandwiches',
  'Desserts',
  'Beverages',
];

/**
 * Sample Menu Catalogue
 * Replace item names, descriptions, and sample prices with live restaurant POS data.
 */
export const SAMPLE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'sig-saffron-lamb-biriyani',
    name: 'Royal Kashmiri Saffron Lamb Dum Biriyani',
    category: 'Biriyani',
    description:
      'Slow-braised pasture-raised lamb layered with aged long-grain basmati, saffron milk infusion, toasted pistachios, crispy shallots, and smoked pomegranate raita.',
    storyNote:
      'Sealed in heavy-bottomed hammered copper under hand-rolled pastry dough so aromatic steam gently perfuses every single grain.',
    price: 38,
    dietary: 'non-veg',
    bestseller: true,
    signature: true,
    prepTime: '28 min',
    spiceLevel: 'Aromatic',
    allergens: ['Tree Nuts', 'Dairy'],
    image: IMAGES.royalBiriyani,
  },
  {
    id: 'sig-malabar-lamb-rack',
    name: 'Charcoal Malabar Lamb Rack & Black-Garlic Skewers',
    category: 'Grilled & BBQ',
    description:
      'Double-cut prime lamb rack crusted with Tellicherry peppercorns and charred over binchotan embers, served with fermented black-garlic chicken skewers and mint emulsion.',
    storyNote:
      'Seared at 480°C over hardwood charcoal to lock in delicate woodsmoke while preserving a ruby-pink tender center.',
    price: 46,
    dietary: 'non-veg',
    bestseller: true,
    signature: true,
    prepTime: '24 min',
    spiceLevel: 'Medium',
    allergens: ['Dairy'],
    image: IMAGES.tandoorGrill,
  },
  {
    id: 'sig-miso-black-cod',
    name: 'Miso-Glazed Black Cod & Saffron Truffle Risotto',
    category: 'Main Course',
    description:
      'Caramelized wild Alaskan black cod resting over Carnaroli saffron risotto, roasted chanterelles, crispy lotus root chips, and herb-infused beurre blanc.',
    storyNote:
      'Marinated for 48 hours in white Kyoto miso before blistering under live flame for a lacquered umami finish.',
    price: 49,
    dietary: 'non-veg',
    bestseller: true,
    signature: true,
    prepTime: '25 min',
    spiceLevel: 'Mild',
    allergens: ['Fish', 'Soy', 'Dairy'],
    image: IMAGES.artisanMain,
  },
  {
    id: 'sig-valrhona-gold-tart',
    name: 'Valrhona 70% Ganache Tart & 24k Gold Saffron Gelato',
    category: 'Desserts',
    description:
      'Velvety dark Guanaja chocolate tart crowned with edible 24k gold leaf, served alongside cardamom-saffron gelato and roasted Piedmont hazelnut tuile.',
    storyNote:
      'Crafted daily in our pastry atelier to balance bitter single-origin cacao with floral Persian saffron.',
    price: 22,
    dietary: 'veg',
    bestseller: true,
    signature: true,
    prepTime: '12 min',
    allergens: ['Dairy', 'Tree Nuts', 'Gluten', 'Eggs'],
    image: IMAGES.goldDessert,
  },
  {
    id: 'starter-seared-scallops',
    name: 'Hokkaido Scallops & Black-Garlic Tenderloin Tasting',
    category: 'Starters',
    description:
      'Pan-seared diver scallops on saffron parsnip velouté paired with seared tenderloin medallion, charred spring onion, and aged balsamic jus.',
    storyNote:
      'Our opening duet designed to showcase sea, flame, and reduction on a single stoneware plate.',
    price: 29,
    dietary: 'non-veg',
    bestseller: true,
    prepTime: '16 min',
    spiceLevel: 'Mild',
    allergens: ['Shellfish', 'Dairy'],
    image: IMAGES.heroFineDining,
  },
  {
    id: 'starter-truffle-paneer-croquettes',
    name: 'Smoked Charcoal Paneer & Black Truffle Tartlets',
    category: 'Starters',
    description:
      'Crisp buckwheat pastry shells filled with whipped charcoal-smoked cottage cheese, shaved black Périgord truffle, and pickled fig relish.',
    storyNote:
      'House-pressed artisanal paneer cold-smoked over cinnamon bark before folding with crème fraîche.',
    price: 21,
    dietary: 'veg',
    prepTime: '14 min',
    spiceLevel: 'Mild',
    allergens: ['Dairy', 'Gluten'],
    image: IMAGES.artisanMain,
    imageFocus: 'object-left',
  },
  {
    id: 'soup-roasted-chanterelle',
    name: 'Wild Chanterelle & Roasted Chestnut Consommé',
    category: 'Soups',
    description:
      'Clarified wild forest mushroom broth infused with aged ginger, toasted chestnut oil, and delicate herb dumplings poured tableside.',
    storyNote:
      'Simmered for nine hours with caramelized mirepoix, star anise, and woodland mushrooms.',
    price: 18,
    dietary: 'veg',
    prepTime: '12 min',
    spiceLevel: 'Mild',
    allergens: ['Gluten', 'Tree Nuts'],
    image: IMAGES.artisanMain,
    visualKind: 'soup-art',
  },
  {
    id: 'soup-lobster-bisque',
    name: 'Cognac-Flambéed Lobster & Saffron Bisque',
    category: 'Soups',
    description:
      'Silky shell-roasted Atlantic lobster bisque enriched with saffron cream, charred brioche crisp, and citrus fennel pollen.',
    storyNote:
      'Finished tableside with warm Cognac reduction and cold-pressed tarragon oil.',
    price: 23,
    dietary: 'non-veg',
    bestseller: true,
    prepTime: '15 min',
    spiceLevel: 'Mild',
    allergens: ['Shellfish', 'Dairy', 'Gluten'],
    image: IMAGES.heroFineDining,
    visualKind: 'soup-art',
  },
  {
    id: 'biriyani-jackfruit-awadhi',
    name: 'Awadhi Subz & Charred Jackfruit Dum Biriyani',
    category: 'Biriyani',
    description:
      'Tender young jackfruit, baby artichokes, and seasonal roots simmered in kewra-rose spices and steamed under saffron basmati rice.',
    storyNote:
      'A royal vegetarian feast crafted with heirloom spice blends toasted fresh every morning.',
    price: 31,
    dietary: 'veg',
    bestseller: true,
    prepTime: '26 min',
    spiceLevel: 'Aromatic',
    allergens: ['Dairy', 'Tree Nuts'],
    image: IMAGES.royalBiriyani,
    imageFocus: 'object-center',
  },
  {
    id: 'biriyani-malabar-prawn',
    name: 'Malabar Tiger Prawn & Coconut Moilee Biriyani',
    category: 'Biriyani',
    description:
      'Wild-caught prawns tossed with curry leaf oil, caramelized shallots, and aromatic Jeerakasala rice cooked in coconut essence.',
    storyNote:
      'Inspired by coastal heritage kitchens along the spice trade route.',
    price: 39,
    dietary: 'non-veg',
    prepTime: '25 min',
    spiceLevel: 'Medium',
    allergens: ['Shellfish', 'Dairy'],
    image: IMAGES.royalBiriyani,
    imageFocus: 'object-right',
  },
  {
    id: 'main-wagyu-filet',
    name: 'A5 Hearth-Seared Tenderloin & Bone Marrow Jus',
    category: 'Main Course',
    description:
      'Prime center-cut beef tenderloin seared over oak embers, accompanied by whipped Pommes Robuchon, charred leeks, and black-garlic reduction.',
    storyNote:
      'Rested over rosemary twigs and finished with smoked Maldon sea salt flakes.',
    price: 58,
    dietary: 'non-veg',
    bestseller: true,
    prepTime: '26 min',
    spiceLevel: 'Mild',
    allergens: ['Dairy'],
    image: IMAGES.heroFineDining,
  },
  {
    id: 'main-wild-mushroom-risotto',
    name: 'Saffron Carnaroli Risotto & Crispy Lotus Root',
    category: 'Main Course',
    description:
      'Aged Acquerello rice slowly folded with Kashmiri saffron broth, roasted chanterelles, crispy lotus root, and 36-month Parmigiano.',
    storyNote:
      'Stirred by hand to order so every grain carries glossy alpine butter and earthy truffle aroma.',
    price: 34,
    dietary: 'veg',
    prepTime: '22 min',
    spiceLevel: 'Mild',
    allergens: ['Dairy'],
    image: IMAGES.artisanMain,
  },
  {
    id: 'indian-old-delhi-butter-chicken',
    name: '24-Hour Charcoal Murgh Makhani',
    category: 'Indian Cuisine',
    description:
      'Tandoor-charred heritage chicken thighs folded into velvety San Marzano tomato-fenugreek makhani sauce with cultured butter and black-cardamom naan.',
    storyNote:
      'No cream shortcuts — slow-reduced heirloom tomatoes give natural silkiness and bright acidity.',
    price: 32,
    dietary: 'non-veg',
    bestseller: true,
    prepTime: '22 min',
    spiceLevel: 'Mild',
    allergens: ['Dairy', 'Gluten', 'Tree Nuts'],
    image: IMAGES.tandoorGrill,
    imageFocus: 'object-right',
  },
  {
    id: 'indian-black-dal-aurelia',
    name: '36-Hour Smoked Black Dal Aurelia',
    category: 'Indian Cuisine',
    description:
      'Whole urad lentils simmered overnight over dying hearth embers with ginger juliennes, heirloom tomato purée, and smoked ghee.',
    storyNote:
      'A house ritual started at dawn each day before dinner service begins.',
    price: 26,
    dietary: 'veg',
    bestseller: true,
    prepTime: '18 min',
    spiceLevel: 'Aromatic',
    allergens: ['Dairy'],
    image: IMAGES.royalBiriyani,
  },
  {
    id: 'chinese-wok-seared-mapo-tofu',
    name: 'Sichuan Silk Mapo Tofu & Crispy Shiitake',
    category: 'Chinese Cuisine',
    description:
      'House-steamed silken tofu glazed in aged Pixian chili bean paste, toasted Sichuan peppercorn oil, crispy shiitake mushrooms, and fragrant jasmine rice.',
    storyNote:
      'Balanced floral numbing heat softened by three-year fermented black beans.',
    price: 27,
    dietary: 'veg',
    prepTime: '18 min',
    spiceLevel: 'Spiced',
    allergens: ['Soy', 'Sesame'],
    image: IMAGES.artisanMain,
  },
  {
    id: 'chinese-peking-duck-imperial',
    name: 'Imperial Honey-Glazed Crispy Duck Breast',
    category: 'Chinese Cuisine',
    description:
      'Air-dried spiced duck breast with shatteringly crisp skin, Mandarin pancakes, charred scallion brushes, and fermented plum hoisin.',
    storyNote:
      'Glazed five times with maltose, star anise, and aged rice vinegar over 48 hours.',
    price: 44,
    dietary: 'non-veg',
    bestseller: true,
    prepTime: '24 min',
    spiceLevel: 'Mild',
    allergens: ['Gluten', 'Soy', 'Sesame'],
    image: IMAGES.heroFineDining,
  },
  {
    id: 'grill-harissa-cauliflower',
    name: 'Ember-Roasted Cauliflower Steak & Pistachio Dukkah',
    category: 'Grilled & BBQ',
    description:
      'Whole heirloom cauliflower roasted over white charcoal with saffron harissa glaze, whipped tahini, pomegranate jewels, and herb oil.',
    storyNote:
      'Caramelized directly on cast-iron hearth grates for bold smoky depth.',
    price: 28,
    dietary: 'veg',
    prepTime: '20 min',
    spiceLevel: 'Medium',
    allergens: ['Tree Nuts', 'Sesame'],
    image: IMAGES.tandoorGrill,
    imageFocus: 'object-left',
  },
  {
    id: 'burger-wagyu-brioche',
    name: 'Dry-Aged Wagyu Smash Burger & Truffle Comté',
    category: 'Burgers & Sandwiches',
    description:
      'Double prime wagyu patties seared crisp, aged Comté melt, black-truffle aioli, and caramelized shallot jam on warm toasted Hokkaido milk brioche.',
    storyNote:
      'Served with hand-cut duck-fat pommes frites or rosemary sea-salt fries.',
    price: 29,
    dietary: 'non-veg',
    bestseller: true,
    prepTime: '18 min',
    spiceLevel: 'Mild',
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    image: IMAGES.heroFineDining,
  },
  {
    id: 'burger-portobello-club',
    name: 'Charred Portobello, Burrata & Herb Focaccia Sandwich',
    category: 'Burgers & Sandwiches',
    description:
      'Balsamic-glazed portobello cap, creamy Pugliese burrata, roasted pepper marmalade, and baby rocket pressed between warm rosemary sourdough focaccia.',
    storyNote:
      'Baked fresh each morning in our stone deck oven using organic stone-ground flour.',
    price: 23,
    dietary: 'veg',
    prepTime: '15 min',
    spiceLevel: 'Mild',
    allergens: ['Gluten', 'Dairy'],
    image: IMAGES.artisanMain,
  },
  {
    id: 'dessert-pistachio-millefeuille',
    name: 'Roasted Pistachio & Rosewater Mille-Feuille',
    category: 'Desserts',
    description:
      'Caramelized puff pastry layers piped with Bronte pistachio mousseline, Damascus rosewater gel, and toasted crushed nuts.',
    storyNote:
      'Assembled to order for delicate crispness in every forkful.',
    price: 19,
    dietary: 'veg',
    prepTime: '12 min',
    spiceLevel: 'Mild',
    allergens: ['Gluten', 'Dairy', 'Tree Nuts', 'Eggs'],
    image: IMAGES.goldDessert,
  },
  {
    id: 'beverage-saffron-fig-spritz',
    name: 'Saffron Fig & Blood Orange Botanical Spritz',
    category: 'Beverages',
    description:
      'Zero-proof distillate steeped with Kashmiri saffron threads, grilled Mission fig reduction, blood orange zest, and sparkling mineral water.',
    storyNote:
      'Crafted by our beverage director to pair effortlessly with spiced hearth courses.',
    price: 15,
    dietary: 'veg',
    bestseller: true,
    prepTime: '6 min',
    allergens: [],
    image: IMAGES.heroFineDining,
    visualKind: 'beverage-art',
  },
  {
    id: 'beverage-cardamom-espresso-tonic',
    name: 'Smoked Cardamom Single-Origin Espresso Tonic',
    category: 'Beverages',
    description:
      'Double ristretto of Ethiopian heirloom roast poured over chilled artisanal quinine tonic, crushed green cardamom, and charred grapefruit peel.',
    storyNote:
      'Bright, aromatic, and refreshing before or after dessert.',
    price: 12,
    dietary: 'veg',
    prepTime: '5 min',
    allergens: [],
    image: IMAGES.goldDessert,
    visualKind: 'beverage-art',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'offer-tasting-two',
    kicker: 'Chef Recommendation · Evening Service',
    title: 'The Aurelia 5-Course Tasting for Two',
    subtitle: 'Scallop Starter · Miso Black Cod · Saffron Biriyani · Gold Ganache Tart',
    description:
      'An orchestrated progression across hearth, spice, and patisserie designed for celebratory evenings. Includes welcome botanical spritzes.',
    samplePrice: 165,
    originalSamplePrice: 198,
    availability: 'Tue – Sun · Dinner Service',
    image: IMAGES.heroFineDining,
    menuItemEquivalent: {
      id: 'combo-tasting-for-two',
      name: 'The Aurelia 5-Course Tasting for Two (Bundle)',
      category: 'Main Course',
      description:
        'Chef-curated 5-course dinner bundle for two featuring diver scallops, miso black cod, saffron dum biriyani, gold ganache tart, and botanical spritzes.',
      storyNote: 'Prepared sequentially for sharing across our signature courses.',
      price: 165,
      dietary: 'non-veg',
      bestseller: true,
      prepTime: '35 min',
      allergens: ['Shellfish', 'Fish', 'Dairy', 'Tree Nuts', 'Gluten'],
      image: IMAGES.heroFineDining,
    },
  },
  {
    id: 'offer-royal-handi',
    kicker: 'Weekend Special · Serves 2–3',
    title: 'Royal Dum Handi & Charcoal Platter Feast',
    subtitle: 'Kashmiri Lamb Dum Biriyani · Malabar Skewers · Gold Saffron Dessert',
    description:
      'Our weekend celebratory table bundle uniting slow-steamed copper handi biriyani, binchotan-grilled skewers, and artisanal patisserie.',
    samplePrice: 98,
    originalSamplePrice: 118,
    availability: 'Fri – Sun · Dine-in & Pickup',
    image: IMAGES.royalBiriyani,
    menuItemEquivalent: {
      id: 'combo-royal-handi-feast',
      name: 'Royal Dum Handi & Charcoal Platter Feast (Combo)',
      category: 'Biriyani',
      description:
        'Weekend combo featuring Kashmiri Lamb Dum Biriyani, Charcoal Skewers, smoked raita, and Valrhona Gold Tart.',
      storyNote: 'Packed in insulated heat-retaining vessels for pickup or delivery.',
      price: 98,
      dietary: 'non-veg',
      bestseller: true,
      prepTime: '30 min',
      allergens: ['Dairy', 'Tree Nuts', 'Gluten'],
      image: IMAGES.royalBiriyani,
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Twilight Tasting Table',
    category: 'Signature Plating',
    caption: 'Diver scallops with saffron parsnip velouté beside oak-seared tenderloin.',
    image: IMAGES.heroFineDining,
    spanClass: 'md:col-span-2 md:row-span-2',
    aspectClass: 'aspect-[16/10] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-2',
    title: 'The Open Hearth & Chef Counter',
    category: 'Culinary Atelier',
    caption: 'Executive Chef finishing evening courses beside our travertine dining arches.',
    image: IMAGES.storyChefHearth,
    spanClass: 'md:col-span-1 md:row-span-2',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-full',
  },
  {
    id: 'gal-3',
    title: 'Copper Handi Dum Biriyani',
    category: 'Heritage Spice',
    caption: 'Saffron-infused basmati sealed under pastry until tableside unsealing.',
    image: IMAGES.royalBiriyani,
    spanClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-4',
    title: 'Binchotan Charcoal Grill',
    category: 'Hearth & Fire',
    caption: 'Malabar peppercorn lamb chops with emerald herb emulsion and pomegranate.',
    image: IMAGES.tandoorGrill,
    spanClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-5',
    title: 'Miso Black Cod & Risotto',
    category: 'Seasonal Mains',
    caption: 'Kyoto white miso glaze over wild chanterelle saffron risotto.',
    image: IMAGES.artisanMain,
    spanClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-6',
    title: '24k Gold Leaf Patisserie',
    category: 'Sweet Finale',
    caption: 'Single-origin dark chocolate ganache paired with cardamom saffron gelato.',
    image: IMAGES.goldDessert,
    spanClass: 'md:col-span-1 md:row-span-1',
    aspectClass: 'aspect-[4/3]',
  },
];

/**
 * Sample Guest Reviews
 * Placeholder reviews clearly labeled for replacement with authentic verified guest feedback.
 */
export const SAMPLE_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    guestName: 'Eleanor Vance',
    occasion: 'Anniversary Tasting Dinner',
    rating: 5.0,
    visitLabel: 'Sample Placeholder Review',
    quote:
      'From the moment the copper handi arrived at our table to the final spoonful of saffron gelato, every course carried genuine warmth and restraint. Unhurried pacing and effortless hospitality.',
  },
  {
    id: 'rev-2',
    guestName: 'Rohan Kulkarni',
    occasion: 'Chef Counter Experience',
    rating: 5.0,
    visitLabel: 'Sample Placeholder Review',
    quote:
      'The balance between live-fire Malabar lamb and delicate Kyoto miso black cod is rare to witness in one kitchen. Each spice feels whole, freshly toasted, and deeply intentional.',
  },
  {
    id: 'rev-3',
    guestName: 'Claire Beaumont',
    occasion: 'Private Celebration',
    rating: 4.9,
    visitLabel: 'Sample Placeholder Review',
    quote:
      'Candlelit stone, quiet acoustics, and an extraordinary zero-proof saffron spritz pairing. Maison Aurelia feels intimate rather than theatrical — a place you linger long after dessert.',
  },
];
