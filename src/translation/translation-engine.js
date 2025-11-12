/**
 * Privacy-focused Translation Engine for Bharat Browser
 * Uses offline dictionaries and open-source translation data
 * No external API calls, no data tracking
 */

class PrivacyTranslationEngine {
  constructor() {
    this.supportedLanguages = [
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
      { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
      { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
      { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
      { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
      { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
      { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
      { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
      { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
      { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
      { code: 'as', name: 'Assamese', nativeName: 'অসমীয়া' }
    ];
    
    this.translationCache = new Map();
    this.fallbackTranslations = new Map();
    this.loadBaseDictionary();
  }

  loadBaseDictionary() {
    // Base translations for common browser UI terms
    // This is a privacy-friendly offline dictionary
    const baseDictionary = {
      // Browser UI
      'browser.title': {
        en: 'Bharat Browser',
        hi: 'भारत ब्राउज़र',
        mr: 'भारत ब्राउझर',
        bn: 'ভারত ব্রাউজার',
        ta: 'பாரத் உலாவி',
        te: 'భారత్ బ్రౌజర్',
        kn: 'ಭಾರತ್ ಬ್ರೌಸರ್',
        ml: 'ഭാരത് ബ്രൗസർ',
        gu: 'ભારત બ્રાઉઝર',
        pa: 'ਭਾਰਤ ਬ੍ਰਾਉਜ਼ਰ',
        or: 'ଭାରତ ବ୍ରାଉଜର',
        as: 'ভাৰত ব্ৰাউজাৰ'
      },
      'addressbar.placeholder': {
        en: 'Search or enter website address',
        hi: 'खोजें या वेबसाइट पता दर्ज करें',
        mr: 'शोधा किंवा वेबसाइट पत्ता टाका',
        bn: 'অনুসন্ধান করুন বা ওয়েবসাইট ঠিকানা প্রবেশ করান',
        ta: 'தேடுங்கள் அல்லது வலைத்தள முகவரியை உள்ளிடுங்கள்',
        te: 'వెతకండి లేదా వెబ్‌సైట్ చిరునామాను నమోదు చేయండి',
        kn: 'ಹುಡುಕಿ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ',
        ml: 'തിരയുക അല്ലെങ്കിൽ വെബ്സൈറ്റ് വിലാസം നൽകുക',
        gu: 'શોધો અથવા વેબસાઇટ સરનામું દાખલ કરો',
        pa: 'ਖੋਜੋ ਜਾਂ ਵੈਬਸਾਈਟ ਪਤਾ ਦਾਖਲ ਕਰੋ',
        or: 'ଖୋଜନ୍ତୁ କିମ୍ବା ୱେବସାଇଟ୍ ଠିକଣା ପ୍ରବେଶ କରନ୍ତୁ',
        as: 'বিচাৰক বা ৱেবছাইটৰ ঠিকনা সুমুৱাওক'
      },
      'privacy.title': {
        en: 'Privacy Dashboard',
        hi: 'गोपनीयता डैशबोर्ड',
        mr: 'गोपनीयता डॅशबोर्ड',
        bn: 'গোপনীয়তা ড্যাশবোর্ড',
        ta: 'தனியுரிமை டாஷ்போர்டு',
        te: 'గోప్యత డాష్‌బోర్డ్',
        kn: 'ಗೌಪ್ಯತೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        ml: 'സ്വകാര്യത ഡാഷ്ബോർഡ്',
        gu: 'ગોપનીયતા ડેશબોર્ડ',
        pa: 'ਨਿਜਤਾ ਡੈਸ਼ਬੋਰਡ',
        or: 'ଗୋପନୀୟତା ଡ୍ୟାସବୋର୍ଡ',
        as: 'গোপনীয়তা ডেশ্ববৰ্ড'
      },
      'message.welcome': {
        en: 'Welcome to Bharat Browser',
        hi: 'भारत ब्राउज़र में आपका स्वागत है',
        mr: 'भारत ब्राउझरमध्ये आपले स्वागत आहे',
        bn: 'ভারত ব্রাউজারে আপনাকে স্বাগতম',
        ta: 'பாரத் உலாவியில் உங்களை வரவேற்கிறோம்',
        te: 'భారత్ బ్రౌజర్‌కు స్వాగతం',
        kn: 'ಭಾರತ್ ಬ್ರೌಸರ್‌ಗೆ ಸ್ವಾಗತ',
        ml: 'ഭാരത് ബ്രൗസറിലേക്ക് സ്വാഗതം',
        gu: 'ભારત બ્રાઉઝરમાં આપનું સ્વાગત છે',
        pa: 'ਭਾਰਤ ਬ੍ਰਾਉਜ਼ਰ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
        or: 'ଭାରତ ବ୍ରାଉଜରରେ ଆପଣଙ୍କୁ ସ୍ୱାଗତ',
        as: 'ভাৰত ব্ৰাউজাৰলৈ আপোনাক স্বাগতম'
      },
      // Privacy messages for typewriter
      'privacy.message.1': {
        en: 'Free from Google tracking...',
        hi: 'गूगल ट्रैकिंग से मुक्त...',
        mr: 'गूगल ट्रॅकिंगपासून मुक्त...',
        bn: 'গুগল ট্র্যাকিং মুক্ত...',
        ta: 'கூகுள் கண்காணிப்பு இல்லாத...',
        te: 'గూగుల్ ట్రాకింగ్ లేకుండా...',
        kn: 'ಗೂಗಲ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಮುಕ್ತ...',
        ml: 'ഗൂഗിൾ ട്രാക്കിങ്ങിൽ നിന്ന് മുക്തം...',
        gu: 'ગૂગલ ટ્રેકિંગથી મુક્ત...',
        pa: 'ਗੂਗਲ ਟ੍ਰੈਕਿੰਗ ਤੋਂ ਮੁਕਤ...',
        or: 'ଗୁଗୁଲ ଟ୍ରାକିଂରୁ ମୁକ୍ତ...',
        as: 'গুগল ট্ৰেকিংৰ পৰা মুক্ত...'
      },
      'privacy.message.2': {
        en: 'Protecting your data...',
        hi: 'आपके डेटा की सुरक्षा...',
        mr: 'तुमच्या डेटाचे संरक्षण...',
        bn: 'আপনার ডেটা সুরক্ষা...',
        ta: 'உங்கள் தரவு பாதுকாப்பு...',
        te: 'మీ డేటా రక్షణ...',
        kn: 'ನಿಮ್ಮ ಡೇಟಾ ಸಂರಕ್ಷಣೆ...',
        ml: 'നിങ്ങളുടെ ഡാറ്റ സംരക്ഷണം...',
        gu: 'તમારી માહિતીનું સંરક્ષણ...',
        pa: 'ਤੁਹਾਡੇ ਡਾਟਾ ਦੀ ਸੁਰੱਖਿਆ...',
        or: 'ଆପଣଙ୍କ ତଥ୍ୟ ସୁରକ୍ଷା...',
        as: 'আপোনাৰ তথ্য সুৰক্ষা...'
      },
      // Privacy note for translation limitation
      'translation.privacyNote': {
        en: 'Privacy-focused browser: Full text translation not available to protect your privacy',
        hi: 'गोपनीयता-केंद्रित ब्राउज़र: आपकी गोपनীयता की सुरक्षा के लिए पूर्ण टेक्स्ट अनुवाद उपलब्ध नहीं',
        mr: 'गोपनीयता-केंद्रित ब्राउझर: तुमच्या गोपनीयतेच्या संरक्षणासाठी पूर्ण मजकूर भाषांतर उपलब्ध नाही',
        bn: 'গোপনীয়তা-কেন্দ্রিক ব্রাউজার: আপনার গোপনীয়তা রক্ষার জন্য সম্পূর্ণ পাঠ্য অনুবাদ উপলব্ধ নয়',
        ta: 'தனியுரிமை மையமான உலாவி: உங்கள் தனியுரிமை பாதுகாப்பிற்காக முழு உரை மொழிபெயர்ப்பு கிடைக்கவில்லை',
        te: 'గోప్యత కేంద్రీకృత బ్రౌజర్: మీ గోప్యత రక్షణ కోసం పూర్తి వచన అనువాదం అందుబాటులో లేదు',
        kn: 'ಗೌಪ್ಯತೆ ಕೇಂದ್ರಿತ ಬ್ರೌಸರ್: ನಿಮ್ಮ ಗೌಪ್ಯತೆ ರಕ್ಷಣೆಗಾಗಿ ಸಂಪೂರ್ಣ ಪಠ್ಯ ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲ',
        ml: 'സ്വകാര്യത കേന്ദ്രീകൃത ബ്രൗസർ: നിങ്ങളുടെ സ്വകാര്യത സംരക്ഷണത്തിനായി പൂർണ്ണ വാചക വിവർത്തനം ലഭ്യമല്ല',
        gu: 'ગોપનીયતા કેન્દ્રિત બ્રાઉઝર: તમારી ગોપનીયતાના રક્ષણ માટે સંપૂર્ણ ટેક્સ્ટ અનુવાદ ઉપલબ્ધ નથી',
        pa: 'ਨਿਜਤਾ-ਕੇਂਦਰਿਤ ਬ੍ਰਾਉਜ਼ਰ: ਤੁਹਾਡੀ ਨਿਜਤਾ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਪੂਰਾ ਟੈਕਸਟ ਅਨੁਵਾਦ ਉਪਲਬਧ ਨਹੀਂ',
        or: 'ଗୋପନୀୟତା କେନ୍ଦ୍ରିତ ବ୍ରାଉଜର: ଆପଣଙ୍କ ଗୋପନୀୟତା ସୁରକ୍ଷା ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ପାଠ ଅନୁବାଦ ଉପଲବ୍ଧ ନାହିଁ',
        as: 'গোপনীয়তা কেন্দ্ৰিক ব্ৰাউজাৰ: আপোনাৰ গোপনীয়তা সুৰক্ষাৰ বাবে সম্পূৰ্ণ পাঠ অনুবাদ উপলব্ধ নহয়'
      }
    };

    // Load into cache
    for (const [key, translations] of Object.entries(baseDictionary)) {
      this.translationCache.set(key, translations);
    }
  }

  getSupportedLanguages() {
    return this.supportedLanguages;
  }

  translate(key, targetLanguage = 'en') {
    // Check cache first
    if (this.translationCache.has(key)) {
      const translations = this.translationCache.get(key);
      return translations[targetLanguage] || translations.en || key;
    }

    // If not found, try to generate translation using pattern matching
    return this.generateTranslation(key, targetLanguage) || key;
  }

  // Get all translations for a specific language
  getTranslations(language = 'en') {
    const result = {};
    
    // Collect all translations for the specified language
    for (const [key, translations] of this.translationCache.entries()) {
      result[key] = translations[language] || translations.en || key;
    }
    
    return result;
  }

  generateTranslation(key, targetLanguage) {
    // Simple pattern-based translation for missing keys
    // This is a fallback mechanism for keys not in our dictionary
    
    const patterns = {
      // Button patterns
      'button.': {
        hi: { prefix: '', suffix: '' },
        mr: { prefix: '', suffix: '' },
        // Add more patterns as needed
      },
      // Menu patterns
      'menu.': {
        hi: { prefix: '', suffix: '' },
        mr: { prefix: '', suffix: '' },
      }
    };

    // Try to find a pattern match
    for (const [pattern, langMap] of Object.entries(patterns)) {
      if (key.startsWith(pattern)) {
        const baseText = key.substring(pattern.length);
        if (langMap[targetLanguage]) {
          return `${langMap[targetLanguage].prefix}${baseText}${langMap[targetLanguage].suffix}`;
        }
      }
    }

    return null;
  }

  addTranslation(key, language, translation) {
    if (!this.translationCache.has(key)) {
      this.translationCache.set(key, {});
    }
    const translations = this.translationCache.get(key);
    translations[language] = translation;
  }

  // Get language-specific search engine configuration
  getSearchEngineConfig(language) {
    const configs = {
      en: { 
        engine: 'duckduckgo.com',
        params: 'kl=us-en&kp=1',
        wikipedia: 'en.wikipedia.org'
      },
      hi: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-hi&lr=lang_hi&kp=1',
        wikipedia: 'hi.wikipedia.org'
      },
      mr: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-mr&lr=lang_mr&kp=1',
        wikipedia: 'mr.wikipedia.org'
      },
      bn: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-bn&lr=lang_bn&kp=1',
        wikipedia: 'bn.wikipedia.org'
      },
      ta: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-ta&lr=lang_ta&kp=1',
        wikipedia: 'ta.wikipedia.org'
      },
      te: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-te&lr=lang_te&kp=1',
        wikipedia: 'te.wikipedia.org'
      },
      kn: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-kn&lr=lang_kn&kp=1',
        wikipedia: 'kn.wikipedia.org'
      },
      ml: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-ml&lr=lang_ml&kp=1',
        wikipedia: 'ml.wikipedia.org'
      },
      gu: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-gu&lr=lang_gu&kp=1',
        wikipedia: 'gu.wikipedia.org'
      },
      pa: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-pa&lr=lang_pa&kp=1',
        wikipedia: 'pa.wikipedia.org'
      },
      or: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-or&lr=lang_or&kp=1',
        wikipedia: 'or.wikipedia.org'
      },
      as: { 
        engine: 'duckduckgo.com',
        params: 'kl=in-as&lr=lang_as&kp=1',
        wikipedia: 'as.wikipedia.org'
      }
    };

    return configs[language] || configs.en;
  }

  // Get font configuration for different scripts
  getFontConfig(language) {
    const fontConfigs = {
      // Devanagari script (Hindi, Marathi, etc.)
      hi: { fontFamily: 'Noto Sans Devanagari', script: 'devanagari' },
      mr: { fontFamily: 'Noto Sans Devanagari', script: 'devanagari' },
      
      // Bengali script
      bn: { fontFamily: 'Noto Sans Bengali', script: 'bengali' },
      as: { fontFamily: 'Noto Sans Bengali', script: 'bengali' },
      
      // Tamil script
      ta: { fontFamily: 'Noto Sans Tamil', script: 'tamil' },
      
      // Telugu script  
      te: { fontFamily: 'Noto Sans Telugu', script: 'telugu' },
      
      // Kannada script
      kn: { fontFamily: 'Noto Sans Kannada', script: 'kannada' },
      
      // Malayalam script
      ml: { fontFamily: 'Noto Sans Malayalam', script: 'malayalam' },
      
      // Gujarati script
      gu: { fontFamily: 'Noto Sans Gujarati', script: 'gujarati' },
      
      // Punjabi script
      pa: { fontFamily: 'Noto Sans Gurmukhi', script: 'gurmukhi' },
      
      // Odia script
      or: { fontFamily: 'Noto Sans Odia', script: 'odia' },
      
      // Latin script (English)
      en: { fontFamily: 'Inter', script: 'latin' }
    };

    return fontConfigs[language] || fontConfigs.en;
  }

  // Main translation method for text translation
  async translateText(text, targetLanguage, sourceLanguage = 'auto') {
    try {
      // Input validation
      if (!text || typeof text !== 'string') {
        throw new Error('Invalid text input for translation');
      }

      if (!targetLanguage) {
        throw new Error('Target language not specified');
      }

      // Check if target language is supported
      const supportedLanguages = ['en', 'hi', 'mr', 'bn', 'ta', 'te', 'kn', 'ml', 'gu', 'pa', 'or', 'as'];
      if (!supportedLanguages.includes(targetLanguage)) {
        throw new Error(`Unsupported target language: ${targetLanguage}`);
      }

      // For privacy, we only do basic phrase translation using our dictionary
      // This is not a full translation service but handles common UI elements and phrases
      
      // Check if we have a direct translation in our dictionary
      const directTranslation = this.findDirectTranslation(text, targetLanguage);
      if (directTranslation) {
        return directTranslation;
      }

      // For longer texts, we'll return a privacy-safe message
      if (text.length > 100) {
        const translations = this.getTranslations(targetLanguage);
        return translations['translation.privacyNote'] || 
               'Privacy-focused browser: Full text translation not available to protect your privacy';
      }

      // Try word-by-word translation for short phrases
      const words = text.toLowerCase().trim().split(/\s+/);
      const translatedWords = words.map(word => {
        const wordTranslation = this.findDirectTranslation(word, targetLanguage);
        return wordTranslation || word;
      });

      return translatedWords.join(' ');

    } catch (error) {
      console.error('Translation error:', error);
      throw error;
    }
  }

  // Find direct translation in our dictionaries
  findDirectTranslation(text, targetLanguage) {
    const cleanText = text.toLowerCase().trim();
    
    // Check common words and phrases
    const commonTranslations = {
      // Basic browser terms
      'search': {
        hi: 'खोजें', mr: 'शोधा', bn: 'অনুসন্ধান', ta: 'தேடு', te: 'వెతుకు',
        kn: 'ಹುಡುಕಿ', ml: 'തിരയുക', gu: 'શોધ', pa: 'ਖੋਜ', or: 'ଖୋଜ', as: 'বিচাৰ'
      },
      'browser': {
        hi: 'ब्राउज़र', mr: 'ब्राउझर', bn: 'ব্রাউজার', ta: 'உலாவி', te: 'బ్రౌజర్',
        kn: 'ಬ್ರೌಸರ್', ml: 'ബ്രൗസർ', gu: 'બ્રાઉઝર', pa: 'ਬ੍ਰਾਊਜ਼ਰ', or: 'ବ୍ରାଉଜର', as: 'ব্ৰাউজাৰ'
      },
      'privacy': {
        hi: 'गोपनीयता', mr: 'गोपनीयता', bn: 'গোপনীয়তা', ta: 'தனியுரிமை', te: 'గోప్యత',
        kn: 'ಗೌಪ್ಯತೆ', ml: 'സ്വകാര്യത', gu: 'ગોપનીયતા', pa: 'ਨਿਜਤਾ', or: 'ଗୋପନୀୟତା', as: 'গোপনীয়তা'
      },
      'welcome': {
        hi: 'स्वागत', mr: 'स्वागत', bn: 'স্বাগতম', ta: 'வரவேற்கிறோம்', te: 'స్వాగతం',
        kn: 'ಸ್ವಾಗತ', ml: 'സ്വാഗതം', gu: 'સ્વાગત', pa: 'ਸੁਆਗਤ', or: 'ସ୍ୱାଗତ', as: 'স্বাগতম'
      }
    };

    // Check if we have a translation for this text
    if (commonTranslations[cleanText] && commonTranslations[cleanText][targetLanguage]) {
      return commonTranslations[cleanText][targetLanguage];
    }

    // Check in our main translations dictionary
    const translations = this.getTranslations(targetLanguage);
    for (const [key, value] of Object.entries(translations)) {
      if (value.toLowerCase() === cleanText) {
        return value;
      }
    }

    return null;
  }

  // Export/Import functionality for extending translations
  exportTranslations() {
    const data = {};
    for (const [key, translations] of this.translationCache.entries()) {
      data[key] = translations;
    }
    return JSON.stringify(data, null, 2);
  }

  importTranslations(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      for (const [key, translations] of Object.entries(data)) {
        this.translationCache.set(key, translations);
      }
      return true;
    } catch (error) {
      console.error('Failed to import translations:', error);
      return false;
    }
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PrivacyTranslationEngine;
} else {
  window.PrivacyTranslationEngine = PrivacyTranslationEngine;
}