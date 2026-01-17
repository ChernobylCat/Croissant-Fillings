export const S3_ACCESS_KEY_ID = process.env.S3_ACCESS_KEY_ID;
export const S3_SECRET_ACCESS_KEY = process.env.S3_SECRET_ACCESS_KEY;
export const OPEN_AI_SECRET_KEY = process.env.OPEN_AI_SECRET_KEY;
export const CLERK_WEBHOOK_SECRET_KEY = process.env.CLERK_WEBHOOK_SECRET_KEY;
export const CLERK_WEBHOOK_SECRET_KEY_DEV =
  process.env.CLERK_WEBHOOK_SECRET_KEY_DEV;
export const MONGODB_URI = process.env.MONGODB_URI;

// export const CardLink = [
//   {
//     label: "OpenAI Dall-E 2",
//     route: "/croissant/ai/openai/dall-e",
//     tags: ["OpenAI", "Dall-E 2", "Image", "Generation", "Promt", "Form"],
//     description:
//       "Using OpenAI Dall-E 2 as an API to Build Such a Good Image Generation.",
//   },
//   {
//     label: "OpenAI Dall-E 3",
//     route: "/croissant/ai/openai/dall-e",
//     tags: ["OpenAI", "Dall-E 3", "Image", "Generation", "Promt", "Form"],
//     description:
//       "Using OpenAI Dall-E 3 as an API to Build Such a Good Image Generation.",
//   },
//   {
//     label: "Replicate Upscale",
//     route: "/croissant/ai/replicate/upscale-image",
//     tags: ["Replicate", "Image", "Upscale", "Uploading"],
//     description: "Replicate Upscaler Image by an API",
//   },
//   {
//     label: "AWS S3 Object Upload Test",
//     route: "/croissant/cloud-platform/aws/s3-test-upload",
//     tags: ["AWS", "S3", "Form", "Uploading"],
//     description: "Using AWS S3 as Primary Storage For Files.",
//   },
//   {
//     label: "CRUD Using Mongoose",
//     route: "/croissant/crud/mongoose",
//     tags: ["AWS", "S3", "Form", "Uploading"],
//     description: "Using AWS S3 as Primary Storage For Files.",
//   },
//   {
//     label: "CRUD Using PostgreSQL",
//     route: "/croissant/crud/postgresql",
//     tags: ["AWS", "S3", "Form", "Uploading"],
//     description: "Using AWS S3 as Primary Storage For Files.",
//   },
//   {
//     label: "CRUD Using MySQL",
//     route: "/croissant/crud/mysql",
//     tags: ["AWS", "S3", "Form", "Uploading"],
//     description: "Using AWS S3 as Primary Storage For Files.",
//   },
//   {
//     label: "CRUD Using SQLite",
//     route: "/croissant/crud/sqlite",
//     tags: ["AWS", "S3", "Form", "Uploading"],
//     description: "Using AWS S3 as Primary Storage For Files.",
//   },
// ];

export const NavLinks = {
  // auth: {
  //   self_route: "/auth",
  //   label: "Authentication",
  //   tags: ["login", "logout", "auth"],
  //   description: "Handles user authentication including sign-in and sign-out.",
  //   routes: {},
  //   // routes: [
  //   //   {
  //   //     path: "/auth/sign-in",
  //   //     label: "Sign In",
  //   //     tags: ["login", "access"],
  //   //     description: "Page for user sign-in.",
  //   //   },
  //   //   {
  //   //     path: "/auth/sign-out",
  //   //     label: "Sign Out",
  //   //     tags: ["logout", "exit"],
  //   //     description: "Page for user sign-out.",
  //   //   },
  //   // ],
  // },
  root: {
    self_route: "/",
    label: "Root",
    tags: ["main", "base"],
    description: "Root directory for application routes.",
    routes: {
      croissant: {
        self_route: "/croissant",
        label: "Croissant",
        tags: ["croissant", "app"],
        description: "Main croissant application structure.",
        routes: {
          ai: {
            self_route: "/croissant/ai",
            label: "AI",
            tags: ["ai", "artificial intelligence"],
            description: "AI-related functionalities and integrations.",
            routes: {
              cloudinary: {
                self_route: "/croissant/ai/cloudinary",
                label: "Cloudinary",
                tags: ["cloud", "media"],
                description:
                  "Integration with Cloudinary for media management.",
                routes: {
                  "image-restore": {
                    self_route: "/croissant/ai/cloudinary/image-restore",
                    label: "Image Restore",
                    tags: ["image", "restoration"],
                    description: "AI image restoration feature.",
                  },
                  "generative-fill": {
                    self_route: "/croissant/ai/cloudinary/generative-fill",
                    label: "Generative Fill",
                    tags: ["image", "generation", "prompt"],
                    description: "AI image generative fill feature.",
                  },
                  "object-remover": {
                    self_route: "/croissant/ai/cloudinary/object-remover",
                    label: "Object Remover",
                    tags: ["image", "remove", "prompt"],
                    description: "AI image object remover feature.",
                  },
                  "object-recolor": {
                    self_route: "/croissant/ai/cloudinary/object-recolor",
                    label: "Object Recolor",
                    tags: ["image", "prompt", "recolor"],
                    description: "AI image object recolor feature.",
                  },
                  "background-remover": {
                    self_route: "/croissant/ai/cloudinary/background-remover",
                    label: "Background Remover",
                    tags: ["ai", "api", "image", "remove", "background"],
                    description: "AI image background remover feature.",
                  },
                },
              },
              openai: {
                self_route: "/croissant/ai/openai",
                label: "OpenAI",
                tags: ["ai", "openai"],
                description: "OpenAI integrations and features.",
                routes: {
                  "dall-e": {
                    self_route: "/croissant/ai/openai/dall-e",
                    label: "DALL-E",
                    tags: ["image", "generation"],
                    description: "DALL-E image generation feature.",
                  },
                },
              },
              replicate: {
                self_route: "/croissant/ai/replicate",
                label: "Replicate",
                tags: ["ai", "replication"],
                description: "Replicate AI model interactions.",
                routes: {
                  "generate-sticker": {
                    self_route: "/croissant/ai/replicate/generate-sticker",
                    label: "Generate Sticker",
                    tags: [
                      "sticker",
                      "generation",
                      "prompt",
                      "ai",
                      "api",
                      "form",
                    ],
                    description: "Tool to generate stickers from images.",
                  },
                  "remove-background": {
                    self_route: "/croissant/ai/replicate/remove-background",
                    label: "Remove Background",
                    tags: [
                      "background",
                      "remove",
                      "image",
                      "ai",
                      "api",
                      "form",
                      "upload",
                    ],
                    description: "Remove background from images.",
                  },
                  "upscale-image": {
                    self_route: "/croissant/ai/replicate/upscale-image",
                    label: "Upscale Image",
                    tags: ["image", "upscale", "ai", "api", "form", "upload"],
                    description: "Enhance image resolution and quality.",
                  },
                },
              },
            },
          },
          chatbot: {
            self_route: "/croissant/chatbot",
            label: "Chatbot",
            tags: ["chat", "bot"],
            description: "Chatbot functionalities and interactions.",
          },
          "cloud-platform": {
            self_route: "/croissant/cloud-platform",
            label: "Cloud Platform",
            tags: ["cloud", "platform"],
            description: "Cloud platform integrations and services.",
            routes: [
              {
                self_route: "/croissant/cloud-platform/aws",
                label: "AWS",
                tags: ["aws", "amazon"],
                description: "Amazon Web Services integrations.",
                s3TestUpload: {
                  path: "/croissant/cloud-platform/aws/s3-test-upload",
                  label: "S3 Test Upload",
                  tags: ["s3", "upload"],
                  description: "Test upload feature to Amazon S3.",
                },
              },
              {
                path: "/croissant/cloud-platform/gcp",
                label: "GCP",
                tags: ["gcp", "google"],
                description: "Google Cloud Platform integrations.",
              },
            ],
          },
          crud: {
            self_route: "/croissant/crud",
            label: "CRUD",
            tags: ["create", "read", "update", "delete"],
            description: "CRUD operations with different databases.",
            routes: [
              {
                path: "/croissant/crud/mongoose",
                label: "Mongoose",
                tags: ["mongodb", "mongoose"],
                description: "CRUD operations using Mongoose.",
              },
              {
                path: "/croissant/crud/mysql",
                label: "MySQL",
                tags: ["database", "mysql"],
                description: "CRUD operations with MySQL database.",
              },
              {
                path: "/croissant/crud/postgresql",
                label: "PostgreSQL",
                tags: ["database", "postgresql"],
                description: "CRUD operations with PostgreSQL database.",
              },
              {
                path: "/croissant/crud/sqlite",
                label: "SQLite",
                tags: ["database", "sqlite"],
                description: "CRUD operations with SQLite database.",
              },
            ],
          },
          "form-fundamental": {
            self_route: "/croissant/form-fundamental",
            label: "Form Fundamental",
            tags: ["form", "input"],
            description: "Basic form handling and validation.",
          },
          "table-fundamental": {
            self_route: "/croissant/table-fundamental",
            label: "Table Fundamental",
            tags: ["table", "data"],
            description: "Fundamentals of table usage and display.",
          },
          "upload-fundamental": {
            self_route: "/croissant/upload-fundamental",
            label: "Upload Fundamental",
            tags: ["upload", "file"],
            description: "Basic file upload functionalities.",
          },
          websocket: {
            self_route: "/croissant/websocket",
            label: "WebSocket",
            tags: ["websocket", "realtime"],
            description: "WebSocket connections and real-time communication.",
          },
        },
      },
    },
  },
};

export type NavLinksKey = keyof typeof NavLinks.root.routes;
export type NavLinksCroissantKey =
  keyof typeof NavLinks.root.routes.croissant.routes;
export type NavLinksAiKey =
  keyof typeof NavLinks.root.routes.croissant.routes.ai.routes;
export type NavLinksAiCloudinaryKey =
  keyof typeof NavLinks.root.routes.croissant.routes.ai.routes.cloudinary.routes;
export type NavLinksAiOpenAiKey =
  keyof typeof NavLinks.root.routes.croissant.routes.ai.routes.openai.routes;
export type NavLinksAiReplicateKey =
  keyof typeof NavLinks.root.routes.croissant.routes.ai.routes.replicate.routes;
export type NavLinksChatBotKey =
  keyof typeof NavLinks.root.routes.croissant.routes.chatbot;
export type NavLinksCloudPlatformKey =
  keyof (typeof NavLinks.root.routes.croissant.routes)["cloud-platform"]["routes"];
export type NavLinksCrudKey =
  keyof typeof NavLinks.root.routes.croissant.routes.crud.routes;
export type NavLinksFormFunKey =
  keyof (typeof NavLinks.root.routes.croissant.routes)["form-fundamental"];
export type NavLinksTableFunKey =
  keyof (typeof NavLinks.root.routes.croissant.routes)["table-fundamental"];
export type NavLinksUploadFunKey =
  keyof (typeof NavLinks.root.routes.croissant.routes)["upload-fundamental"];
export type NavLinksWebSocketKey =
  keyof typeof NavLinks.root.routes.croissant.routes.websocket;
