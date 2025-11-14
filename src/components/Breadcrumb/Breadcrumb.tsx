/**
 * Breadcrumb Component
 * 
 * A themed breadcrumb navigation component based on MUI Breadcrumbs.
 */

import React from 'react';
import {
  Breadcrumbs as MuiBreadcrumbs,
  BreadcrumbsProps as MuiBreadcrumbsProps,
  Link,
  Typography
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

export interface BreadcrumbItem {
  /**
   * The text to display for this breadcrumb
   */
  label: string;
  /**
   * The href for this breadcrumb (if it's a link)
   * If not provided, this breadcrumb will be rendered as text
   */
  href?: string;
  /**
   * Click handler for this breadcrumb
   */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface PBBreadcrumbProps extends Omit<MuiBreadcrumbsProps, 'children'> {
  /**
   * Array of breadcrumb items to display
   */
  items: BreadcrumbItem[];
  /**
   * Custom separator between breadcrumbs
   * @default NavigateNextIcon
   */
  separator?: React.ReactNode;
}

/**
 * Breadcrumb navigation component.
 * The last item is always rendered as text (current page).
 * 
 * @example
 * ```tsx
 * <Breadcrumb
 *   items={[
 *     { label: 'Home', href: '/' },
 *     { label: 'Products', href: '/products' },
 *     { label: 'Product Details' }
 *   ]}
 * />
 * ```
 */
export const Breadcrumb = React.forwardRef<HTMLElement, PBBreadcrumbProps>(
  ({ items, separator = <NavigateNextIcon fontSize="small" />, ...props }, ref) => {
    return (
      <MuiBreadcrumbs
        ref={ref}
        separator={separator}
        aria-label="breadcrumb"
        {...props}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          // Last item is always text (current page)
          if (isLast) {
            return (
              <Typography key={index} color="text.primary">
                {item.label}
              </Typography>
            );
          }

          // Other items are links
          return (
            <Link
              key={index}
              href={item.href}
              onClick={item.onClick}
              underline="hover"
              color="primary"
            >
              {item.label}
            </Link>
          );
        })}
      </MuiBreadcrumbs>
    );
  }
);

Breadcrumb.displayName = 'Breadcrumb';

export default Breadcrumb;
