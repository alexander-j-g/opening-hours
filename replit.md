# Current Dynamics Space Booking Platform

## Overview

Current Dynamics is a comprehensive space booking platform that connects space owners with renters seeking short-term rentals. The application allows users to discover unique spaces for various purposes (workshops, events, creative projects, etc.), browse them through interactive maps and time-based views, and book them by the hour rather than traditional long-term leases. The platform emphasizes turning empty or underutilized spaces into revenue opportunities for owners while providing flexible, commitment-free options for renters.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management, React hooks for local state
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **Design System**: Custom black-outlined design with white backgrounds, sharp corners (no border radius), Times New Roman font for a distinctive visual identity
- **Map Integration**: Leaflet.js with OpenStreetMap tiles for interactive space visualization
- **Form Handling**: React Hook Form with Zod schema validation

### Backend Architecture
- **Runtime**: Node.js with Express.js for the REST API server
- **Database ORM**: Drizzle ORM for type-safe database operations
- **API Design**: RESTful endpoints following resource-based URL patterns
- **File Structure**: Monorepo structure with separate client/, server/, and shared/ directories
- **Asset Management**: Static file serving for space images and attachments

### Authentication & Authorization
- **Provider**: Replit Auth using OpenID Connect
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Model**: Stores user profile data (ID, email, names, profile image) with automatic upsert on login
- **Route Protection**: Middleware-based authentication checks for protected endpoints

### Data Storage Solutions
- **Primary Database**: PostgreSQL with connection pooling via Neon serverless
- **Schema Management**: Drizzle migrations with TypeScript schema definitions
- **Data Models**: 
  - Users (authentication and profile data)
  - Spaces (properties, features, availability, pricing)
  - Bookings (reservations with status tracking)
  - Sessions (authentication state)
  - Newsletter subscriptions

### Core Data Structures
- **Spaces**: Comprehensive metadata including location coordinates, features (power, water, internet, etc.), permissions (noise levels, food prep), availability windows, and pricing
- **Bookings**: Date/time ranges, user details, equipment requests, status workflow (pending/confirmed/cancelled)
- **Filtering System**: Multi-dimensional filtering by physical features, infrastructure capabilities, and usage permissions

### Client-Server Communication
- **Query Management**: React Query handles caching, background updates, and optimistic updates
- **Error Handling**: Centralized error boundaries with user-friendly messaging via toast notifications
- **Data Fetching**: Custom query functions with credentials for authenticated requests
- **Real-time Updates**: Polling-based updates for booking status and availability

## External Dependencies

### Core Framework Dependencies
- **Frontend**: React 18, Vite, TypeScript, Wouter routing
- **Backend**: Express.js, Node.js, TypeScript execution via tsx
- **Database**: PostgreSQL via Neon serverless platform, Drizzle ORM and kit

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with custom design tokens, PostCSS for processing
- **Typography**: Google Fonts (Jost) integration
- **Icons**: Lucide React icon library

### Authentication & Session Management
- **Auth Provider**: Replit Auth via OpenID Connect
- **Session Storage**: connect-pg-simple for PostgreSQL session persistence
- **Security**: Passport.js strategy integration, memoized OIDC configuration

### Maps and Geolocation
- **Map Library**: Leaflet.js for interactive maps
- **Map Data**: OpenStreetMap for tile data and geographic information
- **Coordinates**: Decimal latitude/longitude storage for precise positioning

### Data Validation and Forms
- **Schema Validation**: Zod for runtime type checking and validation
- **Form Management**: React Hook Form with Zod resolver integration
- **API Validation**: Shared schema definitions between client and server

### Development and Build Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **Development**: TSX for TypeScript execution, Replit integration plugins
- **Asset Management**: Vite asset handling with path resolution aliases

### Date and Time Handling
- **Date Library**: date-fns for date manipulation and formatting
- **Timezone**: Browser-based timezone handling for booking times

### Utility Libraries
- **Class Management**: clsx and class-variance-authority for conditional styling
- **Caching**: Memoizee for expensive operation caching
- **HTTP Client**: Native fetch API with custom wrapper functions