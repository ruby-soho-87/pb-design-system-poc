import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/Button';
import AddIcon from '@mui/icons-material/Add';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

/**
 * The Button component provides three variants: Primary (contained), Secondary (outlined), and Text.
 * It includes states for hover, active, focus, disabled, and loading.
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'text'],
      description: 'The visual variant of the button'
    },
    disabled: {
      control: 'boolean',
      description: 'If true, the button will be disabled'
    },
    loading: {
      control: 'boolean',
      description: 'If true, the button will show a loading state'
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large']
    }
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Primary button is used for the main call-to-action on a page.
 */
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary Button'
  }
};

/**
 * Secondary button is used for secondary actions.
 */
export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button'
  }
};

/**
 * Text button is used for tertiary actions or less prominent interactions.
 */
export const Text: Story = {
  args: {
    variant: 'text',
    children: 'Text Button'
  }
};

/**
 * Button with a leading icon
 */
export const WithStartIcon: Story = {
  args: {
    variant: 'primary',
    children: 'Add Item',
    startIcon: <AddIcon />
  }
};

/**
 * Button with a trailing icon
 */
export const WithEndIcon: Story = {
  args: {
    variant: 'primary',
    children: 'Continue',
    endIcon: <ArrowForwardIcon />
  }
};

/**
 * Disabled primary button
 */
export const Disabled: Story = {
  args: {
    variant: 'primary',
    children: 'Disabled Button',
    disabled: true
  }
};

/**
 * Button in loading state
 */
export const Loading: Story = {
  args: {
    variant: 'primary',
    children: 'Submit',
    loading: true
  }
};

/**
 * Small button size
 */
export const Small: Story = {
  args: {
    variant: 'primary',
    children: 'Small Button',
    size: 'small'
  }
};

/**
 * Large button size
 */
export const Large: Story = {
  args: {
    variant: 'primary',
    children: 'Large Button',
    size: 'large'
  }
};

/**
 * All button variants together for comparison
 */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column', alignItems: 'flex-start' }}>
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="text">Text</Button>
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button variant="primary" disabled>Primary Disabled</Button>
        <Button variant="secondary" disabled>Secondary Disabled</Button>
        <Button variant="text" disabled>Text Disabled</Button>
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <Button variant="primary" startIcon={<AddIcon />}>With Icon</Button>
        <Button variant="secondary" endIcon={<ArrowForwardIcon />}>With Icon</Button>
      </div>
    </div>
  )
};
