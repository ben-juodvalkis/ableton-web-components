import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './able-dial.js';

const meta: Meta = {
  title: 'Controls/Dial',
  component: 'able-dial',
  argTypes: {
    value: { control: { type: 'number' } },
    min: { control: { type: 'number' } },
    max: { control: { type: 'number' } },
    step: { control: { type: 'number' } },
    default: { control: { type: 'number' } },
    label: { control: { type: 'text' } },
    unit: { control: { type: 'text' } },
    showValue: { control: { type: 'boolean' } },
    disabled: { control: { type: 'boolean' } },
  },
  args: {
    value: 64,
    min: 0,
    max: 127,
    step: 0,
    default: 64,
    label: 'Freq',
    unit: '',
    showValue: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: (args) => html`
    <able-dial
      .value=${args.value}
      .min=${args.min}
      .max=${args.max}
      .step=${args.step}
      .default=${args.default}
      label=${args.label}
      unit=${args.unit}
      ?show-value=${args.showValue}
      ?disabled=${args.disabled}
    ></able-dial>
  `,
};

export const ShowingValue: Story = {
  render: () => html`
    <able-dial
      .value=${-6}
      .min=${-70}
      .max=${6}
      .default=${0}
      unit="dB"
      decimals="1"
      show-value
    ></able-dial>
  `,
};

export const Row: Story = {
  render: () => html`
    <div style="display:flex; gap:18px; align-items:flex-start;">
      <able-dial .value=${64} label="Attack"></able-dial>
      <able-dial .value=${100} label="Decay"></able-dial>
      <able-dial .value=${30} label="Sustain"></able-dial>
      <able-dial .value=${80} label="Release"></able-dial>
      <able-dial .value=${50} label="Off" disabled></able-dial>
    </div>
  `,
};
