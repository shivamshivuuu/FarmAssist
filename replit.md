# Replit.md

## Overview

Khet Setu is a comprehensive smart farming platform designed to serve as a digital companion for modern farmers in India. The application provides multilingual support (English/Hindi) and offers various agricultural tools including crop disease detection, weather forecasting, market price optimization, water management, learning resources, and traditional farming methods guidance. Built as a full-stack web application using React frontend with Express.js backend, the platform aims to bridge the gap between traditional farming practices and modern technology.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type-safe component development
- **Routing**: Wouter library for lightweight client-side routing
- **State Management**: React Context API for global state (language, theme), TanStack Query for server state management
- **UI Framework**: Shadcn/ui components with Radix UI primitives for accessible, customizable design system
- **Styling**: Tailwind CSS with custom design tokens following agricultural color palette (forest green, earth brown, sky blue)
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript for API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Session Management**: In-memory storage with extensible interface for future database integration
- **API Structure**: RESTful endpoints under `/api` prefix with centralized error handling
- **Development**: Hot module replacement and development middleware integration

### Component Structure
- **Layout Components**: Responsive navbar with mobile menu, farmer success story slider
- **Page Components**: Modular pages for each feature (crop detection, weather, market, etc.)
- **Context Providers**: Language switching, theme management, and global state
- **UI Components**: Comprehensive component library with consistent design patterns

### Design System
- **Typography**: Inter for body text, Poppins for headings with defined size scale
- **Color System**: Nature-inspired palette with light/dark mode support using CSS custom properties
- **Spacing**: Tailwind-based spacing units (2, 4, 6, 8, 12, 16) for consistent layouts
- **Component Patterns**: Card-based layouts with subtle shadows, hover states, and green accent colors

### Data Management
- **Database Schema**: User management with extensible table structure
- **Query Management**: TanStack Query for caching, synchronization, and error handling
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **State Persistence**: LocalStorage for theme preferences, session storage for temporary data

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect for database operations
- **@tanstack/react-query**: Server state management and data fetching library

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Icon library with farming and technology icons

### Development Tools
- **vite**: Modern build tool with fast HMR and optimized bundling
- **tsx**: TypeScript execution environment for server development
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for better debugging
- **esbuild**: Fast JavaScript bundler for production server builds

### Form and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for form integration
- **zod**: TypeScript-first schema validation library

### Additional Features
- **date-fns**: Date manipulation and formatting utilities
- **embla-carousel-react**: Touch-friendly carousel component for farmer stories
- **wouter**: Lightweight routing library for single-page application navigation

### Asset Management
- Static assets stored in `attached_assets` directory including farmer images, logos, and demo HTML/CSS files
- Generated images for hero backgrounds and farmer portraits
- Custom logo integration with responsive design