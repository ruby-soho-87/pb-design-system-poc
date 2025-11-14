# PB Design System POC

A proof of concept design system built with React, TypeScript, and Material-UI (MUI), featuring custom design tokens and themeable components.

## 🌟 Features

- 🎨 **Custom Design Tokens** - Primitive and functional token system
- 🌓 **Light & Dark Themes** - Full theme support out of the box
- 📦 **NPM Package** - Installable and reusable across projects
- 📚 **Storybook Documentation** - Interactive component playground
- 🔷 **TypeScript** - Fully typed component API
- ⚡ **MUI Foundation** - Built on top of Material-UI

## 📦 Installation

```bash
npm install @ruby-soho-87/pb-design-system-poc
```

## 🚀 Quick Start

```tsx
import { ThemeProvider } from '@mui/material/styles';
import { Button, Checkbox, Breadcrumb, lightTheme } from '@ruby-soho-87/pb-design-system-poc';

function App() {
  return (
    <ThemeProvider theme={lightTheme}>
      <Button variant="primary">Click me!</Button>
      <Checkbox label="Accept terms" />
      <Breadcrumb 
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products' }
        ]} 
      />
    </ThemeProvider>
  );
}
```

## 🎯 Components

### Button

Three variants with full state support:

```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="text">Text</Button>

// With icons
<Button variant="primary" startIcon={<Icon />}>With Icon</Button>

// States
<Button disabled>Disabled</Button>
<Button loading>Loading</Button>
```

### Checkbox

```tsx
<Checkbox label="Option 1" />
<Checkbox checked label="Checked" />
<Checkbox indeterminate label="Indeterminate" />
<Checkbox disabled label="Disabled" />
```

### Breadcrumb

```tsx
<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Current Page' }
  ]}
/>
```

## 🎨 Theming

### Using Pre-configured Themes

```tsx
import { lightTheme, darkTheme } from '@ruby-soho-87/pb-design-system-poc';

<ThemeProvider theme={darkTheme}>
  {/* Your app */}
</ThemeProvider>
```

### Creating Custom Themes

```tsx
import { createPBTheme } from '@ruby-soho-87/pb-design-system-poc';

const customTheme = createPBTheme('dark');
```

### Accessing Design Tokens

```tsx
import { 
  primitives, 
  brandPrimaryTokens, 
  getTokensForMode 
} from '@ruby-soho-87/pb-design-system-poc';

// Use primitive colors
const grey = primitives.colors.grey[500];

// Use functional tokens
const tokens = getTokensForMode('light');
const primaryColor = tokens.brandPrimary.background.default;
```

## 🛠️ Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/ruby-soho-87/pb-design-system-poc.git
cd pb-design-system-poc
```

2. Install dependencies:
```bash
npm install
```

3. Run Storybook:
```bash
npm run storybook
```

4. Build the library:
```bash
npm run build
```

### Scripts

- `npm run storybook` - Start Storybook development server
- `npm run build-storybook` - Build Storybook for production
- `npm run build` - Build the library
- `npm run preview-storybook` - Preview built Storybook

## 📚 Storybook

View the live Storybook: [Your Storybook URL will be here]

To run Storybook locally:

```bash
npm run storybook
```

Then open http://localhost:6006

## 🌐 Publishing to NPM

1. Build the library:
```bash
npm run build
```

2. Login to npm:
```bash
npm login
```

3. Publish (with scoped package):
```bash
npm publish --access public
```

## 📤 Publishing Storybook to GitHub Pages

1. Build Storybook:
```bash
npm run build-storybook
```

2. Deploy to GitHub Pages:
```bash
# Install gh-pages if you haven't
npm install --save-dev gh-pages

# Add deploy script to package.json:
# "deploy-storybook": "gh-pages -d storybook-static"

npm run deploy-storybook
```

3. Enable GitHub Pages in repository settings pointing to the `gh-pages` branch

Your Storybook will be available at: `https://ruby-soho-87.github.io/pb-design-system-poc/`

## 🏗️ Project Structure

```
pb-design-system-poc/
├── src/
│   ├── components/        # React components
│   │   ├── Button/
│   │   ├── Checkbox/
│   │   └── Breadcrumb/
│   ├── tokens/           # Design tokens
│   │   ├── primitives.ts
│   │   └── functional.ts
│   ├── theme/            # MUI theme configuration
│   │   └── theme.ts
│   └── index.ts          # Main export file
├── stories/              # Storybook stories
├── .storybook/          # Storybook configuration
└── dist/                # Built library (generated)
```

## 🎓 Design Token System

### Primitive Tokens
Raw color values organized by hue:
- Grey (25-975)
- Indigo (50-900)
- Green, Orange, Red, Blue, Purple

### Functional Tokens
Semantic mappings for component states:
- **Brand Primary** (Indigo) - Primary actions and brand elements
- **Neutral** (Grey) - Secondary elements and text
- **Semantic Colors** - Success, Warning, Error, Info

## 🔄 Moving to Azure DevOps

When ready to make this official:

1. Create a new Azure DevOps repository
2. Update the remote:
```bash
git remote set-url origin <azure-devops-repo-url>
git push -u origin main
```

3. Update `package.json` repository field
4. Set up Azure Pipelines for CI/CD

## 📝 License

MIT

## 👤 Author

ruby-soho-87

## 🤝 Contributing

This is a proof of concept. For the official design system, contributions will be managed through the company's Azure DevOps repository.

---

Built with ❤️ using React, TypeScript, MUI, and Storybook
