import "../src/styles/globals.css";
import React, { createContext, useContext, type ReactNode } from "react";
import type { Decorator, Preview } from "@storybook/react-vite";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";

const StoryContext = createContext<(() => ReactNode) | undefined>(undefined);

function RenderStory() {
  const storyFn = useContext(StoryContext);
  if (!storyFn) throw new Error("Story not found");
  return <>{storyFn()}</>;
}

const storyPath = "/__story__";
const rootRoute = createRootRoute();
const storyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: storyPath,
  component: RenderStory,
});
rootRoute.addChildren([storyRoute]);

const storyRouter = createRouter({
  routeTree: rootRoute,
  history: createMemoryHistory({ initialEntries: [storyPath] }),
});

const withRouter: Decorator = (storyFn, _context) => (
  <StoryContext.Provider value={storyFn}>
    <RouterProvider router={storyRouter} />
  </StoryContext.Provider>
);

const preview: Preview = {
  decorators: [withRouter],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
