// Settings Panel

export class Settings {
  constructor() {
    this.darkMode = localStorage.getItem('darkMode') === 'true';
    this.init();
  }

  init() {
    // Apply saved dark mode preference
    if (this.darkMode) {
      document.body.classList.add('dark-mode');
    }

    // Add settings button to taskbar tray
    this.addSettingsButton();
  }

  addSettingsButton() {
    const tray = document.querySelector('.taskbar-tray');

    const settingsBtn = document.createElement('div');
    settingsBtn.className = 'tray-item settings-btn';
    settingsBtn.innerHTML = `<span class="icon">⚙️</span>`;
    settingsBtn.title = 'Settings';

    settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleSettingsPanel();
    });

    // Insert before time
    const timeEl = tray.querySelector('.time');
    tray.insertBefore(settingsBtn, timeEl);
  }

  toggleSettingsPanel() {
    let panel = document.querySelector('.settings-panel');

    if (panel) {
      panel.remove();
      return;
    }

    panel = document.createElement('div');
    panel.className = 'settings-panel animate-slide-in-bottom';
    panel.innerHTML = `
      <div class="settings-header">
        <h3>Quick Settings</h3>
      </div>
      <div class="settings-content">
        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Dark Mode</div>
            <div class="setting-description">Switch to dark theme</div>
          </div>
          <label class="toggle">
            <input type="checkbox" id="dark-mode-toggle" ${this.darkMode ? 'checked' : ''}>
            <span class="toggle-slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Animations</div>
            <div class="setting-description">Window animations</div>
          </div>
          <label class="toggle">
            <input type="checkbox" checked>
            <span class="toggle-slider"></span>
          </label>
        </div>

        <div class="setting-item">
          <div class="setting-info">
            <div class="setting-label">Sound Effects</div>
            <div class="setting-description">UI sounds</div>
          </div>
          <label class="toggle">
            <input type="checkbox">
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>
      <div class="settings-footer">
        <div class="settings-info">Windows 11 Portfolio v1.0</div>
      </div>
    `;

    document.body.appendChild(panel);

    // Dark mode toggle handler
    const darkModeToggle = panel.querySelector('#dark-mode-toggle');
    darkModeToggle.addEventListener('change', (e) => {
      this.setDarkMode(e.target.checked);
    });

    // Close panel when clicking outside
    setTimeout(() => {
      document.addEventListener('click', function closePanel(e) {
        if (!panel.contains(e.target)) {
          panel.remove();
          document.removeEventListener('click', closePanel);
        }
      });
    }, 100);
  }

  setDarkMode(enabled) {
    this.darkMode = enabled;
    localStorage.setItem('darkMode', enabled);

    if (enabled) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }

    console.log(`🌓 Dark mode ${enabled ? 'enabled' : 'disabled'}`);
  }
}

// Initialize settings
const settings = new Settings();
export { settings };
