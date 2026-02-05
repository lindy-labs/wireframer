# Wire - Spells Prototype

An interactive prototype tool for the Spells DeFi app built with Next.js.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
wire/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Main prototype viewer
│   └── globals.css     # Global styles
├── components/
│   ├── ui/             # UI primitives (Card, Button, Pill, etc.)
│   ├── screens/        # Screen components (Home, Discover, Detail)
│   └── flows/          # Flow components (Sheets, State screens)
├── lib/
│   ├── data.ts         # Data and constants
│   └── utils.ts        # Utility functions
└── public/             # Static assets
```

## UI Components

- **Card** - Container with rounded corners
- **Button** - Primary and secondary actions
- **Pill** - Status badges and tags
- **Stat** - Label and value pair
- **Sheet** - Bottom drawer overlay
- **TabBar** - Bottom navigation

## Features

- Dark/Light theme toggle
- Mobile/Desktop viewport switcher
- Click frame name to copy as image
- Collapsible sidebar sections
- Interactive prototype flow

## Development

Edit components in `components/` directory. Changes will hot-reload automatically.

To add new screens or flows:
1. Create component in appropriate folder
2. Export from index.ts
3. Add to page.tsx
