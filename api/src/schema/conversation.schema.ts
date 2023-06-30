import { object, string, TypeOf } from "zod";

export const generateEmailResponseSchema = object({
  body: object({
    email: string({
      required_error: "Email is required",
    }),
  }),
});

export type generateEmailResponseInput = TypeOf<
  typeof generateEmailResponseSchema
>;
