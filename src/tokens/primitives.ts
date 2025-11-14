/**
 * Primitive Design Tokens
 * 
 * These are the raw color values that form the foundation of the design system.
 * They should not be used directly in components - use functional tokens instead.
 */

export const primitives = {
  colors: {
    grey: {
      25: "#fcfcfc",
      50: "#fafafa",
      75: "#f7f7f7",
      100: "#f5f5f5",
      150: "#f0f0f0",
      200: "#eeeeee",
      300: "#e0e0e0",
      400: "#bdbdbd",
      500: "#9e9e9e",
      600: "#757575",
      700: "#616161",
      750: "#4a4a4a", // Adding missing value for functional tokens
      800: "#424242",
      850: "#333333",
      900: "#212121",
      950: "#171717",
      975: "#0f0f0f"
    },
    green: {
      50: "#e8f5e9",
      100: "#c8e6c9",
      200: "#a5d6a7",
      300: "#81c784",
      400: "#66bb6a",
      500: "#4caf50",
      600: "#43a047",
      700: "#388e3c",
      800: "#2e7d32",
      900: "#1b5e20",
      950: "#033c08"
    },
    orange: {
      50: "#fff3e0",
      100: "#ffe0b2",
      200: "#ffcc80",
      300: "#ffb74d",
      400: "#ffa726",
      500: "#ff9800",
      600: "#fb8c00",
      700: "#f57c00",
      800: "#ef6c00",
      900: "#e65100",
      950: "#541E01"
    },
    red: {
      50: "#feebee",
      100: "#fecdd2",
      200: "#ef9a9a",
      300: "#e57373",
      400: "#ef5350",
      500: "#f44336",
      600: "#e53935",
      700: "#d32f2f",
      800: "#c62828",
      900: "#b71c1c",
      950: "#5D0606"
    },
    blue: {
      50: "#e3f2fd",
      100: "#bbdefb",
      200: "#90caf9",
      300: "#64b5f6",
      400: "#42a5f5",
      500: "#2196f3",
      600: "#1e88e5",
      700: "#0057b2",
      800: "#1565c0",
      900: "#0d47a1"
    },
    indigo: {
      50: "#F3F1FE",
      100: "#E7E4FD",
      200: "#D3CDFC",
      300: "#B5AAFA",
      400: "#8D7DF7",
      500: "#6858F4",
      600: "#5141E6",
      700: "#4132D0",
      800: "#3527AB",
      900: "#2D208C"
    },
    purple: {
      50: "#f3e5f5",
      100: "#e1bee7",
      200: "#ce93d8",
      300: "#ba68c8",
      400: "#ab47bc",
      500: "#9c27b0",
      600: "#8e24aa",
      700: "#7b1fa2",
      800: "#6a1b9a",
      900: "#4a148c"
    },
    misc: {
      misc1: "#cddc39",
      misc2: "#8bc34a",
      misc3: "#26c6da",
      misc4: "#ffab91",
      misc5: "#d84315"
    }
  }
} as const;

export type PrimitiveColors = typeof primitives.colors;
