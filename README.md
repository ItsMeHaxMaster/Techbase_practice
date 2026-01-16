# Techbase - E-Commerce Application

A modern, fully-featured e-commerce web application built with React and Vite. Browse tech products, add them to your cart, and enjoy a seamless shopping experience with a beautiful dark blue theme.

## Features

### 🛍️ Product Management

- Browse 10 tech products including smartphones, laptops, tablets, and accessories
- Advanced search functionality with field-specific filtering (ID, Name, Category, Description)
- Price range filter for finding products within your budget
- Real-time product count display

### 🛒 Shopping Cart

- Add products to cart with instant visual feedback
- Update product quantities
- Remove items from cart
- Real-time price calculations
- Persistent cart state across page navigation

### 🔔 Toast Notifications

- Success notifications (green) when adding products
- Warning notifications (red) when removing products
- Smooth slide-in animations with auto-dismiss

### 🎨 Design

- Modern dark blue theme with gradient effects
- Fully responsive design for all screen sizes
- Smooth animations and hover effects
- Card-based product display
- Professional navigation with active state indicators

### 🔐 Authentication

- Simple login system with demo user
- Protected routes (Cart requires authentication)
- Logout functionality

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **Styling:** Custom CSS with modern design patterns
- **State Management:** React Context API
- **Icons:** Emoji-based icons

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone https://github.com/ItsMeHaxMaster/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
14_NavGyak/
├── src/
│   ├── components/       # Reusable components
│   ├── context/          # Context providers (Auth, Cart, Toast)
│   ├── layout/           # Layout components (Navbar, Header, Footer, Main)
│   ├── pages/            # Page components (Home, Products, Cart, Contact, Login)
│   ├── App.jsx           # Main app component
│   ├── App.css           # Global styles
│   └── main.jsx          # Entry point
├── public/               # Static assets
└── package.json          # Project dependencies
```

## Usage

### Browsing Products

1. Navigate to the "Products" page
2. Use the search bar to filter products by name, category, or description
3. Use checkboxes to select which fields to search in
4. Set a price range using the min/max inputs

### Shopping Cart

1. Click "Login" and use the demo user to access cart features
2. Click "🛒 Add to Cart" on any product
3. View your cart by clicking "🛒 Cart" in the navigation
4. Update quantities or remove items as needed
5. See the total price update in real-time

### Contact Form

1. Navigate to the "Contact" page
2. Fill out the form with your name, email, and message
3. Submit to send your inquiry

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features in Detail

### Search System

- **Multi-field search:** Search across ID, Name, Category, and Description
- **Select All checkbox:** Quickly toggle all search fields
- **Price range filter:** Find products within your budget
- **Real-time filtering:** Results update as you type

### Cart Functionality

- **Quantity management:** Increase or decrease product quantities
- **Automatic totals:** Subtotals and grand total calculated instantly
- **Remove items:** Delete products with confirmation toast
- **Empty cart state:** Friendly message with link to products

### Responsive Design

- Mobile-first approach
- Breakpoints for tablets and desktop
- Touch-friendly controls
- Optimized layouts for all screen sizes

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Author

**ItsMeHaxMaster**

---

Made with ❤️ using React and Vite
