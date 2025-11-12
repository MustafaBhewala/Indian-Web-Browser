# Contributing to Bharat Browser

Thank you for your interest in contributing to Bharat Browser! This document provides guidelines and information for contributors.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Coding Standards](#coding-standards)
- [Privacy Guidelines](#privacy-guidelines)
- [Localization](#localization)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)

## Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. Please be respectful, constructive, and collaborative.

### Our Pledge

- Use welcoming and inclusive language
- Respect differing viewpoints and experiences
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Git
- Basic knowledge of JavaScript, HTML, CSS
- Understanding of privacy and security principles

### Development Setup

1. **Fork and Clone the Repository**
   ```bash
   git clone https://github.com/your-username/bharat-browser.git
   cd bharat-browser
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## How to Contribute

### Reporting Issues

Before creating an issue, please check if it already exists. When reporting:

- Use a clear, descriptive title
- Provide detailed steps to reproduce
- Include system information (OS, browser version, etc.)
- Add screenshots if applicable
- Label appropriately (bug, enhancement, question, etc.)

### Suggesting Features

When suggesting new features:

- Check if the feature aligns with our privacy-first philosophy
- Consider impact on performance and security
- Provide clear use cases and benefits
- Consider localization requirements for Indian users

### Types of Contributions

We welcome contributions in the following areas:

1. **Privacy Features**
   - Tracker blocking improvements
   - Security enhancements
   - Privacy dashboard features

2. **Localization**
   - Translations for Hindi, Marathi, and English
   - Right-to-left (RTL) text support improvements
   - Cultural adaptations

3. **User Interface**
   - Design improvements
   - Accessibility enhancements
   - Mobile/responsive design

4. **Performance**
   - Speed optimizations
   - Memory usage improvements
   - Network efficiency

5. **Documentation**
   - Code documentation
   - User guides
   - Developer tutorials

## Coding Standards

### JavaScript Style Guide

- Use ES6+ features where appropriate
- Follow semicolon usage consistently
- Use meaningful variable names
- Add comments for complex logic
- Handle errors gracefully

**Example:**
```javascript
// Good
async function handlePrivacySettings(settings) {
  try {
    const result = await updatePrivacyConfig(settings);
    return { success: true, data: result };
  } catch (error) {
    console.error('Privacy settings update failed:', error);
    return { success: false, error: error.message };
  }
}

// Avoid
function doStuff(s) {
  updatePrivacyConfig(s);
}
```

### CSS Guidelines

- Use CSS custom properties (variables)
- Follow BEM naming convention
- Ensure responsive design
- Consider RTL layout support
- Use semantic color names

**Example:**
```css
/* Good */
.privacy-dashboard {
  background: var(--surface);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
}

.privacy-dashboard__header {
  color: var(--text-primary);
  font-size: 1.25rem;
}

/* Avoid */
.dashboard {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 24px;
}
```

### HTML Structure

- Use semantic HTML elements
- Add appropriate ARIA labels
- Ensure keyboard navigation support
- Include language attributes

**Example:**
```html
<!-- Good -->
<nav class="nav-bar" role="navigation" aria-label="Main navigation">
  <button class="nav-btn" 
          aria-label="Go back" 
          title="Back">
    <svg aria-hidden="true">...</svg>
  </button>
</nav>

<!-- Avoid -->
<div class="nav">
  <div onclick="goBack()">Back</div>
</div>
```

## Privacy Guidelines

### Core Principles

1. **Privacy by Design**: Default to the most private option
2. **Data Minimization**: Collect only necessary data
3. **Transparency**: Be clear about data usage
4. **User Control**: Users should control their privacy settings
5. **Security**: Protect user data from unauthorized access

### Implementation Guidelines

- Never track users without explicit consent
- Block trackers and ads by default
- Use HTTPS-only connections when possible
- Implement proper Content Security Policy (CSP)
- Regularly audit third-party dependencies

### Code Review Checklist

- [ ] Does this feature respect user privacy?
- [ ] Are there any potential data leaks?
- [ ] Is the feature transparent to users?
- [ ] Does it follow the principle of least privilege?
- [ ] Is sensitive data properly encrypted/protected?

## Localization

### Supported Languages

- **English (en)**: Primary language
- **Hindi (hi)**: हिंदी भाषा समर्थन
- **Marathi (mr)**: मराठी भाषा समर्थन

### Adding Translations

1. **Update Language Files**
   ```json
   // locales/hi.json
   {
     "new.feature.title": "नई सुविधा",
     "new.feature.description": "सुविधा का विवरण"
   }
   ```

2. **Test with All Languages**
   ```javascript
   // Ensure your feature works with all languages
   const title = translate('new.feature.title');
   ```

3. **Consider Text Expansion**
   - Hindi/Marathi text may be longer than English
   - Design UI to accommodate different text lengths
   - Test layout with longest translations

### Cultural Considerations

- Use appropriate fonts for Devanagari scripts
- Consider cultural color preferences
- Respect local customs and practices
- Use familiar terminology and concepts

## Testing

### Test Categories

1. **Unit Tests**: Test individual functions
2. **Integration Tests**: Test component interactions
3. **UI Tests**: Test user interface components
4. **Privacy Tests**: Verify privacy features work correctly
5. **Localization Tests**: Test all supported languages

### Running Tests

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- --grep "privacy"

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

```javascript
// Example test
describe('Privacy Manager', () => {
  it('should block tracking requests', async () => {
    const privacyManager = new PrivacyManager();
    const trackingUrl = 'https://google-analytics.com/collect';
    
    const shouldBlock = privacyManager.shouldBlockRequest(new URL(trackingUrl));
    expect(shouldBlock).toBe(true);
  });
});
```

## Submitting Changes

### Pull Request Process

1. **Create a Feature Branch**
   ```bash
   git checkout -b feature/privacy-enhancement
   ```

2. **Make Changes**
   - Follow coding standards
   - Add tests for new functionality
   - Update documentation as needed

3. **Commit Messages**
   Use conventional commit format:
   ```bash
   git commit -m "feat(privacy): add enhanced tracker blocking"
   git commit -m "fix(ui): resolve address bar focus issue"
   git commit -m "docs: update contribution guidelines"
   ```

4. **Push and Create PR**
   ```bash
   git push origin feature/privacy-enhancement
   ```

5. **PR Requirements**
   - [ ] Clear description of changes
   - [ ] Tests pass
   - [ ] Documentation updated
   - [ ] Screenshots for UI changes
   - [ ] Privacy impact assessment

### Review Process

1. **Automated Checks**: Tests, linting, security scans
2. **Code Review**: Manual review by maintainers
3. **Testing**: Feature testing across different scenarios
4. **Privacy Review**: Assessment of privacy implications
5. **Merge**: After approval and passing all checks

### After Your PR is Merged

- Delete your feature branch
- Update your fork
- Consider contributing to related issues

## Recognition

Contributors will be recognized in:

- `CONTRIBUTORS.md` file
- Release notes for significant contributions
- Special recognition for privacy and security improvements

## Getting Help

- **Discussions**: Use GitHub Discussions for questions
- **Issues**: Report bugs and request features
- **Email**: Contact maintainers directly for sensitive issues

## Additional Resources

- [Privacy Policy](PRIVACY.md)
- [Security Guidelines](SECURITY.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [API Documentation](docs/API.md)

Thank you for contributing to Bharat Browser! 🇮🇳