# E-commerce React Native App

A complete e-commerce mobile application built with React Native, featuring product browsing, cart management, and persistent storage.

## Features

- **Navigation Flow**: Seamless navigation between Home, Product List, Product Detail, and Cart screens
- **Product Management**: Display products with images, names, prices, and descriptions
- **Cart Functionality**: Add/remove products, update quantities, and view total
- **Persistent Storage**: Cart data is automatically saved and restored using AsyncStorage
- **Global State**: Cart state is managed globally using React Context
- **Responsive Design**: Clean, modern UI with proper spacing and shadows

## Project Structure

```
ecommerce-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx       # Header with cart icon and navigation
│   │   └── ProductCard.tsx  # Product card component
│   ├── context/             # Global state management
│   │   └── CartContext.tsx  # Cart context and provider
│   ├── data/                # Static data
│   │   └── products.ts      # Product data array
│   ├── screens/             # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── ProductListScreen.tsx
│   │   ├── ProductDetailScreen.tsx
│   │   └── CartScreen.tsx
│   └── types/               # TypeScript type definitions
│       └── index.ts
├── App.tsx                  # Main app component with navigation
├── index.js                 # Entry point
└── package.json
```

## Installation

1. Navigate to the project directory:

   ```bash
   cd ecommerce-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

## Usage

### Navigation Flow

1. **Home Screen**: Welcome screen with "Browse All Products" button
2. **Product List**: Grid view of all products with "Add to Cart" buttons
3. **Product Detail**: Detailed view of individual product
4. **Cart Screen**: Manage cart items with quantity controls

### Cart Features

- **Add to Cart**: Products can be added from Product List or Product Detail screens
- **Quantity Management**: Increase/decrease quantities in the cart
- **Remove Items**: Items are removed when quantity reaches zero
- **Persistent Storage**: Cart data is automatically saved and restored
- **Total Calculation**: Real-time calculation of total items and price

### Global Cart Icon

- Cart icon appears in the header of all screens
- Shows total number of items in cart
- Clicking the cart icon navigates to Cart Screen

## Key Components

### CartContext

- Manages global cart state
- Provides functions: `addToCart`, `updateQuantity`, `removeFromCart`
- Automatically saves/loads cart data from AsyncStorage

### ProductCard

- Reusable component for displaying products
- Shows product image, name, price, and "Add to Cart" button
- Handles product selection and cart addition

### Header

- Consistent header across all screens
- Includes back button, title, and cart icon with badge
- Shows total items count in cart

## Data Structure

### Product

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}
```

### CartItem

```typescript
interface CartItem {
  product: Product;
  quantity: number;
}
```

## Technologies Used

- React Native
- TypeScript
- React Navigation
- AsyncStorage
- React Context
- Expo Vector Icons

## Screenshots

The app includes four main screens:

1. **Home Screen**: Welcome message with browse button
2. **Product List**: Grid of products with add to cart functionality
3. **Product Detail**: Individual product view with full description
4. **Cart Screen**: Shopping cart with quantity controls and checkout

## Development Notes

- All cart operations are automatically persisted to AsyncStorage
- The app uses React Context for global state management
- Navigation is handled by React Navigation with stack navigator
- Product images are loaded from Unsplash for demonstration
- The app is fully typed with TypeScript for better development experience
