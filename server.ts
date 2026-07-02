import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import app from "./backend/src/app.js";

const PORT = 3000;

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("🚀 [CollabFlow] Mounting Vite HMR development middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // @ts-ignore
    app.use(vite.middlewares);
  } else {
    console.log("📦 [CollabFlow] Serving production bundle from static dist/ folder...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`📡 [CollabFlow] Express + Vite backend listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("💥 [CollabFlow] Startup crash:", err);
});
