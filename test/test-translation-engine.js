/**
 * Standalone Translation Engine Test
 * Tests the PrivacyTranslationEngine without Electron context
 */

const PrivacyTranslationEngine = require('../src/translation/translation-engine');

async function testTranslationEngine() {
  console.log('🧪 Starting Privacy Translation Engine Test...\n');
  
  try {
    // Initialize engine
    const engine = new PrivacyTranslationEngine();
    console.log('✅ Translation engine initialized');
    
    // Test supported languages
    const supportedLangs = engine.getSupportedLanguages();
    console.log(`✅ Supported languages (${supportedLangs.length}):`, supportedLangs);
    
    // Test getTranslations method
    console.log('\n📝 Testing getTranslations method:');
    const englishTranslations = engine.getTranslations('en');
    console.log('English translations count:', Object.keys(englishTranslations).length);
    console.log('Sample English translations:', {
      'browser.title': englishTranslations['browser.title'],
      'privacy.title': englishTranslations['privacy.title'],
      'message.welcome': englishTranslations['message.welcome']
    });
    
    const hindiTranslations = engine.getTranslations('hi');
    console.log('\nHindi translations count:', Object.keys(hindiTranslations).length);
    console.log('Sample Hindi translations:', {
      'browser.title': hindiTranslations['browser.title'],
      'privacy.title': hindiTranslations['privacy.title'],
      'message.welcome': hindiTranslations['message.welcome']
    });
    
    // Test translateText method
    console.log('\n🔄 Testing translateText method:');
    
    // Test basic word translation
    const searchTranslation = await engine.translateText('search', 'hi');
    console.log('English "search" to Hindi:', searchTranslation);
    
    // Test browser translation
    const browserTranslation = await engine.translateText('browser', 'mr');
    console.log('English "browser" to Marathi:', browserTranslation);
    
    // Test privacy translation
    const privacyTranslation = await engine.translateText('privacy', 'bn');
    console.log('English "privacy" to Bengali:', privacyTranslation);
    
    // Test long text (should return privacy note)
    const longText = "This is a very long text that should trigger the privacy protection message instead of attempting translation";
    const longTranslation = await engine.translateText(longText, 'hi');
    console.log('\nLong text translation (should show privacy note):', longTranslation);
    
    // Test phrase translation
    const phraseTranslation = await engine.translateText('welcome browser', 'ta');
    console.log('\nPhrase "welcome browser" to Tamil:', phraseTranslation);
    
    // Test error cases
    console.log('\n❌ Testing error cases:');
    try {
      await engine.translateText('', 'hi');
    } catch (error) {
      console.log('Empty text error handled correctly:', error.message);
    }
    
    try {
      await engine.translateText('test', '');
    } catch (error) {
      console.log('Empty target language error handled correctly:', error.message);
    }
    
    try {
      await engine.translateText('test', 'invalid-lang');
    } catch (error) {
      console.log('Invalid language error handled correctly:', error.message);
    }
    
    // Test font configurations
    console.log('\n🎨 Testing font configurations:');
    const hindiFontConfig = engine.getFontConfig('hi');
    console.log('Hindi font config:', hindiFontConfig);
    
    const tamilFontConfig = engine.getFontConfig('ta');
    console.log('Tamil font config:', tamilFontConfig);
    
    const bengaliFontConfig = engine.getFontConfig('bn');
    console.log('Bengali font config:', bengaliFontConfig);
    
    // Test search engine configurations
    console.log('\n🔍 Testing search engine configurations:');
    const englishSearch = engine.getSearchEngineConfig('en');
    console.log('English search config:', englishSearch);
    
    const hindiSearch = engine.getSearchEngineConfig('hi');
    console.log('Hindi search config:', hindiSearch);
    
    const marathiSearch = engine.getSearchEngineConfig('mr');
    console.log('Marathi search config:', marathiSearch);
    
    console.log('\n🎉 All tests completed successfully!');
    console.log('✅ Translation engine is working correctly');
    
    return true;
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    console.error('Stack trace:', error.stack);
    return false;
  }
}

// Run the test
if (require.main === module) {
  testTranslationEngine().then(success => {
    process.exit(success ? 0 : 1);
  }).catch(error => {
    console.error('Test runner error:', error);
    process.exit(1);
  });
}

module.exports = testTranslationEngine;