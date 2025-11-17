# AI-Powered Crop Planner - Design Guidelines

## Design Approach

**Hybrid System-Based Approach**: Drawing from Linear's clean productivity aesthetics combined with agricultural/outdoor context. The design balances data-dense planning tools with approachable, growth-oriented visual language.

**Core Principle**: Information clarity meets natural simplicity - every element serves the gardener's planning journey from seed to harvest.

## Typography System

**Font Stack** (via Google Fonts CDN):
- Primary: Inter (400, 500, 600) - UI, body text, data displays
- Accent: Space Grotesk (500, 700) - Section headings, emphasis

**Hierarchy**:
- Hero/Page Titles: text-4xl md:text-5xl font-bold (Space Grotesk)
- Section Headers: text-2xl md:text-3xl font-semibold
- Card Titles: text-lg font-semibold
- Body Text: text-base leading-relaxed
- Captions/Meta: text-sm
- Data/Numbers: text-lg md:text-xl font-medium (tabular figures)

## Layout System

**Spacing Primitives**: Consistent use of Tailwind units **2, 4, 6, 8, 12, 16, 20**
- Component padding: p-4 to p-8
- Section spacing: py-12 md:py-20
- Card gaps: gap-6 to gap-8
- Element margins: mb-4, mb-6, mb-8

**Container Strategy**:
- Main app wrapper: max-w-7xl mx-auto px-4 md:px-8
- Content sections: max-w-6xl
- Form containers: max-w-2xl
- Reading content: max-w-prose

## Component Library

### Navigation
**Top Navigation Bar**: Sticky header with logo left, main nav center, user profile/settings right. Height h-16 with subtle bottom border. Include quick-access "New Plan" CTA button.

### Hero Section (Landing/Marketing)
Full-width hero with agricultural landscape background image showing thriving crops/garden. Overlay with gradient for text readability. Hero contains:
- Compelling headline and subheading about AI-powered planning
- Primary CTA "Start Planning Your Garden"
- Trust indicators: "10,000+ gardens planned" or similar metrics
- Quick feature highlights in 3-column grid below hero (icons + short text)

### Dashboard Layout
**Sidebar Navigation** (left, w-64): Vertical nav with icons from Heroicons
- Dashboard, My Plans, Plant Library, Camera, Chatbot, Reminders, Settings
- Collapsible on mobile (hamburger menu)

**Main Content Area**: Right side with responsive padding
- Greeting header with user's location/zone
- Quick stats cards (4-column grid on desktop, 2-col tablet, 1-col mobile)
- Recent plans section with card-based layout
- Upcoming tasks timeline

### Camera/Photo Upload Interface
**Two-Panel Layout**:
- Left panel: Large dropzone area (min-h-96) with dashed border, upload icon, and clear instructions
- Right panel: Results display with image preview, identified plant info, and diagnosis cards

**After Upload**:
- Full image preview with aspect-ratio preservation
- Analysis results in structured cards below
- Action buttons: "Save to Library", "Ask Question", "Get Care Plan"

### AI Chatbot Interface
**Chat Container**: Fixed height (h-[600px]) with internal scroll
- Messages area with alternating alignment (user right, AI left)
- User messages: Compact bubble with rounded corners
- AI messages: Wider bubble with avatar icon, structured responses support bullet lists
- Suggested prompts as clickable chips below input
- Input bar: Fixed bottom with textarea, send button, attachment option

**Chat Features Panel** (optional right sidebar):
- Quick actions: "Diagnose Issue", "Growing Tips", "Harvest Timing"
- Recent conversation history
- Context cards showing current plan/selected plants

### Plant Recommendation Engine
**Multi-Step Form Interface**:
- Step indicator at top (1. Location → 2. Space → 3. Goals → 4. Recommendations)
- Each step in centered card (max-w-2xl)
- Progress bar showing completion

**Results Display**:
- Filter sidebar (left, w-72): Checkboxes for seasons, difficulty, profit potential
- Main grid: 3-column card layout (2-col tablet, 1-col mobile)
- Each plant card: Image, name, quick stats badges, "Add to Plan" button

### Planting Schedule Generator
**Calendar View Options**:
- Month grid view with color-coded events
- Timeline view showing planting and harvest windows
- List view with sortable table

**Schedule Cards**: Each crop gets expandable card showing:
- Plant thumbnail and name
- Planting date range with icon
- Growth duration timeline bar
- Harvest date range
- Care milestone checkpoints

### Garden Layout Planner
**Canvas Interface**:
- Grid-based layout area (main, center) with zoom controls
- Tool palette (left sidebar): Plant selection, drawing tools, grid settings
- Properties panel (right sidebar): Selected item details, spacing requirements
- Dimension indicators showing plot size and spacing

**Plant Blocks**: Draggable cards with plant icon, name, and size footprint. Snap to grid with collision detection.

### Profit Forecast Dashboard
**Summary Cards** (top row, 4-column):
- Total Investment, Expected Revenue, Projected Profit, ROI %
- Large numbers with trend indicators

**Detailed Breakdown**:
- Two-column layout: Costs table (left), Revenue table (right)
- Interactive chart showing profit timeline over growing season
- Per-crop profit analysis in sortable data table

### Care Reminder System
**Reminder Cards**: 2-column grid of upcoming tasks
- Task icon, plant name, action required
- Due date with urgency indicator
- Quick action buttons: "Mark Done", "Snooze", "View Details"

**Calendar Integration**: Monthly view with task dots, expandable to show details

## Icons & Assets

**Icon Library**: Heroicons via CDN (outline for UI, solid for emphasis)
- Navigation: home, camera, chat, calendar, bell
- Actions: plus, check, x, edit, trash
- Plants: Custom agriculture icons where needed (<!-- CUSTOM ICON: seedling -->, <!-- CUSTOM ICON: watering-can -->)

## Images

**Hero Section**: Wide agricultural landscape showing healthy crops/garden (1920x800px), with morning light atmosphere

**Plant Cards**: Square thumbnails (400x400px) for each plant variety

**Tutorial/Guides**: Illustrative diagrams showing planting layouts, spacing guides

**Empty States**: Friendly illustrations for "No plans yet", "No reminders", "Upload your first photo"

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column, stacked components, hamburger nav
- Tablet (md:): 2-column grids, sidebar toggles
- Desktop (lg:): Full multi-column layouts, persistent sidebars

**Mobile Priorities**:
- Bottom navigation bar for main sections
- Swipeable cards for image galleries
- Simplified data tables with horizontal scroll

## Form Design

All forms use consistent styling:
- Label above input (text-sm font-medium mb-2)
- Input fields with h-10 to h-12, rounded borders
- Helper text below inputs (text-sm)
- Error states with icon and message
- Grouped related fields with spacing mb-6

## Data Visualization

**Charts**: Use simple bar/line charts for profit forecasts and growth timelines
**Tables**: Striped rows, sortable headers, responsive horizontal scroll on mobile
**Progress Indicators**: Linear bars for growth stages, circular for task completion