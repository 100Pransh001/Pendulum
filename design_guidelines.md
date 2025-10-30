# Inverted Cart Pendulum RL Simulation - Design Guidelines

## Design Approach

**Selected Approach**: Design System - Material Design principles adapted for scientific visualization
**Justification**: This is a utility-focused, interactive educational tool requiring clarity, precision, and functional hierarchy. The interface prioritizes real-time data display, control accessibility, and simulation visualization over aesthetic expression.

**Core Design Principles**:
- Functional hierarchy: Controls and metrics clearly organized by importance
- Real-time clarity: Data updates must be instantly readable
- Spatial efficiency: Maximize simulation canvas while maintaining accessible controls
- Technical precision: Clean, uncluttered interface that doesn't compete with simulation visuals

---

## Typography System

**Primary Font**: 'Inter' or 'Roboto' via Google Fonts CDN
- Headers (H1): 2.25rem (36px), font-weight 700
- Section Labels (H2): 1.5rem (24px), font-weight 600
- Control Labels: 1rem (16px), font-weight 500
- Metrics Display: 1.125rem (18px), font-weight 600 (for numerical values)
- Status Text: 0.875rem (14px), font-weight 400

**Monospace Font**: 'Roboto Mono' for numerical displays
- Epoch counters, angle degrees, position values: 1rem, font-weight 500

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 consistently
- Component spacing: p-4, p-6
- Section gaps: gap-6, gap-8
- Button padding: px-6 py-3
- Metric displays: p-4

**Grid Structure**:
- Desktop: Two-column layout - Simulation canvas (70%) | Control panel (30%)
- Tablet: Stack vertically - Simulation top, controls below
- Mobile: Single column, compact control grouping

**Container Constraints**:
- Maximum width: Full viewport width
- Simulation canvas: Minimum 600px width on desktop, responsive aspect ratio 16:9
- Control panel: Fixed 320px width on desktop, full width on mobile

---

## Component Library

### 1. Simulation Canvas Area
- **Primary Canvas**: Large centered display showing cart, pendulum, and track
- **Environment Indicators**: 
  - Earthquake effect: Subtle horizontal lines beneath track showing base movement
  - Wind indicators: Icon-based arrows (use Heroicons) positioned at canvas edges, animated to show direction and intensity
- **Grid Background**: Subtle reference grid to show movement scale
- **Center Reference Line**: Vertical dashed line marking equilibrium position

### 2. Control Panel Components

**Mode Switcher** (Prominent Top Position):
- Segmented control with two states: "Manual Control" | "Auto (RL)"
- Active state clearly distinguished
- Width: Full panel width, height: 48px

**Directional Controls** (Manual Mode):
- Two large action buttons: "← Move Left" | "Move Right →"
- Button dimensions: 48px height, equal width distribution
- Gap between buttons: 16px
- Icons from Heroicons: arrow-left, arrow-right

**Environment Toggles**:
- Toggle switches for "Earthquake" and "Wind"
- Each toggle with icon + label layout
- Icons: Heroicons - arrows-up-down (earthquake), wind icon
- Switch size: Standard toggle (w-11 h-6)
- Grouped in bordered card: p-4, rounded corners

**RL Training Metrics Display**:
- Card-based layout with distinct sections
- "Current Epoch": Large numerical display
- "Correction Round": Progress indicator (X/50)
- "Balance Status": Text indicator (Balanced/Unstable)
- Each metric in its own sub-section with label above value
- Border treatment to separate from other controls

### 3. Status Indicators

**Real-Time Physics Data**:
- Cart Position: "X: [value] px"
- Pole Angle: "θ: [value]°"
- Angular Velocity: "ω: [value] rad/s"
- Display in compact metric grid (2 columns)
- Update frequency: 60fps for smooth visualization

**Visual State Indicators**:
- System State badge: "Stable" / "Unstable" / "Training"
- Small circular dot indicators for active features (green when on)

### 4. Interactive Elements

**Buttons**:
- Primary actions: 48px height, px-6 py-3
- Icon buttons: 40px square
- Rounded corners: 6px
- Font weight: 600
- Letter spacing: Slightly wider for technical clarity

**Toggle Switches**:
- Material Design inspired switches
- Clear on/off states with track and thumb
- Labels positioned to the left of switch
- Sufficient touch targets: 44px minimum

**Cards/Panels**:
- Subtle borders (1px)
- Rounded corners: 8px
- Inner padding: p-6
- Slight shadow for depth hierarchy

---

## Animations & Interactions

**Simulation Physics**: Smooth 60fps canvas rendering
**Environment Effects**: 
- Earthquake: Sinusoidal base movement with 2-4px amplitude
- Wind: Directional force arrows with pulsing opacity (0.6-1.0)

**UI Interactions** (Minimal):
- Button press: Subtle scale (0.98) on active state
- Toggle switches: Smooth 200ms transition
- Mode switcher: 150ms background slide animation
- NO hover animations on data displays or metrics

---

## Accessibility

- All controls keyboard accessible (Tab navigation)
- Spacebar/Enter to activate buttons and toggles
- Arrow keys for manual cart control (in addition to buttons)
- Clear focus indicators: 2px outline offset by 2px
- Sufficient contrast ratios for all text (minimum 4.5:1)
- ARIA labels for all interactive elements
- Screen reader announcements for mode changes and state updates

---

## Content Hierarchy

**Visual Priority Order**:
1. Simulation canvas (largest, central focus)
2. Mode switcher (immediate user choice)
3. Active control set (Manual buttons OR Auto metrics)
4. Environment toggles
5. Real-time physics data
6. Status indicators

**Information Architecture**:
- Top tier: Simulation visualization
- Second tier: Primary mode control
- Third tier: Environmental modifiers
- Fourth tier: Performance metrics and physics data

---

## Responsive Behavior

**Desktop (≥1024px)**:
- Side-by-side layout: Canvas 70% | Controls 30%
- All controls visible simultaneously
- Metrics in multi-column grid

**Tablet (768px - 1023px)**:
- Vertical stack: Canvas top (60vh) | Controls below
- Control panel full width
- Reduced spacing (p-4 instead of p-6)

**Mobile (<768px)**:
- Single column layout
- Canvas: 50vh minimum
- Compact control grouping
- Stacked buttons (full width)
- Metrics in single column