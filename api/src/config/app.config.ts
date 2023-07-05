import "dotenv/config";

const config = {
  isProduction: process.env.NODE_ENV! === "production",

  serverURL: process.env.SERVER_URL,
  serverPort: process.env.PORT,

  openAiKey: process.env.OPEN_AI_KEY,
};

export default config;
