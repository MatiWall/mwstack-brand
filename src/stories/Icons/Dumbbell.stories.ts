import type { Meta, StoryObj } from '@storybook/react-vite';

import { Dumbbell } from '../../icons';

const meta = {
  title: 'Icons/Dumbbell',
  component: Dumbbell,
  parameters: {
    height: 240,
    width: 256,
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Dumbbell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};