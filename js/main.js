// Main application entry point

// Import modules
import { initDesktop } from './desktop.js';
import { windowManager } from './window-manager.js';
import './context-menu.js'; // Initialize context menu
import { settings } from './settings.js'; // Initialize settings

// Make accessible for debugging
window.wm = windowManager;
window.settings = settings;

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('🪟 Windows 11 Portfolio Loading...');

  // Initialize desktop
  initDesktop();

  console.log('✅ Desktop Ready');
  console.log('💡 Features: Context Menu (right-click), Dark Mode (⚙️), Window Management');
  console.log('💡 Try: wm.open("resume-viewer") or wm.open("portfolio-browser")');
});

// Global error handler
window.addEventListener('error', (e) => {
  console.error('Application Error:', e.error);
});
