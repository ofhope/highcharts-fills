import type { Meta, StoryObj } from '@storybook/react-vite';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { dots } from '../dots.js';

const meta: Meta = {
  title: 'Fills/Dots',
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj;

const options: Highcharts.Options = {
  chart: { type: 'column' },
  title: { text: 'Dots fill patterns' },
  xAxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
  yAxis: { title: { text: 'Value' } },
  plotOptions: {
    column: { pointPadding: 0.1, groupPadding: 0.05 },
  },
  series: [
    { type: 'column' as const, name: 'dotsSmall', color: dots.dotsSmall('#2563EB'), data: [40, 57, 74, 91, 48] },
    { type: 'column' as const, name: 'dotsMedium', color: dots.dotsMedium('#16A34A'), data: [53, 70, 87, 44, 61] },
    { type: 'column' as const, name: 'dotsLarge', color: dots.dotsLarge('#DC2626'), data: [66, 83, 40, 57, 74] },
  ],
  credits: { enabled: false },
};

export const Gallery: Story = {
  render: () => <HighchartsReact highcharts={Highcharts} options={options} />,
};
