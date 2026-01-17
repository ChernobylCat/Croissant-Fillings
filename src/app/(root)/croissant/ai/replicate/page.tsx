import HomeCard from "@/components/shared/HomeCard";
import { NavLinks, NavLinksAiReplicateKey } from "@/constant";
import { Stack, Title } from "@mantine/core";
import React from "react";

const ReplicaPage = () => {
  const OpenReplicateRoutes =
    NavLinks.root.routes.croissant.routes.ai.routes.replicate.routes;
  return (
    <>
      <Title mb={12}>Cloudinary 🍪</Title>
      <Stack>
        {Object.keys(OpenReplicateRoutes).map((key, i) => (
          <HomeCard
            desc={
              OpenReplicateRoutes[key as NavLinksAiReplicateKey].description
            }
            route={
              OpenReplicateRoutes[key as NavLinksAiReplicateKey].self_route
            }
            tags={OpenReplicateRoutes[key as NavLinksAiReplicateKey].tags}
            label={OpenReplicateRoutes[key as NavLinksAiReplicateKey].label}
            key={i}
          />
        ))}
      </Stack>
    </>
  );
};

export default ReplicaPage;
