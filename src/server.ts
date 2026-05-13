// import { Server } from "http";
// import config from "./config";
// import app from "./app";
// import dbConnect from "./config/db-connect";

// async function main() {

//   // Connect to Database
//   await dbConnect();

//   const server: Server = app.listen(config.port, () => {
//     console.log(`server is runing in port ${config.port}`);
//   });
// }
// main();

import { createServer, Server as HttpServer } from "http";
import app from "./app";
import config from "./config";
import dbConnect from "./config/db-connect";
import { setupSocket } from "./config/socket";

let server: HttpServer;

async function bootstrap() {
  try {
    // Database connction
    await dbConnect();

    server = createServer(app);
    setupSocket(server);

    server.listen(config.port, () => {
      console.log(`🚀 CanvasFlow running on port ${config.port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

// Global Rejection Handler (Needs access to the 'server' variable above)
process.on("unhandledRejection", (error) => {
  console.log("🔴 Unhandled Rejection detected. Closing server...");
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});

// Global Exception Handler
process.on("uncaughtException", (error) => {
  console.log("🔴 Uncaught Exception detected. Shutting down...");
  console.error(error);
  process.exit(1);
});

bootstrap();
