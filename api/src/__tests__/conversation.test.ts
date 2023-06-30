import supertest from "supertest";
import createServer from "../utils/server";
import * as ConversationService from "../services/conversation.service";

const app = createServer();

const mockedInput = {
  emailInput:
    "Dear Jane Doe,\n\nCongratulations! We are pleased to offer you the position of promotional mascot for Respondo. Please find attached the detailed offer letter.\n\nWe look forward to your positive response.\n\nBest regards,\nRespondo",
};

const generatedEmailPayload = {
  role: "assistant",
  content:
    "Dear Respondo,\n\nThank you for the email and I appreciate the offer as the promotional mascot for Respondo. I am excited about the opportunity and would like to express my gratitude for considering me for this role.\n\nI have reviewed the attached offer letter and am satisfied with the terms and conditions mentioned. The position seems to align perfectly with my skills and interests, and I believe I can contribute effectively to Respondo's promotional activities.\n\nI am thrilled to accept the position as the promotional mascot for Respondo. Please let me know what the next steps are and when I can expect to join the team. I am available for any further discussions or paperwork required.\n\nOnce again, I am grateful for this opportunity and I look forward to contributing to Respondo's success.\n\nBest regards,\nJane Doe",
};

describe("POST /api/conversation/generateEmailResponse", () => {
  describe("given the request body being invalid", () => {
    it("should return status code 400 and json containing the error message", async () => {
      const { statusCode, body } = await supertest(app)
        .post("/api/conversation/generateEmailResponse")
        .send();

      expect(statusCode).toBe(400);

      expect(body).toEqual([
        {
          code: "invalid_type",
          expected: "string",
          received: "undefined",
          path: ["body", "emailInput"],
          message: "emailInput is required",
        },
      ]);
    });
  });

  describe("given the request body being valid", () => {
    it("should return status code 200 and json containing the data response", async () => {
      const createConversationServiceMock = jest
        .spyOn(ConversationService, "generateResponse")
        // @ts-ignore
        .mockReturnValueOnce(generatedEmailPayload);

      const { statusCode, body } = await supertest(app)
        .post("/api/conversation/generateEmailResponse")
        .send(mockedInput);

      expect(statusCode).toBe(200);

      expect(body).toEqual(generatedEmailPayload);

      expect(createConversationServiceMock).toHaveBeenCalledWith(
        mockedInput.emailInput
      );
    });
  });
});
