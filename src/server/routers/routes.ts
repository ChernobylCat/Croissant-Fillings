import { publicProcedure, router } from "@/server/trpc";

export const MainRoutes = router({
  hello: publicProcedure.query(({ ctx }) => {
    return {
      greeting: `Hello!`,
    };
  }),
});
