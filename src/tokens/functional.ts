/**
 * Functional Design Tokens
 * 
 * These tokens map primitive values to semantic purposes.
 * Components should use these functional tokens, not primitives directly.
 */

import { primitives } from './primitives';

const { colors } = primitives;

/**
 * Brand Primary (Indigo) Tokens
 */
export const brandPrimaryTokens = {
  light: {
    text: {
      default: colors.indigo[600],
      hover: colors.indigo[700],
      clicked: colors.indigo[800],
      disabled: colors.indigo[200],
      focused: '#FFFFFF',
      interactiveOff: colors.indigo[600],
      onBackground: colors.grey[100]
    },
    background: {
      default: colors.indigo[600],
      hover: colors.indigo[700],
      clicked: colors.indigo[800],
      disabled: colors.indigo[200],
      focused: colors.indigo[700],
      interactiveOff: colors.indigo[600]
    },
    border: {
      default: colors.indigo[600],
      hover: colors.indigo[700],
      clicked: colors.indigo[400],
      disabled: colors.indigo[200],
      focused: colors.indigo[700],
      interactiveOff: colors.indigo[600]
    }
  },
  dark: {
    text: {
      default: colors.indigo[400],
      hover: colors.indigo[300],
      clicked: colors.indigo[200],
      disabled: colors.indigo[900],
      focused: '#FFFFFF',
      interactiveOff: colors.indigo[400],
      onBackground: colors.grey[900]
    },
    background: {
      default: colors.indigo[400],
      hover: colors.indigo[300],
      clicked: colors.indigo[200],
      disabled: colors.indigo[900],
      focused: colors.indigo[300],
      interactiveOff: colors.indigo[400]
    },
    border: {
      default: colors.indigo[400],
      hover: colors.indigo[300],
      clicked: colors.indigo[400],
      disabled: colors.indigo[800],
      focused: colors.indigo[300],
      interactiveOff: colors.indigo[400]
    }
  }
} as const;

/**
 * Neutral Primary (Grey) Tokens
 */
export const neutralPrimaryTokens = {
  light: {
    text: {
      default: colors.grey[750],
      hover: colors.grey[900],
      clicked: colors.grey[950],
      disabled: colors.grey[300],
      focused: colors.grey[900],
      interactiveOff: colors.grey[750],
      onBackground: colors.grey[100]
    },
    background: {
      default: '#FFFFFF',
      hover: colors.grey[50],
      clicked: colors.grey[100],
      disabled: colors.grey[100]
    },
    border: {
      default: colors.grey[300],
      hover: colors.grey[400],
      clicked: colors.grey[500],
      disabled: colors.grey[200]
    }
  },
  dark: {
    text: {
      default: colors.grey[100],
      hover: colors.grey[300],
      clicked: colors.grey[350] || colors.grey[400], // Using 350 from screenshot or fallback
      disabled: colors.grey[600],
      focused: colors.grey[350] || colors.grey[400],
      interactiveOff: colors.grey[100],
      onBackground: colors.grey[900]
    },
    background: {
      default: colors.grey[900],
      hover: colors.grey[800],
      clicked: colors.grey[700],
      disabled: colors.grey[800]
    },
    border: {
      default: colors.grey[600],
      hover: colors.grey[500],
      clicked: colors.grey[400],
      disabled: colors.grey[700]
    }
  }
} as const;

/**
 * Semantic Color Tokens
 */
export const semanticTokens = {
  light: {
    success: {
      main: colors.green[600],
      light: colors.green[100],
      dark: colors.green[800],
      contrastText: '#FFFFFF'
    },
    warning: {
      main: colors.orange[600],
      light: colors.orange[100],
      dark: colors.orange[800],
      contrastText: '#FFFFFF'
    },
    error: {
      main: colors.red[600],
      light: colors.red[100],
      dark: colors.red[800],
      contrastText: '#FFFFFF'
    },
    info: {
      main: colors.blue[600],
      light: colors.blue[100],
      dark: colors.blue[800],
      contrastText: '#FFFFFF'
    }
  },
  dark: {
    success: {
      main: colors.green[400],
      light: colors.green[900],
      dark: colors.green[300],
      contrastText: colors.grey[900]
    },
    warning: {
      main: colors.orange[400],
      light: colors.orange[900],
      dark: colors.orange[300],
      contrastText: colors.grey[900]
    },
    error: {
      main: colors.red[400],
      light: colors.red[900],
      dark: colors.red[300],
      contrastText: colors.grey[900]
    },
    info: {
      main: colors.blue[400],
      light: colors.blue[900],
      dark: colors.blue[300],
      contrastText: colors.grey[900]
    }
  }
} as const;

/**
 * Background Tokens
 */
export const backgroundTokens = {
  light: {
    default: '#FFFFFF',
    paper: colors.grey[50],
    elevated: '#FFFFFF'
  },
  dark: {
    default: colors.grey[900],
    paper: colors.grey[850],
    elevated: colors.grey[800]
  }
} as const;

/**
 * Text Tokens
 */
export const textTokens = {
  light: {
    primary: colors.grey[900],
    secondary: colors.grey[700],
    disabled: colors.grey[400]
  },
  dark: {
    primary: colors.grey[100],
    secondary: colors.grey[400],
    disabled: colors.grey[600]
  }
} as const;

/**
 * Helper function to get tokens for current mode
 */
export const getTokensForMode = (mode: 'light' | 'dark') => ({
  brandPrimary: brandPrimaryTokens[mode],
  neutral: neutralPrimaryTokens[mode],
  semantic: semanticTokens[mode],
  background: backgroundTokens[mode],
  text: textTokens[mode]
});

export type FunctionalTokens = ReturnType<typeof getTokensForMode>;
