# NXTKIND - Complete Nutrition Platform

NXTKIND is a modern, full-stack e-commerce platform built with Next.js 15, designed to showcase and sell premium plant-based nutrition products. The platform combines cutting-edge web technologies with a focus on user experience, performance, and accessibility.

## 🌟 Features & Functionality

### Core Features
- **Product Showcase**: Interactive product displays with detailed information
- **E-commerce Integration**: Full shopping cart and checkout functionality via Wix
- **User Authentication**: Secure login/signup with Google OAuth integration
- **User Profiles**: Comprehensive profile management with order history
- **Recipe System**: Curated recipes featuring NXTKIND products
- **Blog Platform**: Educational content about nutrition and wellness
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Performance Optimized**: Static generation with dynamic features

### Product Information
- **4 Product Variants**: Unflavored, Chocolate, Vanilla, and Coffee blends
- **Scientific Formulation**: Plant-based proteins, MCTs, probiotics, and 25+ vitamins/minerals
- **Clean Ingredients**: No artificial colors, flavors, preservatives, or added sugars
- **Dietary Friendly**: Vegan, gluten-free, dairy-free, and soy-free

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Wix account for e-commerce integration

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nxtkind
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_WIX_CLIENT_ID=your_wix_client_id
   NEXT_PUBLIC_WIX_SITE_ID=your_wix_site_id
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗂️ Project Structure & Navigation

### Directory Structure
```
nxtkind/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── [slug]/            # Dynamic product pages
│   │   ├── about/             # About page
│   │   ├── auth/              # Authentication callbacks
│   │   ├── blogs/             # Blog listing and individual posts
│   │   ├── cart/              # Shopping cart page
│   │   ├── faq/               # Frequently asked questions
│   │   ├── list/              # Product listing page
│   │   ├── login/             # User login
│   │   ├── order/             # Order tracking
│   │   ├── profile/           # User profile management
│   │   ├── recipes/           # Recipe collection
│   │   ├── science/           # Product science information
│   │   ├── signup/            # User registration
│   │   └── success/           # Order success page
│   ├── components/            # Reusable UI components
│   │   ├── BlendShowcase.tsx  # Product showcase section
│   │   ├── CartModal.tsx      # Shopping cart modal
│   │   ├── ComparisonTable.tsx # Product comparison
│   │   ├── Footer.tsx         # Site footer
│   │   ├── Hero.tsx           # Landing page hero
│   │   ├── Ingredients.tsx    # Ingredient information
│   │   ├── Navbar.tsx         # Navigation bar
│   │   ├── ProductList.tsx    # Product grid
│   │   ├── ReviewsCarousel.tsx # Customer reviews
│   │   └── Slider.tsx         # Image carousel
│   ├── context/               # React context providers
│   │   ├── LoadingContext.tsx # Global loading state
│   │   ├── NotificationContext.tsx # Toast notifications
│   │   └── WixContext.tsx     # Wix client and auth
│   ├── data/                  # Static data and content
│   │   ├── data.ts            # Blog posts and science content
│   │   └── recipes.ts         # Recipe collection
│   ├── hooks/                 # Custom React hooks
│   │   ├── useCartStore.ts    # Shopping cart state
│   │   ├── useCookieAuth.ts   # Authentication state
│   │   └── useWixClientContext.tsx # Wix client hook
│   ├── lib/                   # Utility functions and configurations
│   │   ├── actions.ts         # Server actions
│   │   ├── auth.ts            # Authentication utilities
│   │   ├── content.ts         # Content management
│   │   └── wixClientServer.ts # Wix server client
│   └── __tests__/             # Test files
├── public/                    # Static assets
├── scripts/                   # Build and test scripts
└── docs/                      # Documentation
```

### Navigation Map

#### Main Navigation
- **Home** (`/`) - Landing page with hero, product showcase, and reviews
- **Products** (`/list`) - Complete product catalog with filtering
- **About** (`/about`) - Company information and mission
- **Science** (`/science`) - Detailed product formulation and benefits
- **Recipes** (`/recipes`) - Recipe collection featuring NXTKIND products
- **Blogs** (`/blogs`) - Educational content about nutrition
- **FAQ** (`/faq`) - Frequently asked questions

#### User Account
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - New user registration
- **Profile** (`/profile`) - User profile and order history
- **Cart** (`/cart`) - Shopping cart and checkout

#### Product Pages
- **Dynamic Product Pages** (`/[slug]`) - Individual product details
- **Recipe Pages** (`/recipes/[slug]`) - Individual recipe details
- **Blog Posts** (`/blogs/[slug]`) - Individual blog post details

## 🛠️ Technology Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Backend & Services
- **Wix SDK** - E-commerce and authentication
- **Wix Stores** - Product management
- **Wix Members** - User management
- **Wix Ecom** - Order processing

### Development Tools
- **ESLint** - Code linting
- **Jest** - Testing framework
- **React Testing Library** - Component testing
- **Jest Axe** - Accessibility testing

## 🧪 Testing

The project includes comprehensive testing across multiple categories:

### Test Commands
```bash
# Run all tests
npm run test:all

# Run specific test categories
npm run test:unit          # Unit tests
npm run test:integration   # Integration tests
npm run test:accessibility # Accessibility tests

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

### Test Coverage
- **Unit Tests**: Individual components and functions
- **Integration Tests**: Complete user flows and API interactions
- **Accessibility Tests**: WCAG compliance and screen reader compatibility
- **Component Tests**: UI components and user interactions

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm run start
```

### Environment Variables
Ensure the following environment variables are set:
- `NEXT_PUBLIC_WIX_CLIENT_ID` - Your Wix application client ID
- `NEXT_PUBLIC_WIX_SITE_ID` - Your Wix site ID

### Deployment Platforms
- **Vercel** (Recommended) - Optimized for Next.js
- **Netlify** - Static site hosting
- **AWS Amplify** - Full-stack deployment
- **Docker** - Containerized deployment

## 📱 Features in Detail

### E-commerce Functionality
- **Product Catalog**: Dynamic product loading from Wix
- **Shopping Cart**: Persistent cart with quantity management
- **Checkout Process**: Secure payment processing via Wix
- **Order Tracking**: Order history and status updates
- **User Accounts**: Profile management and authentication

### Content Management
- **Blog System**: Educational articles about nutrition
- **Recipe Collection**: Curated recipes with NXTKIND products
- **Product Information**: Detailed ingredient breakdowns
- **Science Content**: Research-backed product information

### User Experience
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized loading and static generation
- **Accessibility**: WCAG compliant with screen reader support
- **SEO**: Optimized meta tags and structured data

## 🔧 Development

### Code Quality
- **TypeScript**: Full type safety
- **ESLint**: Code quality enforcement
- **Prettier**: Code formatting
- **Husky**: Git hooks for quality checks

### Performance
- **Static Generation**: Pre-rendered pages for optimal performance
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic bundle optimization
- **Caching**: Strategic caching for improved performance

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Wix SDK Documentation](https://dev.wix.com/docs/sdk)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**NXTKIND** - Be the Nxt you! 🌱
