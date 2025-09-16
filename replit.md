# Overview

This is a modern full-stack web application for a Melbourne-based lead generation service targeting kitchen and bathroom renovators. The application features a glassmorphic landing page with AI receptionist services, automated follow-up systems, and lead qualification tools. It's built with React frontend, Express backend, and uses Drizzle ORM with PostgreSQL for data persistence.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **Styling**: Tailwind CSS with custom glassmorphic design system and shadcn/ui components
- **State Management**: TanStack React Query for server state and React Hook Form for form handling
- **Routing**: Wouter for lightweight client-side routing
- **Animation**: Framer Motion for smooth page transitions and interactions
- **Typography**: Inter font for clean, modern text rendering

## Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON communication
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot reload with tsx and custom logging middleware

## Data Storage
- **Database**: PostgreSQL via Neon serverless database
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Fallback Storage**: In-memory storage implementation for development/testing

## Component System
- **UI Library**: Radix UI primitives with shadcn/ui styling
- **Design Pattern**: Compound components with consistent API patterns
- **Theming**: CSS custom properties with light/dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

## Form Handling
- **Validation**: React Hook Form with Zod resolver for type-safe form validation
- **Contact Schema**: Structured data collection for name, phone, suburb, specialty, and timing
- **Error States**: Comprehensive error handling with user-friendly messages
- **Success States**: Toast notifications and form reset on successful submission

# External Dependencies

## Core Frameworks
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack React Query
- **Backend**: Express.js, Node.js with TypeScript support
- **Build Tools**: Vite with React plugin and TypeScript configuration

## Database & ORM
- **Database Provider**: Neon Database (PostgreSQL serverless)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Migrations**: Drizzle Kit for schema management

## UI & Styling
- **Component Library**: Radix UI primitives (@radix-ui/react-*)
- **Styling**: Tailwind CSS with PostCSS and Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Animation**: Framer Motion for page transitions and micro-interactions

## Development Tools
- **Replit Integration**: Cartographer and dev banner plugins for Replit environment
- **Error Handling**: Runtime error overlay for development debugging
- **Type Safety**: TypeScript with strict configuration

## Utility Libraries
- **Validation**: Zod for runtime type checking and schema validation
- **Styling Utilities**: clsx and tailwind-merge for conditional classes
- **Date Handling**: date-fns for date manipulation and formatting
- **Routing**: Wouter for lightweight client-side routing