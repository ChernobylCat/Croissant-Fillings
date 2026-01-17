import { OPEN_AI_SECRET_KEY, S3_SECRET_ACCESS_KEY } from "@/constant";
import AWS from "aws-sdk";
import OpenAI from "openai";

const openAi = new OpenAI({
  apiKey: OPEN_AI_SECRET_KEY,
});

const s3 = new AWS.S3({
  credentials: {
    accessKeyId: S3_SECRET_ACCESS_KEY!,
    secretAccessKey: S3_SECRET_ACCESS_KEY!,
  },
  region: "ap-southeast-2",
});

type openAiImageGenerationProps = {
  prompt: string;
  model: OpenAI.Images.ImageModel;
  n: number;
};

export const openAiImageGeneration = async ({
  prompt,
  model,
  n,
}: openAiImageGenerationProps) => {
  const res = await openAi.images.generate({
    prompt,
    model,
    n,
    quality: "standard",
    size: "256x256",
    response_format: "b64_json",
  });

  console.log("Image Generation Response: ", res);

  return res;
};
