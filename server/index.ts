import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    next();
  });

  app.get("/healthz", (_req, res) => {
    res.status(200).json({ status: "ok", mode: "static-demo" });
  });

  app.use(express.static(staticPath, { fallthrough: true, index: "index.html" }));

  // Express 5 no longer accepts the legacy "*" string route pattern.
  app.use((req, res, next) => {
    if ((req.method !== "GET" && req.method !== "HEAD") ||
        !req.accepts("html") ||
        path.extname(req.path)) {
      next();
      return;
    }
    res.sendFile(path.join(staticPath, "index.html"), (error) => {
      if (error) next(error);
    });
  });

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  const port = Number(process.env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  server.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
  });

  const shutdown = (signal: string) => {
    console.log(`${signal} received; closing HTTP server`);
    server.close((error) => {
      if (error) {
        console.error("Error while closing server:", error);
        process.exitCode = 1;
      }
    });
  };
  process.once("SIGTERM", () => shutdown("SIGTERM"));
  process.once("SIGINT", () => shutdown("SIGINT"));
}

startServer().catch((error: unknown) => {
  console.error("Server startup failed:", error);
  process.exitCode = 1;
});
