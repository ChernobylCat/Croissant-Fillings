"use client";

import { Paper } from "@mantine/core";
import React, { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return <Paper p={24}>{children}</Paper>;
};

export default layout;
