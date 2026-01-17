"use client";

import { cn } from "@/lib/utils";
import { useUser } from "@clerk/nextjs";
import { Badge, Box, Group, rem, Text, Title } from "@mantine/core";
import { useRouter } from "next/navigation";

type HomeCardProps = {
  label: string;
  desc: string;
  tags: string[];
  route: string;
};

const HomeCard = ({ label, desc, tags, route }: HomeCardProps) => {
  const router = useRouter();
  const user = useUser();
  return (
    <Box
      bg={"#EEEDEB"}
      p={12}
      style={{ border: "1px solid black", borderRadius: rem(8) }}
      onClick={() => {
        user.isSignedIn ? router.push(route) : alert("Must Login!");
      }}
      className={cn({
        "cursor-pointer": user.isSignedIn,
        "cursor-not-allowed": !user.isSignedIn,
      })}
    >
      <Group gap={"xs"}>
        {tags.map((tag, i) => (
          <Badge key={i} color="lime.4" variant="filled">
            {tag}
          </Badge>
        ))}
      </Group>
      <Title>{label}</Title>
      <Text>{desc}</Text>
    </Box>
  );
};

export default HomeCard;
