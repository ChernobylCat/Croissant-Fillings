import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  console.log("Hello World!");
  let WEBHOOK_SECRET;
  if (process.env.NODE_ENV === "production") {
    WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET_KEY;
  } else {
    WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET_KEY_DEV;
  }

  console.log("WEBHOOK_SECRET: ", WEBHOOK_SECRET, process.env.NODE_ENV);
  return new Response("Hello Response", { status: 200 });
}
