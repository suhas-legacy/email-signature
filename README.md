# Legacy Global Bank – Email Signature Generator

A React app to generate branded email signatures for Legacy Global Bank.

## Project Structure

```
legacy-signature/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SignatureForm.jsx       # Input form
│   │   ├── SignatureForm.module.css
│   │   ├── SignaturePreview.jsx    # Live signature preview
│   │   ├── SignaturePreview.module.css
│   │   ├── ActionButtons.jsx      # Copy / Download buttons
│   │   ├── ActionButtons.module.css
│   │   ├── SetupGuide.jsx         # Email client setup instructions
│   │   ├── SetupGuide.module.css
│   │   ├── Toast.jsx              # Notification toast
│   │   └── Toast.module.css
│   ├── utils/
│   │   └── signatureTemplate.js   # Generates the signature HTML string
│   ├── App.jsx                    # Main app component
│   ├── App.module.css
│   ├── index.js                   # React entry point
│   └── index.css                  # Global styles
├── package.json
└── README.md
```

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Add your logo
Place your `logo.svg` file inside the `public/` folder:
```
public/
├── index.html
└── logo.svg   ← put it here
```

### 3. Start the dev server
```bash
npm start
```

Opens at **http://localhost:3000**

### 4. Build for production
```bash
npm run build
```

## Features
- Live signature preview as you type
- Copy HTML to clipboard for pasting into email clients
- Download standalone HTML file
- Step-by-step setup guides for Gmail, Outlook, OWA, and Apple Mail
