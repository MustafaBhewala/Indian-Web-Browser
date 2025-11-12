/**
 * Preload script for Bharat Browser
 * Provides secure IPC bridge between renderer and main process
 */

const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Navigation
  navigateToUrl: (url) => ipcRenderer.invoke('navigate-to-url', url),
  
  // Privacy
  getPrivacyStats: () => ipcRenderer.invoke('get-privacy-settings'),
  clearBrowsingData: () => ipcRenderer.invoke('clear-browsing-data'),
  
  // Language
  changeLanguage: (language) => ipcRenderer.invoke('change-language', language),
  
  // Translation (Privacy-focused)
  translateText: (text, targetLanguage, sourceLanguage) => ipcRenderer.invoke('translate-text', text, targetLanguage, sourceLanguage),
  getTranslations: (language) => ipcRenderer.invoke('get-translations', language),
  
  // System
  platform: process.platform,
  
  // Window controls
  minimize: () => ipcRenderer.invoke('window-minimize'),
  maximize: () => ipcRenderer.invoke('window-maximize'),
  close: () => ipcRenderer.invoke('window-close'),
  
  // Notifications
  showNotification: (title, body) => ipcRenderer.invoke('show-notification', { title, body }),
  
  // File operations (for bookmarks, downloads, etc.)
  saveFile: (filename, data) => ipcRenderer.invoke('save-file', { filename, data }),
  loadFile: (filename) => ipcRenderer.invoke('load-file', filename),
  
  // Privacy dashboard data
  onPrivacyUpdate: (callback) => {
    ipcRenderer.on('privacy-stats-updated', callback);
    // Return a cleanup function
    return () => ipcRenderer.removeListener('privacy-stats-updated', callback);
  },
  
  // Language change notifications
  onLanguageChange: (callback) => {
    ipcRenderer.on('language-changed', callback);
    return () => ipcRenderer.removeListener('language-changed', callback);
  }
});

// Browser-specific API
contextBridge.exposeInMainWorld('browserAPI', {
  createNewTab: () => ipcRenderer.invoke('create-new-tab'),
  closeTab: (tabId) => ipcRenderer.invoke('close-tab', tabId),
  switchTab: (tabId) => ipcRenderer.invoke('switch-tab', tabId),
  
  // Bookmarks
  addBookmark: (url, title) => ipcRenderer.invoke('add-bookmark', { url, title }),
  removeBookmark: (url) => ipcRenderer.invoke('remove-bookmark', url),
  getBookmarks: () => ipcRenderer.invoke('get-bookmarks'),
  
  // History
  getHistory: (limit) => ipcRenderer.invoke('get-history', limit),
  clearHistory: () => ipcRenderer.invoke('clear-history'),
  
  // Downloads
  downloadFile: (url, filename) => ipcRenderer.invoke('download-file', { url, filename }),
  getDownloads: () => ipcRenderer.invoke('get-downloads'),
  
  // Settings
  getSetting: (key) => ipcRenderer.invoke('get-setting', key),
  setSetting: (key, value) => ipcRenderer.invoke('set-setting', { key, value }),
  
  // Privacy controls
  setPrivacySetting: (setting, value) => ipcRenderer.invoke('set-privacy-setting', { setting, value }),
  getPrivacySettings: () => ipcRenderer.invoke('get-privacy-settings'),
  
  // Certificate information
  getCertificateInfo: (url) => ipcRenderer.invoke('get-certificate-info', url),
  
  // Page actions
  zoomIn: () => ipcRenderer.invoke('zoom-in'),
  zoomOut: () => ipcRenderer.invoke('zoom-out'),
  resetZoom: () => ipcRenderer.invoke('reset-zoom'),
  
  // Developer tools
  toggleDevTools: () => ipcRenderer.invoke('toggle-dev-tools'),
  
  // Search
  findInPage: (text) => ipcRenderer.invoke('find-in-page', text),
  stopFindInPage: () => ipcRenderer.invoke('stop-find-in-page'),
  
  // Printing
  print: () => ipcRenderer.invoke('print-page'),
  
  // Screenshot
  captureScreenshot: () => ipcRenderer.invoke('capture-screenshot')
});

// Security utilities
contextBridge.exposeInMainWorld('securityAPI', {
  // URL validation
  isValidUrl: (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
  
  // Sanitize HTML content
  sanitizeHtml: (html) => {
    // Basic HTML sanitization (in a real app, use DOMPurify or similar)
    return html
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '');
  },
  
  // Check if URL is secure
  isSecureUrl: (url) => {
    try {
      const urlObj = new URL(url);
      return urlObj.protocol === 'https:' || urlObj.hostname === 'localhost';
    } catch {
      return false;
    }
  }
});

// Theme and appearance
contextBridge.exposeInMainWorld('themeAPI', {
  setTheme: (theme) => ipcRenderer.invoke('set-theme', theme),
  getTheme: () => ipcRenderer.invoke('get-theme'),
  onThemeChange: (callback) => {
    ipcRenderer.on('theme-changed', callback);
    return () => ipcRenderer.removeListener('theme-changed', callback);
  },
  
  // System theme detection
  getSystemTheme: () => ipcRenderer.invoke('get-system-theme'),
  
  // Font settings
  setFontSize: (size) => ipcRenderer.invoke('set-font-size', size),
  getFontSize: () => ipcRenderer.invoke('get-font-size')
});

// Localization API
contextBridge.exposeInMainWorld('i18nAPI', {
  translate: (key, params) => ipcRenderer.invoke('translate', { key, params }),
  getCurrentLanguage: () => ipcRenderer.invoke('get-current-language'),
  getSupportedLanguages: () => ipcRenderer.invoke('get-supported-languages'),
  setLanguage: (language) => ipcRenderer.invoke('set-language', language),
  
  // Date and number formatting
  formatDate: (date, options) => ipcRenderer.invoke('format-date', { date, options }),
  formatNumber: (number, options) => ipcRenderer.invoke('format-number', { number, options })
});

// Performance monitoring
contextBridge.exposeInMainWorld('performanceAPI', {
  getMemoryUsage: () => ipcRenderer.invoke('get-memory-usage'),
  getCpuUsage: () => ipcRenderer.invoke('get-cpu-usage'),
  getNetworkStats: () => ipcRenderer.invoke('get-network-stats')
});

// Accessibility
contextBridge.exposeInMainWorld('accessibilityAPI', {
  announceToScreenReader: (message) => ipcRenderer.invoke('announce-to-screen-reader', message),
  setHighContrast: (enabled) => ipcRenderer.invoke('set-high-contrast', enabled),
  setLargeText: (enabled) => ipcRenderer.invoke('set-large-text', enabled)
});

// Console logging for debugging (only in development)
if (process.env.NODE_ENV === 'development') {
  contextBridge.exposeInMainWorld('debugAPI', {
    log: (...args) => console.log('[RENDERER]', ...args),
    warn: (...args) => console.warn('[RENDERER]', ...args),
    error: (...args) => console.error('[RENDERER]', ...args)
  });
}

// Prevent navigation to external sites through drag & drop or other means
window.addEventListener('DOMContentLoaded', () => {
  // Disable drag and drop of files/links
  document.addEventListener('dragover', (e) => e.preventDefault());
  document.addEventListener('drop', (e) => e.preventDefault());
  
  // Prevent accidental navigation
  window.addEventListener('beforeunload', (e) => {
    // Only prevent if there's actual content being lost
    const webview = document.querySelector('#web-content');
    if (webview && !webview.classList.contains('hidden')) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
});

// Security headers and CSP enforcement
window.addEventListener('DOMContentLoaded', () => {
  // Add security meta tags if not present
  if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
    const cspMeta = document.createElement('meta');
    cspMeta.setAttribute('http-equiv', 'Content-Security-Policy');
    cspMeta.setAttribute('content', 
      "default-src 'self' 'unsafe-inline' https:; " +
      "script-src 'self' 'unsafe-inline'; " +
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
      "font-src 'self' https://fonts.gstatic.com; " +
      "img-src 'self' data: https:; " +
      "connect-src 'self' https:;"
    );
    document.head.appendChild(cspMeta);
  }
});

console.log('Bharat Browser preload script loaded successfully');