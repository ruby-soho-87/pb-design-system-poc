import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumb } from '../src/components/Breadcrumb';
import HomeIcon from '@mui/icons-material/Home';

/**
 * The Breadcrumb component provides navigation context and allows users to navigate back through the hierarchy.
 * The last item is always rendered as text to indicate the current page.
 */
const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    items: {
      description: 'Array of breadcrumb items to display'
    }
  }
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Basic breadcrumb navigation with three levels
 */
export const Default: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Product Details' }
    ]
  }
};

/**
 * Breadcrumb with two levels
 */
export const TwoLevels: Story = {
  args: {
    items: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Settings' }
    ]
  }
};

/**
 * Breadcrumb with many levels
 */
export const ManyLevels: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Category', href: '/category' },
      { label: 'Subcategory', href: '/category/subcategory' },
      { label: 'Product Type', href: '/category/subcategory/type' },
      { label: 'Product Details' }
    ]
  }
};

/**
 * Breadcrumb with custom separator
 */
export const CustomSeparator: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Product Details' }
    ],
    separator: '/'
  }
};

/**
 * Breadcrumb with icon as first item
 */
export const WithIcon: Story = {
  render: () => (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'Product Details' }
      ]}
    />
  )
};

/**
 * Breadcrumb with click handlers
 */
export const WithClickHandlers: Story = {
  args: {
    items: [
      { 
        label: 'Home', 
        href: '/',
        onClick: (e) => {
          e.preventDefault();
          alert('Home clicked!');
        }
      },
      { 
        label: 'Products', 
        href: '/products',
        onClick: (e) => {
          e.preventDefault();
          alert('Products clicked!');
        }
      },
      { label: 'Current Page' }
    ]
  }
};

/**
 * All breadcrumb variations for comparison
 */
export const AllVariations: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: '500px' }}>
      <div>
        <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 600, color: '#666' }}>
          Two Levels
        </div>
        <Breadcrumb
          items={[
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'Settings' }
          ]}
        />
      </div>
      
      <div>
        <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 600, color: '#666' }}>
          Three Levels (Default)
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: 'Product Details' }
          ]}
        />
      </div>
      
      <div>
        <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 600, color: '#666' }}>
          Many Levels
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Category', href: '/category' },
            { label: 'Subcategory', href: '/subcategory' },
            { label: 'Product Type', href: '/type' },
            { label: 'Product Details' }
          ]}
        />
      </div>
      
      <div>
        <div style={{ marginBottom: '8px', fontSize: '12px', fontWeight: 600, color: '#666' }}>
          Custom Separator (/)
        </div>
        <Breadcrumb
          separator="/"
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: 'Product Details' }
          ]}
        />
      </div>
    </div>
  )
};
