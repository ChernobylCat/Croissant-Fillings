"use client";

import HomeCard from "@/components/shared/HomeCard";
import { Button } from "@/components/ui/button";
import { NavLinks, NavLinksKey } from "@/constant";
import { trpc } from "@/server/client";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { Box, Flex, Stack, Title } from "@mantine/core";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const hello = trpc.mainRoutes.hello.useQuery();
  return (
    <>
      <Flex
        w={"100%"}
        mb={12}
        align={"center"}
        justify={"space-between"}
        gap={"md"}
      >
        <Box w={"100%"}>
          <Flex w={"100%"} gap={6}>
            <Title>Croissant, Good Luck After That</Title>
            <Image
              src={"/assets/images/saluting-face.png"}
              alt="emoji"
              width={42}
              height={36}
            />
          </Flex>
        </Box>
        <Box w={"100%"} className="flex justify-end">
          <SignedOut>
            <Button onClick={() => router.push("/sign-in")}>Login</Button>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </Box>
      </Flex>

      <Stack>
        {Object.keys(NavLinks.root.routes).map((key, i) => (
          <HomeCard
            desc={NavLinks.root.routes[key as NavLinksKey].description}
            route={NavLinks.root.routes[key as NavLinksKey].self_route}
            tags={NavLinks.root.routes[key as NavLinksKey].tags}
            label={NavLinks.root.routes[key as NavLinksKey].label}
            key={i}
          />
        ))}
      </Stack>

      <div className="mt-5">
        <p>tRPC Debug: </p>
        {hello.data?.greeting}
      </div>

      {/* <SimpleGrid cols={6}>
        {CardLink.map((link, i) => (
          <HomeCard
            desc={link.description}
            route={link.route}
            tags={link.tags}
            title={link.label}
            key={i}
          />
        ))}
      </SimpleGrid> */}
    </>
  );
}
