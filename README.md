# Windows 11 Portfolio

An interactive portfolio website that mimics the Windows 11 desktop interface.

## Sprint 1: Core Windows UI ✅

### Completed Features:
- ✅ Desktop layout with wallpaper background
- ✅ Taskbar with Start button, time, and system tray
- ✅ Desktop icons (Resume, Portfolio)
- ✅ Real-time clock updating every second
- ✅ Icon selection (click to select, click desktop to deselect)
- ✅ Hover effects on icons and taskbar items
- ✅ Modular JavaScript architecture (ES6 modules)
- ✅ CSS variables for theming
- ✅ Responsive design foundation

## Sprint 2: Window Manager System ✅

### Completed Features:
- ✅ Window manager class with full CRUD operations
- ✅ Open/close/minimize/maximize/restore windows
- ✅ Draggable windows (move by title bar)
- ✅ Window z-index management (click to bring to front)
- ✅ Taskbar integration - running apps show in taskbar
- ✅ Taskbar button functionality (click to minimize/restore)
- ✅ Window templates system (Resume & Portfolio)
- ✅ Window states: normal, minimized, maximized
- ✅ Smooth window animations (open/close/minimize)
- ✅ Active window highlighting
- ✅ Template-based window creation with callbacks

## Sprint 3: Resume Viewer Implementation ✅

### Completed Features:
- ✅ Professional resume viewer with Adobe Reader-style UI
- ✅ HTML resume display in iframe
- ✅ Download resume functionality
- ✅ Print resume directly from viewer
- ✅ Zoom controls (50%-200%)
  - Zoom in/out buttons
  - Reset zoom button
  - Zoom percentage display
- ✅ Keyboard shortcuts:
  - Ctrl/Cmd + P → Print
  - Ctrl/Cmd + Plus → Zoom In
  - Ctrl/Cmd + Minus → Zoom Out
  - Ctrl/Cmd + 0 → Reset Zoom
- ✅ Loading state with spinner
- ✅ Error handling with fallback download
- ✅ Professional toolbar with controls
- ✅ Smooth zoom animations

## Sprint 4: Portfolio Browser ✅

### Completed Features:
- ✅ Full browser implementation with PortfolioBrowser class
- ✅ Tab Management:
  - Create new tabs
  - Close tabs (keeps minimum 1 tab)
  - Switch between tabs
  - Tab titles update from page titles
  - Tab favicons based on page type
- ✅ Navigation System:
  - Back/Forward buttons with history
  - Refresh button
  - Home button
  - History management per tab
  - Disabled state for unavailable nav
- ✅ Address Bar:
  - Shows current page URL
  - Readable format (portfolio://page)
  - Lock icon for security
- ✅ Link Interception:
  - Internal links navigate within browser
  - Ctrl/Cmd+Click opens in new tab
  - External links respected
  - SPA-like navigation experience
- ✅ Portfolio Content Pages:
  - Homepage with hero and featured projects
  - Projects page with 6 projects
  - About page with skills sections
  - Contact page with social links
  - Professional navigation bar
  - Responsive design
  - Modern UI with gradients and animations

## Sprint 6: Polish & Details ✅

### Completed Features:
- ✅ Animation Library:
  - Window open/close animations
  - Fade in effects
  - Slide in from bottom/right
  - Pulse, bounce, shake animations
  - Ripple effects
  - Staggered list animations
- ✅ Dark Mode:
  - Complete dark theme
  - Persistent storage (localStorage)
  - Smooth theme transitions
  - Dark gradients for desktop
  - All UI components styled for dark mode
- ✅ Context Menu:
  - Right-click on desktop
  - Windows 11 style menu
  - Refresh, view, sort, personalize options
  - Screen bounds detection
  - Click outside to close
  - ESC key to close
- ✅ Settings Panel:
  - Quick settings from taskbar (⚙️ icon)
  - Dark mode toggle with instant apply
  - Animations toggle
  - Sound effects toggle (UI only)
  - Slide-in animation
  - Click outside to close
  - Professional design
- ✅ Micro-interactions:
  - Ripple effect on icon clicks
  - Ripple effect on Start button
  - Scale animations on hover
  - Smooth transitions throughout
  - Active state feedback
- ✅ Polish:
  - Backdrop blur effects
  - Box shadows with depth
  - Rounded corners everywhere
  - Consistent spacing
  - Professional color scheme
  - Accessibility improvements

### File Structure:
```
portfolio-2/
├── index.html              # Main HTML structure
├── manifest.json           # PWA manifest
├── css/
│   ├── reset.css          # CSS reset
│   ├── variables.css      # CSS custom properties
│   ├── desktop.css        # Desktop and taskbar styling (enhanced)
│   ├── icons.css          # Desktop icon styling (enhanced)
│   ├── windows.css        # Window styling (enhanced with context menu & settings)
│   ├── resume-viewer.css  # Resume viewer styling
│   ├── browser.css        # Browser styling
│   ├── animations.css     # Animation library ✨ NEW
│   └── dark-mode.css      # Dark mode theme ✨ NEW
├── js/
│   ├── main.js            # Application entry point (updated)
│   ├── desktop.js         # Desktop initialization
│   ├── window-manager.js  # Window management system
│   ├── templates.js       # Window templates
│   ├── browser.js         # Browser class
│   ├── context-menu.js    # Context menu system ✨ NEW
│   └── settings.js        # Settings panel ✨ NEW
├── assets/
│   ├── resume.html        # HTML resume
│   ├── icons/             # Icon assets
│   └── images/            # Background images
└── portfolio-content/
    ├── index.html         # Portfolio homepage
    ├── projects.html      # Projects page
    ├── about.html         # About page
    ├── contact.html       # Contact page
    └── styles.css         # Portfolio styles
```

### How to Run:
1. Open `index.html` in a modern web browser
2. Or use a local server: `python -m http.server 8000`
3. Navigate to `http://localhost:8000`

### Completed Sprints:
✅ Sprint 1: Core Windows UI
✅ Sprint 2: Window Manager System
✅ Sprint 3: Resume Viewer Implementation
✅ Sprint 4: Portfolio Browser
✅ Sprint 6: Polish & Details

### Optional Enhancements:
- Sprint 5: Enhanced portfolio content (more projects, detail pages)
- Sprint 7: Testing, optimization, and deployment
- Additional features: Start menu, file explorer, calculator app
- Sound effects for UI interactions
- Drag-and-drop file support
- Window resize functionality
- Multiple desktop wallpapers
- Screen saver

### Testing Sprint 6:
Open http://localhost:8000 and try:

1. **Dark Mode:**
   - Look for ⚙️ (gear) icon in taskbar system tray
   - Click ⚙️ icon → Settings panel appears
   - Toggle "Dark Mode" switch
   - See entire UI switch to dark theme instantly
   - Desktop background becomes dark blue gradient
   - All windows, taskbar, and text adjust
   - Close settings panel (click outside)
   - Refresh page → Dark mode persists (localStorage)

2. **Context Menu:**
   - Right-click on desktop background
   - Context menu appears at cursor position
   - See options: Refresh, View, Sort, Personalize, Display
   - Hover over items → Highlight effect
   - Click "Refresh" → Page reloads
   - Right-click again, press ESC → Menu closes
   - Right-click, click outside → Menu closes
   - Try right-clicking near screen edges → Menu adjusts position

3. **Animations:**
   - Open a window → See smooth scale-up animation
   - Minimize window → Smooth fade-out animation
   - Restore window → Smooth fade-in animation
   - Settings panel → Slides in from bottom
   - Context menu → Fades in

4. **Micro-interactions:**
   - Click desktop icon → See ripple effect
   - Click Start button → See ripple effect
   - Hover over icons → Scale up slightly
   - Hover over taskbar buttons → Subtle highlight
   - Click and hold → See scale down feedback
   - All interactions feel responsive and polished

5. **Settings Panel:**
   - Click ⚙️ icon in taskbar
   - See "Quick Settings" panel
   - Three toggles: Dark Mode, Animations, Sound Effects
   - Toggle switches animate smoothly
   - Dark Mode works instantly
   - See version info at bottom
   - Click outside → Panel closes

6. **Dark Mode Testing:**
   - Enable dark mode
   - Open Resume window → Dark theme applied
   - Open Portfolio browser → Dark theme applied
   - Navigate portfolio pages → Content stays light (iframe)
   - Desktop, taskbar, windows all dark
   - Disable dark mode → Everything returns to light
   - Toggle multiple times → Smooth transitions

### Testing Sprint 4:
Open http://localhost:8000 and try:

1. **Open Portfolio Browser:**
   - Click "Portfolio" icon
   - Browser window opens with homepage
   - Tab shows "Home" with 🏠 icon

2. **Navigate Portfolio:**
   - Click "View Projects" button → Projects page loads
   - Click "About" in navigation → About page loads
   - Click "Contact" in navigation → Contact page loads
   - Watch address bar update (portfolio://projects, etc.)
   - Notice tab title and favicon change

3. **Browser Controls:**
   - Click Back button (←) → Go to previous page
   - Click Forward button (→) → Go to next page
   - Click Refresh button (⟳) → Reload current page
   - Click Home button (🏠) → Return to homepage
   - See buttons disable when unavailable (e.g., Back on first page)

4. **Tab Management:**
   - Click "+" button → New tab opens with homepage
   - Open multiple tabs by clicking links with Ctrl/Cmd
   - Click tab to switch between them
   - Hover over tab → See close button (×)
   - Click × to close tab
   - Try closing last tab → Prevented (minimum 1 tab)

5. **Link Navigation:**
   - Click any link → Navigates in same tab
   - Ctrl+Click link → Opens in new tab
   - Click external links → Opens normally
   - Use browser back/forward after clicking links

6. **Multiple Windows:**
   - Open both Resume and Portfolio windows
   - Navigate portfolio while resume is open
   - Switch between windows
   - Each maintains its own state

### Testing Sprint 3:
1. **Resume Viewer:** Download, print, zoom controls
2. **Keyboard Shortcuts:** Ctrl+P, Ctrl+Plus/Minus
3. **Window Management:** Minimize, maximize, drag

### Testing Sprint 2:
1. **Open Windows:** Click icons to open windows
2. **Window Controls:** Drag, minimize, maximize, close
3. **Multiple Windows:** Open both, switch between them

## Development Notes:
- Uses vanilla JavaScript (ES6 modules)
- No frameworks or libraries required
- CSS custom properties for easy theming
- Follows Windows 11 design language
- Event-driven architecture for window management
