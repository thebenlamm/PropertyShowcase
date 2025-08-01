# Meridian Apartments - Luxury Apartment Complex Website

## Overview

This is a modern, full-stack web application for Meridian Apartments, a luxury apartment complex marketing website. The application features a responsive single-page design showcasing property amenities, floor plans, and contact capabilities. Built with React and Express, it provides an elegant user experience for prospective tenants to explore the property and submit inquiries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **UI Components**: Extensive use of Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting both dark and light modes
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and API caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for contact form submission and data retrieval
- **Data Storage**: Currently using in-memory storage with MemStorage class, designed to be easily replaced with database storage
- **Request Logging**: Custom middleware for API request logging and performance monitoring
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Data Storage Solutions
- **Current Implementation**: In-memory storage using Map data structure for rapid development and testing
- **Database Ready**: Drizzle ORM configured for PostgreSQL with migration support
- **Schema Definition**: Type-safe database schema using Drizzle with Zod integration for validation
- **Session Management**: PostgreSQL session store configured (connect-pg-simple) for production scalability

### Authentication and Authorization
- **Current State**: No authentication implemented - focused on public marketing site functionality
- **Session Infrastructure**: Cookie-based session management prepared for future user authentication features

## External Dependencies

### Database Services
- **PostgreSQL**: Primary database configured with Neon serverless PostgreSQL driver
- **Drizzle Kit**: Database migration and schema management tool

### UI and Styling
- **Radix UI**: Comprehensive primitive component library for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography throughout the application

### Development and Build Tools
- **Vite**: Fast build tool with HMR for development
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Production bundling for server-side code

### Third-Party Integrations
- **Unsplash**: External image service for high-quality property and amenity photos
- **TanStack Query**: Advanced data fetching and caching capabilities
- **Wouter**: Lightweight routing solution
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation and schema validation

### Development Environment
- **Replit Integration**: Special plugins and configuration for Replit development environment
- **Error Overlay**: Runtime error modal for development debugging
- **Cartographer**: Replit-specific tooling for enhanced development experience