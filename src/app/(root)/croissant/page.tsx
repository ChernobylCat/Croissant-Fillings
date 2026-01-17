import HomeCard from "@/components/shared/HomeCard";
import { NavLinks, NavLinksCroissantKey } from "@/constant";
import { Stack, Title } from "@mantine/core";
import React from "react";

const CroissantPage = () => {
  const CroissantRoutes = NavLinks.root.routes.croissant.routes;
  return (
    <>
      <Title mb={12}>Croissant Fillings 🍪</Title>
      <Stack>
        {Object.keys(CroissantRoutes).map((key, i) => (
          <HomeCard
            desc={CroissantRoutes[key as NavLinksCroissantKey].description}
            route={CroissantRoutes[key as NavLinksCroissantKey].self_route}
            tags={CroissantRoutes[key as NavLinksCroissantKey].tags}
            label={CroissantRoutes[key as NavLinksCroissantKey].label}
            key={i}
          />
        ))}
      </Stack>
    </>
  );
};

export default CroissantPage;
