# 🚀 Setup Guide for PB Design System POC

This guide will walk you through setting up the design system on your local machine, pushing it to GitHub, and deploying Storybook.

## Prerequisites

Before you begin, make sure you have:
- [ ] Node.js 18 or higher installed ([Download here](https://nodejs.org/))
- [ ] Git installed ([Download here](https://git-scm.com/))
- [ ] A GitHub account
- [ ] A code editor (VS Code recommended)

Check your installations:
```bash
node --version  # Should be 18.x or higher
npm --version   # Should be 9.x or higher
git --version   # Should be 2.x or higher
```

## 📥 Step 1: Get the Code

The project has been created for you. Download it from wherever I've placed it, then:

```bash
# Navigate to the project directory
cd pb-design-system-poc

# Install dependencies
npm install
```

This will take a few minutes. You'll see a lot of output - that's normal!

## 🏃 Step 2: Run Storybook Locally

Let's see your design system in action:

```bash
npm run storybook
```

Wait for this message:
```
╭─────────────────────────────────────────────────╮
│                                                 │
│   Storybook 8.x.x for react-vite started       │
│   http://localhost:6006/                        │
│                                                 │
╰─────────────────────────────────────────────────╯
```

Open your browser to **http://localhost:6006** - you should see your design system! 🎉

**Try this:**
- Click through the components in the sidebar
- Use the "Theme" dropdown in the top toolbar to switch between light and dark modes
- Play with the controls in the "Controls" tab to see component variants

Press `Ctrl+C` in the terminal to stop Storybook when you're done.

## 📤 Step 3: Push to GitHub

### Create a New Repository on GitHub

1. Go to [github.com](https://github.com)
2. Click the "+" in the top right, then "New repository"
3. Name it: `pb-design-system-poc`
4. Make it **Public** (so GitHub Pages works for free)
5. **Don't** initialize with README (we already have one)
6. Click "Create repository"

### Connect and Push

In your terminal (from the project directory):

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Make your first commit
git commit -m "Initial commit: PB Design System POC"

# Add your GitHub repository as the remote
# Replace YOUR-USERNAME with your GitHub username
git remote add origin https://github.com/ruby-soho-87/pb-design-system-poc.git

# Push to GitHub
git branch -M main
git push -u origin main
```

Refresh your GitHub repository page - you should see all your files! 🎊

## 🌐 Step 4: Deploy Storybook to GitHub Pages

This will make your Storybook available at a public URL you can share.

### Option A: Using gh-pages (Recommended)

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Build Storybook
npm run build-storybook

# Deploy
npx gh-pages -d storybook-static
```

### Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages" in the left sidebar
4. Under "Source", select the `gh-pages` branch
5. Click "Save"

Wait 1-2 minutes, then visit:
```
https://ruby-soho-87.github.io/pb-design-system-poc/
```

That's your live Storybook! Share this URL with your manager! 🚀

### Option B: Using GitHub Actions (Alternative)

Create `.github/workflows/deploy-storybook.yml`:

```yaml
name: Deploy Storybook

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build Storybook
        run: npm run build-storybook
        
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./storybook-static
```

Commit and push this file - it will automatically deploy on every push to main!

## 📦 Step 5: Publish as NPM Package (Optional)

If you want developers to install your design system:

```bash
# Build the library
npm run build

# Login to npm (you'll need an npm account)
npm login

# Publish
npm publish --access public
```

Developers can then install it:
```bash
npm install @ruby-soho-87/pb-design-system-poc
```

## 🔄 Making Changes

When you want to update your design system:

```bash
# 1. Make your changes to components/tokens/theme

# 2. Test locally
npm run storybook

# 3. Commit and push
git add .
git commit -m "Description of your changes"
git push

# 4. Redeploy Storybook
npm run build-storybook
npx gh-pages -d storybook-static

# 5. Publish new version to npm (if using npm)
# Update version in package.json first!
npm run build
npm publish
```

## 🎓 Learning the Structure

Here's what each part does:

```
src/
├── tokens/
│   ├── primitives.ts     # Your raw color values
│   └── functional.ts     # Semantic color mappings
├── theme/
│   └── theme.ts          # MUI theme configuration
├── components/
│   ├── Button/           # Button component
│   ├── Checkbox/         # Checkbox component
│   └── Breadcrumb/       # Breadcrumb component
└── index.ts              # What gets exported from the package

stories/                  # Storybook documentation
.storybook/              # Storybook configuration
```

## 🐛 Troubleshooting

### "npm: command not found"
Install Node.js from nodejs.org

### Port 6006 already in use
Someone else is running Storybook. Try:
```bash
npm run storybook -- --port 6007
```

### GitHub Pages not showing up
- Wait 2-3 minutes after deployment
- Check Settings → Pages is enabled
- Make sure repository is public
- Clear your browser cache

### Build fails
```bash
# Clean install
rm -rf node_modules
npm install
```

## 🎯 Next Steps

Now that you have it set up:

1. **Customize**: Update colors in `src/tokens/primitives.ts`
2. **Add Components**: Create new components following the existing pattern
3. **Document**: Add stories in the `stories/` folder
4. **Share**: Send your Storybook URL to stakeholders!

## 📞 Getting Help

Stuck? Common resources:
- [Storybook Docs](https://storybook.js.org/docs)
- [MUI Documentation](https://mui.com/material-ui/getting-started/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

Good luck with your POC! 🎉
