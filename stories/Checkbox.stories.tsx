import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '../src/components/Checkbox';

/**
 * The Checkbox component allows users to select one or more items from a set.
 * It includes states for checked, unchecked, indeterminate, disabled, and focus.
 */
const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
      description: 'If true, the checkbox is checked'
    },
    disabled: {
      control: 'boolean',
      description: 'If true, the checkbox will be disabled'
    },
    indeterminate: {
      control: 'boolean',
      description: 'If true, the checkbox appears in an indeterminate state'
    },
    label: {
      control: 'text',
      description: 'Label to display next to the checkbox'
    }
  }
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default unchecked checkbox
 */
export const Default: Story = {
  args: {
    label: 'Checkbox Label'
  }
};

/**
 * Checked checkbox
 */
export const Checked: Story = {
  args: {
    label: 'Checked Checkbox',
    checked: true
  }
};

/**
 * Indeterminate checkbox - useful for "select all" scenarios
 */
export const Indeterminate: Story = {
  args: {
    label: 'Indeterminate Checkbox',
    indeterminate: true
  }
};

/**
 * Disabled unchecked checkbox
 */
export const Disabled: Story = {
  args: {
    label: 'Disabled Checkbox',
    disabled: true
  }
};

/**
 * Disabled checked checkbox
 */
export const DisabledChecked: Story = {
  args: {
    label: 'Disabled Checked',
    checked: true,
    disabled: true
  }
};

/**
 * Checkbox without label
 */
export const NoLabel: Story = {
  args: {
    checked: false
  }
};

/**
 * All checkbox states together for comparison
 */
export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" checked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled Checked" checked disabled />
    </div>
  )
};
