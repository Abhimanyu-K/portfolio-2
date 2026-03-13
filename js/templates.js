// Window HTML templates for different app types

import { PortfolioBrowser } from './browser.js';

export const windowTemplates = {

  // Resume Viewer Window
  'resume-viewer': {
    title: 'Resume.html - Adobe Acrobat Reader',
    icon: '📄',
    width: 900,
    height: 700,
    content: `
      <div class="resume-viewer">
        <!-- Toolbar -->
        <div class="resume-toolbar">
          <!-- Download Button -->
          <button class="btn-download" id="btn-download-resume">
            <span>📥</span> Download
          </button>

          <!-- Print Button -->
          <button class="btn-print" id="btn-print-resume">
            <span>🖨️</span> Print
          </button>

          <!-- Divider -->
          <div style="width: 1px; height: 24px; background: #5f6368; margin: 0 8px;"></div>

          <!-- Zoom Controls -->
          <div class="zoom-controls">
            <button class="btn-zoom" id="btn-zoom-out" title="Zoom Out">
              <span>−</span>
            </button>
            <div class="zoom-display" id="zoom-display">100%</div>
            <button class="btn-zoom" id="btn-zoom-in" title="Zoom In">
              <span>+</span>
            </button>
            <button class="btn-zoom" id="btn-zoom-fit" title="Reset Zoom">
              <span>⊡</span>
            </button>
          </div>
        </div>

        <!-- Content Area -->
        <div class="resume-content" id="resume-content-area">
          <!-- Loading State -->
          <div class="resume-loading" id="resume-loading">
            <div class="spinner"></div>
            <div>Loading resume...</div>
          </div>

          <!-- Resume iframe (hidden initially) -->
          <iframe
            id="resume-iframe"
            src="assets/resume.html"
            width="100%"
            height="100%"
            style="display: none;"
          ></iframe>

          <!-- Error State (hidden initially) -->
          <div class="resume-error" id="resume-error" style="display: none;">
            <div class="error-icon">⚠️</div>
            <div class="error-message">
              Failed to load resume. The file may not be available.
            </div>
            <button class="btn-download" id="btn-download-fallback">
              Try Download Instead
            </button>
          </div>
        </div>
      </div>
    `,
    onOpen: (windowElement) => {
      initResumeViewer(windowElement);
    }
  },

  // Portfolio Browser Window
  'portfolio-browser': {
    title: 'Portfolio - Microsoft Edge',
    icon: '🌐',
    width: 1200,
    height: 800,
    content: `
      <div class="browser">
        <!-- Tabs -->
        <div class="browser-tabs" id="browser-tabs">
          <!-- Tabs will be added dynamically -->
          <button class="new-tab-btn">+</button>
        </div>

        <!-- Toolbar -->
        <div class="browser-toolbar">
          <!-- Navigation -->
          <div class="browser-nav">
            <button class="nav-btn" id="btn-back" title="Back">←</button>
            <button class="nav-btn" id="btn-forward" title="Forward">→</button>
            <button class="nav-btn" id="btn-refresh" title="Refresh">⟳</button>
            <button class="nav-btn" id="btn-home" title="Home">🏠</button>
          </div>

          <!-- Address Bar -->
          <div class="address-bar">
            <input type="text" value="portfolio://home" readonly>
          </div>
        </div>

        <!-- Content Area -->
        <div class="browser-content">
          <!-- Tab panels will be added dynamically -->
        </div>
      </div>
    `,
    onOpen: (windowElement) => {
      // Initialize browser
      const browser = new PortfolioBrowser(windowElement);

      // Store browser instance on window element for external access
      windowElement.browserInstance = browser;

      console.log('🌐 Portfolio browser ready');
    }
  }

};

/**
 * Initialize Resume Viewer functionality
 */
function initResumeViewer(windowElement) {
  // Get elements
  const iframe = windowElement.querySelector('#resume-iframe');
  const loadingEl = windowElement.querySelector('#resume-loading');
  const errorEl = windowElement.querySelector('#resume-error');

  // Zoom state
  let currentZoom = 100;

  // Check if resume loaded successfully
  iframe.addEventListener('load', () => {
    // Hide loading, show iframe
    loadingEl.style.display = 'none';
    iframe.style.display = 'block';
    console.log('✅ Resume loaded');
  });

  // Handle resume load errors
  iframe.addEventListener('error', () => {
    loadingEl.style.display = 'none';
    errorEl.style.display = 'flex';
    console.error('❌ Failed to load resume');
  });

  // Download button
  const downloadBtn = windowElement.querySelector('#btn-download-resume');
  const downloadFallback = windowElement.querySelector('#btn-download-fallback');

  const handleDownload = () => {
    // Create a temporary link to download the resume
    const link = document.createElement('a');
    link.href = 'assets/resume.html';
    link.download = 'Resume.html';
    link.click();
    console.log('📥 Downloading resume');
  };

  downloadBtn.addEventListener('click', handleDownload);
  if (downloadFallback) {
    downloadFallback.addEventListener('click', handleDownload);
  }

  // Print button
  const printBtn = windowElement.querySelector('#btn-print-resume');
  printBtn.addEventListener('click', () => {
    // Print the iframe content
    try {
      iframe.contentWindow.print();
      console.log('🖨️ Printing resume');
    } catch (error) {
      console.error('Print failed:', error);
      alert('Print feature not available. Please download the resume to print.');
    }
  });

  // Zoom controls
  const zoomInBtn = windowElement.querySelector('#btn-zoom-in');
  const zoomOutBtn = windowElement.querySelector('#btn-zoom-out');
  const zoomFitBtn = windowElement.querySelector('#btn-zoom-fit');
  const zoomDisplay = windowElement.querySelector('#zoom-display');

  const updateZoom = (newZoom) => {
    currentZoom = Math.max(50, Math.min(200, newZoom)); // Clamp between 50-200%
    zoomDisplay.textContent = `${currentZoom}%`;

    // Apply zoom to iframe
    iframe.style.transform = `scale(${currentZoom / 100})`;
    iframe.style.transformOrigin = 'top center';

    // Adjust width to compensate for scale
    if (currentZoom !== 100) {
      iframe.style.width = `${(100 / currentZoom) * 100}%`;
    } else {
      iframe.style.width = '100%';
    }
  };

  zoomInBtn.addEventListener('click', () => {
    updateZoom(currentZoom + 10);
  });

  zoomOutBtn.addEventListener('click', () => {
    updateZoom(currentZoom - 10);
  });

  zoomFitBtn.addEventListener('click', () => {
    updateZoom(100); // Reset to 100%
  });

  // Keyboard shortcuts
  windowElement.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + P = Print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
      e.preventDefault();
      printBtn.click();
    }

    // Ctrl/Cmd + Plus = Zoom In
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) {
      e.preventDefault();
      zoomInBtn.click();
    }

    // Ctrl/Cmd + Minus = Zoom Out
    if ((e.ctrlKey || e.metaKey) && e.key === '-') {
      e.preventDefault();
      zoomOutBtn.click();
    }

    // Ctrl/Cmd + 0 = Reset Zoom
    if ((e.ctrlKey || e.metaKey) && e.key === '0') {
      e.preventDefault();
      zoomFitBtn.click();
    }
  });

  console.log('📄 Resume viewer initialized');
}
