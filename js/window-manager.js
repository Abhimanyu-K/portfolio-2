// Window Manager - Handles all window operations

import { windowTemplates } from './templates.js';

class WindowManager {
  constructor() {
    this.windows = new Map(); // windowId → window data
    this.zIndexCounter = 100;
    this.activeWindowId = null;
    this.container = document.getElementById('windows-container');
    this.taskbarApps = document.getElementById('taskbar-apps');
  }

  /**
   * Open a new window
   * @param {string} windowId - Unique window identifier
   * @param {object} options - Override template options
   */
  open(windowId, options = {}) {
    // Check if window already open
    if (this.windows.has(windowId)) {
      // Restore if minimized, or bring to front
      this.restore(windowId);
      return;
    }

    // Get template
    const template = windowTemplates[windowId];
    if (!template) {
      console.error(`No template found for window: ${windowId}`);
      return;
    }

    // Merge template with options
    const config = { ...template, ...options };

    // Create window element
    const windowElement = this.createWindowElement(windowId, config);

    // Calculate center position
    const left = (window.innerWidth - config.width) / 2;
    const top = (window.innerHeight - config.height - 48) / 2; // -48 for taskbar

    // Set position and size
    windowElement.style.left = `${left}px`;
    windowElement.style.top = `${top}px`;
    windowElement.style.width = `${config.width}px`;
    windowElement.style.height = `${config.height}px`;
    windowElement.style.zIndex = ++this.zIndexCounter;

    // Add to DOM
    this.container.appendChild(windowElement);

    // Store window data
    this.windows.set(windowId, {
      element: windowElement,
      config: config,
      state: 'normal', // normal, minimized, maximized
      position: { left, top },
      size: { width: config.width, height: config.height }
    });

    // Create taskbar button
    this.createTaskbarButton(windowId, config);

    // Set as active window
    this.setActiveWindow(windowId);

    // Call onOpen callback if exists
    if (config.onOpen) {
      config.onOpen(windowElement);
    }

    // Attach window event handlers
    this.attachWindowEvents(windowId, windowElement);

    console.log(`✅ Opened window: ${windowId}`);
  }

  /**
   * Create window DOM element
   */
  createWindowElement(windowId, config) {
    const div = document.createElement('div');
    div.className = 'window';
    div.dataset.windowId = windowId;

    div.innerHTML = `
      <div class="window-titlebar" data-draggable="true">
        <div class="titlebar-left">
          <span class="window-icon">${config.icon}</span>
          <span class="window-title">${config.title}</span>
        </div>
        <div class="titlebar-controls">
          <button class="titlebar-btn minimize-btn" data-action="minimize" title="Minimize">
            <span>─</span>
          </button>
          <button class="titlebar-btn maximize-btn" data-action="maximize" title="Maximize">
            <span>□</span>
          </button>
          <button class="titlebar-btn close-btn" data-action="close" title="Close">
            <span>×</span>
          </button>
        </div>
      </div>
      <div class="window-content">
        ${config.content}
      </div>
    `;

    return div;
  }

  /**
   * Create taskbar button for window
   */
  createTaskbarButton(windowId, config) {
    const button = document.createElement('button');
    button.className = 'taskbar-app';
    button.dataset.windowId = windowId;

    button.innerHTML = `
      <span class="taskbar-app-icon">${config.icon}</span>
      <span class="taskbar-app-title">${config.title.split(' - ')[0]}</span>
    `;

    button.addEventListener('click', () => {
      const windowData = this.windows.get(windowId);
      if (windowData.state === 'minimized') {
        this.restore(windowId);
      } else if (this.activeWindowId === windowId) {
        this.minimize(windowId);
      } else {
        this.setActiveWindow(windowId);
      }
    });

    this.taskbarApps.appendChild(button);
  }

  /**
   * Attach event handlers to window
   */
  attachWindowEvents(windowId, windowElement) {
    // Title bar buttons
    const minimizeBtn = windowElement.querySelector('[data-action="minimize"]');
    const maximizeBtn = windowElement.querySelector('[data-action="maximize"]');
    const closeBtn = windowElement.querySelector('[data-action="close"]');

    minimizeBtn.addEventListener('click', () => this.minimize(windowId));
    maximizeBtn.addEventListener('click', () => this.maximize(windowId));
    closeBtn.addEventListener('click', () => this.close(windowId));

    // Click window to bring to front
    windowElement.addEventListener('mousedown', () => {
      this.setActiveWindow(windowId);
    });

    // Dragging
    this.attachDragHandlers(windowId, windowElement);
  }

  /**
   * Make window draggable
   */
  attachDragHandlers(windowId, windowElement) {
    const titlebar = windowElement.querySelector('[data-draggable="true"]');
    let isDragging = false;
    let startX, startY, startLeft, startTop;

    titlebar.addEventListener('mousedown', (e) => {
      // Don't drag if clicking buttons
      if (e.target.closest('.titlebar-btn')) return;

      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;

      const rect = windowElement.getBoundingClientRect();
      startLeft = rect.left;
      startTop = rect.top;

      windowElement.classList.add('dragging');

      // Prevent text selection while dragging
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;

      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      windowElement.style.left = `${startLeft + deltaX}px`;
      windowElement.style.top = `${startTop + deltaY}px`;
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        windowElement.classList.remove('dragging');

        // Update stored position
        const windowData = this.windows.get(windowId);
        windowData.position = {
          left: parseInt(windowElement.style.left),
          top: parseInt(windowElement.style.top)
        };
      }
    });
  }

  /**
   * Close window
   */
  close(windowId) {
    const windowData = this.windows.get(windowId);
    if (!windowData) return;

    // Remove window element
    windowData.element.remove();

    // Remove taskbar button
    const taskbarBtn = this.taskbarApps.querySelector(`[data-window-id="${windowId}"]`);
    if (taskbarBtn) taskbarBtn.remove();

    // Remove from map
    this.windows.delete(windowId);

    // Set new active window
    if (this.activeWindowId === windowId) {
      const remainingWindows = Array.from(this.windows.keys());
      this.activeWindowId = remainingWindows.length > 0 ? remainingWindows[0] : null;
      if (this.activeWindowId) {
        this.setActiveWindow(this.activeWindowId);
      }
    }

    console.log(`❌ Closed window: ${windowId}`);
  }

  /**
   * Minimize window
   */
  minimize(windowId) {
    const windowData = this.windows.get(windowId);
    if (!windowData) return;

    windowData.element.classList.add('minimized');
    windowData.state = 'minimized';

    // Update taskbar button
    const taskbarBtn = this.taskbarApps.querySelector(`[data-window-id="${windowId}"]`);
    if (taskbarBtn) taskbarBtn.classList.remove('active');

    console.log(`➖ Minimized: ${windowId}`);
  }

  /**
   * Restore minimized window
   */
  restore(windowId) {
    const windowData = this.windows.get(windowId);
    if (!windowData) return;

    windowData.element.classList.remove('minimized');
    windowData.state = 'normal';

    this.setActiveWindow(windowId);

    console.log(`⬆️ Restored: ${windowId}`);
  }

  /**
   * Maximize/restore window
   */
  maximize(windowId) {
    const windowData = this.windows.get(windowId);
    if (!windowData) return;

    if (windowData.state === 'maximized') {
      // Restore to normal
      windowData.element.classList.remove('maximized');
      windowData.element.style.left = `${windowData.position.left}px`;
      windowData.element.style.top = `${windowData.position.top}px`;
      windowData.element.style.width = `${windowData.size.width}px`;
      windowData.element.style.height = `${windowData.size.height}px`;
      windowData.state = 'normal';
    } else {
      // Maximize
      windowData.element.classList.add('maximized');
      windowData.element.style.left = '0';
      windowData.element.style.top = '0';
      windowData.element.style.width = '100%';
      windowData.element.style.height = `calc(100vh - var(--taskbar-height))`;
      windowData.state = 'maximized';
    }
  }

  /**
   * Set active window (bring to front)
   */
  setActiveWindow(windowId) {
    // Remove active class from all windows
    this.windows.forEach((data, id) => {
      data.element.classList.remove('active');
      const taskbarBtn = this.taskbarApps.querySelector(`[data-window-id="${id}"]`);
      if (taskbarBtn) taskbarBtn.classList.remove('active');
    });

    // Set new active window
    const windowData = this.windows.get(windowId);
    if (windowData) {
      windowData.element.classList.add('active');
      windowData.element.style.zIndex = ++this.zIndexCounter;
      this.activeWindowId = windowId;

      // Update taskbar
      const taskbarBtn = this.taskbarApps.querySelector(`[data-window-id="${windowId}"]`);
      if (taskbarBtn) taskbarBtn.classList.add('active');
    }
  }
}

// Create singleton instance
const windowManager = new WindowManager();

// Export for use in other modules
export { windowManager };
