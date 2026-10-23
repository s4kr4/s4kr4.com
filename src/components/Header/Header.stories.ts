import Header from "@/components/Header";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
