import type { Meta, StoryObj } from '@storybook/react-vite';

import { fn } from 'storybook/test';

import { FitTrackerIcon } from '../../icons';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Icons/FitTrackerIcon',
    parameters: {
    height: 240,
    width: 256,
  },
  component: FitTrackerIcon,
} satisfies Meta<typeof FitTrackerIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {};
