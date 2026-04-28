import type { Meta, StoryObj } from '@storybook/react-vite';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { crosshatch } from '../crosshatch.js';

const meta: Meta = {
  title: 'Fills/Crosshatch',
  parameters: { layout: 'padded' },
};
export default meta;

type Story = StoryObj;

const options: Highcharts.Options = {
  chart: { type: 'column' },
  title: { text: 'Crosshatch fill patterns' },
  xAxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May'] },
  yAxis: { title: { text: 'Value' } },
  plotOptions: {
    column: { pointPadding: 0.1, groupPadding: 0.05 },
  },
  series: [
    { type: 'column' as const, name: 'grid', color: crosshatch.grid('#2563EB'), data: [40, 57, 74, 91, 48] },
    { type: 'column' as const, name: 'diagonalGrid', color: crosshatch.diagonalGrid('#16A34A'), data: [53, 70, 87, 44, 61] },
  ],
  credits: { enabled: false },
};

export const Gallery: Story = {
  render: () => <HighchartsReact highcharts={Highcharts} options={options} />,
};
