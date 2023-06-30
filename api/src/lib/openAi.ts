import "dotenv/config";
import { Configuration, OpenAIApi } from "openai";

const OPEN_API_KEY = process.env.OPEN_AI_KEY;

const config = new Configuration({
  apiKey: OPEN_API_KEY,
});

export const openAi = new OpenAIApi(config);
