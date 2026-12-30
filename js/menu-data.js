/**
 * MS. Q Cafe & Restaurant — Menu & Restaurant Configuration
 * =========================================================
 * HOW TO EDIT:
 * 1. Update RESTAURANT_CONFIG with your real WhatsApp number, email, and phone.
 * 2. Edit, add, or remove dishes in MENU_COURSES below. Prices are in GH₵.
 *    No HTML editing required — the website builds the menu automatically.
 */

const RESTAURANT_CONFIG = {
  // Use international format without '+' or spaces for WhatsApp (e.g., "233543960742")
  whatsappNumber: '233543960742',
  email: 'reservations@msqcafe.example', // [PLACEHOLDER: Replace with your booking email]
  displayPhone: '0543960742',
};

const MENU_COURSES = [
  {
    id: 'starters',
    label: 'Starters',
    items: [
      { name: 'Spring Rolls', price: 58 },
      { name: 'Samosa (4 pcs)', price: 60 },
      { name: 'Snack Platter', price: 158 },
      { name: 'Chicken Wings with Fries', price: 130 },
    ],
  },
  {
    id: 'main-asian',
    label: 'Main Dishes – Asian',
    items: [
      { name: 'Assorted Noodles', price: 180 },
      { name: 'Egg/Sausage Fried Rice Noodles', price: 148 },
      { name: 'Beef Chuck Soup Noodle', price: 135 },
      { name: 'Beef Fried Rice', price: 108 },
      { name: 'Chinese Sausage Fried Rice', price: 118 },
      { name: 'Seafood Fried Rice', price: 190 },
      { name: 'Cucumber/Wood Ear Stir-Fried', price: 180 },
    ],
  },
  {
    id: 'main-local',
    label: 'Main Dishes – Local (Ghanaian)',
    items: [
      { name: 'Angwamoo', price: 120 },
      { name: 'Jollof Rice', price: 65 },
      { name: 'Jollof Rice (with Chicken)', price: 155 },
      { name: 'Jollof Rice w/ Grilled Tilapia', price: 169 },
      { name: 'Assorted Jollof Rice', price: 198 },
      { name: 'Banku & Tilapia', price: 130, tag: 'New' },
    ],
  },
  {
    id: 'cocktails-drinks',
    label: 'Cocktail / Alcoholic Drinks',
    items: [
      { name: 'Blue Margarita', price: 98 },
      { name: 'Long Island Iced Tea', price: 128 },
      { name: 'Mojito', price: 118 },
      { name: 'GoldCoast', price: 108 },
      { name: 'Club Beer (Small)', price: 29 },
      { name: 'Guinness', price: 30 },
      { name: 'Smirnoff Bottle', price: 40 },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      { name: 'Creamy Fruit Waffles', price: 128 },
      { name: 'Dripping French Toast', price: 89 },
      { name: 'Tangyuan w/ Coconut Milk & Sago', price: 88 },
      { name: 'Jixiang Pumpkin Cake', price: 172 },
      { name: 'Black Truffle Sauce Egg Pudding', price: 90 },
      { name: 'Fried Steamed Buns', price: 128 },
      { name: 'Fruit Salad', price: 108 },
    ],
  },
];
