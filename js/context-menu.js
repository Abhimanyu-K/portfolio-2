// Context Menu System for Desktop

export class ContextMenu {
  constructor() {
    this.activeMenu = null;
    this.init();
  }

  init() {
    // Listen for right-clicks on desktop
    const desktop = document.getElementById('desktop');

    desktop.addEventListener('contextmenu', (e) => {
      // Only show on desktop background, not on icons or windows
      if (e.target === desktop || e.target.classList.contains('desktop-icons')) {
        e.preventDefault();
        this.showDesktopMenu(e.clientX, e.clientY);
      }
    });

    // Close menu on click elsewhere
    document.addEventListener('click', () => {
      this.closeMenu();
    });

    // Close menu on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeMenu();
      }
    });
  }

  showDesktopMenu(x, y) {
    this.closeMenu(); // Close existing menu

    const menu = document.createElement('div');
    menu.className = 'context-menu animate-fade-in';
    menu.innerHTML = `
      <div class="context-menu-item" data-action="refresh">
        <span class="menu-icon">⟳</span>
        <span>Refresh</span>
      </div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" data-action="view">
        <span class="menu-icon">👁️</span>
        <span>View</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="context-menu-item" data-action="sort">
        <span class="menu-icon">↕️</span>
        <span>Sort by</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="context-menu-divider"></div>
      <div class="context-menu-item" data-action="personalize">
        <span class="menu-icon">🎨</span>
        <span>Personalize</span>
      </div>
      <div class="context-menu-item" data-action="display">
        <span class="menu-icon">🖥️</span>
        <span>Display settings</span>
      </div>
    `;

    // Position menu
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;

    // Adjust if menu goes off screen
    document.body.appendChild(menu);
    const rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth) {
      menu.style.left = `${window.innerWidth - rect.width - 10}px`;
    }
    if (rect.bottom > window.innerHeight) {
      menu.style.top = `${window.innerHeight - rect.height - 10}px`;
    }

    // Add click handlers
    menu.querySelectorAll('.context-menu-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = item.dataset.action;
        this.handleAction(action);
        this.closeMenu();
      });
    });

    this.activeMenu = menu;
  }

  handleAction(action) {
    switch (action) {
      case 'refresh':
        console.log('🔄 Refreshing desktop');
        // Could reload icon positions, etc.
        location.reload();
        break;
      case 'personalize':
        console.log('🎨 Opening personalization');
        // Could open settings window
        alert('Personalization settings coming soon!');
        break;
      case 'display':
        console.log('🖥️ Opening display settings');
        alert('Display settings coming soon!');
        break;
      default:
        console.log(`Action: ${action}`);
    }
  }

  closeMenu() {
    if (this.activeMenu) {
      this.activeMenu.remove();
      this.activeMenu = null;
    }
  }
}

// Initialize context menu
const contextMenu = new ContextMenu();
