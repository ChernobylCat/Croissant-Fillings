"use client";

// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import "@mantine/core/styles.css";

import { createTheme, MantineProvider } from "@mantine/core";
import { ReactNode } from "react";

const theme = createTheme({
  /** Put your mantine theme override here */
});

export default function MantineClientProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MantineProvider withGlobalClasses theme={theme}>
      {children}
    </MantineProvider>
  );
}
