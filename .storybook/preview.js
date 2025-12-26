// .storybook/preview.js
import React from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

/** @type { import('@storybook/react-webpack5').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  // ⭐ Global decorators (applied to every story)
  decorators: [
    (Story, context) => (
      <DndProvider backend={HTML5Backend}>
        <Story {...context} />
      </DndProvider>
    ),
  ],
};

export default preview;
