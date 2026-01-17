import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ColorSchemeScript } from "@mantine/core";
import MantineClientProvider from "@/providers/MantineClientProvider";
import "./globals.css";
import ClerkClientProvider from "@/providers/ClerkClientProvider";
import TrpcClientProvider from "@/providers/TrpcClientProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Croissant Fillings",
  description: "Private Shit",
  icons: "/assets/logo/Croissant.svg",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <ClerkClientProvider>
      <html lang="en">
        <head>
          <ColorSchemeScript />
        </head>
        <body className={inter.className}>
          <TrpcClientProvider>
            <MantineClientProvider>{children}</MantineClientProvider>
          </TrpcClientProvider>
        </body>
      </html>
    </ClerkClientProvider>
  );
};

export default RootLayout;
