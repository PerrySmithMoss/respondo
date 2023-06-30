import "dotenv/config";
import createServer from "./utils/server";

const PORT = process.env.SERVER_PORT;

const app = createServer();

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on: ${process.env.SERVER_URL}:${process.env.SERVER_PORT}`
  );
});
