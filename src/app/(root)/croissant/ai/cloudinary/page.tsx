import HomeCard from "@/components/shared/HomeCard";
import { NavLinks, NavLinksAiCloudinaryKey } from "@/constant";
import { Stack, Title } from "@mantine/core";
import React from "react";

const CloudinaryPage = () => {
  const CloudinaryRoutes =
    NavLinks.root.routes.croissant.routes.ai.routes.cloudinary.routes;
  return (
    <>
      <Title mb={12}>Cloudinary 🍪</Title>
      <Stack>
        {Object.keys(CloudinaryRoutes).map((key, i) => (
          <HomeCard
            desc={CloudinaryRoutes[key as NavLinksAiCloudinaryKey].description}
            route={CloudinaryRoutes[key as NavLinksAiCloudinaryKey].self_route}
            tags={CloudinaryRoutes[key as NavLinksAiCloudinaryKey].tags}
            label={CloudinaryRoutes[key as NavLinksAiCloudinaryKey].label}
            key={i}
          />
        ))}
      </Stack>
    </>
  );
};

export default CloudinaryPage;
