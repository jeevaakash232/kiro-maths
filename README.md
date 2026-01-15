# 🎓 Math Learning Assistant

An AI-powered math learning application with multi-language support (English & Tamil) and multiple input methods.

## Features

- **Multi-Language Support**: English and Tamil
- **Multiple Input Methods**:
  - 📝 Text Input
  - 📷 Photo Upload (OCR)
  - 🎤 Voice Input (Speech-to-Text)
  - 📺 YouTube Video Analysis
- **AI-Powered Solutions**: Step-by-step explanations
- **Concept Explanations**: Detailed concept breakdowns when needed
- **Responsive Design**: Works on mobile and desktop

## Quick Start

### Local Development

1. **Navigate to the project directory**:
   ```bash
   cd math-assistant
   ```

2. **Start the server**:
   ```bash
   node server.js
   ```

3. **Open in browser**:
   ```
   http://localhost:3000
   ```

## Publishing Instructions

### Option 1: Deploy to Netlify (Recommended - Free & Easy)

1. **Create a Netlify account**:
   - Go to https://www.netlify.com/
   - Sign up with GitHub, GitLab, or email

2. **Deploy via Drag & Drop**:
   - Log in to Netlify
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `math-assistant` folder
   - Your site will be live in seconds!

3. **Custom Domain** (Optional):
   - Go to Site settings → Domain management
   - Add your custom domain

**Netlify URL**: Your app will be at `https://your-site-name.netlify.app`

---

### Option 2: Deploy to Vercel (Free & Fast)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   cd math-assistant
   vercel
   ```

3. **Follow prompts**:
   - Login to Vercel
   - Confirm project settings
   - Deploy!

**Vercel URL**: Your app will be at `https://your-project.vercel.app`

---

### Option 3: Deploy to GitHub Pages (Free)

1. **Create GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/math-assistant.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to repository Settings
   - Navigate to Pages section
   - Select "main" branch
   - Click Save

3. **Access your site**:
   ```
   https://yourusername.github.io/math-assistant/
   ```

---

### Option 4: Deploy to Heroku (Free Tier Available)

1. **Install Heroku CLI**:
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Create Procfile**:
   ```bash
   echo "web: node server.js" > Procfile
   ```

3. **Deploy**:
   ```bash
   heroku login
   heroku create math-learning-assistant
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

4. **Open app**:
   ```bash
   heroku open
   ```

**Heroku URL**: `https://math-learning-assistant.herokuapp.com`

---

### Option 5: Deploy to AWS S3 + CloudFront (Scalable)

1. **Create S3 bucket**:
   - Go to AWS S3 Console
   - Create new bucket
   - Enable static website hosting

2. **Upload files**:
   ```bash
   aws s3 sync . s3://your-bucket-name --exclude "*.md" --exclude "server.js" --exclude "package.json"
   ```

3. **Set up CloudFront** (Optional for CDN):
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure custom domain

---

### Option 6: Deploy to Firebase Hosting (Free)

1. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize Firebase**:
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Deploy**:
   ```bash
   firebase deploy
   ```

**Firebase URL**: `https://your-project.firebaseapp.com`

---

### Option 7: Deploy to Render (Free)

1. **Create account** at https://render.com

2. **Create new Web Service**:
   - Connect your GitHub repository
   - Or deploy from dashboard

3. **Configure**:
   - Build Command: (leave empty)
   - Start Command: `node server.js`
   - Environment: Node

4. **Deploy**: Click "Create Web Service"

**Render URL**: `https://your-app.onrender.com`

---

## Mobile App Publishing

### Convert to Mobile App using Capacitor

1. **Install Capacitor**:
   ```bash
   npm install @capacitor/core @capacitor/cli
   npx cap init
   ```

2. **Add platforms**:
   ```bash
   # Android
   npm install @capacitor/android
   npx cap add android
   
   # iOS
   npm install @capacitor/ios
   npx cap add ios
   ```

3. **Build and sync**:
   ```bash
   npx cap sync
   ```

4. **Open in IDE**:
   ```bash
   # Android Studio
   npx cap open android
   
   # Xcode
   npx cap open ios
   ```

### Publish to Google Play Store

1. **Prepare Android app**:
   - Open in Android Studio
   - Build signed APK/AAB
   - Test thoroughly

2. **Create Play Console account**:
   - Go to https://play.google.com/console
   - Pay one-time $25 fee

3. **Upload app**:
   - Create new app
   - Fill in store listing
   - Upload APK/AAB
   - Submit for review

### Publish to Apple App Store

1. **Prepare iOS app**:
   - Open in Xcode
   - Configure signing
   - Build archive

2. **Create App Store Connect account**:
   - Go to https://appstoreconnect.apple.com
   - Enroll in Apple Developer Program ($99/year)

3. **Upload app**:
   - Create new app
   - Fill in app information
   - Upload via Xcode
   - Submit for review

---

## Progressive Web App (PWA)

To make it installable on mobile devices:

1. **Create manifest.json**:
   ```json
   {
     "name": "Math Learning Assistant",
     "short_name": "MathAssist",
     "start_url": "/",
     "display": "standalone",
     "background_color": "#667eea",
     "theme_color": "#667eea",
     "icons": [
       {
         "src": "icon-192.png",
         "sizes": "192x192",
         "type": "image/png"
       },
       {
         "src": "icon-512.png",
         "sizes": "512x512",
         "type": "image/png"
       }
     ]
   }
   ```

2. **Create service worker** (sw.js)

3. **Add to index.html**:
   ```html
   <link rel="manifest" href="manifest.json">
   ```

---

## Environment Variables

For production deployment with AI APIs:

```bash
# .env file
OPENAI_API_KEY=your_openai_key
OCR_API_KEY=your_ocr_key
YOUTUBE_API_KEY=your_youtube_key
```

---

## Customization

### Change Port
Edit `server.js`:
```javascript
const PORT = 3000; // Change to your desired port
```

### Add More Languages
Edit `script.js` translations object:
```javascript
const translations = {
    english: { ... },
    tamil: { ... },
    spanish: { ... } // Add new language
};
```

### Integrate Real AI API
Replace mock functions in `script.js` with actual API calls:
```javascript
async function processQuestion(question) {
    const response = await fetch('YOUR_AI_API_ENDPOINT', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
    });
    const result = await response.json();
    displayResult(result);
}
```

---

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js (for local server)
- **APIs** (to integrate):
  - OpenAI GPT for math solving
  - Tesseract.js for OCR
  - Web Speech API for voice input
  - YouTube Data API for video analysis

---

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 14.5+)
- Opera: ✅ Full support

---

## License

MIT License - feel free to use for personal or commercial projects

---

## Support

For issues or questions:
- Create an issue on GitHub
- Email: support@mathassistant.com

---

## Future Enhancements

- [ ] Real AI integration (OpenAI, Google AI)
- [ ] User accounts and history
- [ ] Practice problems generator
- [ ] Progress tracking
- [ ] More languages (Hindi, Spanish, French)
- [ ] Offline mode
- [ ] Dark mode
- [ ] Export solutions as PDF

---

**Made with ❤️ for students learning mathematics**
