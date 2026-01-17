import HomeCard from "@/components/shared/HomeCard";
import { NavLinks, NavLinksAiOpenAiKey } from "@/constant";
import { Stack, Title } from "@mantine/core";
import React from "react";

const OpenAiPage = () => {
  const OpenAiRoutes =
    NavLinks.root.routes.croissant.routes.ai.routes.openai.routes;
  return (
    <>
      <Title mb={12}>Cloudinary 🍪</Title>
      <Stack>
        {Object.keys(OpenAiRoutes).map((key, i) => (
          <HomeCard
            desc={OpenAiRoutes[key as NavLinksAiOpenAiKey].description}
            route={OpenAiRoutes[key as NavLinksAiOpenAiKey].self_route}
            tags={OpenAiRoutes[key as NavLinksAiOpenAiKey].tags}
            label={OpenAiRoutes[key as NavLinksAiOpenAiKey].label}
            key={i}
          />
        ))}
      </Stack>
    </>
  );
};

export default OpenAiPage;
