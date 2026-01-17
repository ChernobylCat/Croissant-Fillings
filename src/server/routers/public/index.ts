import { publicProcedure, router } from "@/server/trpc";

export const MainPublicRouter = router({
  hello: publicProcedure.query(({ ctx }) => {
    return {
      greeting: `Hello!`,
    };
  }),
});
