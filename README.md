# ACM TechTalk Landing Page

ACM TechTalk is a responsive event landing page built for promoting a technical event by ACM AJCE. The page is designed as a single-page experience with smooth navigation, clear event information, speaker highlights, a timeline schedule, and contact details.

## Approach

The landing page was built with a component-first approach. Each major section is separated into its own React component, making the page easier to maintain and update:

- `Navbar` for navigation, theme toggle, and mobile drawer menu
- `Hero` for the event introduction, call-to-action buttons, countdown, and event details
- `About` for explaining the purpose of the event
- `Speakers` for featured speaker cards
- `Schedule` for the event timeline
- `Contact` for venue and communication details

Material UI was used for the base layout, typography, buttons, cards, grid system, and icons. A custom theme controls light and dark mode colors so the page can switch themes consistently. Framer Motion was used for entrance animations, countdown interactions, and smoother UI transitions.

## Features

- Responsive single-page landing page
- Fixed navigation bar with smooth scroll links
- Light and dark mode toggle
- Hero section with animated heading and call-to-action buttons
- Live event countdown for October 24, 2026 at 9:30 AM IST
- Countdown pause/resume interaction
- Countdown close button with collapse animation
- Animated blinking colon in the event time
- Featured speaker cards with responsive image handling
- Mobile-friendly speaker card layout with equal card heights
- Event schedule timeline with desktop and mobile layouts
- Contact section with event location and communication details
- Theme-aware colors for text, backgrounds, borders, and buttons

## Tech Stack

- React
- Vite
- Material UI
- Framer Motion
- React Scroll
- MUI Icons

## Project Structure

```text
src/
  components/
    About.jsx
    Contact.jsx
    Hero.jsx
    Navbar.jsx
    Schedule.jsx
    Speakers.jsx
  App.jsx
  index.css
  theme.js
```

## Running the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```
