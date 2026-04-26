import { createClient } from "redis";

export const redisClient = createClient({
  url: "redis://localhost:9000",
});

redisClient.on("connect", () =>
  console.log("🚀 Redis Connected Locally via Docker"),
);
redisClient.on("error", (err) => console.error("Redis Error:", err));

export const connectRedis = async () => {
  await redisClient.connect();
};
