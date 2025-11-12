# Bharat Browser

A privacy-focused Chromium-based web browser designed specifically for Indian users.

## Features

- **Privacy First**: No tracking, no data collection, secure by default
- **Multi-Language Support**: Supports Hindi, Marathi, and English
- **Modern Interface**: Clean, intuitive design optimized for Indian users
- **Enhanced Security**: Built-in ad blocker, tracker protection, and secure browsing
- **Fast & Reliable**: Optimized for Indian internet infrastructure

## Quick Start

### Prerequisites

- Visual Studio 2019 or later (Windows)
- Python 3.8+
- Node.js 16+
- Git

### Building

```bash
# Clone the repository
git clone https://github.com/your-org/bharat-browser.git
cd bharat-browser

# Install dependencies
npm install

# Build the browser
npm run build

# Run in development mode
npm run dev
```

## Development

### Project Structure

```
bharat-browser/
├── src/                  # Source code
│   ├── browser/         # Core browser functionality
│   ├── components/      # Reusable UI components
│   └── privacy/         # Privacy protection features
├── locales/             # Localization files
├── resources/           # UI assets and resources
├── build/              # Build configuration
└── docs/               # Documentation
```

### Supported Languages

- **English (en)**: Primary language
- **Hindi (hi)**: हिंदी भाषा समर्थन
- **Marathi (mr)**: मराठी भाषा समर्थन

## Contributing

We welcome contributions! Please read our [Contributing Guide](docs/CONTRIBUTING.md) for details.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Privacy Policy

Bharat Browser is committed to protecting your privacy. We don't track users, collect personal data, or share information with third parties. For more details, see our [Privacy Policy](docs/PRIVACY.md).
```
Bharat_Browser
├─ about.md
├─ build
│  ├─ build.js
│  └─ dev.js
├─ Diagrams
│  ├─ browser_security_architecture.png
│  ├─ Data Flow Architecture.png
│  ├─ Extension Architecture - ThreatEye Integration.png
│  ├─ secure_browser_startup.png
│  ├─ secure_browsing_flow.png
│  └─ Security Architecture.png
├─ dist
│  ├─ app
│  │  ├─ launch.js
│  │  ├─ locales
│  │  │  ├─ en.json
│  │  │  ├─ hi.json
│  │  │  └─ mr.json
│  │  ├─ package.json
│  │  ├─ resources
│  │  │  ├─ icons
│  │  │  └─ README.md
│  │  └─ src
│  │     ├─ browser
│  │     │  ├─ preload.js
│  │     │  └─ ui
│  │     │     ├─ index.html
│  │     │     ├─ renderer.js
│  │     │     └─ styles.css
│  │     ├─ components
│  │     │  └─ i18n.js
│  │     ├─ main.js
│  │     └─ privacy
│  │        └─ privacy-manager.js
│  ├─ builder-debug.yml
│  ├─ builder-effective-config.yaml
│  ├─ locales
│  │  ├─ en.json
│  │  ├─ hi.json
│  │  └─ mr.json
│  ├─ package.json
│  ├─ resources
│  │  ├─ icons
│  │  └─ README.md
│  ├─ src
│  │  ├─ browser
│  │  │  ├─ preload.js
│  │  │  └─ ui
│  │  │     ├─ index.html
│  │  │     ├─ renderer.js
│  │  │     └─ styles.css
│  │  ├─ components
│  │  │  └─ i18n.js
│  │  ├─ main.js
│  │  └─ privacy
│  │     └─ privacy-manager.js
│  └─ win-unpacked
│     ├─ Bharat Browser.exe
│     ├─ chrome_100_percent.pak
│     ├─ chrome_200_percent.pak
│     ├─ d3dcompiler_47.dll
│     ├─ dxcompiler.dll
│     ├─ dxil.dll
│     ├─ ffmpeg.dll
│     ├─ icudtl.dat
│     ├─ libEGL.dll
│     ├─ libGLESv2.dll
│     ├─ LICENSE.electron.txt
│     ├─ LICENSES.chromium.html
│     ├─ locales
│     │  ├─ af.pak
│     │  ├─ am.pak
│     │  ├─ ar.pak
│     │  ├─ bg.pak
│     │  ├─ bn.pak
│     │  ├─ ca.pak
│     │  ├─ cs.pak
│     │  ├─ da.pak
│     │  ├─ de.pak
│     │  ├─ el.pak
│     │  ├─ en-GB.pak
│     │  ├─ en-US.pak
│     │  ├─ es-419.pak
│     │  ├─ es.pak
│     │  ├─ et.pak
│     │  ├─ fa.pak
│     │  ├─ fi.pak
│     │  ├─ fil.pak
│     │  ├─ fr.pak
│     │  ├─ gu.pak
│     │  ├─ he.pak
│     │  ├─ hi.pak
│     │  ├─ hr.pak
│     │  ├─ hu.pak
│     │  ├─ id.pak
│     │  ├─ it.pak
│     │  ├─ ja.pak
│     │  ├─ kn.pak
│     │  ├─ ko.pak
│     │  ├─ lt.pak
│     │  ├─ lv.pak
│     │  ├─ ml.pak
│     │  ├─ mr.pak
│     │  ├─ ms.pak
│     │  ├─ nb.pak
│     │  ├─ nl.pak
│     │  ├─ pl.pak
│     │  ├─ pt-BR.pak
│     │  ├─ pt-PT.pak
│     │  ├─ ro.pak
│     │  ├─ ru.pak
│     │  ├─ sk.pak
│     │  ├─ sl.pak
│     │  ├─ sr.pak
│     │  ├─ sv.pak
│     │  ├─ sw.pak
│     │  ├─ ta.pak
│     │  ├─ te.pak
│     │  ├─ th.pak
│     │  ├─ tr.pak
│     │  ├─ uk.pak
│     │  ├─ ur.pak
│     │  ├─ vi.pak
│     │  ├─ zh-CN.pak
│     │  └─ zh-TW.pak
│     ├─ resources
│     │  └─ app.asar
│     │     ├─ locales
│     │     │  ├─ en.json
│     │     │  ├─ hi.json
│     │     │  └─ mr.json
│     │     ├─ package.json
│     │     ├─ resources
│     │     │  └─ README.md
│     │     └─ src
│     │        ├─ browser
│     │        │  ├─ preload.js
│     │        │  └─ ui
│     │        │     ├─ index.html
│     │        │     ├─ renderer.js
│     │        │     └─ styles.css
│     │        ├─ components
│     │        │  └─ i18n.js
│     │        ├─ main.js
│     │        └─ privacy
│     │           └─ privacy-manager.js
│     ├─ resources.pak
│     ├─ snapshot_blob.bin
│     ├─ v8_context_snapshot.bin
│     ├─ vk_swiftshader.dll
│     ├─ vk_swiftshader_icd.json
│     └─ vulkan-1.dll
├─ docs
│  ├─ CONTRIBUTING.md
│  ├─ DEVELOPMENT.md
│  ├─ PRIVACY.md
│  ├─ system-diagrams.md
│  └─ USER_GUIDE.md
├─ extensions
│  └─ domain-checker
│     ├─ .env
│     ├─ .env.example
│     ├─ config
│     │  ├─ config.example.json
│     │  └─ config.json
│     ├─ data
│     │  ├─ collection.log
│     │  ├─ README.md
│     │  ├─ threateye.db
│     │  ├─ threateye.db-shm
│     │  └─ threateye.db-wal
│     ├─ Diagrams
│     │  └─ model_training_pipeline.png
│     ├─ docs
│     │  ├─ AI_TRAINING_GUIDE.md
│     │  ├─ DATABASE_SCHEMA.md
│     │  ├─ DATABASE_SUMMARY.md
│     │  └─ DEVELOPMENT.md
│     ├─ extension
│     │  ├─ background.js
│     │  ├─ content.js
│     │  ├─ manifest.json
│     │  ├─ popup.css
│     │  ├─ popup.html
│     │  └─ popup.js
│     ├─ flowchart TD.mmd
│     ├─ frontend
│     │  ├─ eslint.config.js
│     │  ├─ index.html
│     │  ├─ package-lock.json
│     │  ├─ package.json
│     │  ├─ postcss.config.js
│     │  ├─ public
│     │  │  └─ vite.svg
│     │  ├─ README.md
│     │  ├─ src
│     │  │  ├─ api
│     │  │  │  └─ client.js
│     │  │  ├─ App.css
│     │  │  ├─ App.jsx
│     │  │  ├─ assets
│     │  │  │  └─ react.svg
│     │  │  ├─ components
│     │  │  │  ├─ Header.jsx
│     │  │  │  ├─ Layout.jsx
│     │  │  │  └─ Sidebar.jsx
│     │  │  ├─ index.css
│     │  │  ├─ main.jsx
│     │  │  ├─ pages
│     │  │  │  ├─ Activity.jsx
│     │  │  │  ├─ Alerts.jsx
│     │  │  │  ├─ Dashboard.jsx
│     │  │  │  ├─ History.jsx
│     │  │  │  ├─ Reports.jsx
│     │  │  │  ├─ Scan.jsx
│     │  │  │  ├─ Settings.jsx
│     │  │  │  └─ Threats.jsx
│     │  │  ├─ store
│     │  │  └─ utils
│     │  ├─ tailwind.config.js
│     │  └─ vite.config.js
│     ├─ init_database.py
│     ├─ models
│     │  └─ README.md
│     ├─ README.md
│     ├─ requirements.txt
│     ├─ run_collectors.py
│     ├─ Screenshots-LiveTest
│     │  ├─ Opera Snapshot_2025-11-04_214853_localhost.png
│     │  └─ Opera Snapshot_2025-11-04_224137_localhost.png
│     ├─ src
│     │  ├─ api
│     │  │  ├─ main.py
│     │  │  ├─ routes
│     │  │  │  ├─ collectors.py
│     │  │  │  ├─ dashboard.py
│     │  │  │  ├─ history.py
│     │  │  │  ├─ indicators.py
│     │  │  │  ├─ scan.py
│     │  │  │  └─ __pycache__
│     │  │  │     ├─ collectors.cpython-313.pyc
│     │  │  │     ├─ dashboard.cpython-313.pyc
│     │  │  │     ├─ history.cpython-313.pyc
│     │  │  │     ├─ indicators.cpython-313.pyc
│     │  │  │     └─ scan.cpython-313.pyc
│     │  │  ├─ schemas.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ main.cpython-313.pyc
│     │  │     ├─ schemas.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ collectors
│     │  │  ├─ abuseipdb.py
│     │  │  ├─ base.py
│     │  │  ├─ manager.py
│     │  │  ├─ otx.py
│     │  │  ├─ virustotal.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ abuseipdb.cpython-313.pyc
│     │  │     ├─ base.cpython-313.pyc
│     │  │     ├─ manager.cpython-313.pyc
│     │  │     ├─ otx.cpython-313.pyc
│     │  │     ├─ virustotal.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ enrichment
│     │  │  └─ __init__.py
│     │  ├─ ml_engine
│     │  │  ├─ gemini_analyzer.py
│     │  │  ├─ threat_scorer.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ gemini_analyzer.cpython-313.pyc
│     │  │     ├─ threat_scorer.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ storage
│     │  │  ├─ database.py
│     │  │  ├─ models.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ database.cpython-313.pyc
│     │  │     ├─ models.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ __init__.py
│     │  └─ __pycache__
│     │     └─ __init__.cpython-313.pyc
│     ├─ tests
│     ├─ test_apis.py
│     ├─ test_database.py
│     ├─ test_gemini.py
│     ├─ venv
│     │  └─ Scripts
│     │     ├─ python.exe
│     │     ├─ pythonw.exe
│     │     ├─ uvicorn.exe
│     │     ├─ watchfiles.exe
│     │     └─ websockets.exe
│     └─ __pycache__
│        └─ init_database.cpython-313.pyc
├─ LICENSE
├─ locales
│  ├─ en.json
│  ├─ hi.json
│  └─ mr.json
├─ Logo_Bharat-Browser.png
├─ package-lock.json
├─ package.json
├─ README.md
├─ resources
│  ├─ icons
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  └─ logo.png
│  └─ README.md
├─ src
│  ├─ browser
│  │  ├─ preload.js
│  │  └─ ui
│  │     ├─ index.html
│  │     ├─ renderer.js
│  │     └─ styles.css
│  ├─ components
│  │  └─ i18n.js
│  ├─ main.js
│  ├─ privacy
│  │  ├─ architecture-beta.mmd
│  │  ├─ privacy-manager.js
│  │  ├─ Untitled-2.mmd
│  │  └─ Untitled-3.mmd
│  └─ translation
│     └─ translation-engine.js
└─ test
   ├─ test-translation-engine.js
   ├─ testing-checklist.md
   └─ translation-test.html

```
```
Bharat_Browser
├─ about.md
├─ build
│  ├─ build.js
│  └─ dev.js
├─ Diagrams
│  ├─ browser_security_architecture.png
│  ├─ Data Flow Architecture.png
│  ├─ Extension Architecture - ThreatEye Integration.png
│  ├─ secure_browser_startup.png
│  ├─ secure_browsing_flow.png
│  └─ Security Architecture.png
├─ dist
│  ├─ app
│  │  ├─ launch.js
│  │  ├─ locales
│  │  │  ├─ en.json
│  │  │  ├─ hi.json
│  │  │  └─ mr.json
│  │  ├─ package.json
│  │  ├─ resources
│  │  │  ├─ icons
│  │  │  └─ README.md
│  │  └─ src
│  │     ├─ browser
│  │     │  ├─ preload.js
│  │     │  └─ ui
│  │     │     ├─ index.html
│  │     │     ├─ renderer.js
│  │     │     └─ styles.css
│  │     ├─ components
│  │     │  └─ i18n.js
│  │     ├─ main.js
│  │     └─ privacy
│  │        └─ privacy-manager.js
│  ├─ builder-debug.yml
│  ├─ builder-effective-config.yaml
│  ├─ locales
│  │  ├─ en.json
│  │  ├─ hi.json
│  │  └─ mr.json
│  ├─ package.json
│  ├─ resources
│  │  ├─ icons
│  │  └─ README.md
│  ├─ src
│  │  ├─ browser
│  │  │  ├─ preload.js
│  │  │  └─ ui
│  │  │     ├─ index.html
│  │  │     ├─ renderer.js
│  │  │     └─ styles.css
│  │  ├─ components
│  │  │  └─ i18n.js
│  │  ├─ main.js
│  │  └─ privacy
│  │     └─ privacy-manager.js
│  └─ win-unpacked
│     ├─ Bharat Browser.exe
│     ├─ chrome_100_percent.pak
│     ├─ chrome_200_percent.pak
│     ├─ d3dcompiler_47.dll
│     ├─ dxcompiler.dll
│     ├─ dxil.dll
│     ├─ ffmpeg.dll
│     ├─ icudtl.dat
│     ├─ libEGL.dll
│     ├─ libGLESv2.dll
│     ├─ LICENSE.electron.txt
│     ├─ LICENSES.chromium.html
│     ├─ locales
│     │  ├─ af.pak
│     │  ├─ am.pak
│     │  ├─ ar.pak
│     │  ├─ bg.pak
│     │  ├─ bn.pak
│     │  ├─ ca.pak
│     │  ├─ cs.pak
│     │  ├─ da.pak
│     │  ├─ de.pak
│     │  ├─ el.pak
│     │  ├─ en-GB.pak
│     │  ├─ en-US.pak
│     │  ├─ es-419.pak
│     │  ├─ es.pak
│     │  ├─ et.pak
│     │  ├─ fa.pak
│     │  ├─ fi.pak
│     │  ├─ fil.pak
│     │  ├─ fr.pak
│     │  ├─ gu.pak
│     │  ├─ he.pak
│     │  ├─ hi.pak
│     │  ├─ hr.pak
│     │  ├─ hu.pak
│     │  ├─ id.pak
│     │  ├─ it.pak
│     │  ├─ ja.pak
│     │  ├─ kn.pak
│     │  ├─ ko.pak
│     │  ├─ lt.pak
│     │  ├─ lv.pak
│     │  ├─ ml.pak
│     │  ├─ mr.pak
│     │  ├─ ms.pak
│     │  ├─ nb.pak
│     │  ├─ nl.pak
│     │  ├─ pl.pak
│     │  ├─ pt-BR.pak
│     │  ├─ pt-PT.pak
│     │  ├─ ro.pak
│     │  ├─ ru.pak
│     │  ├─ sk.pak
│     │  ├─ sl.pak
│     │  ├─ sr.pak
│     │  ├─ sv.pak
│     │  ├─ sw.pak
│     │  ├─ ta.pak
│     │  ├─ te.pak
│     │  ├─ th.pak
│     │  ├─ tr.pak
│     │  ├─ uk.pak
│     │  ├─ ur.pak
│     │  ├─ vi.pak
│     │  ├─ zh-CN.pak
│     │  └─ zh-TW.pak
│     ├─ resources
│     │  └─ app.asar
│     │     ├─ locales
│     │     │  ├─ en.json
│     │     │  ├─ hi.json
│     │     │  └─ mr.json
│     │     ├─ package.json
│     │     ├─ resources
│     │     │  └─ README.md
│     │     └─ src
│     │        ├─ browser
│     │        │  ├─ preload.js
│     │        │  └─ ui
│     │        │     ├─ index.html
│     │        │     ├─ renderer.js
│     │        │     └─ styles.css
│     │        ├─ components
│     │        │  └─ i18n.js
│     │        ├─ main.js
│     │        └─ privacy
│     │           └─ privacy-manager.js
│     ├─ resources.pak
│     ├─ snapshot_blob.bin
│     ├─ v8_context_snapshot.bin
│     ├─ vk_swiftshader.dll
│     ├─ vk_swiftshader_icd.json
│     └─ vulkan-1.dll
├─ docs
│  ├─ CONTRIBUTING.md
│  ├─ DEVELOPMENT.md
│  ├─ PRIVACY.md
│  ├─ system-diagrams.md
│  └─ USER_GUIDE.md
├─ extensions
│  └─ domain-checker
│     ├─ .env
│     ├─ .env.example
│     ├─ config
│     │  ├─ config.example.json
│     │  └─ config.json
│     ├─ data
│     │  ├─ collection.log
│     │  ├─ README.md
│     │  ├─ threateye.db
│     │  ├─ threateye.db-shm
│     │  └─ threateye.db-wal
│     ├─ Diagrams
│     │  └─ model_training_pipeline.png
│     ├─ docs
│     │  ├─ AI_TRAINING_GUIDE.md
│     │  ├─ DATABASE_SCHEMA.md
│     │  ├─ DATABASE_SUMMARY.md
│     │  └─ DEVELOPMENT.md
│     ├─ extension
│     │  ├─ background.js
│     │  ├─ content.js
│     │  ├─ manifest.json
│     │  ├─ popup.css
│     │  ├─ popup.html
│     │  └─ popup.js
│     ├─ flowchart TD.mmd
│     ├─ frontend
│     │  ├─ eslint.config.js
│     │  ├─ index.html
│     │  ├─ package-lock.json
│     │  ├─ package.json
│     │  ├─ postcss.config.js
│     │  ├─ public
│     │  │  └─ vite.svg
│     │  ├─ README.md
│     │  ├─ src
│     │  │  ├─ api
│     │  │  │  └─ client.js
│     │  │  ├─ App.css
│     │  │  ├─ App.jsx
│     │  │  ├─ assets
│     │  │  │  └─ react.svg
│     │  │  ├─ components
│     │  │  │  ├─ Header.jsx
│     │  │  │  ├─ Layout.jsx
│     │  │  │  └─ Sidebar.jsx
│     │  │  ├─ index.css
│     │  │  ├─ main.jsx
│     │  │  ├─ pages
│     │  │  │  ├─ Activity.jsx
│     │  │  │  ├─ Alerts.jsx
│     │  │  │  ├─ Dashboard.jsx
│     │  │  │  ├─ History.jsx
│     │  │  │  ├─ Reports.jsx
│     │  │  │  ├─ Scan.jsx
│     │  │  │  ├─ Settings.jsx
│     │  │  │  └─ Threats.jsx
│     │  │  ├─ store
│     │  │  └─ utils
│     │  ├─ tailwind.config.js
│     │  └─ vite.config.js
│     ├─ init_database.py
│     ├─ models
│     │  └─ README.md
│     ├─ README.md
│     ├─ requirements.txt
│     ├─ run_collectors.py
│     ├─ Screenshots-LiveTest
│     │  ├─ Opera Snapshot_2025-11-04_214853_localhost.png
│     │  └─ Opera Snapshot_2025-11-04_224137_localhost.png
│     ├─ src
│     │  ├─ api
│     │  │  ├─ main.py
│     │  │  ├─ routes
│     │  │  │  ├─ collectors.py
│     │  │  │  ├─ dashboard.py
│     │  │  │  ├─ history.py
│     │  │  │  ├─ indicators.py
│     │  │  │  ├─ scan.py
│     │  │  │  └─ __pycache__
│     │  │  │     ├─ collectors.cpython-313.pyc
│     │  │  │     ├─ dashboard.cpython-313.pyc
│     │  │  │     ├─ history.cpython-313.pyc
│     │  │  │     ├─ indicators.cpython-313.pyc
│     │  │  │     └─ scan.cpython-313.pyc
│     │  │  ├─ schemas.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ main.cpython-313.pyc
│     │  │     ├─ schemas.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ collectors
│     │  │  ├─ abuseipdb.py
│     │  │  ├─ base.py
│     │  │  ├─ manager.py
│     │  │  ├─ otx.py
│     │  │  ├─ virustotal.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ abuseipdb.cpython-313.pyc
│     │  │     ├─ base.cpython-313.pyc
│     │  │     ├─ manager.cpython-313.pyc
│     │  │     ├─ otx.cpython-313.pyc
│     │  │     ├─ virustotal.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ enrichment
│     │  │  └─ __init__.py
│     │  ├─ ml_engine
│     │  │  ├─ gemini_analyzer.py
│     │  │  ├─ threat_scorer.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ gemini_analyzer.cpython-313.pyc
│     │  │     ├─ threat_scorer.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ storage
│     │  │  ├─ database.py
│     │  │  ├─ models.py
│     │  │  ├─ __init__.py
│     │  │  └─ __pycache__
│     │  │     ├─ database.cpython-313.pyc
│     │  │     ├─ models.cpython-313.pyc
│     │  │     └─ __init__.cpython-313.pyc
│     │  ├─ __init__.py
│     │  └─ __pycache__
│     │     └─ __init__.cpython-313.pyc
│     ├─ tests
│     ├─ test_apis.py
│     ├─ test_database.py
│     ├─ test_gemini.py
│     ├─ venv
│     │  └─ Scripts
│     │     ├─ python.exe
│     │     ├─ pythonw.exe
│     │     ├─ uvicorn.exe
│     │     ├─ watchfiles.exe
│     │     └─ websockets.exe
│     └─ __pycache__
│        └─ init_database.cpython-313.pyc
├─ LICENSE
├─ locales
│  ├─ en.json
│  ├─ hi.json
│  └─ mr.json
├─ Logo_Bharat-Browser.png
├─ package-lock.json
├─ package.json
├─ README.md
├─ resources
│  ├─ icons
│  │  ├─ favicon.png
│  │  ├─ icon.png
│  │  └─ logo.png
│  └─ README.md
├─ src
│  ├─ browser
│  │  ├─ preload.js
│  │  └─ ui
│  │     ├─ index.html
│  │     ├─ renderer.js
│  │     └─ styles.css
│  ├─ components
│  │  └─ i18n.js
│  ├─ main.js
│  ├─ privacy
│  │  ├─ architecture-beta.mmd
│  │  ├─ privacy-manager.js
│  │  ├─ Untitled-2.mmd
│  │  └─ Untitled-3.mmd
│  └─ translation
│     └─ translation-engine.js
└─ test
   ├─ test-translation-engine.js
   ├─ testing-checklist.md
   └─ translation-test.html

```