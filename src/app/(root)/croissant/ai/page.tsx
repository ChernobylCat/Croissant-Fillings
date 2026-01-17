import HomeCard from "@/components/shared/HomeCard";
import { NavLinks, NavLinksAiKey } from "@/constant";
import { Stack, Title } from "@mantine/core";
import React from "react";

const AiPage = () => {
  const AiRoutes = NavLinks.root.routes.croissant.routes.ai.routes;
  return (
    <>
      <Title mb={12}>Croissant Fillings 🍪</Title>
      <Stack>
        {Object.keys(AiRoutes).map((key, i) => (
          <HomeCard
            desc={AiRoutes[key as NavLinksAiKey].description}
            route={AiRoutes[key as NavLinksAiKey].self_route}
            tags={AiRoutes[key as NavLinksAiKey].tags}
            label={AiRoutes[key as NavLinksAiKey].label}
            key={i}
          />
        ))}
      </Stack>
    </>
  );
};

export default AiPage;
