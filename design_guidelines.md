# Design Guidelines: Multi-AI Chat Platform

## Design Approach
**System-Based Approach** using modern chat UI patterns with inspiration from **chatgot.io's purple-themed aesthetic**. Focus on clarity, efficiency, and seamless model switching.

## Layout System

**Container Structure:**
- Main chat area: `max-w-4xl` centered
- Sidebar (conversation history): Fixed `w-64` on desktop, collapsible on mobile
- Message spacing: `space-y-4` between messages, `p-6` for message containers
- Consistent padding: `p-4` for compact elements, `p-8` for main sections

**Grid System:**
- Model selector grid: `grid-cols-2 md:grid-cols-4` for AI model cards
- API documentation: Two-column layout (`md:grid-cols-2`) for endpoint examples

## Typography Hierarchy

**Font Stack:**
- Primary: Inter (via Google Fonts CDN)
- Monospace: JetBrains Mono (for code/API examples)

**Sizes & Weights:**
- H1 (Page titles): `text-3xl font-bold`
- H2 (Section headers): `text-xl font-semibold`
- H3 (Model names): `text-lg font-medium`
- Body (Messages): `text-base leading-relaxed`
- Small (Timestamps): `text-sm opacity-70`
- Code: `text-sm font-mono`

## Core Components

### Header Navigation
- Fixed top bar with app logo/name on left
- Model selector dropdown center-right
- API docs link and settings icon far right
- Height: `h-16` with bottom border separator

### Model Selector Interface
- Grid of model cards with AI provider logos
- Each card shows: Icon, model name, brief description (1 line)
- Active model highlighted with border emphasis
- Hover state with subtle elevation
- Icons: Use Heroicons for UI elements, model-specific icons as inline SVG

### Chat Message Container
**User Messages:**
- Right-aligned with `ml-auto max-w-3xl`
- Avatar circle on right side
- Message bubble with rounded corners (`rounded-2xl`)

**AI Messages:**
- Left-aligned with `mr-auto max-w-3xl`
- AI model icon/avatar on left
- Markdown support for formatted responses
- Code blocks with syntax highlighting container
- Copy button on code blocks

### Input Area
- Fixed bottom position with backdrop blur effect
- Textarea with auto-resize (max 5 lines)
- Send button icon (paper airplane) inside input on right
- Character count indicator when approaching limits
- File attachment icon (for future multimodal support)
- Input container: `rounded-full` with inner padding `px-6 py-3`

### Sidebar (Conversation History)
- Scrollable list of conversation cards
- Each card: Title (first message preview), timestamp, model badge
- Current conversation highlighted
- New chat button at top
- Collapse button for mobile

### API Documentation Page
- Split layout: Navigation sidebar (endpoints list) + content area
- Endpoint cards with method badge (GET/POST), route, description
- Code examples in tabs (cURL, JavaScript, Python)
- Request/response schema tables
- Try it out interactive section

## Component Patterns

**Badges:**
- Model badges: `px-3 py-1 rounded-full text-xs`
- Status indicators: Small dot with label

**Buttons:**
- Primary (Send): `px-6 py-2 rounded-full font-medium`
- Secondary (Cancel): `px-6 py-2 rounded-full border`
- Icon buttons: `w-10 h-10 rounded-full` with centered icon

**Cards:**
- Message cards: `rounded-2xl p-4`
- Model selector cards: `rounded-xl p-4 border cursor-pointer`
- Conversation cards: `rounded-lg p-3 hover:shadow transition`

**Form Elements:**
- Textarea: `rounded-2xl border focus:ring-2`
- Select/Dropdown: `rounded-lg` with chevron icon

## Spacing Rhythm
Core spacing units: `2, 4, 6, 8, 12, 16` (Tailwind units)
- Tight spacing (within components): `space-y-2`
- Comfortable spacing (between sections): `space-y-6`
- Generous spacing (major sections): `space-y-12`

## Animations
**Minimal, purposeful animations only:**
- Message appearance: Simple fade-in
- Model switching: Crossfade transition
- Button interactions: Built-in hover states (no custom)
- Loading states: Pulsing dots for typing indicator

## Accessibility
- Keyboard navigation for model switching (Tab, Enter)
- Focus indicators on all interactive elements (`focus:ring-2`)
- ARIA labels on icon buttons
- Alt text on AI model icons
- Sufficient contrast throughout (handled by color system)

## Responsive Behavior
**Mobile (< 768px):**
- Sidebar collapses to hamburger menu
- Model selector becomes dropdown instead of grid
- Single column layout for API docs
- Messages max-width adjusts to viewport

**Tablet (768px - 1024px):**
- Sidebar visible but narrower (`w-56`)
- Two-column grid for model selector
- Comfortable reading width maintained

**Desktop (> 1024px):**
- Full sidebar visible
- Four-column model selector grid
- Optimal chat width (`max-w-4xl`) with generous margins

## Images
**No hero images** for this application. Instead:
- AI model logos/icons (inline SVG or small PNGs)
- Provider brand icons in model cards (24x24px)
- User avatar placeholders (40x40px circles)