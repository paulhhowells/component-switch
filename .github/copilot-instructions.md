# GitHub Copilot Instructions for Preact + Vite Project

## Project Context
This is a Preact application built with Vite as the build tool.

## Code Style & Conventions
- Prefer named exports for components
- Use TypeScript/JSX for type safety when applicable
- Follow ESLint configurations if present

## Preact Specifics
- Import from `preact` and `preact/hooks`, not React
- Prefer `className` over `class` in JSX
- Use `preact/compat` only when necessary for third-party React libraries
- Keep components small and focused on single responsibilities

## Vite Conventions
- Place assets in `/public` for static files
- Use Vite's `import.meta.env` for environment variables
- Leverage Vite's fast HMR - write code that hot-reloads well
- Use ES modules (`import`/`export`), not CommonJS

## File Structure
- Components in `/src/components`
- Pages/Routes in `/src/pages`
- Utilities in `/src/utils`
- Hooks in `/src/hooks`
- Use `.jsx` or `.tsx` extensions for component files

## Performance
- Avoid unnecessary re-renders with `memo` when appropriate
- Avoid unnecessary useEffect calls
- Use lazy loading for routes: `lazy(() => import('./Component'))`
- Keep bundle size small - check imports carefully

## Testing
- Write tests alongside components with `.test.tsx` or `.spec.tsx`
- Prefer testing-library patterns for component tests
