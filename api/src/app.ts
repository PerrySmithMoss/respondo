import createServer from "./utils/server";
import config from "./config/app.config";

const app = createServer();

app.listen(config.serverPort, () => {
  console.log(`🚀 Server running on: ${config.serverURL}:${config.serverPort}`);
});
