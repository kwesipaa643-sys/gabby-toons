# Gabby Toonz Portfolio

## Local Setup
1. Extract this folder and open it in your terminal.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## Deploy to Netlify
1. Push this entire folder to a GitHub repository.
2. Import the repository into Netlify (Build command: `npm run build`, Publish directory: `dist` — already configured in `netlify.toml`).
3. In Netlify **Site configuration > Environment variables**, add:
   - Key: `VITE_FORMSPREE_FORM_ID`
   - Value: your Formspree form ID
4. Trigger a deploy.
