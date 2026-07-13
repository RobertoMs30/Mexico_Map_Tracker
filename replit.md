# Sistema de Monitoreo MUX

## Overview

Sistema de Monitoreo MUX is a web-based monitoring application for MUX (Multiplexer) transmission equipment deployed across different cities in Mexico. The system provides real-time visualization of device locations, status monitoring, and remote connectivity features for ATSC broadcasting equipment. It combines an interactive map interface with detailed configuration pages for each city, allowing technicians to monitor and connect to MUX devices remotely.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Components**: Radix UI primitives with Tailwind CSS for consistent, accessible design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management with local state for UI interactions
- **Maps**: Leaflet with React Leaflet for interactive geographical visualization
- **Styling**: Tailwind CSS with custom theme configuration and CSS custom properties

### Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful endpoints with `/api` prefix for clear separation
- **Data Layer**: Drizzle ORM for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL storage for user authentication
- **Error Handling**: Centralized error handling with detailed logging for API requests

### Database Schema
- **Cities Table**: Stores location data (name, state, coordinates, device count)
- **Devices Table**: Equipment information with status tracking and metadata
- **Users Table**: Basic authentication and user management
- **Relationships**: Foreign key constraints linking devices to cities
- **Data Types**: PostgreSQL with text, serial, integer, and timestamp columns

### Component Architecture
- **Page Components**: City-specific MUX configuration pages with dedicated IP connections
- **Shared Components**: Reusable UI elements (InfoCard, ConnectDialog, ATSCTables)
- **Map Components**: Interactive map with markers, filters, and real-time status updates
- **AI Assistant**: OpenAI integration for technical support with ATSC data knowledge

### Authentication & Authorization
- **Session-based Authentication**: Passport.js with PostgreSQL session store
- **Route Protection**: Middleware-based access control for API endpoints
- **User Management**: Basic user creation and authentication workflows

### Data Flow
- **Real-time Updates**: Query invalidation and refetching for live status monitoring
- **Optimistic Updates**: Immediate UI feedback with server synchronization
- **Error Boundaries**: Graceful error handling with user feedback through toast notifications

## External Dependencies

### Database Services
- **Neon PostgreSQL**: Serverless PostgreSQL database hosting
- **Connection Pooling**: @neondatabase/serverless for efficient database connections

### Third-party APIs
- **OpenAI API**: GPT integration for technical assistance and ATSC data queries
- **Leaflet Maps**: Open-source mapping library for geographical visualization
- **Google Maps Integration**: Fallback for location services and geocoding

### UI Libraries
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Lucide Icons**: Consistent icon system with Material Icons fallback

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across frontend and backend
- **Drizzle Kit**: Database migration and schema management
- **ESBuild**: Fast JavaScript bundling for production builds

### Hosting & Deployment
- **Render**: Cloud platform for application hosting
- **Static Assets**: Vite-built assets served through Express
- **Environment Variables**: Configuration management for database URLs and API keys

### Monitoring Equipment Integration
- **Direct IP Connections**: HTTP connections to MUX devices (Adtec, Wellav, Linear, etc.)
- **ATSC Data**: Hardcoded PID tables and service information for each broadcasting station
- **Remote Access**: Web-based interfaces to multiplexer configuration panels