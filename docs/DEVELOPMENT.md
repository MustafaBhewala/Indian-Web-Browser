# Bharat Browser Development Guide

A comprehensive guide for developers working on Bharat Browser.

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Development Environment](#development-environment)
- [Project Structure](#project-structure)
- [Core Components](#core-components)
- [Privacy Implementation](#privacy-implementation)
- [Internationalization](#internationalization)
- [Building and Packaging](#building-and-packaging)
- [Testing Strategy](#testing-strategy)
- [Performance Optimization](#performance-optimization)
- [Security Guidelines](#security-guidelines)

## Architecture Overview

Bharat Browser is built on Electron, providing a native desktop experience while leveraging web technologies. The architecture follows a modular approach with clear separation of concerns.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Main Process                         │
│  ┌─────────────────┐  ┌─────────────────┐             │
│  │  Browser Core   │  │ Privacy Manager │             │
│  │   (main.js)     │  │   (privacy/)    │             │
│  └─────────────────┘  └─────────────────┘             │
│           │                     │                      │
│           │                     │                      │
│  ┌─────────────────┐  ┌─────────────────┐             │
│  │ I18n Manager    │  │  Window Manager │             │
│  │ (components/)   │  │   (browser/)    │             │
│  └─────────────────┘  └─────────────────┘             │
└─────────────────────────────────────────────────────────┘
                           │
                    IPC Communication
                           │
┌─────────────────────────────────────────────────────────┐
│                 Renderer Process                        │
│  ┌─────────────────┐  ┌─────────────────┐             │
│  │   Browser UI    │  │   Web Content   │             │
│  │  (ui/index.html)│  │   (webview)     │             │
│  └─────────────────┘  └─────────────────┘             │
│           │                     │                      │
│  ┌─────────────────┐  ┌─────────────────┐             │
│  │  UI Controller  │  │ Privacy Display │             │
│  │ (ui/renderer.js)│  │  (dashboard)    │             │
│  └─────────────────┘  └─────────────────┘             │
└─────────────────────────────────────────────────────────┘
```

### Core Principles

1. **Privacy by Design**: Every feature considers privacy implications first
2. **Modular Architecture**: Components are loosely coupled and testable
3. **Security First**: Input validation, secure communication, minimal privileges
4. **Performance**: Efficient resource usage and fast startup times
5. **Accessibility**: Support for screen readers and keyboard navigation

## Development Environment

### Prerequisites

- **Node.js**: Version 16 or higher
- **npm**: Latest version
- **Git**: For version control
- **Windows**: Windows 10/11 for Windows development
- **Visual Studio Code**: Recommended IDE with extensions

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "ms-vscode.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-json",
    "formulahendry.auto-rename-tag"
  ]
}
```

### Environment Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/your-org/bharat-browser.git
   cd bharat-browser
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Environment Variables**
   ```bash
   # Create .env file (optional)
   NODE_ENV=development
   ELECTRON_IS_DEV=1
   DEBUG=bharat-browser:*
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## Project Structure

### Directory Layout

```
bharat-browser/
├── .github/                    # GitHub configuration
│   └── copilot-instructions.md # AI assistant instructions
├── src/                        # Source code
│   ├── main.js                 # Main process entry point
│   ├── browser/                # Browser core functionality
│   │   ├── ui/                 # User interface
│   │   │   ├── index.html      # Main UI layout
│   │   │   ├── styles.css      # CSS styles
│   │   │   └── renderer.js     # UI logic
│   │   └── preload.js          # Preload script for security
│   ├── components/             # Reusable components
│   │   └── i18n.js             # Internationalization
│   └── privacy/                # Privacy protection
│       └── privacy-manager.js  # Core privacy features
├── locales/                    # Language files
│   ├── en.json                 # English translations
│   ├── hi.json                 # Hindi translations
│   └── mr.json                 # Marathi translations
├── resources/                  # Static assets
│   └── icons/                  # Application icons
├── build/                      # Build configuration
│   ├── build.js                # Production build script
│   └── dev.js                  # Development server
├── docs/                       # Documentation
├── package.json                # Dependencies and scripts
└── README.md                   # Project overview
```

### File Naming Conventions

- **Components**: PascalCase for classes, camelCase for files
- **Modules**: kebab-case for files, camelCase for exports
- **Constants**: SCREAMING_SNAKE_CASE
- **Locales**: Language code (en, hi, mr) + .json extension

## Core Components

### Main Process (`src/main.js`)

The main process is responsible for:
- Creating and managing application windows
- Handling system-level events
- Managing privacy protection
- Coordinating between renderer processes

Key responsibilities:
```javascript
class BharatBrowser {
  constructor() {
    this.mainWindow = null;
    this.setupEventHandlers();
  }
  
  async initializeApp() {
    await setupPrivacyProtection();
    await initializeLocalization();
    this.createMainWindow();
  }
}
```

### Privacy Manager (`src/privacy/privacy-manager.js`)

Handles all privacy-related functionality:
- Request blocking (trackers, ads)
- Cookie management
- HTTPS enforcement
- Privacy statistics tracking

### UI Controller (`src/browser/ui/renderer.js`)

Manages the user interface:
- User input handling
- Navigation controls
- Privacy dashboard
- Language switching

### I18n Manager (`src/components/i18n.js`)

Internationalization support:
- Translation loading
- Language detection
- Text rendering for different scripts
- Cultural adaptations

## Privacy Implementation

### Request Blocking

The privacy manager intercepts network requests and blocks known trackers:

```javascript
webSession.webRequest.onBeforeRequest((details, callback) => {
  const url = new URL(details.url);
  const shouldBlock = this.shouldBlockRequest(url);
  callback({ cancel: shouldBlock });
});
```

### Tracker Detection

Uses multiple methods to identify trackers:
- Domain-based blocking lists
- Pattern matching for known tracking URLs
- Heuristic analysis of request behavior

### Privacy Statistics

Maintains anonymous statistics without storing personal data:
- Count of blocked requests (no URLs stored)
- HTTPS upgrade attempts
- Performance metrics

## Internationalization

### Language Support

Currently supported languages with their characteristics:

| Language | Code | Script | Direction | Font Family |
|----------|------|--------|-----------|-------------|
| English | en | Latin | LTR | Inter |
| Hindi | hi | Devanagari | LTR | Noto Sans Devanagari |
| Marathi | mr | Devanagari | LTR | Noto Sans Devanagari |

### Translation System

Translations are stored in JSON files and loaded dynamically:

```javascript
// Adding a new translation
const translation = {
  "key": {
    "en": "English text",
    "hi": "हिंदी पाठ",
    "mr": "मराठी मजकूर"
  }
};
```

### RTL Support (Future)

For future RTL language support:
- CSS logical properties (margin-inline-start vs margin-left)
- Text direction detection
- Icon mirroring for navigation elements

## Building and Packaging

### Development Build

For development with hot reloading:
```bash
npm run dev
```

Features:
- File watching with automatic restart
- Debug mode enabled
- Source maps for debugging
- Detailed error logging

### Production Build

For optimized production build:
```bash
npm run build
```

Process:
1. Dependency installation verification
2. Asset compilation and optimization
3. Code minification
4. Platform-specific packaging
5. Installer creation (Windows/macOS/Linux)

### Build Configuration

The build system supports multiple targets:
- **Development**: Unoptimized, with debugging
- **Production**: Optimized, minified, signed
- **Testing**: With test harnesses and mocks

## Testing Strategy

### Test Categories

1. **Unit Tests**: Individual function testing
2. **Integration Tests**: Component interaction testing
3. **UI Tests**: User interface behavior
4. **Privacy Tests**: Privacy feature verification
5. **Localization Tests**: Multi-language support

### Test Structure

```javascript
describe('Privacy Manager', () => {
  describe('Request Blocking', () => {
    it('should block known tracker domains', () => {
      // Test implementation
    });
    
    it('should allow legitimate requests', () => {
      // Test implementation
    });
  });
});
```

### Running Tests

```bash
# All tests
npm test

# Specific test suite
npm test -- --grep "privacy"

# With coverage report
npm run test:coverage

# Watch mode for development
npm run test:watch
```

## Performance Optimization

### Startup Performance

- Lazy loading of non-critical components
- Preload script optimization
- Efficient event handler registration
- Minimal initial DOM manipulation

### Memory Management

- Proper cleanup of event listeners
- Efficient data structure usage
- Garbage collection considerations
- Memory leak detection

### Network Performance

- Request deduplication
- Efficient caching strategies
- Compressed resource loading
- Connection pooling

## Security Guidelines

### Input Validation

All user inputs must be validated and sanitized:

```javascript
function validateUrl(url) {
  try {
    const parsed = new URL(url);
    // Additional validation logic
    return parsed;
  } catch (error) {
    throw new Error('Invalid URL provided');
  }
}
```

### Content Security Policy

Strict CSP headers are implemented:
```javascript
const cspHeader = 
  "default-src 'self'; " +
  "script-src 'self' 'unsafe-inline'; " +
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
  "font-src 'self' https://fonts.gstatic.com;";
```

### IPC Security

Secure communication between processes:
- Use `contextBridge` for safe API exposure
- Validate all IPC messages
- Implement proper error handling
- Minimize exposed API surface

## Debugging and Development Tools

### Debug Mode

Enable debug mode for detailed logging:
```bash
DEBUG=bharat-browser:* npm run dev
```

### DevTools Integration

Development shortcuts:
- `Ctrl+Shift+I`: Open DevTools
- `F5`: Refresh current page
- `Ctrl+R`: Reload application
- `F12`: Toggle privacy dashboard

### Logging

Structured logging for different components:
```javascript
const debug = require('debug')('bharat-browser:privacy');
debug('Blocked tracker request: %s', url);
```

## Deployment

### Release Process

1. **Version Bump**: Update package.json version
2. **Changelog**: Document changes
3. **Build**: Create production builds for all platforms
4. **Testing**: Final testing on target platforms
5. **Signing**: Code signing for security
6. **Distribution**: Upload to release channels

### Platform Considerations

- **Windows**: NSIS installer, code signing certificate
- **macOS**: DMG packaging, notarization
- **Linux**: AppImage or distribution packages

This development guide provides the foundation for contributing to Bharat Browser. For specific implementation details, refer to the inline code documentation and architecture decision records.