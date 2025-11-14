# 🎯 Quick Reference Cheat Sheet

## Common Commands

```bash
# Start Storybook locally
npm run storybook

# Build the library for npm
npm run build

# Build Storybook for deployment
npm run build-storybook

# Deploy Storybook to GitHub Pages
npx gh-pages -d storybook-static

# Install dependencies
npm install

# Publish to npm
npm publish --access public
```

## Git Workflow

```bash
# Check status
git status

# Add all changes
git add .

# Commit with message
git commit -m "Your message here"

# Push to GitHub
git push

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout main
```

## File Locations

| What | Where |
|------|-------|
| Color tokens | `src/tokens/primitives.ts` |
| Functional tokens | `src/tokens/functional.ts` |
| Theme config | `src/theme/theme.ts` |
| Components | `src/components/` |
| Stories | `stories/` |
| Storybook config | `.storybook/` |

## Adding a New Component

1. Create folder: `src/components/NewComponent/`
2. Create component: `NewComponent.tsx`
3. Create index: `index.ts`
4. Export in `src/index.ts`
5. Create story: `stories/NewComponent.stories.tsx`

## Component Template

```tsx
import React from 'react';

export interface NewComponentProps {
  // Your props
}

export const NewComponent = React.forwardRef<HTMLElement, NewComponentProps>(
  (props, ref) => {
    return (
      // Your JSX
    );
  }
);

NewComponent.displayName = 'NewComponent';
export default NewComponent;
```

## Story Template

```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { NewComponent } from '../src/components/NewComponent';

const meta = {
  title: 'Components/NewComponent',
  component: NewComponent,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof NewComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // Default props
  }
};
```

## Updating Tokens

### Primitives (`src/tokens/primitives.ts`)
```typescript
export const primitives = {
  colors: {
    yourColor: {
      50: "#...",
      100: "#...",
      // ...
    }
  }
};
```

### Functional (`src/tokens/functional.ts`)
```typescript
export const yourTokens = {
  light: {
    text: {
      default: colors.indigo[600],
      // ...
    }
  },
  dark: {
    // Dark mode versions
  }
};
```

## Using the Theme

```tsx
import { ThemeProvider } from '@mui/material/styles';
import { lightTheme } from './theme/theme';

<ThemeProvider theme={lightTheme}>
  <YourApp />
</ThemeProvider>
```

## Accessing Tokens in Code

```tsx
import { getTokensForMode } from './tokens/functional';

const tokens = getTokensForMode('light');
const primaryColor = tokens.brandPrimary.background.default;
```

## Testing Theme Modes

In Storybook, use the "Theme" dropdown in the toolbar to switch between light and dark modes.

## Keyboard Shortcuts (Storybook)

| Key | Action |
|-----|--------|
| `S` | Toggle sidebar |
| `A` | Toggle addons panel |
| `F` | Toggle fullscreen |
| `/` | Search |

## URLs After Setup

- Local Storybook: http://localhost:6006
- GitHub Repo: https://github.com/ruby-soho-87/pb-design-system-poc
- Live Storybook: https://ruby-soho-87.github.io/pb-design-system-poc/
- NPM Package: https://www.npmjs.com/package/@ruby-soho-87/pb-design-system-poc

## Common Issues

| Problem | Solution |
|---------|----------|
| Port in use | Use `--port 6007` flag |
| Build fails | `rm -rf node_modules && npm install` |
| Git push rejected | `git pull` first, then push |
| Storybook not deploying | Check GitHub Pages settings |

## Publishing Checklist

Before publishing a new version:

- [ ] Update version in `package.json`
- [ ] Test all components locally
- [ ] Update CHANGELOG (if you have one)
- [ ] Build library: `npm run build`
- [ ] Build Storybook: `npm run build-storybook`
- [ ] Commit and push to GitHub
- [ ] Deploy Storybook: `npx gh-pages -d storybook-static`
- [ ] Publish to npm: `npm publish --access public`
- [ ] Tag release in Git: `git tag v0.1.0 && git push --tags`

## Getting Help

- Storybook: https://storybook.js.org/docs
- MUI: https://mui.com/material-ui/
- React: https://react.dev/
- TypeScript: https://www.typescriptlang.org/docs/

---

Keep this handy! 📌
