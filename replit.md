# Current Dynamics - Space Booking Platform

## Overview

Current Dynamics is a comprehensive space booking web application that enables users to discover, filter, and rent spaces by the hour rather than long-term commitments. The platform serves three distinct audiences: cities/policymakers, landlords/property owners, and general users seeking temporary spaces for various purposes. The application focuses on optimizing urban space utilization by connecting space owners with short-term renters for activities like workshops, meetings, photo shoots, pop-up shops, and creative projects.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state, React hooks for local state
- **Styling**: Tailwind CSS with custom design system featuring black borders, white backgrounds, and sharp corners
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Map Integration**: Leaflet.js for interactive maps with OpenStreetMap tiles
- **Design Language**: Clean, minimal aesthetic with Times New Roman font and high contrast design

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful API endpoints for CRUD operations on spaces, bookings, and users
- **File Structure**: Modular separation with dedicated routes, storage layer, and database configuration
- **Session Management**: Express sessions with PostgreSQL session store for authentication persistence

### Authentication System
- **Provider**: Replit OIDC authentication
- **Strategy**: Passport.js with OpenID Connect strategy
- **Session Storage**: PostgreSQL-backed session store using connect-pg-simple
- **Authorization**: Route-level authentication middleware for protected endpoints

### Database Design
- **Primary Database**: PostgreSQL with Drizzle ORM
- **Key Tables**: 
  - Users (Replit auth integration)
  - Spaces (with location data, features, availability)
  - Bookings (linking users to spaces with time slots)
  - Sessions (authentication session storage)
  - Newsletters (email subscriptions)
- **Schema Features**: JSONB fields for flexible feature/category storage, geolocation support, and comprehensive booking metadata

### Data Models
- **Spaces**: Include location coordinates, feature categories (power, water, internet, etc.), permissions (noise levels, food prep), pricing, and availability windows
- **Bookings**: Capture detailed booking information including time slots, participant count, equipment needs, and approval status
- **Filtering System**: Multi-dimensional filtering across space features, permissions, and categories

### Frontend Components
- **View Modes**: Combined time/map view with toggle functionality, space cards with image slideshows, detailed space pages
- **Filter System**: Comprehensive filtering panel with dropdown selectors for space features and permissions
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Image Handling**: Automatic fallback system for space images with colored backgrounds when images unavailable

### API Structure
- **Spaces API**: Full CRUD operations with filtering and search capabilities
- **Bookings API**: User-specific and space-specific booking management
- **Authentication API**: User profile and session management
- **Newsletter API**: Email subscription management with duplicate prevention

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Environment**: DATABASE_URL environment variable for database connection

### Authentication Services
- **Replit OIDC**: Primary authentication provider
- **Session Management**: PostgreSQL session storage with configurable TTL

### Map Services
- **Leaflet.js**: Open-source mapping library for interactive map visualization
- **OpenStreetMap**: Tile provider for map data (no API key required)

### UI/UX Libraries
- **Radix UI**: Headless UI component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **React Hook Form**: Form handling with Zod validation

### Development Tools
- **TypeScript**: Type safety across frontend and backend
- **Vite**: Frontend build tool with hot module replacement
- **ESBuild**: Backend bundling for production deployment
- **Drizzle Kit**: Database migration and schema management tools

### File Upload/Storage
- **Static File Serving**: Express static file serving for space images
- **Asset Management**: Support for multiple image formats (PNG, JPG, JPEG) with automatic fallbacks

### Form Validation
- **Zod**: Schema validation for forms and API endpoints
- **React Hook Form**: Client-side form state management with validation integration

### Deployment Architecture
- **Build Process**: Separate frontend (Vite) and backend (ESBuild) builds
- **Environment**: Node.js runtime with ES modules support
- **Session Security**: HTTPS-only cookies with configurable session expiration