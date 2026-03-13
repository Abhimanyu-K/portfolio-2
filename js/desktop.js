// Desktop initialization and basic interactions

import { windowManager } from './window-manager.js';

export function initDesktop() {
  // Initialize clock
  initClock();

  // Initialize desktop icons
  initDesktopIcons();

  // Desktop click handler (deselect icons)
  initDesktopClick();
}

// Real-time clock
function initClock() {
  const timeDisplay = document.querySelector('.time-display');
  const dateDisplay = document.querySelector('.date-display');

  function updateClock() {
    const now = new Date();

    // Format time (12-hour)
    const hours = now.getHours() % 12 || 12;
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
    timeDisplay.textContent = `${hours}:${minutes} ${ampm}`;

    // Format date
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const year = now.getFullYear();
    dateDisplay.textContent = `${month}/${day}/${year}`;
  }

  // Update immediately and every second
  updateClock();
  setInterval(updateClock, 1000);
}

// Desktop icons click handlers
function initDesktopIcons() {
  const icons = document.querySelectorAll('.desktop-icon');

  icons.forEach(icon => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();

      // Get window ID from data attribute
      const windowId = icon.dataset.windowId;

      // Remove selected from all icons
      icons.forEach(i => i.classList.remove('selected'));

      // Add selected to this icon
      icon.classList.add('selected');

      // Open window using window manager
      windowManager.open(windowId);
    });
  });
}

// Desktop background click (deselect icons)
function initDesktopClick() {
  const desktop = document.getElementById('desktop');

  desktop.addEventListener('click', (e) => {
    // Only if clicking directly on desktop (not icons or windows)
    if (e.target === desktop || e.target.classList.contains('desktop-icons')) {
      // Deselect all icons
      document.querySelectorAll('.desktop-icon').forEach(icon => {
        icon.classList.remove('selected');
      });
    }
  });
}
