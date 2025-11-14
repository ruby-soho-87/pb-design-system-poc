import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{useMDXComponents as r}from"./index-BxvCFfQM.js";import{M as i}from"./index-BWQJz7HS.js";import"./index-yIsmwZOr.js";import"./iframe-CIY0N9-C.js";import"./index-CZ_84MJS.js";import"./index-DLXLKNMB.js";import"./index-DrFu-skq.js";function s(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"pb-design-system-poc",children:"PB Design System POC"}),`
`,e.jsx(n.p,{children:"Welcome to the PB Design System proof of concept! This is a themeable component library built on top of Material-UI (MUI), customized with our own design tokens."}),`
`,e.jsx(n.h2,{id:"-features",children:"🎨 Features"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Design Tokens"}),": Primitive and functional token system supporting light and dark modes"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Themed Components"}),": MUI components restyled with our brand identity"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Full TypeScript Support"}),": Type-safe component API"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Storybook Documentation"}),": Interactive component playground"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"NPM Package"}),": Can be installed and used in other projects"]}),`
`]}),`
`,e.jsx(n.h2,{id:"-getting-started",children:"🚀 Getting Started"}),`
`,e.jsx(n.h3,{id:"installation",children:"Installation"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`npm install @ruby-soho-87/pb-design-system-poc
`})}),`
`,e.jsx(n.h3,{id:"usage",children:"Usage"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ThemeProvider } from '@mui/material/styles';
import { Button, lightTheme } from '@ruby-soho-87/pb-design-system-poc';

function App() {
  return (
    <ThemeProvider theme={lightTheme}>
      <Button variant="primary">Click me!</Button>
    </ThemeProvider>
  );
}
`})}),`
`,e.jsx(n.h2,{id:"-components",children:"🎯 Components"}),`
`,e.jsx(n.p,{children:"This POC includes three core components:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Button"}),": Primary, Secondary, and Text variants with icon support"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Checkbox"}),": Checkbox with label support and indeterminate state"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Breadcrumb"}),": Navigation breadcrumbs with customizable separators"]}),`
`]}),`
`,e.jsx(n.h2,{id:"-theme-system",children:"🌓 Theme System"}),`
`,e.jsx(n.p,{children:"The design system includes both light and dark themes built from:"}),`
`,e.jsx(n.h3,{id:"primitive-tokens",children:"Primitive Tokens"}),`
`,e.jsx(n.p,{children:"Raw color values organized by hue (grey, indigo, green, red, orange, blue, purple)"}),`
`,e.jsx(n.h3,{id:"functional-tokens",children:"Functional Tokens"}),`
`,e.jsx(n.p,{children:"Semantic color assignments that map primitives to component states:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Brand Primary (Indigo)"}),`
`,e.jsx(n.li,{children:"Neutral (Grey)"}),`
`,e.jsx(n.li,{children:"Semantic colors (Success, Warning, Error, Info)"}),`
`]}),`
`,e.jsx(n.h3,{id:"usage-1",children:"Usage"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { lightTheme, darkTheme, createPBTheme } from '@ruby-soho-87/pb-design-system-poc';

// Use pre-configured themes
<ThemeProvider theme={lightTheme}>
  {/* Your app */}
</ThemeProvider>

// Or create a custom theme
const customTheme = createPBTheme('dark');
`})}),`
`,e.jsx(n.h2,{id:"-whats-exported",children:"📦 What's Exported"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`// Tokens
import { 
  primitives,
  brandPrimaryTokens,
  neutralPrimaryTokens,
  semanticTokens,
  getTokensForMode 
} from '@ruby-soho-87/pb-design-system-poc';

// Theme
import { 
  lightTheme, 
  darkTheme, 
  createPBTheme 
} from '@ruby-soho-87/pb-design-system-poc';

// Components
import { 
  Button, 
  Checkbox, 
  Breadcrumb 
} from '@ruby-soho-87/pb-design-system-poc';
`})}),`
`,e.jsx(n.h2,{id:"-storybook-controls",children:"🎭 Storybook Controls"}),`
`,e.jsxs(n.p,{children:["Use the ",e.jsx(n.strong,{children:"Theme"})," dropdown in the toolbar above to switch between light and dark modes and see how components adapt!"]}),`
`,e.jsx(n.h2,{id:"-next-steps",children:"📚 Next Steps"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"Explore the component stories in the sidebar"}),`
`,e.jsx(n.li,{children:"Try the interactive controls to see different component states"}),`
`,e.jsx(n.li,{children:'Check the "Docs" tab for detailed prop documentation'}),`
`,e.jsx(n.li,{children:"View the code examples to learn implementation patterns"}),`
`]}),`
`,e.jsx(n.hr,{}),`
`,e.jsx(n.p,{children:"Built with ❤️ using React, TypeScript, MUI, and Storybook"})]})}function x(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(s,{...t})}):s(t)}export{x as default};
