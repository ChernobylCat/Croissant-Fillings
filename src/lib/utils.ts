import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getBaseUrl = () => {
  if (typeof window !== "undefined") return ""; // browser should use relative url
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`; // SSR should use vercel url
  return `http://localhost:${process.env.PORT ?? 3000}`; // dev SSR should use localhost
};

export const errorHandler = (err: unknown) => {
  if (err instanceof Error) {
    console.error(err);
    throw new Error(`Error: ${err.message}`);
  } else if (typeof err === "string") {
    console.error(err);
    throw new Error(`Error: ${err}`);
  } else {
    console.error(err);
    throw new Error(`Unknown Error: ${JSON.stringify(err)}`);
  }
};
