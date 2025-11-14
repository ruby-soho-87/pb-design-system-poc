/**
 * Button Component
 * 
 * A themed button component based on MUI Button with three variants:
 * - Primary (contained)
 * - Secondary (outlined)
 * - Text
 */

import React from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps } from '@mui/material';

export interface PBButtonProps extends Omit<MuiButtonProps, 'variant'> {
  /**
   * The variant of the button
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'text';
  /**
   * Icon to display before the button text
   */
  startIcon?: React.ReactNode;
  /**
   * Icon to display after the button text
   */
  endIcon?: React.ReactNode;
  /**
   * Loading state - disables the button and shows loading indicator
   * @default false
   */
  loading?: boolean;
}

/**
 * Button component with support for primary, secondary, and text variants.
 * Includes states for hover, active, focus, disabled, and loading.
 * 
 * @example
 * ```tsx
 * <Button variant="primary">Primary Button</Button>
 * <Button variant="secondary" startIcon={<Icon />}>Secondary with Icon</Button>
 * <Button variant="text" loading>Loading...</Button>
 * ```
 */
export const Button = React.forwardRef<HTMLButtonElement, PBButtonProps>(
  ({ variant = 'primary', loading = false, disabled, children, ...props }, ref) => {
    // Map our variants to MUI variants
    const muiVariant = variant === 'primary' ? 'contained' : variant === 'secondary' ? 'outlined' : 'text';

    return (
      <MuiButton
        ref={ref}
        variant={muiVariant}
        color="primary"
        disabled={disabled || loading}
        {...props}
      >
        {loading ? 'Loading...' : children}
      </MuiButton>
    );
  }
);

Button.displayName = 'Button';

export default Button;
