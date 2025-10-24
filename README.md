# Prefrontal Planner

A **flocus** (flow + focus) productivity app built with Next.js 14, featuring tasks, habits, pomodoro timers, and notes in a calm, minimal interface.

## Features (MVP)

### ✅ Implemented
- **Task Management**: Create, complete, and organize tasks across Inbox, Today, Upcoming views
- **Search & Filters**: Real-time fuzzy search across all tasks
- **Pomodoro Timer**: 25/5 minute focus sessions with customizable presets
- **Focus Mode**: Distraction-free timer view
- **Command Palette**: ⌘K quick actions for navigation and commands
- **Quick Add**: Press `Q` to rapidly add tasks
- **Keyboard Shortcuts**: Space (timer), / (search), Q (quick add), ⌘K (command palette)
- **Theme System**: Light/dark mode with emerald/teal accent colors
- **Animations**: Smooth framer-motion micro-interactions with reduced-motion support
- **Settings**: Timer presets, theme controls, data export

### 🔨 Ready (Database Schema Deployed)
- **Habits**: Streaks, daily/weekly tracking (schema ready, UI placeholder)
- **Notes**: Markdown editor with task linking (schema ready, UI placeholder)
- **Calendar**: Time-blocking heatmap view (schema ready, UI placeholder)

### 🛠 Architecture Features
- **State Management**: Zustand with localStorage persistence
- **Natural Language Dates**: Powered by chrono-node ("tomorrow 3pm")
- **Database**: Supabase PostgreSQL with Row Level Security
- **Authentication**: Clerk integration (requires setup - see below)

## Tech Stack

- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui + Radix
- **State**: Zustand with persistence
- **Database**: Supabase (PostgreSQL)
- **Auth**: Clerk (email + Google)
- **Animations**: Framer Motion
- **Date Parsing**: chrono-node

## Quick Start

### Prerequisites
- Node.js 18+
- npm, pnpm, or yarn
- Clerk account (for authentication)
- Supabase project (pre-configured)

### Installation

```bash
# Clone repository
git clone <your-repo>
cd prefrontal-planner

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your Clerk keys (see below)

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Setup

### Required Environment Variables

Create a `.env` file with:

```env
# Supabase (pre-configured in this project)
NEXT_PUBLIC_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Clerk Authentication (YOU MUST ADD THESE)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
```

### Getting Clerk Keys

1. Sign up at [clerk.com](https://clerk.com)
2. Create a new application
3. Enable **Email** and **Google** sign-in providers
4. Copy keys from **API Keys** page
5. Configure URLs in Clerk dashboard:
   - Homepage URL: `http://localhost:3000`
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in: `/app`
   - After sign-up: `/app`

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Check TypeScript types
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Q` | Quick add task dialog |
| `/` | Focus search input |
| `⌘K` or `Ctrl+K` | Open command palette |
| `Space` | Start/pause pomodoro timer |

## Project Structure

```
prefrontal-planner/
├── app/
│   ├── app/                 # Protected app pages
│   │   ├── page.tsx        # Tasks (Inbox/Today/Upcoming)
│   │   ├── focus/          # Focus mode timer
│   │   ├── habits/         # Habits (placeholder)
│   │   ├── notes/          # Notes (placeholder)
│   │   ├── calendar/       # Calendar (placeholder)
│   │   └── settings/       # User settings
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Landing page
├── components/
│   ├── app-sidebar.tsx             # Navigation sidebar
│   ├── command-palette.tsx         # ⌘K command menu
│   ├── quick-add-dialog.tsx        # Quick task entry
│   ├── keyboard-shortcuts-provider.tsx
│   └── ui/                         # shadcn/ui components
├── lib/
│   ├── hooks/              # Custom React hooks
│   ├── stores/             # Zustand state stores
│   ├── utils/              # Utilities (date parsing, search)
│   └── supabase/           # Database client & types
└── middleware.ts           # Clerk auth middleware
```

## Database

The app uses **Supabase** PostgreSQL with the following schema (already deployed):

- `users`: User profiles and preferences
- `tasks`: Tasks with notes, tags, priorities, due dates
- `habits`: Habit definitions with streaks
- `habit_completions`: Daily completion logs
- `notes`: Markdown notes with task linking
- `pomodoro_sessions`: Focus session logs

All tables have Row Level Security enabled so users only see their own data.

## Design System

### Colors (Flocus Palette)
- **Light Mode**: Soft grays with high contrast
- **Dark Mode**: Deep slate with balanced tones
- **Accent**: Emerald/teal (customizable)
- **Neutral**: Slate/stone scales

### Typography
- **Font**: Inter with ligatures
- **Spacing**: 8px base system
- **Line Height**: 150% body, 120% headings

### Components
- **Border Radius**: 0.75rem (rounded-xl)
- **Transitions**: 200ms ease-out
- **Shadows**: Subtle elevation on hover
- **Motion**: Respects `prefers-reduced-motion`

## Deployment

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
4. Deploy

Your app will be live at `yourapp.vercel.app`

## Development Roadmap

### Phase 1: MVP Core (Complete)
- [x] Task management (CRUD)
- [x] Pomodoro timer
- [x] Command palette & keyboard shortcuts
- [x] Theme system
- [x] Search & filters
- [x] Settings page

### Phase 2: Extended Features (In Progress)
- [ ] Habits tracker with visual streaks
- [ ] Markdown notes editor
- [ ] Calendar heatmap view
- [ ] Drag-and-drop task reordering
- [ ] Tag management
- [ ] Natural language date integration in UI

### Phase 3: Polish
- [ ] Onboarding flow with sample data
- [ ] Data import/export (JSON)
- [ ] Notification sounds for timer
- [ ] PWA support with offline mode
- [ ] Unit tests (Vitest)
- [ ] E2E tests

## Known Issues & Limitations

1. **Build Without Clerk Keys**: The production build requires valid Clerk API keys. Use placeholders for local development, but set real keys before deploying.

2. **Static Generation**: Pages under `/app/*` are client-side rendered due to Clerk authentication requirements.

3. **Database Sync**: Currently using Zustand + localStorage. Full Supabase sync is ready but needs integration in the UI components.

4. **Natural Language Dates**: Parser is integrated but UI doesn't yet show parsed results inline.

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run typecheck` and `npm run build`
5. Submit a pull request

## License

MIT License - free for personal and commercial use.

## Credits

- Built with [Next.js](https://nextjs.org)
- UI by [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
- Auth by [Clerk](https://clerk.com)
- Database by [Supabase](https://supabase.com)
