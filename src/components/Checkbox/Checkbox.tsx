/**
 * Checkbox Component
 * 
 * A themed checkbox component based on MUI Checkbox.
 */

import React from 'react';
import {
  Checkbox as MuiCheckbox,
  CheckboxProps as MuiCheckboxProps,
  FormControlLabel,
  FormControlLabelProps
} from '@mui/material';

export interface PBCheckboxProps extends Omit<MuiCheckboxProps, 'color'> {
  /**
   * Label to display next to the checkbox
   */
  label?: string;
  /**
   * Props to pass to the FormControlLabel wrapper
   */
  labelProps?: Omit<FormControlLabelProps, 'control' | 'label'>;
}

/**
 * Checkbox component with optional label.
 * Includes states for hover, checked, disabled, and focus.
 * 
 * @example
 * ```tsx
 * <Checkbox label="Accept terms" />
 * <Checkbox checked disabled label="Disabled option" />
 * <Checkbox indeterminate label="Partially selected" />
 * ```
 */
export const Checkbox = React.forwardRef<HTMLButtonElement, PBCheckboxProps>(
  ({ label, labelProps, ...checkboxProps }, ref) => {
    const checkbox = (
      <MuiCheckbox
        ref={ref}
        color="primary"
        {...checkboxProps}
      />
    );

    // If no label, return just the checkbox
    if (!label) {
      return checkbox;
    }

    // Otherwise, wrap in FormControlLabel
    return (
      <FormControlLabel
        control={checkbox}
        label={label}
        {...labelProps}
      />
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
