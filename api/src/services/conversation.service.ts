import { openAi } from "../lib/openAi";
import { APIError } from "../shared/classes/ApiError";
import { BaseError } from "../shared/classes/BaseError";

export async function generateResponse(input: string) {
  try {
    const response = await openAi.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "user",
          content: `Can you help me respond to the following email? ${input}`,
        },
      ],
    });

    const completion = response.data.choices[0].message;

    return completion;
  } catch (error: any) {
    if (error.response) {
      console.error(`${error.response.status}: ${error.response.data}`);
      throw new APIError(error.response.data);
    } else {
      console.error(error.message);
      throw new BaseError(error.message);
    }
  }
}
