import express from "express";
import "dotenv/config"
import router from "./routes";

const app = express();
const PORT = process.env.SERVER_PORT;

app.use(router)

app.listen(PORT, () => {
  console.log(`🚀 Server running on: ${process.env.SERVER_URL}:${process.env.SERVER_PORT}`);
});

export default app;
