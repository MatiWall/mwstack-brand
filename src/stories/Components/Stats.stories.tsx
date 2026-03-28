import type { Meta, StoryObj } from '@storybook/react-vite';

import { ThemeProvider } from '@mui/material';
import { lightTheme, darkTheme } from '../../theme';
import { Stats } from '../../components';
import DumbbellIcon from '@mui/icons-material/FitnessCenter';
// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
  title: 'Components/Stats',
  component: Stats,
  decorators: [
    (Story, context) => {
      const {parameters} = context;
      return (
      <ThemeProvider theme={parameters.theme || lightTheme}>
          <Story />
      </ThemeProvider>
      );
    },
  ],
} satisfies Meta<typeof Stats>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
  args: {
    title: "Calories",
    value: "820",
    change: "+180",
    icon: <DumbbellIcon />
  },
  parameters: {
    theme: lightTheme,
  },
};

export const Dark: Story = {
  args: {
    title: "Calories",
    value: "820",
    change: "+180",
    icon: <DumbbellIcon />,
  },
  parameters: {
    theme: darkTheme,
  },
};
