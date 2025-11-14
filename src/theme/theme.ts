/**
 * MUI Theme Configuration
 * 
 * This file creates the MUI theme using our design tokens.
 * It exports both light and dark theme variants.
 */

import { createTheme, ThemeOptions } from '@mui/material/styles';
import { getTokensForMode } from '../tokens/functional';

/**
 * Create a theme for the specified mode
 */
export const createPBTheme = (mode: 'light' | 'dark') => {
  const tokens = getTokensForMode(mode);

  const themeOptions: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: tokens.brandPrimary.background.default,
        light: tokens.brandPrimary.background.hover,
        dark: tokens.brandPrimary.background.clicked,
        contrastText: tokens.brandPrimary.text.onBackground
      },
      secondary: {
        main: tokens.neutral.text.default,
        light: tokens.neutral.background.hover,
        dark: tokens.neutral.text.hover,
        contrastText: tokens.neutral.text.onBackground
      },
      success: tokens.semantic.success,
      warning: tokens.semantic.warning,
      error: tokens.semantic.error,
      info: tokens.semantic.info,
      background: {
        default: tokens.background.default,
        paper: tokens.background.paper
      },
      text: {
        primary: tokens.text.primary,
        secondary: tokens.text.secondary,
        disabled: tokens.text.disabled
      }
    },
    typography: {
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif'
      ].join(','),
      button: {
        textTransform: 'none',
        fontWeight: 500
      }
    },
    shape: {
      borderRadius: 8
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            borderRadius: 8,
            padding: '8px 16px',
            fontSize: '0.875rem',
            lineHeight: 1.75,
            transition: 'all 0.2s ease-in-out',
            '&:focus-visible': {
              outline: `2px solid ${tokens.brandPrimary.border.focused}`,
              outlineOffset: '2px'
            }
          },
          contained: {
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none'
            },
            '&:active': {
              boxShadow: 'none'
            }
          },
          containedPrimary: {
            backgroundColor: tokens.brandPrimary.background.default,
            color: tokens.brandPrimary.text.onBackground,
            '&:hover': {
              backgroundColor: tokens.brandPrimary.background.hover
            },
            '&:active': {
              backgroundColor: tokens.brandPrimary.background.clicked
            },
            '&.Mui-disabled': {
              backgroundColor: tokens.brandPrimary.background.disabled,
              color: tokens.brandPrimary.text.disabled
            }
          },
          outlined: {
            borderWidth: '1px',
            borderStyle: 'solid',
            '&:hover': {
              borderWidth: '1px'
            }
          },
          outlinedPrimary: {
            color: tokens.brandPrimary.text.default,
            borderColor: tokens.brandPrimary.border.default,
            backgroundColor: 'transparent',
            '&:hover': {
              borderColor: tokens.brandPrimary.border.hover,
              color: tokens.brandPrimary.text.hover,
              backgroundColor: mode === 'light' ? 'rgba(81, 65, 230, 0.04)' : 'rgba(141, 125, 247, 0.08)'
            },
            '&:active': {
              borderColor: tokens.brandPrimary.border.clicked,
              color: tokens.brandPrimary.text.clicked
            },
            '&.Mui-disabled': {
              borderColor: tokens.brandPrimary.border.disabled,
              color: tokens.brandPrimary.text.disabled
            }
          },
          text: {
            padding: '8px 12px',
            '&:hover': {
              backgroundColor: mode === 'light' ? 'rgba(81, 65, 230, 0.04)' : 'rgba(141, 125, 247, 0.08)'
            }
          },
          textPrimary: {
            color: tokens.brandPrimary.text.default,
            '&:hover': {
              color: tokens.brandPrimary.text.hover
            },
            '&:active': {
              color: tokens.brandPrimary.text.clicked
            },
            '&.Mui-disabled': {
              color: tokens.brandPrimary.text.disabled
            }
          }
        }
      },
      MuiCheckbox: {
        styleOverrides: {
          root: {
            color: tokens.neutral.border.default,
            '&:hover': {
              backgroundColor: mode === 'light' ? 'rgba(81, 65, 230, 0.04)' : 'rgba(141, 125, 247, 0.08)'
            },
            '&.Mui-checked': {
              color: tokens.brandPrimary.background.default,
              '&:hover': {
                backgroundColor: mode === 'light' ? 'rgba(81, 65, 230, 0.04)' : 'rgba(141, 125, 247, 0.08)',
                color: tokens.brandPrimary.background.hover
              }
            },
            '&.Mui-disabled': {
              color: tokens.neutral.border.disabled
            },
            '&:focus-visible': {
              outline: `2px solid ${tokens.brandPrimary.border.focused}`,
              outlineOffset: '2px',
              borderRadius: '4px'
            }
          }
        }
      },
      MuiBreadcrumbs: {
        styleOverrides: {
          root: {
            fontSize: '0.875rem'
          },
          separator: {
            color: tokens.text.secondary
          },
          li: {
            color: tokens.text.secondary,
            '& a': {
              color: tokens.brandPrimary.text.default,
              textDecoration: 'none',
              transition: 'color 0.2s ease',
              '&:hover': {
                color: tokens.brandPrimary.text.hover,
                textDecoration: 'underline'
              },
              '&:active': {
                color: tokens.brandPrimary.text.clicked
              }
            },
            '& p': {
              color: tokens.text.primary,
              fontWeight: 500
            }
          }
        }
      }
    }
  };

  return createTheme(themeOptions);
};

// Export pre-configured themes
export const lightTheme = createPBTheme('light');
export const darkTheme = createPBTheme('dark');
