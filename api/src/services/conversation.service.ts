import { openAi } from "../lib/openAi";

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
      throw new Error(error.response.data);
    } else {
      console.error(error.message);
      throw new Error(error.message);
    }
  }
}
