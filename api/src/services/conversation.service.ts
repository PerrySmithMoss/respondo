import { openAi } from "../lib/openAi";
import { BaseError } from "../shared/errors/BaseError";
import { HttpStatusCode } from "../shared/types/http";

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
      console.error(`${error.response.status}: ${error.response.data.error.message}`);
      throw new BaseError(error.response.data.error.message, HttpStatusCode.INTERNAL_SERVER, false);
    } else {
      console.error(error.message);
      throw new BaseError(error.message, HttpStatusCode.INTERNAL_SERVER, false);
    }
  }
}
