import { object, string, TypeOf } from "zod";

export const generateEmailResponseSchema = object({
  body: object({
    emailInput: string({
      required_error: "Body of the request must contain `emailInput` as JSON string",
    }),
  }),
});

export type generateEmailResponseInput = TypeOf<
  typeof generateEmailResponseSchema
>;
