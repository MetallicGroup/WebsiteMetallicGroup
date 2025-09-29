# Metallic Group Website

## Overview

This is a modern, responsive website for Metallic Group, a Romanian company specializing in metal fencing, metal roofing tiles, and click metal sheets. The project is built as a full-stack web application with React frontend and Express backend, featuring stunning animations, video backgrounds, and a comprehensive product showcase. The site includes detailed product pages for various fence models (MX series, MC series), roofing solutions (Daily, Nobel), and Tablă Click products, all with advanced visual effects and user interactions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: TailwindCSS with custom utility classes and CSS variables for theming
- **Animations**: Framer Motion for advanced animations, parallax effects, and scroll-triggered reveals
- **UI Components**: Radix UI primitives with custom shadcn/ui components for accessibility and consistency
- **Routing**: Wouter for lightweight client-side routing with lazy loading
- **State Management**: TanStack Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Development**: Hot module replacement and middleware integration with Vite
- **Storage Interface**: Abstract storage layer with in-memory implementation (ready for database integration)
- **API Design**: RESTful API structure with `/api` prefix routing

### Database Design
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless)
- **Schema**: User management schema with extensible design
- **Migration**: Drizzle Kit for schema management and migrations

### Performance Optimizations
- **Image Loading**: Lazy loading with intersection observer, WebP format optimization, and critical resource preloading
- **Code Splitting**: Route-based lazy loading with suspense boundaries
- **Caching**: Service worker implementation for offline capabilities and asset caching
- **Bundle Optimization**: Vite's automatic code splitting and tree shaking

### Animation System
- **Scroll Animations**: Custom useScrollReveal hook with intersection observer
- **Parallax Effects**: Advanced scroll-based transformations using Framer Motion
- **Carousel Systems**: Auto-rotating image carousels with infinite loop mechanics
- **Interactive Elements**: Hover effects, button animations, and loading states

### Content Management
- **Multi-language**: Romanian content with proper meta tags and SEO optimization
- **Product Showcase**: Dynamic product galleries with detailed specifications
- **Asset Organization**: Structured asset management in attached_assets directory

## External Dependencies

### Core Dependencies
- **@tanstack/react-query**: Server state management and caching
- **framer-motion**: Advanced animations and scroll effects
- **wouter**: Lightweight routing library
- **drizzle-orm**: Type-safe ORM for database operations
- **@neondatabase/serverless**: PostgreSQL serverless connection

### UI & Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant handling for components
- **lucide-react**: Modern icon library

### Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking
- **@replit/vite-plugin-cartographer**: Replit-specific development enhancements
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting

### Performance & SEO
- **connect-pg-simple**: PostgreSQL session store
- **date-fns**: Date manipulation library
- **nanoid**: Unique ID generation
- **Service Worker**: Custom implementation for caching and offline support

### Asset Pipeline
- **PostCSS**: CSS processing with autoprefixer
- **Font Integration**: Google Fonts (Inter) with optimal loading
- **Image Optimization**: WebP format with fallbacks and lazy loading strategies