# Daniel Dropuljic - Portfolio

This is a professional portfolio showcasing AI-powered applications, built with Next.js, Tailwind CSS, and Framer Motion.

## Projects Showcased

1. **TravelPlan.Pro**: AI Travel Planning with Interactive Maps.
2. **Multi Lingo Verse**: Secure Multi-Engine Translation Platform.
3. **Factum**: AI-Driven Document Intelligence & Orchestration.

## Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```

## Deployment to GitHub Pages

To deploy this portfolio to `dd52.github.io`:

1. **Update `next.config.ts`** for static export:
   ```typescript
   import type { NextConfig } from "next";

   const nextConfig: NextConfig = {
     output: 'export',
     images: {
       unoptimized: true,
     },
     // If deploying to a subpath, add:
     // basePath: '/portfolio',
   };

   export default nextConfig;
   ```

2. **Build the project**:
   ```bash
   pnpm build
   ```
   This will create an `out` folder.

3. **Deploying**:
   - You can push the contents of the `out` folder to the `main` branch of your `dd52.github.io` repository.
   - Alternatively, use a GitHub Action for automatic deployment.

## Note on Privacy

This portfolio describes the technical architecture and features of private projects without exposing sensitive source code or credentials.
