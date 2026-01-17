"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm, SubmitHandler } from "react-hook-form";
import React, { useState } from "react";
import { Title } from "@mantine/core";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  prompt: z.string(),
  model: z.string(),
});

const DallEPage = () => {
  const [selectedModel, setselectedModel] = useState<string>();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
      model: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const body = {
      ...values,
      model: selectedModel,
    };

    console.log(body);
  };

  return (
    <>
      <Button onClick={() => console.log("")}>Check Form Error</Button>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-6 justify-center w-full items-center ">
            <Title>OpenAI - DALL·E</Title>
            <Separator className="max-w-sm" />

            <FormField
              control={form.control}
              name="prompt"
              render={({ field }) => (
                <FormItem className="w-full max-w-sm">
                  <FormLabel>Prompt</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormDescription>Type your prompt here</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Select onValueChange={(e) => setselectedModel(e)}>
                <SelectTrigger>
                  <SelectValue placeholder="Models" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dall-e-2">Dall-e 2</SelectItem>
                  <SelectItem value="dall-e-3">Dall-e 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="max-w-sm w-full" type="submit">
              Submit
            </Button>
          </div>
        </form>
      </Form>
      <div className="flex flex-col items-center w-full mt-12">
        <div className="max-w-sm w-full  ">
          <Title>Result</Title>
          <Separator className="max-w-sm" />
          <Image
            src={"/assets/images/generated_image_test.webp"}
            alt="image"
            width={1024}
            height={1024}
          />
        </div>
      </div>
    </>
  );
};

export default DallEPage;
