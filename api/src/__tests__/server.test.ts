import supertest from "supertest";
import createServer from "../utils/server";

const app = createServer();

describe("GET /", () => {
  it("should return status code 200 and a response message of 'Yo!'", async () => {
    const { statusCode, body } = await supertest(app).get("/");

    expect(statusCode).toBe(200);

    expect(body.message).toBe("Yo!");
  });
});
