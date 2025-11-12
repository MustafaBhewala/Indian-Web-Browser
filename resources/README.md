# Bharat Browser Resources

This directory contains all the visual assets and resources for Bharat Browser.

## Directory Structure

```
resources/
├── icons/           # Application icons for different platforms
├── images/          # UI images and graphics
├── fonts/           # Custom fonts (if any)
├── sounds/          # Notification sounds (optional)
└── themes/          # Theme configurations
```

## Icon Requirements

### Application Icons
- **icon.png** - Main application icon (256x256)
- **icon.ico** - Windows icon format
- **icon.icns** - macOS icon format
- **icon-16.png** - 16x16 for system tray
- **icon-32.png** - 32x32 for taskbar
- **icon-64.png** - 64x64 for high DPI displays
- **icon-128.png** - 128x128 for app lists
- **icon-256.png** - 256x256 for high resolution

### UI Icons
All UI icons are currently implemented as inline SVG for better performance and customization.

## Image Guidelines

### Format Preferences
1. **SVG** - Vector graphics for scalable UI elements
2. **PNG** - For raster images with transparency
3. **WebP** - For photographs and complex images
4. **JPG** - For photographs without transparency (last resort)

### Size Guidelines
- Keep images optimized for web use
- Use appropriate compression
- Provide multiple sizes for different screen densities
- Consider dark theme variants where applicable

## Font Support

### System Fonts
- **English**: Inter, System fonts
- **Hindi**: Noto Sans Devanagari, System fonts
- **Marathi**: Noto Sans Devanagari, System fonts

### Custom Fonts
If adding custom fonts:
- Ensure proper licensing
- Include all necessary weights and styles
- Consider loading performance impact
- Test with all supported languages

## Theme Resources

### Color Schemes
- Light theme (default)
- Dark theme (system preference based)
- High contrast theme (accessibility)
- Custom Indian-inspired color palette

### Asset Variants
Provide theme-appropriate variants for:
- Icons that need different colors
- Images with theme-specific styling
- UI elements that change appearance

## Accessibility

### High Contrast Support
- Ensure sufficient color contrast ratios
- Provide alternative text for images
- Use semantic colors that work with system themes

### Screen Reader Support
- Include proper alt text for decorative images
- Use ARIA labels where appropriate
- Ensure images don't convey critical information alone

## Optimization

### Performance Considerations
- Optimize all images for file size
- Use appropriate formats for different use cases
- Consider lazy loading for non-critical images
- Minimize the number of HTTP requests

### Caching Strategy
- Use appropriate cache headers
- Version assets for cache busting
- Consider using a content hash in filenames

## Placeholder Notice

**Note**: This directory currently contains placeholder information. In a production environment, you would need to:

1. Create actual application icons in all required formats
2. Design and implement custom graphics
3. Add any custom fonts with proper licensing
4. Create theme-specific asset variants
5. Optimize all assets for production use

The browser will function without custom icons and will fall back to default system icons, but custom branding assets will improve the user experience and professional appearance of the application.