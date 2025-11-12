/**
 * Internationalization module for Bharat Browser
 * Supports English, Hindi, and Marathi languages
 */

const fs = require('fs').promises;
const path = require('path');

class I18nManager {
  constructor() {
    this.currentLanguage = 'en';
    this.translations = {};
    this.supportedLanguages = ['en', 'hi', 'mr'];
    this.fallbackLanguage = 'en';
  }

  async initialize(language = 'en') {
    try {
      // Load all supported languages
      await this.loadAllTranslations();
      
      // Set current language
      if (this.supportedLanguages.includes(language)) {
        this.currentLanguage = language;
      } else {
        console.warn(`Language ${language} not supported, falling back to ${this.fallbackLanguage}`);
        this.currentLanguage = this.fallbackLanguage;
      }
      
      console.log(`I18n initialized with language: ${this.currentLanguage}`);
      return true;
    } catch (error) {
      console.error('Failed to initialize I18n:', error);
      return false;
    }
  }

  async loadAllTranslations() {
    const localesDir = path.join(__dirname, '../../locales');
    
    for (const lang of this.supportedLanguages) {
      try {
        const translationFile = path.join(localesDir, `${lang}.json`);
        const translationData = await fs.readFile(translationFile, 'utf8');
        this.translations[lang] = JSON.parse(translationData);
      } catch (error) {
        console.warn(`Failed to load translations for ${lang}:`, error.message);
        // Create basic translations if file doesn't exist
        this.translations[lang] = this.getDefaultTranslations(lang);
        await this.saveTranslations(lang);
      }
    }
  }

  getDefaultTranslations(language) {
    const translations = {
      en: {
        // Browser UI
        'browser.title': 'Bharat Browser',
        'browser.newTab': 'New Tab',
        'browser.close': 'Close',
        'browser.refresh': 'Refresh',
        'browser.back': 'Back',
        'browser.forward': 'Forward',
        'browser.home': 'Home',
        'browser.settings': 'Settings',
        'browser.bookmarks': 'Bookmarks',
        'browser.history': 'History',
        'browser.downloads': 'Downloads',
        
        // Address bar
        'addressbar.placeholder': 'Search or enter website address',
        'addressbar.search': 'Search',
        
        // Privacy
        'privacy.title': 'Privacy Dashboard',
        'privacy.trackersBlocked': 'Trackers Blocked',
        'privacy.adsBlocked': 'Ads Blocked',
        'privacy.httpsUpgrades': 'HTTPS Upgrades',
        'privacy.cookiesBlocked': 'Cookies Blocked',
        'privacy.clearData': 'Clear Browsing Data',
        'privacy.settings': 'Privacy Settings',
        
        // Settings
        'settings.language': 'Language',
        'settings.privacy': 'Privacy & Security',
        'settings.general': 'General',
        'settings.advanced': 'Advanced',
        
        // Languages
        'language.english': 'English',
        'language.hindi': 'Hindi',
        'language.marathi': 'Marathi',
        
        // Messages
        'message.welcome': 'Welcome to Bharat Browser',
        'message.privateMode': 'Private Browsing Mode',
        'message.dataCleared': 'Browsing data cleared successfully',
        'message.error': 'An error occurred',
        
        // Buttons
        'button.ok': 'OK',
        'button.cancel': 'Cancel',
        'button.save': 'Save',
        'button.delete': 'Delete',
        'button.edit': 'Edit',
        'button.add': 'Add'
      },
      
      hi: {
        // Browser UI
        'browser.title': 'भारत ब्राउज़र',
        'browser.newTab': 'नया टैब',
        'browser.close': 'बंद करें',
        'browser.refresh': 'रीफ्रेश',
        'browser.back': 'पीछे',
        'browser.forward': 'आगे',
        'browser.home': 'होम',
        'browser.settings': 'सेटिंग्स',
        'browser.bookmarks': 'बुकमार्क',
        'browser.history': 'इतिहास',
        'browser.downloads': 'डाउनलोड',
        
        // Address bar
        'addressbar.placeholder': 'खोजें या वेबसाइट पता दर्ज करें',
        'addressbar.search': 'खोजें',
        
        // Privacy
        'privacy.title': 'गोपनीयता डैशबोर्ड',
        'privacy.trackersBlocked': 'ट्रैकर्स ब्लॉक किए गए',
        'privacy.adsBlocked': 'विज्ञापन ब्लॉक किए गए',
        'privacy.httpsUpgrades': 'HTTPS अपग्रेड',
        'privacy.cookiesBlocked': 'कुकीज़ ब्लॉक की गईं',
        'privacy.clearData': 'ब्राउज़िंग डेटा साफ़ करें',
        'privacy.settings': 'गोपनीयता सेटिंग्स',
        
        // Settings
        'settings.language': 'भाषा',
        'settings.privacy': 'गोपनीयता और सुरक्षा',
        'settings.general': 'सामान्य',
        'settings.advanced': 'उन्नत',
        
        // Languages
        'language.english': 'अंग्रेजी',
        'language.hindi': 'हिंदी',
        'language.marathi': 'मराठी',
        
        // Messages
        'message.welcome': 'भारत ब्राउज़र में आपका स्वागत है',
        'message.privateMode': 'प्राइवेट ब्राउज़िंग मोड',
        'message.dataCleared': 'ब्राउज़िंग डेटा सफलतापूर्वक साफ़ किया गया',
        'message.error': 'एक त्रुटि हुई',
        
        // Buttons
        'button.ok': 'ठीक है',
        'button.cancel': 'रद्द करें',
        'button.save': 'सेव करें',
        'button.delete': 'डिलीट करें',
        'button.edit': 'संपादित करें',
        'button.add': 'जोड़ें'
      },
      
      mr: {
        // Browser UI
        'browser.title': 'भारत ब्राउझर',
        'browser.newTab': 'नवीन टॅब',
        'browser.close': 'बंद करा',
        'browser.refresh': 'रिफ्रेश',
        'browser.back': 'मागे',
        'browser.forward': 'पुढे',
        'browser.home': 'होम',
        'browser.settings': 'सेटिंग्ज',
        'browser.bookmarks': 'बुकमार्क',
        'browser.history': 'इतिहास',
        'browser.downloads': 'डाउनलोड्स',
        
        // Address bar
        'addressbar.placeholder': 'शोधा किंवा वेबसाइट पत्ता टाका',
        'addressbar.search': 'शोधा',
        
        // Privacy
        'privacy.title': 'गोपनीयता डॅशबोर्ड',
        'privacy.trackersBlocked': 'ट्रॅकर्स ब्लॉक केले',
        'privacy.adsBlocked': 'जाहिराती ब्लॉक केल्या',
        'privacy.httpsUpgrades': 'HTTPS अपग्रेड',
        'privacy.cookiesBlocked': 'कुकीज ब्लॉक केल्या',
        'privacy.clearData': 'ब्राउझिंग डेटा साफ करा',
        'privacy.settings': 'गोपनीयता सेटिंग्ज',
        
        // Settings
        'settings.language': 'भाषा',
        'settings.privacy': 'गोपनीयता आणि सुरक्षा',
        'settings.general': 'सामान्य',
        'settings.advanced': 'प्रगत',
        
        // Languages
        'language.english': 'इंग्रजी',
        'language.hindi': 'हिंदी',
        'language.marathi': 'मराठी',
        
        // Messages
        'message.welcome': 'भारत ब्राउझरमध्ये आपले स्वागत आहे',
        'message.privateMode': 'खाजगी ब्राउझिंग मोड',
        'message.dataCleared': 'ब्राउझिंग डेटा यशस्वीपणे साफ केला गेला',
        'message.error': 'एक त्रुटी आली',
        
        // Buttons
        'button.ok': 'ठीक आहे',
        'button.cancel': 'रद्द करा',
        'button.save': 'सेव्ह करा',
        'button.delete': 'डिलीट करा',
        'button.edit': 'संपादित करा',
        'button.add': 'जोडा'
      }
    };
    
    return translations[language] || translations.en;
  }

  async saveTranslations(language) {
    try {
      const localesDir = path.join(__dirname, '../../locales');
      const translationFile = path.join(localesDir, `${language}.json`);
      
      // Ensure directory exists
      await fs.mkdir(localesDir, { recursive: true });
      
      // Save translations
      await fs.writeFile(
        translationFile, 
        JSON.stringify(this.translations[language], null, 2), 
        'utf8'
      );
      
      console.log(`Translations saved for ${language}`);
    } catch (error) {
      console.error(`Failed to save translations for ${language}:`, error);
    }
  }

  translate(key, language = null) {
    const lang = language || this.currentLanguage;
    
    if (this.translations[lang] && this.translations[lang][key]) {
      return this.translations[lang][key];
    }
    
    // Fallback to English if key not found in current language
    if (lang !== this.fallbackLanguage && this.translations[this.fallbackLanguage] && this.translations[this.fallbackLanguage][key]) {
      return this.translations[this.fallbackLanguage][key];
    }
    
    // Return key if translation not found
    console.warn(`Translation not found for key: ${key} in language: ${lang}`);
    return key;
  }

  setLanguage(language) {
    if (this.supportedLanguages.includes(language)) {
      this.currentLanguage = language;
      console.log(`Language changed to: ${language}`);
      return true;
    } else {
      console.warn(`Language ${language} not supported`);
      return false;
    }
  }

  getCurrentLanguage() {
    return this.currentLanguage;
  }

  getSupportedLanguages() {
    return [...this.supportedLanguages];
  }

  getLanguageInfo(language) {
    const languageInfo = {
      en: {
        name: 'English',
        nativeName: 'English',
        direction: 'ltr',
        region: 'US'
      },
      hi: {
        name: 'Hindi',
        nativeName: 'हिंदी',
        direction: 'ltr',
        region: 'IN'
      },
      mr: {
        name: 'Marathi',
        nativeName: 'मराठी',
        direction: 'ltr',
        region: 'IN'
      }
    };
    
    return languageInfo[language] || languageInfo.en;
  }

  // Get all translations for current language (useful for frontend)
  getAllTranslations(language = null) {
    const lang = language || this.currentLanguage;
    return this.translations[lang] || this.translations[this.fallbackLanguage];
  }
}

// Create global instance
const i18nManager = new I18nManager();

// Export functions
async function initializeLocalization(language = 'en') {
  return await i18nManager.initialize(language);
}

function translate(key, language = null) {
  return i18nManager.translate(key, language);
}

function setLanguage(language) {
  return i18nManager.setLanguage(language);
}

function getCurrentLanguage() {
  return i18nManager.getCurrentLanguage();
}

function getSupportedLanguages() {
  return i18nManager.getSupportedLanguages();
}

function getLanguageInfo(language) {
  return i18nManager.getLanguageInfo(language);
}

function getAllTranslations(language = null) {
  return i18nManager.getAllTranslations(language);
}

module.exports = {
  initializeLocalization,
  translate,
  setLanguage,
  getCurrentLanguage,
  getSupportedLanguages,
  getLanguageInfo,
  getAllTranslations,
  I18nManager
};