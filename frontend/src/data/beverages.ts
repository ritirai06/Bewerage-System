import { Beverage } from '../App';

export const beverages = [
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'Coffee',
    description: 'A concentrated coffee shot with rich, bold flavor and a layer of golden crema on top. Perfect for coffee purists who appreciate intense taste.',
    ingredients: ['Freshly ground coffee beans (7-9g)', 'Hot water (90-95°C)', 'Pressure (9 bars)'],
    preparationSteps: [
      'Grinding fresh coffee beans to fine consistency',
      'Tamping ground coffee into portafilter',
      'Heating water to optimal temperature (92°C)',
      'Extracting espresso under 9 bars of pressure',
      'Serving immediately with golden crema'
    ],
    price: 2.99,
    image: '/images/espresso.jpg',
    videoUrl: 'https://www.youtube.com/embed/lSL0CXd8lHk',
    timeOfDay: ['morning', 'afternoon'],
    popularityScore: 85,
    pairsWith: ['orange-juice', 'water']
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'Coffee',
    description: 'Classic Italian coffee drink with equal parts espresso, steamed milk, and milk foam. Creamy, balanced, and absolutely delicious.',
    ingredients: ['Espresso shot (30ml)', 'Steamed milk (60ml)', 'Milk foam (60ml)', 'Optional cocoa powder'],
    preparationSteps: [
      'Preparing fresh espresso shot',
      'Steaming milk to 65°C with microfoam',
      'Pouring steamed milk into espresso',
      'Adding thick milk foam on top',
      'Optional: Dusting with cocoa powder'
    ],
    price: 4.49,
    image: '/images/creame coffee.jpg',
    videoUrl: 'https://www.youtube.com/embed/gTC3dJvwgUI',
    timeOfDay: ['morning', 'afternoon'],
    popularityScore: 92,
    pairsWith: ['masala-chai']
  },
  {
    id: 'latte',
    name: 'Caffe Latte',
    category: 'Coffee',
    description: 'Smooth and creamy coffee beverage with more milk than cappuccino. Mild coffee flavor perfect for those who enjoy a gentler taste.',
    ingredients: ['Espresso shot (30ml)', 'Steamed milk (240ml)', 'Thin milk foam layer'],
    preparationSteps: [
      'Brewing rich espresso shot',
      'Steaming milk to silky smooth texture',
      'Pouring steamed milk over espresso',
      'Creating latte art on top',
      'Serving in a tall glass'
    ],
    price: 4.99,
    image: '/images/latte.jpg',
    videoUrl: 'https://www.youtube.com/embed/ZcUYbLS5vaI',
    timeOfDay: ['morning'],
    popularityScore: 88,
    pairsWith: ['green-tea']
  },
  {
    id: 'masala-chai',
    name: 'Masala Chai',
    category: 'Tea',
    description: 'Traditional Indian spiced tea with aromatic spices and creamy milk. Warming, comforting, and full of flavor.',
    ingredients: ['Black tea leaves', 'Milk', 'Cardamom', 'Ginger', 'Cinnamon', 'Cloves', 'Sugar'],
    preparationSteps: [
      'Crushing fresh spices (cardamom, ginger, cinnamon)',
      'Boiling water with crushed spices',
      'Adding black tea leaves',
      'Adding milk and bringing to boil',
      'Straining and serving hot with sugar'
    ],
    price: 3.49,
    image: '/images/Masala Tea.jpg',
    videoUrl: 'https://www.youtube.com/embed/3eEp04pMfE4',
    timeOfDay: ['morning', 'evening'],
    popularityScore: 95,
    pairsWith: ['cappuccino']
  },
  {
    id: 'green-tea',
    name: 'Green Tea',
    category: 'Tea',
    description: 'Delicate and refreshing tea rich in antioxidants. Light, grassy flavor that promotes wellness and relaxation.',
    ingredients: ['Premium green tea leaves', 'Hot water (80°C)', 'Optional: honey or lemon'],
    preparationSteps: [
      'Heating water to 80°C (not boiling)',
      'Rinsing tea leaves with warm water',
      'Steeping leaves for 2-3 minutes',
      'Straining into cup',
      'Optional: Adding honey or lemon'
    ],
    price: 2.99,
    image: '/images/green tea.jpg',
    videoUrl: 'https://www.youtube.com/embed/lMaawloTUHQ',
    timeOfDay: ['afternoon', 'evening'],
    popularityScore: 78,
    pairsWith: ['latte']
  },
  {
    id: 'orange-juice',
    name: 'Fresh Orange Juice',
    category: 'Juice',
    description: 'Freshly squeezed orange juice bursting with vitamin C and natural sweetness. Energizing and refreshing!',
    ingredients: ['Fresh oranges (3-4 pieces)', 'Ice cubes', 'Optional: mint leaves'],
    preparationSteps: [
      'Selecting ripe, juicy oranges',
      'Washing and cutting oranges in half',
      'Squeezing oranges using citrus press',
      'Straining pulp (optional)',
      'Serving chilled with ice cubes'
    ],
    price: 4.99,
    image: '/images/orange juice.jpg',
    videoUrl: 'https://www.youtube.com/embed/YCB4DW2kD2I',
    timeOfDay: ['morning', 'afternoon'],
    popularityScore: 82,
    pairsWith: ['espresso']
  },
  {
    id: 'mango-smoothie',
    name: 'Mango Smoothie',
    category: 'Juice',
    description: 'Thick, creamy smoothie made with ripe mangoes and yogurt. Tropical paradise in a glass!',
    ingredients: ['Ripe mango chunks', 'Yogurt', 'Milk', 'Honey', 'Ice cubes'],
    preparationSteps: [
      'Peeling and cutting fresh mangoes',
      'Adding mango, yogurt, and milk to blender',
      'Adding honey for sweetness',
      'Blending until smooth and creamy',
      'Serving chilled with mango slice garnish'
    ],
    price: 5.49,
    image: '/images/mango juice.jpg',
    videoUrl: 'https://www.youtube.com/embed/Vc4QYnLbQ8s',
    timeOfDay: ['afternoon'],
    popularityScore: 90,
    pairsWith: ['iced-coffee']
  },
  {
    id: 'watermelon-juice',
    name: 'Watermelon Juice',
    category: 'Juice',
    description: 'Light and hydrating juice made from fresh watermelon. Perfect for hot days and natural hydration.',
    ingredients: ['Fresh watermelon chunks', 'Lime juice', 'Mint leaves', 'Ice cubes'],
    preparationSteps: [
      'Cutting fresh watermelon into chunks',
      'Removing seeds',
      'Blending watermelon with lime juice',
      'Straining for smooth texture',
      'Serving with ice and mint garnish'
    ],
    price: 3.99,
    image: '/images/Watermelon juice.jpg',
    videoUrl: 'https://www.youtube.com/embed/9SxLNHLgvVM',
    timeOfDay: ['afternoon'],
    popularityScore: 75,
    pairsWith: ['orange-juice']
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    category: 'Coffee',
    description: 'Refreshing cold coffee drink perfect for warm days. Smooth, bold, and energizing served over ice.',
    ingredients: ['Cold brew coffee', 'Ice cubes', 'Milk or cream', 'Simple syrup', 'Optional: vanilla'],
    preparationSteps: [
      'Brewing strong coffee concentrate',
      'Chilling coffee completely',
      'Filling glass with ice cubes',
      'Pouring coffee over ice',
      'Adding milk and sweetener to taste'
    ],
    price: 4.29,
    image: '/images/iced coffee.jpg',
    videoUrl: 'https://www.youtube.com/embed/AN7BkrClFx0',
    timeOfDay: ['afternoon'],
    popularityScore: 88,
    pairsWith: ['mango-smoothie']
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'Tea',
    description: 'Vibrant green tea latte made with premium matcha powder. Earthy, slightly sweet, and packed with antioxidants.',
    ingredients: ['Matcha powder (2g)', 'Hot water', 'Steamed milk', 'Honey or sugar'],
    preparationSteps: [
      'Sifting premium matcha powder',
      'Whisking matcha with hot water',
      'Creating smooth matcha paste',
      'Steaming milk to perfect temperature',
      'Combining matcha and milk, serving hot'
    ],
    price: 5.29,
    image: '/images/matcha.jpg',
    videoUrl: 'https://www.youtube.com/embed/gLTI2eZjozE',
    timeOfDay: ['morning', 'afternoon'],
    popularityScore: 80,
    pairsWith: ['green-tea']
  }
];