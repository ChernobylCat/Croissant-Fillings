import { openAiImageGeneration } from "@/server/actions/ai/openai";
import { publicProcedure, router } from "@/server/trpc";
import { z } from "zod";

const OpenAiRoutes = router({
  imageGeneration: publicProcedure
    .input(
      z.object({
        prompt: z.string(),
        model: z.enum(["dall-e-2", "dall-e-3"]),
        n: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      await openAiImageGeneration({ ...input });
    }),
});
