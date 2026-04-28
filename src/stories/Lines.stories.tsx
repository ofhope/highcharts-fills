import type { Meta, StoryObj } from '@storybook/react-vite';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { lines } from '../lines.js';

const meta: Meta = {
  title: 'Fills/Lines',
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj;

const options: Highcharts.Options = {
  chart: { type: 'column' },
  title: { text: 'Lines fill patterns' },
  xAxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
  yAxis: { title: { text: 'Value' } },
  plotOptions: {
    column: { pointPadding: 0.1, groupPadding: 0.05 },
  },
  series: [
    { type: 'column' as const, name: 'diagonal', color: lines.diagonal('#2563EB'), data: [40, 57, 74, 91, 48] },
    { type: 'column' as const, name: 'diagonalReverse', color: lines.diagonalReverse('#16A34A'), data: [53, 70, 87, 44, 61] },
    { type: 'column' as const, name: 'horizontal', color: lines.horizontal('#DC2626'), data: [66, 83, 40, 57, 74] },
    { type: 'column' as const, name: 'vertical', color: lines.vertical('#D97706'), data: [79, 96, 53, 70, 87] },
  ],
  credits: { enabled: false },
};

export const Gallery: Story = {
  render: () => <HighchartsReact highcharts={Highcharts} options={options} />,
};
