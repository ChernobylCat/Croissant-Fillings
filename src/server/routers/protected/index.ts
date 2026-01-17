import { publicProcedure, router } from "@/server/trpc";

export const MainProtectedRouter = router({
  protectHello: publicProcedure.query(({ ctx }) => {
    return {
      secret: `Using Protected Auth`,
    };
  }),
});
