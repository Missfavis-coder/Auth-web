# Tekcify Next.js Boilerplate

A modern, production-ready Next.js 15 boilerplate built specifically for Tekcify projects with TypeScript, Tailwind CSS, and shadcn/ui components.

## 🚀 Features

- **Next.js 15** with App Router and Turbopack
- **TypeScript** for type safety
- **Tailwind CSS** with custom Tekcify brand colors
- **shadcn/ui** component library with Radix UI primitives
- **React Query (TanStack Query)** for server state management
- **Framer Motion** for animations
- **React Hook Form** with Zod validation
- **NextAuth.js** for authentication
- **Custom Tekcify design system** with consistent spacing and typography
- **ESLint** and **Prettier** for code quality
- **pnpm** as package manager

## 🎨 Design System

### Brand Colors
- **Primary**: `#8437D5` (Tekcify Purple)
- **Secondary**: `#150937` (Deep Blue)
- **Tertiary**: `#F12E7C` (Pink)
- **Accent**: `#F7EEFF` (Light Purple)

### Typography
- **Font Family**: Avenir (custom font)
- **Design Principle**: Clean, modern, no shadows

## 📁 Project Structure

```
nextjs-boilerplate/
├── app/                    # Next.js App Router
│   ├── (landing)/         # Landing page route group
│   ├── globals.css        # Global styles and CSS variables
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── landing/          # Landing page specific components
│   ├── providers/        # Context providers
│   └── ui/              # shadcn/ui components
├── lib/                  # Utility functions and configurations
│   ├── api/             # API client and services
│   ├── metadata.ts      # SEO metadata
│   └── utils.ts         # Utility functions
├── tailwind.config.ts    # Tailwind configuration
├── components.json       # shadcn/ui configuration
└── tsconfig.json        # TypeScript configuration
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm 10.12.1+

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextjs-boilerplate
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

   The app will run on `http://localhost:4002`

### Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm lint:fix` - Fix ESLint errors
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check code formatting

## 🎯 Development Guidelines

### Component Development

1. **Always check the components folder first** before creating new components
2. **Use existing shadcn/ui components** when possible
3. **Follow the established naming conventions**:
   - Components: PascalCase (e.g., `UserProfile.tsx`)
   - Files: kebab-case (e.g., `user-profile.tsx`)
   - Folders: kebab-case

### Adding New UI Components

To add new shadcn/ui components:

```bash
pnpm dlx shadcn@latest add [component-name]
```

Example:
```bash
pnpm dlx shadcn@latest add select
```

### Styling Guidelines

1. **Use Tailwind CSS classes** for styling
2. **Leverage CSS variables** for consistent theming
3. **No shadows** - Tekcify design principle
4. **Use the `cn()` utility** for conditional classes:
   ```tsx
   import { cn } from "@/lib/utils";
   
   <div className={cn(
     "base-classes",
     condition && "conditional-classes"
   )}>
   ```

### Form Handling

1. **Use React Hook Form** for form state management
2. **Implement Zod schemas** for validation
3. **Use shadcn/ui form components** for consistency

### API Integration

1. **Use React Query** for server state management
2. **Implement proper error handling** and loading states
3. **Use the existing API client** in `lib/api/`

## 🔧 Configuration Files

### Tailwind CSS (`tailwind.config.ts`)
- Custom color palette with Tekcify brand colors
- Dark mode support
- Custom font family (Avenir)
- Animation utilities

### shadcn/ui (`components.json`)
- New York style variant
- Custom path aliases
- Lucide icon library integration

### TypeScript (`tsconfig.json`)
- Strict mode enabled
- Path aliases configured (`@/*`)
- Next.js specific configurations

### Next.js (`next.config.ts`)
- Image optimization with remote patterns
- TypeScript and ESLint build-time checks disabled
- Custom port configuration (4002)

## 🎨 Customization

### Adding New Colors
1. Update `app/globals.css` with new CSS variables
2. Add corresponding Tailwind classes in `tailwind.config.ts`

### Adding New Fonts
1. Import font files
2. Update `tailwind.config.ts` font family configuration
3. Apply in CSS with `font-[fontName]` classes

### Theme Modifications
- Light/dark mode variables in `globals.css`
- Component-specific theming through CSS variables
- Consistent spacing and border radius values

## 🚀 Deployment

### Build Process
```bash
pnpm build
pnpm start
```

### Environment Variables
- Create `.env.local` for local development
- Use `cat .env` or `cat .env.local` to view environment variables
- Never commit sensitive information

## 📚 Key Dependencies

### Core
- **Next.js 15**: React framework with App Router
- **React 19**: Latest React with concurrent features
- **TypeScript 5**: Type safety and developer experience

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality component library
- **Radix UI**: Accessible component primitives
- **Framer Motion**: Animation library

### State Management
- **React Query**: Server state management
- **React Hook Form**: Form state management
- **Zod**: Schema validation

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **pnpm**: Fast package manager

## 🤝 Contributing

1. **Follow the established patterns** in the codebase
2. **Use existing components** when possible
3. **Maintain consistent styling** with the design system
4. **Write clean, readable code** with proper TypeScript types
5. **Test your changes** before submitting

## 📞 Support

For questions or issues:
- Check existing components first
- Review the design system guidelines
- Consult the Tekcify development team

---

**Built with ❤️ by the Tekcify Team**
