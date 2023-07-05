import { Configuration, OpenAIApi } from "openai";
import appConfig from "../config/app.config";

const config = new Configuration({
  apiKey: appConfig.openAiKey,
});

export const openAi = new OpenAIApi(config);
