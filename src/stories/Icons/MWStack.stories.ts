import type { Meta, StoryObj } from '@storybook/react-vite';

import { MWStack } from '../../icons';

const meta = {
  title: 'Icons/MWStack',
  component: MWStack,
  parameters: {
    height: 240,
    width: 256,
  },
} satisfies Meta<typeof MWStack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};