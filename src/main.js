const { app, BrowserWindow, Menu, ipcMain, session } = require('electron');
const path = require('path');
const { setupPrivacyProtection } = require('./privacy/privacy-manager');
const { initializeLocalization } = require('./components/i18n');
const PrivacyTranslationEngine = require('./translation/translation-engine');

class BharatBrowser {
  constructor() {
    this.mainWindow = null;
    this.isReady = false;
    this.translationEngine = new PrivacyTranslationEngine();
    this.setupEventHandlers();
  }

  setupEventHandlers() {
    app.whenReady().then(() => {
      this.initializeApp();
    });

    app.on('window-all-closed', () => {
      if (process.platform !== 'darwin') {
        app.quit();
      }
    });

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        this.createMainWindow();
      }
    });
  }

  async initializeApp() {
    try {
      // Initialize privacy protection
      await setupPrivacyProtection(session.defaultSession);
      
      // Initialize localization
      await initializeLocalization();
      
      // Create main window
      this.createMainWindow();
      
      // Setup application menu
      this.setupMenu();
      
      this.isReady = true;
      console.log('Bharat Browser initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Bharat Browser:', error);
    }
  }

  createMainWindow() {
    this.mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      minWidth: 800,
      minHeight: 600,
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
        enableRemoteModule: false,
        webviewTag: true,
        preload: path.join(__dirname, 'browser/preload.js'),
        // Privacy-focused security settings
        webSecurity: true,
        allowRunningInsecureContent: false,
        experimentalFeatures: false
      },
      icon: path.join(__dirname, '../resources/icons/icon.png'),
      titleBarStyle: 'default',
      show: false // Don't show until ready
    });

    // Load the main browser interface
    this.mainWindow.loadFile(path.join(__dirname, 'browser/ui/index.html'));

    // Show window when ready
    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow.show();
      
      // Focus on the address bar initially
      this.mainWindow.webContents.executeJavaScript(`
        document.getElementById('address-bar').focus();
      `);
    });

    // Handle webview permissions
    this.mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      console.log('Window open attempt:', url);
      return { action: 'deny' }; // Block popups by default
    });

    // Handle webview navigation
    this.mainWindow.webContents.on('will-navigate', (event, navigationUrl) => {
      const parsedUrl = new URL(navigationUrl);
      if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'file:') {
        console.log('Blocked navigation to:', navigationUrl);
        event.preventDefault();
      }
    });

    // Handle webview permission requests
    this.mainWindow.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
      console.log('Permission requested:', permission);
      // Allow basic permissions needed for browsing
      if (['clipboard-read', 'clipboard-write', 'notifications'].includes(permission)) {
        callback(true);
      } else {
        callback(false);
      }
    });

    // Handle webview navigation - CRITICAL for webview functionality
    this.mainWindow.webContents.on('did-attach-webview', (event, webContents) => {
      console.log('Webview attached');
      
      // Allow webview navigation to external sites
      webContents.setWindowOpenHandler(({ url }) => {
        console.log('Webview window open:', url);
        return { action: 'deny' }; // Block popups but allow navigation
      });
      
      // Handle webview navigation attempts
      webContents.on('will-navigate', (event, navigationUrl) => {
        console.log('Webview will navigate to:', navigationUrl);
        // Allow navigation for http/https URLs
        const urlObj = new URL(navigationUrl);
        if (urlObj.protocol === 'http:' || urlObj.protocol === 'https:') {
          console.log('Allowing navigation to:', navigationUrl);
          return; // Allow navigation
        } else {
          console.log('Blocking navigation to:', navigationUrl);
          event.preventDefault(); // Block non-http/https navigation
        }
      });
    });

    // Handle window closed
    this.mainWindow.on('closed', () => {
      this.mainWindow = null;
    });

    // Setup IPC handlers for browser functionality
    this.setupIpcHandlers();
  }

  setupIpcHandlers() {
    // Handle navigation requests
    ipcMain.handle('navigate-to-url', async (event, url) => {
      try {
        // Validate and sanitize URL
        const validUrl = this.validateUrl(url);
        return { success: true, url: validUrl };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Handle privacy settings
    ipcMain.handle('get-privacy-settings', async () => {
      return {
        trackingProtection: true,
        adBlocker: true,
        httpsOnly: true,
        cookieBlocking: true
      };
    });

    // Handle language change
    ipcMain.handle('change-language', async (event, language) => {
      try {
        // Update app language
        await this.changeLanguage(language);
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Handle translation requests
    ipcMain.handle('translate-text', async (event, text, targetLanguage, sourceLanguage = 'auto') => {
      try {
        const translation = await this.translationEngine.translateText(text, targetLanguage, sourceLanguage);
        return { success: true, translation };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Handle get translations
    ipcMain.handle('get-translations', async (event, language) => {
      try {
        const translations = this.translationEngine.getTranslations(language);
        return { success: true, translations };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Handle browsing data clearing
    ipcMain.handle('clear-browsing-data', async () => {
      try {
        await this.clearBrowsingData();
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Handle new tab creation
    ipcMain.handle('create-new-tab', async () => {
      // For now, just focus address bar
      this.mainWindow.webContents.executeJavaScript(`
        document.getElementById('address-bar').value = '';
        document.getElementById('address-bar').focus();
        document.getElementById('web-content').classList.add('hidden');
        document.getElementById('start-page').classList.remove('hidden');
      `);
      return { success: true };
    });

    // Handle notifications
    ipcMain.handle('show-notification', async (event, message, type = 'info') => {
      this.mainWindow.webContents.executeJavaScript(`
        window.ui?.showNotification('${message}');
      `);
      return { success: true };
    });
  }

  validateUrl(url) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      if (url.includes('.') && !url.includes(' ')) {
        return `https://${url}`;
      } else {
        // Use DuckDuckGo as default search engine for privacy
        return `https://duckduckgo.com/?q=${encodeURIComponent(url)}`;
      }
    }
    return url;
  }

  setupMenu() {
    const template = [
      {
        label: 'File',
        submenu: [
          {
            label: 'New Tab',
            accelerator: 'CmdOrCtrl+T',
            click: () => this.createNewTab()
          },
          {
            label: 'New Private Window',
            accelerator: 'CmdOrCtrl+Shift+N',
            click: () => this.createPrivateWindow()
          },
          { type: 'separator' },
          {
            label: 'Quit',
            accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Ctrl+Q',
            click: () => app.quit()
          }
        ]
      },
      {
        label: 'Privacy',
        submenu: [
          {
            label: 'Privacy Dashboard',
            click: () => this.openPrivacyDashboard()
          },
          {
            label: 'Clear Browsing Data',
            accelerator: 'CmdOrCtrl+Shift+Delete',
            click: () => this.clearBrowsingData()
          }
        ]
      },
      {
        label: 'Language',
        submenu: [
          {
            label: 'English',
            click: () => this.changeLanguage('en')
          },
          {
            label: 'हिंदी',
            click: () => this.changeLanguage('hi')
          },
          {
            label: 'मराठी',
            click: () => this.changeLanguage('mr')
          }
        ]
      }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
  }

  createNewTab() {
    // Implement tab creation logic
    this.mainWindow.webContents.executeJavaScript(`
      window.browserAPI.createNewTab();
    `);
  }

  createPrivateWindow() {
    // Create a new private browsing window
    const privateWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        partition: 'private-session',
        nodeIntegration: false,
        contextIsolation: true
      }
    });
    
    privateWindow.loadFile(path.join(__dirname, 'browser/ui/private.html'));
  }

  openPrivacyDashboard() {
    this.mainWindow.webContents.executeJavaScript(`
      window.browserAPI.openPrivacyDashboard();
    `);
  }

  async clearBrowsingData() {
    try {
      await session.defaultSession.clearStorageData({
        storages: ['cookies', 'filesystem', 'indexdb', 'localstorage', 'shadercache', 'websql', 'serviceworkers', 'cachestorage']
      });
      
      this.mainWindow.webContents.executeJavaScript(`
        window.browserAPI.showNotification('Browsing data cleared successfully');
      `);
    } catch (error) {
      console.error('Failed to clear browsing data:', error);
    }
  }

  async changeLanguage(language) {
    // Update app language and reload interface
    await initializeLocalization(language);
    this.mainWindow.webContents.executeJavaScript(`
      window.browserAPI.updateLanguage('${language}');
    `);
  }
}

// Initialize Bharat Browser
const bharatBrowser = new BharatBrowser();

module.exports = { BharatBrowser };