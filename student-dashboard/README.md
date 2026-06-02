## Architecture Decisions

### Server vs Client Components
Course data is fetched in CourseGrid.tsx — a pure Server Component. It runs on the server, queries Supabase directly, and sends finished HTML to the browser. No API keys are exposed. Client Components (CourseCard, Sidebar, HeroTile) handle interactivity and animations.

### Suspense + Skeleton Loaders
CourseGrid is wrapped in a Suspense boundary with SkeletonGrid as the fallback. While the server fetches data, users see animated pulsing skeleton cards instead of a blank screen.

### Framer Motion Animations
- Staggered entrance: cards animate in sequentially using delay: index * 0.1
- Spring physics: all hover states use type: 'spring', stiffness: 300, damping: 20
- layoutId: sidebar active highlight slides between nav items using Framer Motion's layout animation system

## Challenges Faced
- It was really challenging integrating skeleton loaders and suspense as i have to do it over and over again
- There was a small next.js error which was in the end till i get to learn about that ssr can't be used in a server component sinse page.tsx is a Server Component. I had to move the dynamic import into a separate Client Component wrapper.
- I faced hydration error from the ActivityTile.tsx caused by math.random() which was generating random values on the server which was solved by use client and use memo.

## To Started

npm install
npm run dev