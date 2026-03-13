// Portfolio Browser - Full browser simulation

export class PortfolioBrowser {
  constructor(windowElement) {
    this.window = windowElement;
    this.tabs = new Map(); // tabId → tab data
    this.activeTabId = null;
    this.tabCounter = 1;

    // Get DOM elements
    this.tabsContainer = windowElement.querySelector('#browser-tabs');
    this.contentContainer = windowElement.querySelector('.browser-content');
    this.addressBar = windowElement.querySelector('.address-bar input');
    this.backBtn = windowElement.querySelector('#btn-back');
    this.forwardBtn = windowElement.querySelector('#btn-forward');
    this.refreshBtn = windowElement.querySelector('#btn-refresh');
    this.homeBtn = windowElement.querySelector('#btn-home');

    // Initialize
    this.init();
  }

  init() {
    // Create initial tab with homepage
    this.createTab('portfolio-content/index.html', 'Home');

    // Attach navigation button handlers
    this.backBtn.addEventListener('click', () => this.goBack());
    this.forwardBtn.addEventListener('click', () => this.goForward());
    this.refreshBtn.addEventListener('click', () => this.refresh());
    this.homeBtn.addEventListener('click', () => this.goHome());

    // New tab button
    const newTabBtn = this.tabsContainer.querySelector('.new-tab-btn');
    newTabBtn.addEventListener('click', () => {
      this.createTab('portfolio-content/index.html', 'New Tab');
    });

    // Update navigation buttons state
    this.updateNavButtons();

    console.log('🌐 Browser initialized');
  }

  /**
   * Create a new tab
   */
  createTab(url, title = 'New Tab') {
    const tabId = `tab-${this.tabCounter++}`;

    // Create tab element
    const tabEl = document.createElement('div');
    tabEl.className = 'tab';
    tabEl.dataset.tabId = tabId;

    tabEl.innerHTML = `
      <span class="tab-favicon">🌐</span>
      <span class="tab-title">${title}</span>
      <button class="tab-close">×</button>
    `;

    // Insert before new tab button
    const newTabBtn = this.tabsContainer.querySelector('.new-tab-btn');
    this.tabsContainer.insertBefore(tabEl, newTabBtn);

    // Create content panel with iframe
    const panelEl = document.createElement('div');
    panelEl.className = 'tab-panel';
    panelEl.dataset.tabId = tabId;

    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.dataset.currentUrl = url;

    panelEl.appendChild(iframe);
    this.contentContainer.appendChild(panelEl);

    // Store tab data
    this.tabs.set(tabId, {
      element: tabEl,
      panel: panelEl,
      iframe: iframe,
      url: url,
      title: title,
      history: [url],
      historyIndex: 0
    });

    // Tab click handler - switch to this tab
    tabEl.addEventListener('click', (e) => {
      if (!e.target.classList.contains('tab-close')) {
        this.switchTab(tabId);
      }
    });

    // Close button handler
    const closeBtn = tabEl.querySelector('.tab-close');
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeTab(tabId);
    });

    // Listen for iframe load to update title and intercept links
    iframe.addEventListener('load', () => {
      this.updateTabTitle(tabId);
      this.interceptLinks(tabId);
    });

    // Switch to new tab
    this.switchTab(tabId);

    return tabId;
  }

  /**
   * Intercept link clicks inside iframe to navigate within browser
   */
  interceptLinks(tabId) {
    const tabData = this.tabs.get(tabId);
    if (!tabData) return;

    try {
      const iframeDoc = tabData.iframe.contentDocument;
      if (!iframeDoc) return;

      // Find all links in the iframe
      const links = iframeDoc.querySelectorAll('a[href]');

      links.forEach(link => {
        const href = link.getAttribute('href');

        // Only intercept internal links (not external or mailto/tel)
        if (href && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          link.addEventListener('click', (e) => {
            e.preventDefault();

            // Check if link should open in new tab (target="_blank" or Ctrl/Cmd+Click)
            if (link.target === '_blank' || e.ctrlKey || e.metaKey) {
              this.createTab(`portfolio-content/${href}`, link.textContent);
            } else {
              // Navigate in current tab
              this.navigate(`portfolio-content/${href}`);
            }
          });
        }
      });

      console.log(`🔗 Intercepted ${links.length} links in tab ${tabId}`);
    } catch (error) {
      // Cross-origin or security error - ignore
      console.log('Could not intercept links (cross-origin)');
    }
  }

  /**
   * Switch to a different tab
   */
  switchTab(tabId) {
    // Deactivate all tabs
    this.tabs.forEach((data, id) => {
      data.element.classList.remove('active');
      data.panel.classList.remove('active');
    });

    // Activate selected tab
    const tabData = this.tabs.get(tabId);
    if (tabData) {
      tabData.element.classList.add('active');
      tabData.panel.classList.add('active');
      this.activeTabId = tabId;

      // Update address bar
      this.updateAddressBar(tabData.url);

      // Update navigation buttons
      this.updateNavButtons();
    }
  }

  /**
   * Close a tab
   */
  closeTab(tabId) {
    const tabData = this.tabs.get(tabId);
    if (!tabData) return;

    // Don't close if it's the only tab
    if (this.tabs.size === 1) {
      console.log('Cannot close the last tab');
      return;
    }

    // Remove elements
    tabData.element.remove();
    tabData.panel.remove();

    // Remove from map
    this.tabs.delete(tabId);

    // If this was the active tab, switch to another
    if (this.activeTabId === tabId) {
      const remainingTabs = Array.from(this.tabs.keys());
      this.switchTab(remainingTabs[0]);
    }
  }

  /**
   * Navigate to URL in current tab
   */
  navigate(url) {
    const tabData = this.tabs.get(this.activeTabId);
    if (!tabData) return;

    // Add to tab's history
    tabData.historyIndex++;
    tabData.history = tabData.history.slice(0, tabData.historyIndex);
    tabData.history.push(url);

    // Load URL
    tabData.iframe.src = url;
    tabData.url = url;

    // Update address bar
    this.updateAddressBar(url);

    // Update nav buttons
    this.updateNavButtons();

    console.log(`📍 Navigated to: ${url}`);
  }

  /**
   * Go back in history
   */
  goBack() {
    const tabData = this.tabs.get(this.activeTabId);
    if (!tabData || tabData.historyIndex <= 0) return;

    tabData.historyIndex--;
    const url = tabData.history[tabData.historyIndex];

    tabData.iframe.src = url;
    tabData.url = url;

    this.updateAddressBar(url);
    this.updateNavButtons();
  }

  /**
   * Go forward in history
   */
  goForward() {
    const tabData = this.tabs.get(this.activeTabId);
    if (!tabData || tabData.historyIndex >= tabData.history.length - 1) return;

    tabData.historyIndex++;
    const url = tabData.history[tabData.historyIndex];

    tabData.iframe.src = url;
    tabData.url = url;

    this.updateAddressBar(url);
    this.updateNavButtons();
  }

  /**
   * Refresh current page
   */
  refresh() {
    const tabData = this.tabs.get(this.activeTabId);
    if (!tabData) return;

    tabData.iframe.src = tabData.iframe.src; // Reload iframe
  }

  /**
   * Go to home page
   */
  goHome() {
    this.navigate('portfolio-content/index.html');
  }

  /**
   * Update address bar display
   */
  updateAddressBar(url) {
    // Convert file path to readable URL
    const readableUrl = url
      .replace('portfolio-content/', 'portfolio://')
      .replace('.html', '');

    this.addressBar.value = readableUrl;
  }

  /**
   * Update tab title from iframe content
   */
  updateTabTitle(tabId) {
    const tabData = this.tabs.get(tabId);
    if (!tabData) return;

    try {
      // Try to get title from iframe document
      const iframeDoc = tabData.iframe.contentDocument;
      if (iframeDoc && iframeDoc.title) {
        tabData.title = iframeDoc.title;
        const titleEl = tabData.element.querySelector('.tab-title');
        titleEl.textContent = iframeDoc.title;

        // Update favicon based on page
        const faviconEl = tabData.element.querySelector('.tab-favicon');
        const pageName = tabData.url.split('/').pop().replace('.html', '');

        const faviconMap = {
          'index': '🏠',
          'projects': '💼',
          'about': '👤',
          'contact': '📧'
        };

        faviconEl.textContent = faviconMap[pageName] || '🌐';
      }
    } catch (error) {
      // Cross-origin or security error - ignore
      console.log('Could not access iframe title');
    }
  }

  /**
   * Update navigation button states
   */
  updateNavButtons() {
    const tabData = this.tabs.get(this.activeTabId);
    if (!tabData) return;

    // Back button
    this.backBtn.disabled = tabData.historyIndex <= 0;

    // Forward button
    this.forwardBtn.disabled = tabData.historyIndex >= tabData.history.length - 1;
  }
}
