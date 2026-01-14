# TheBagStore Frontend

This is the Next.js frontend for TheBagStore e-commerce application.

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Zustand (state management)
- Axios (HTTP client)
- CSS Modules

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
frontend/
├── app/              # Next.js App Router pages
├── components/       # Reusable React components
├── lib/              # API client and utilities
├── store/            # Zustand state stores
├── types/            # TypeScript type definitions
└── public/           # Static assets
```

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the production application
- `npm start` - Runs the production server
- `npm run lint` - Runs ESLint

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
