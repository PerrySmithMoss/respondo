import express from "express";
import router from "../routes";
import cors from "cors";

function createServer() {
  const app = express();

  app.use(express.json());

  app.use(cors())

  app.use(router);

  return app;
}

export default createServer;
