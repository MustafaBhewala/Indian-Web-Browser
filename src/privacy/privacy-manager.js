/**
 * Privacy Manager - Core privacy protection features for Bharat Browser
 * Provides comprehensive privacy protection similar to DuckDuckGo
 */

const { session } = require('electron');
const fs = require('fs').promises;
const path = require('path');

class PrivacyManager {
  constructor() {
    this.trackingDomains = new Set();
    this.adBlockRules = new Set();
    this.privacySettings = {
      blockTrackers: true,
      blockAds: true,
      enforceHttps: true,
      blockThirdPartyCookies: true,
      blockFingerprinting: true,
      blockSocialMedia: true
    };
    
    this.loadBlocklists();
  }

  async loadBlocklists() {
    try {
      // Load common tracking domains
      const trackingList = [
        'google-analytics.com',
        'googletagmanager.com',
        'facebook.com/tr',
        'connect.facebook.net',
        'twitter.com/i/adsct',
        'linkedin.com/px',
        'amazon-adsystem.com',
        'doubleclick.net',
        'googlesyndication.com',
        'adsystem.amazon.com'
      ];
      
      trackingList.forEach(domain => this.trackingDomains.add(domain));
      
      // Load ad blocking rules (basic set)
      const adBlockRules = [
        '*://*.ads.*/*',
        '*://*.doubleclick.*/*',
        '*://*.googlesyndication.com/*',
        '*://*.amazon-adsystem.com/*',
        '*://pagead2.googlesyndication.com/*',
        '*://tpc.googlesyndication.com/*'
      ];
      
      adBlockRules.forEach(rule => this.adBlockRules.add(rule));
      
      console.log('Privacy blocklists loaded successfully');
    } catch (error) {
      console.error('Failed to load privacy blocklists:', error);
    }
  }

  setupPrivacyProtection(webSession) {
    // Block tracking requests
    webSession.webRequest.onBeforeRequest((details, callback) => {
      const url = new URL(details.url);
      const shouldBlock = this.shouldBlockRequest(url);
      
      callback({ cancel: shouldBlock });
      
      if (shouldBlock) {
        console.log(`Blocked: ${details.url}`);
      }
    });

    // Modify headers for privacy
    webSession.webRequest.onBeforeSendHeaders((details, callback) => {
      const headers = { ...details.requestHeaders };
      
      // Remove tracking headers
      delete headers['X-Client-Data'];
      delete headers['X-Chrome-UMA-Enabled'];
      delete headers['X-Chrome-Variations'];
      
      // Add privacy-focused headers
      headers['DNT'] = '1'; // Do Not Track
      headers['Sec-GPC'] = '1'; // Global Privacy Control
      
      callback({ requestHeaders: headers });
    });

    // Set privacy-focused permissions
    webSession.setPermissionRequestHandler((webContents, permission, callback) => {
      const privacyRestrictedPermissions = [
        'geolocation',
        'microphone',
        'camera',
        'notifications',
        'midi',
        'background-sync'
      ];
      
      if (privacyRestrictedPermissions.includes(permission)) {
        // Show user prompt for sensitive permissions
        callback(false); // Default to deny for privacy
      } else {
        callback(true);
      }
    });

    // Configure cookie policy
    webSession.cookies.on('changed', (event, cookie, cause, removed) => {
      if (this.privacySettings.blockThirdPartyCookies && this.isThirdPartyCookie(cookie)) {
        webSession.cookies.remove(cookie.url, cookie.name);
      }
    });

    // Set up HTTPS enforcement
    if (this.privacySettings.enforceHttps) {
      this.setupHttpsEnforcement(webSession);
    }

    console.log('Privacy protection enabled');
  }

  shouldBlockRequest(url) {
    const hostname = url.hostname.toLowerCase();
    
    // Check against tracking domains
    if (this.privacySettings.blockTrackers) {
      for (const trackingDomain of this.trackingDomains) {
        if (hostname.includes(trackingDomain)) {
          return true;
        }
      }
    }
    
    // Check against ad blocking rules
    if (this.privacySettings.blockAds) {
      const fullUrl = url.href;
      for (const rule of this.adBlockRules) {
        if (this.matchesRule(fullUrl, rule)) {
          return true;
        }
      }
    }
    
    // Block known fingerprinting scripts
    if (this.privacySettings.blockFingerprinting) {
      const fingerprintingPatterns = [
        'fingerprint',
        'canvas-fingerprint',
        'webgl-fingerprint',
        'audio-fingerprint'
      ];
      
      for (const pattern of fingerprintingPatterns) {
        if (url.pathname.includes(pattern)) {
          return true;
        }
      }
    }
    
    return false;
  }

  matchesRule(url, rule) {
    // Simple pattern matching for ad blocking rules
    const pattern = rule.replace(/\*/g, '.*').replace(/\./g, '\\.');
    const regex = new RegExp(pattern, 'i');
    return regex.test(url);
  }

  isThirdPartyCookie(cookie) {
    // Simple heuristic to detect third-party cookies
    const cookieDomain = cookie.domain.replace(/^\./, '');
    
    // In main process, we don't have access to window.location
    // We'll need to get the current URL from the webview or pass it as parameter
    // For now, we'll use a basic heuristic based on cookie domain
    
    // Block cookies from known tracking domains
    const trackingDomains = [
      'google-analytics.com', 'googletagmanager.com', 'facebook.com', 
      'doubleclick.net', 'adsystem.amazon.com', 'googlesyndication.com'
    ];
    
    return trackingDomains.some(domain => cookieDomain.includes(domain));
  }

  setupHttpsEnforcement(webSession) {
    webSession.webRequest.onBeforeRequest((details, callback) => {
      if (details.url.startsWith('http://') && !details.url.startsWith('http://localhost')) {
        const httpsUrl = details.url.replace('http://', 'https://');
        callback({ redirectURL: httpsUrl });
      } else {
        callback({});
      }
    });
  }

  getPrivacyStats() {
    return {
      trackersBlocked: this.trackersBlocked || 0,
      adsBlocked: this.adsBlocked || 0,
      httpsUpgrades: this.httpsUpgrades || 0,
      cookiesBlocked: this.cookiesBlocked || 0
    };
  }

  updatePrivacySettings(newSettings) {
    this.privacySettings = { ...this.privacySettings, ...newSettings };
    console.log('Privacy settings updated:', this.privacySettings);
  }

  async clearPrivacyData() {
    try {
      const webSession = session.defaultSession;
      
      await webSession.clearStorageData({
        storages: [
          'cookies',
          'filesystem',
          'indexdb',
          'localstorage',
          'shadercache',
          'websql',
          'serviceworkers',
          'cachestorage'
        ]
      });
      
      await webSession.clearCache();
      
      console.log('Privacy data cleared successfully');
      return true;
    } catch (error) {
      console.error('Failed to clear privacy data:', error);
      return false;
    }
  }
}

// Initialize privacy manager
const privacyManager = new PrivacyManager();

// Export functions for main process
async function setupPrivacyProtection(webSession) {
  privacyManager.setupPrivacyProtection(webSession);
}

function getPrivacyStats() {
  return privacyManager.getPrivacyStats();
}

function updatePrivacySettings(settings) {
  privacyManager.updatePrivacySettings(settings);
}

async function clearPrivacyData() {
  return await privacyManager.clearPrivacyData();
}

module.exports = {
  setupPrivacyProtection,
  getPrivacyStats,
  updatePrivacySettings,
  clearPrivacyData,
  PrivacyManager
};