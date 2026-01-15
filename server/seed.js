const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const beverages = [
    {
        id: "bag-tea",
        name: "Premium Bag Tea",
        category: "Tea",
        description: "Choice selection of tea bags for a classic brew.",
        price: 199,
        image: "/images/Bag Tea.jpg",
        popularityScore: 4.0,
        ingredients: ["Premium Tea Bag", "Hot Water", "Optional Sugar/Honey"],
        preparationSteps: ["Boil fresh water", "Place tea bag in cup", "Pour hot water over bag", "Steep for 3-5 minutes"]
    },
    {
        id: "chai",
        name: "Classic Chai",
        category: "Tea",
        description: "Traditional spiced milky tea.",
        price: 249,
        image: "/images/Chai.jpg",
        popularityScore: 4.5,
        ingredients: ["Assam Tea Leaves", "Milk", "Ginger", "Cardamom", "Sugar"],
        preparationSteps: ["Boil water with spices", "Add tea leaves and simmer", "Pour in milk", "Bring to a boil then strain"]
    },
    {
        id: "coffee-main",
        name: "House Blend Coffee",
        category: "Coffee",
        description: "Our signature medium roast house blend.",
        price: 299,
        image: "/images/Coffee.jpg",
        popularityScore: 4.7,
        ingredients: ["Medium Roast Arabica Beans", "Filtered Water"],
        preparationSteps: ["Grind beans to medium-fine", "Heat water to 92°C", "Brew using pour-over method", "Serve fresh and hot"]
    },
    {
        id: "cold-coffee-1",
        name: "Chilled Cold Coffee",
        category: "Coffee",
        description: "Smooth cold brew with a touch of milk.",
        price: 349,
        image: "/images/Cold Coffee.jpg",
        popularityScore: 4.6,
        ingredients: ["Espresso", "Chilled Milk", "Ice Cubes", "Vanilla Syrup"],
        preparationSteps: ["Brew a fresh double espresso", "Fill glass with ice", "Add milk and syrup", "Pour espresso over and stir"]
    },
    {
        id: "fruit-shots",
        name: "Tropical Fruit Shots",
        category: "Juice",
        description: "Concentrated bursts of seasonal fruit flavors.",
        price: 149,
        image: "/images/Fruit sHots.jpg",
        popularityScore: 4.2,
        ingredients: ["Mixed Tropical Fruits", "Lemon Zest", "Mint"],
        preparationSteps: ["Extract juice from fresh fruits", "Quick-chill the concentrate", "Add a touch of zest", "Serve in chilled shot glasses"]
    },
    {
        id: "herbal-tea",
        name: "Herbal Infusion",
        category: "Tea",
        description: "Calming blend of dried herbs and flowers.",
        price: 199,
        image: "/images/Herbal Tea.jpg",
        popularityScore: 4.3,
        ingredients: ["Chamomile", "Lavender", "Lemon Balm", "Dried Orange Peel"],
        preparationSteps: ["Boil water to 90°C", "Add herbal blend to infuser", "Steep for 7 minutes", "Enjoy for a peaceful evening"]
    },
    {
        id: "hot-choc-cream",
        name: "Luxury Hot Chocolate with Cream",
        category: "Coffee",
        description: "Rich cocoa topped with whipped cream.",
        price: 499,
        image: "/images/Hot chocolate with creame.jpg",
        popularityScore: 4.9,
        ingredients: ["Dark Chocolate Ganache", "Whole Milk", "Whipped Cream", "Cocoa Powder"],
        preparationSteps: ["Melt chocolate into warm milk", "Whisk until frothy", "Pour into a large mug", "Top with generous whipped cream"]
    },
    {
        id: "lemon-tea",
        name: "Lemon Infused Tea",
        category: "Tea",
        description: "Refreshing tea with a citrus zing.",
        price: 199,
        image: "/images/Lemon Tea.jpg",
        popularityScore: 4.1,
        ingredients: ["Black Tea", "Fresh Lemon Slices", "Honey", "Mint Leaves"],
        preparationSteps: ["Brew black tea normally", "Add fresh lemon slices", "Stir in honey while hot", "Garnish with mint leaves"]
    },
    {
        id: "masala-tea",
        name: "Spiced Masala Tea",
        category: "Tea",
        description: "Indian style tea brewed with aromatic spices.",
        price: 149,
        image: "/images/Masala Tea.jpg",
        popularityScore: 4.8,
        ingredients: ["Tea Dust", "CTC Tea", "Cloves", "Cinnamon", "Ginger", "Milk"],
        preparationSteps: ["Crush spices and boil in water", "Add tea and simmer for 3 mins", "Add milk and bring to boil twice", "Filter and serve steaming hot"]
    },
    {
        id: "watermelon-juice",
        name: "Watermelon Refresher",
        category: "Juice",
        description: "100% fresh watermelon juice.",
        price: 299,
        image: "/images/Watermelon juice.jpg",
        popularityScore: 4.4,
        ingredients: ["Seedless Watermelon", "Black Salt", "Lime Juice", "Ice"],
        preparationSteps: ["Blend fresh watermelon chunks", "Strain to remove pulp", "Add lime and a pinch of black salt", "Serve over ice"]
    },
    {
        id: "americano",
        name: "Classic Americano",
        category: "Coffee",
        description: "Espresso shots topped with hot water.",
        price: 249,
        image: "/images/americano.jpg",
        popularityScore: 4.5,
        ingredients: ["Double Shot Espresso", "Hot Water"],
        preparationSteps: ["Pull a double shot of espresso", "Add 6oz of hot water (90°C)", "Pour espresso into the water", "Serve black or with milk"]
    },
    {
        id: "anar-juice",
        name: "Pomegranate (Anar) Juice",
        category: "Juice",
        description: "Pure antioxidant-rich pomegranate juice.",
        price: 399,
        image: "/images/anar juice.jpg",
        popularityScore: 4.7,
        ingredients: ["Fresh Pomegranate Pearls", "Mint", "Pinch of Salt"],
        preparationSteps: ["Press pomegranate seeds gently", "Filter through a fine mesh", "Chilled for 10 minutes", "Garnish with mint"]
    },
    {
        id: "black-coffee",
        name: "Midnight Black Coffee",
        category: "Coffee",
        description: "Strong and simple dark roast.",
        price: 199,
        image: "/images/black coffe.jpg",
        popularityScore: 4.2,
        ingredients: ["Dark Roast Coffee Beans", "Filtered Water"],
        preparationSteps: ["Grind beans to coarse", "Use French Press method", "Steep for 4 minutes", "Press and serve immediately"]
    },
    {
        id: "choc-marshmallow",
        name: "Marshmallow Hot Chocolate",
        category: "Coffee",
        description: "Creamy chocolate with melted marshmallows.",
        price: 449,
        image: "/images/chocolate with marsh,mallow.jpg",
        popularityScore: 4.8,
        ingredients: ["Cocoa Blend", "Milk", "Mini Marshmallows", "Chocolate Shavings"],
        preparationSteps: ["Heat milk and cocoa powder", "Whisk until smooth", "Add marshmallows for melting", "Finish with chocolate shavings"]
    },
    {
        id: "coffee-ice-cream",
        name: "Coffee with Ice Cream",
        category: "Coffee",
        description: "A dessert-like coffee treat.",
        price: 549,
        image: "/images/coffe with creama nd ice.jpg",
        popularityScore: 4.9,
        ingredients: ["Espresso", "Vanilla Bean Ice Cream", "Hazelnut Syrup"],
        preparationSteps: ["Place ice cream scoop in glass", "Add a swirl of syrup", "Brew double espresso", "Pour hot espresso over ice cream"]
    },
    {
        id: "cold-coffee-alt",
        name: "Classic Cold Coffee",
        category: "Coffee",
        description: "Our most popular chilled coffee blend.",
        price: 349,
        image: "/images/cold coffee .jpg",
        popularityScore: 4.6,
        ingredients: ["Instant Coffee", "Sugar", "Milk", "Ice Cubes"],
        preparationSteps: ["Froth coffee and sugar with water", "Add chilled milk", "Fill with ice", "Blend for 30 seconds until foamy"]
    },
    {
        id: "creame-coffee",
        name: "Creamy Espresso",
        category: "Coffee",
        description: "Smooth espresso with a velvet finish.",
        price: 329,
        image: "/images/creame coffee.jpg",
        popularityScore: 4.5,
        ingredients: ["Espresso", "Steamed Creamy Milk", "Cinnamon"],
        preparationSteps: ["Brew a concentrated espresso shot", "Steam milk to 65°C with microfoam", "Pour milk gently over espresso", "Dust with cinnamon"]
    },
    {
        id: "cutting-chai",
        name: "Street Style Cutting Chai",
        category: "Tea",
        description: "Short and strong traditional tea.",
        price: 99,
        image: "/images/cutting chai.jpg",
        popularityScore: 4.4,
        ingredients: ["Strong Tea Dust", "Milk", "Ginger", "Pepper"],
        preparationSteps: ["Boil water with ginger and pepper", "Add tea dust and boil vigorously", "Add milk and boil 3 more times", "Strain into small glass"]
    },
    {
        id: "espresso",
        name: "Midnight Espresso",
        category: "Coffee",
        description: "A powerful single shot of energy.",
        price: 199,
        image: "/images/espresso.jpg",
        popularityScore: 4.8,
        ingredients: ["Finely Ground Espresso Beans"],
        preparationSteps: ["Tamp 18g of coffee firmly", "Extract for 25-30 seconds", "Check for rich crema", "Serve in a pre-warmed demitasse"]
    },
    {
        id: "ginger-tea",
        name: "Ginger Tonic Tea",
        category: "Tea",
        description: "Warming tea with freshly grated ginger.",
        price: 199,
        image: "/images/ginger tea.jpg",
        popularityScore: 4.3,
        ingredients: ["Tea", "Fresh Ginger", "Lemon", "Honey"],
        preparationSteps: ["Grate fresh ginger into water", "Bring to a rolling boil", "Add tea leaves", "Strain and add honey + lemon"]
    },
    {
        id: "green-apple-mint",
        name: "Green Apple & Mint",
        category: "Juice",
        description: "Tart apple with a cool minty finish.",
        price: 399,
        image: "/images/green apple with mint.jpg",
        popularityScore: 4.6,
        ingredients: ["Smith Apples", "Fresh Mint", "Lime", "Cold Soda"],
        preparationSteps: ["Juice the green apples", "Muddle mint leaves", "Mix juice, lime, and soda", "Garnish with apple fan"]
    },
    {
        id: "green-tea",
        name: "Zen Green Tea",
        category: "Tea",
        description: "High-quality Japanese green tea leaves.",
        price: 249,
        image: "/images/green tea.jpg",
        popularityScore: 4.5,
        ingredients: ["Sencha Green Tea Leaves", "Spring Water"],
        preparationSteps: ["Heat water to exactly 80°C", "Add tea leaves to pot", "Steep for precisely 2 minutes", "Pour and enjoy the aroma"]
    },
    {
        id: "guava-masala",
        name: "Spiced Guava Juice",
        category: "Juice",
        description: "Guava juice with a hint of chili and salt.",
        price: 349,
        image: "/images/guava juice with masala.jpg",
        popularityScore: 4.7,
        ingredients: ["Mature Guavas", "Red Chili Powder", "Black Salt", "Cumin"],
        preparationSteps: ["Blend guavas and strain seeds", "Add spices and stir well", "Chill for 20 minutes", "Garnish rim of glass with salt/chili"]
    },
    {
        id: "guava-twist",
        name: "Guava Twist",
        category: "Juice",
        description: "Refreshing guava with a citrus twist.",
        price: 349,
        image: "/images/guavca with twist.jpg",
        popularityScore: 4.4,
        ingredients: ["Pink Guava", "Orange Juice", "Lime"],
        preparationSteps: ["Juice pink guavas", "Mix with fresh orange juice", "Add a squeeze of lime", "Shake with ice and serve"]
    },
    {
        id: "hot-chocolate-plain",
        name: "Pure Hot Chocolate",
        category: "Coffee",
        description: "Smooth and creamy hot chocolate.",
        price: 399,
        image: "/images/hot chocolate.jpg",
        popularityScore: 4.6,
        ingredients: ["Cocoa Powder", "Milk", "Sugar", "Vanilla"],
        preparationSteps: ["Whisk cocoa and sugar in milk", "Heat on medium flame", "Add vanilla extract", "Pour into a cozy mug"]
    },
    {
        id: "ice-cream-coffee-float",
        name: "Double Ice Cream Coffee",
        category: "Coffee",
        description: "Deep coffee flavor with vanilla scoops.",
        price: 549,
        image: "/images/ice creame coffee.jpg",
        popularityScore: 4.8,
        ingredients: ["Espresso", "2 Scoops Vanilla Ice Cream", "Chocolate Sauce"],
        preparationSteps: ["Drizzle sauce in glass", "Add 2 scoops of ice cream", "Slowly pour double espresso", "Serve with a long spoon"]
    },
    {
        id: "iced-tea-alt",
        name: "Refreshing Iced Tea",
        category: "Tea",
        description: "Perfectly chilled tea for hot days.",
        price: 299,
        image: "/images/ice tea .jpg",
        popularityScore: 4.5,
        ingredients: ["Black Tea", "Sugar", "Lemon", "Ice"],
        preparationSteps: ["Brew strong tea and sweeten", "Cool to room temperature", "Pour over a full glass of ice", "Add lemon slices"]
    },
    {
        id: "iced-tea-main",
        name: "Peach Iced Tea",
        category: "Tea",
        description: "Sweet peach infusion with black tea.",
        price: 329,
        image: "/images/ice tea.jpg",
        popularityScore: 4.7,
        ingredients: ["Black Tea", "Peach Puree", "Sugar", "Mint"],
        preparationSteps: ["Brew black tea normally", "Stir in peach puree and sugar", "Chill thoroughly", "Serve with fresh mint garnish"]
    },
    {
        id: "iced-coffee-caramel",
        name: "Iced Caramel Coffee",
        category: "Coffee",
        description: "Cold coffee with salted caramel syrup.",
        price: 449,
        image: "/images/iced coffee.jpg",
        popularityScore: 4.6,
        ingredients: ["Espresso", "Milk", "Salted Caramel Syrup", "Ice"],
        preparationSteps: ["Combine espresso and syrup", "Add ice to the glass", "Pour milk over ice", "Drizzle with extra caramel"]
    },
    {
        id: "iced-coke-twist",
        name: "Iced Coke Sparkler",
        category: "Juice",
        description: "Cold cola with a secret citrus twist.",
        price: 149,
        image: "/images/iced coke with twist.jpg",
        popularityScore: 4.1,
        ingredients: ["Coca Cola", "Lime", "Salt", "Ice"],
        preparationSteps: ["Squeeze lime into glass", "Add a pinch of salt", "Fill with ice", "Top with chilled cola"]
    },
    {
        id: "latte-cream",
        name: "Velvet Latte",
        category: "Coffee",
        description: "Extra creamy latte for a smooth morning.",
        price: 399,
        image: "/images/latte cream.jpg",
        popularityScore: 4.7,
        ingredients: ["Double Espresso", "Rich Whole Milk", "Foam"],
        preparationSteps: ["Brew a double espresso", "Steam milk with extra creaminess", "Pour milk over espresso", "Ensure a thick layer of foam"]
    },
    {
        id: "latte-plain",
        name: "Classic Cafe Latte",
        category: "Coffee",
        description: "Balanced espresso and steamed milk.",
        price: 349,
        image: "/images/latte.jpg",
        popularityScore: 4.8,
        ingredients: ["Espresso shot", "Steamed milk", "Light foam"],
        preparationSteps: ["Pull one shot of espresso", "Steam milk with light aeration", "Pour milk carefully into espresso", "Add a small foam top"]
    },
    {
        id: "lemon-juice",
        name: "Fresh Lemonade",
        category: "Juice",
        description: "Sweet and tangy freshly squeezed lemons.",
        price: 249,
        image: "/images/lemon juice.jpg",
        popularityScore: 4.3,
        ingredients: ["Fresh Lemons", "Sugar", "Water", "Mint"],
        preparationSteps: ["Squeeze fresh lemons", "Dissolve sugar in water", "Mix juice and sugar water", "Serve with mint and ice"]
    },
    {
        id: "mango-juice",
        name: "Alphonso Mango Nectar",
        category: "Juice",
        description: "Rich and thick seasonal mango juice.",
        price: 449,
        image: "/images/mango juice.jpg",
        popularityScore: 4.9,
        ingredients: ["Alphonso Mango Pulp", "Water", "Pinch of Salt"],
        preparationSteps: ["Puree fresh mangoes", "Add a little water for consistency", "Stir in a tiny pinch of salt", "Serve chilled for best flavor"]
    },
    {
        id: "matcha-tea",
        name: "Premium Matcha",
        category: "Tea",
        description: "Ceremonial grade matcha whisked to perfection.",
        price: 429,
        image: "/images/matcha.jpg",
        popularityScore: 4.8,
        ingredients: ["Ceremonial Matcha Powder", "Bamboo Whisk", "Hot Water"],
        preparationSteps: ["Sift matcha powder into bowl", "Add hot (not boiling) water", "Whisk in zig-zag motion", "Whisk until a fine froth forms"]
    },
    {
        id: "mixed-fruit-juice",
        name: "Multi-Fruit Medley",
        category: "Juice",
        description: "A healthy blend of seasonal fruits.",
        price: 399,
        image: "/images/mixed fruit juice.jpg",
        popularityScore: 4.5,
        ingredients: ["Apple", "Orange", "Pineapple", "Grape"],
        preparationSteps: ["Juice each fruit separately", "Blend in equal proportions", "Stir well to combine flavors", "Serve fresh and chilled"]
    },
    {
        id: "mixed-fruit-shots",
        name: "Energy Medley Shots",
        category: "Juice",
        description: "Explosive flavors in every shot.",
        price: 199,
        image: "/images/mixed fruits shots.jpg",
        popularityScore: 4.2,
        ingredients: ["Pomegranate", "Beetroot", "Carrot", "Ginger"],
        preparationSteps: ["Juice pomegranate and root veggies", "Add a strong kick of ginger", "Strain into small glasses", "Serve immediately for energy boost"]
    },
    {
        id: "no-rev-coffee",
        name: "Artisan Roast",
        category: "Coffee",
        description: "Craft roasted beans for the coffee purist.",
        price: 349,
        image: "/images/no-revisions-gA81ZTsql68-unsplash.jpg",
        popularityScore: 4.1,
        ingredients: ["Artisan Beans", "Purified Water"],
        preparationSteps: ["Slow roast the beans", "Grind just before brewing", "Use a Chemex for purity", "Serve without any additives"]
    },
    {
        id: "orange-juice-alt",
        name: "Organic Orange Juice",
        category: "Juice",
        description: "100% pure organic oranges.",
        price: 399,
        image: "/images/orange Juice.jpg",
        popularityScore: 4.6,
        ingredients: ["Organic Oranges"],
        preparationSteps: ["Peel organic oranges", "Squeeze for maximum juice", "Keep chilled until serving", "No added sugar or water"]
    },
    {
        id: "orange-juice-main",
        name: "Fresh Squeezed Orange",
        category: "Juice",
        description: "Daily fresh oranges, no added sugar.",
        price: 399,
        image: "/images/orange juice.jpg",
        popularityScore: 4.7,
        ingredients: ["Fresh Valencias or Navels"],
        preparationSteps: ["Hand press oranges daily", "Filter out excess pulp", "Serve in a tall glass", "Best enjoyed within 10 minutes"]
    },
    {
        id: "virgin-mojito",
        name: "Sparkling Virgin Mojito",
        category: "Juice",
        description: "Lime, mint, and soda over crushed ice.",
        price: 349,
        image: "/images/virgin mohito.jpg",
        popularityScore: 4.8,
        ingredients: ["Fresh Mint", "Lime Wedges", "Sugar", "Soda Water", "Crushed Ice"],
        preparationSteps: ["Muddle mint and lime with sugar", "Fill glass with crushed ice", "Top with soda water", "Garnish with extra mint"]
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/beverage_system');
        console.log('MongoDB Connected');

        await Product.deleteMany({});
        console.log('Old products removed');

        await Product.insertMany(beverages);
        console.log('Beverages seeded with ' + beverages.length + ' items');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
