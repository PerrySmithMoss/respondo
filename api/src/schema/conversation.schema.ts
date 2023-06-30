import { object, string, TypeOf } from "zod";

export const generateEmailResponseSchema = object({
  body: object({
    emailInput: string({
      required_error: "emailInput is required",
    }),
  }),
});

export type generateEmailResponseInput = TypeOf<
  typeof generateEmailResponseSchema
>;
