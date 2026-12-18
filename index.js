const express = require("express");
const os = require("node:os");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT || 3000);
const startedAt = new Date();

app.disable("x-powered-by");
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "healthy",
    app: "nodejs-gitops-cicd",
    version: process.env.APP_VERSION || require("./package.json").version,
    timestamp: new Date().toISOString()
  });
});

app.get("/api/status", (_req, res) => {
  res.json({
    app: "Node.js GitOps Dashboard",
    version: process.env.APP_VERSION || require("./package.json").version,
    environment: process.env.NODE_ENV || "development",
    hostname: os.hostname(),
    platform: process.platform,
    uptimeSeconds: Math.floor(process.uptime()),
    startedAt: startedAt.toISOString(),
    pipeline: [
      { name: "GitHub", detail: "Source code repository", state: "configured" },
      { name: "GitHub Actions", detail: "CI: test, build and publish", state: "configured" },
      { name: "Docker", detail: "Container image build", state: "configured" },
      { name: "Docker Hub", detail: "Container image registry", state: "configured" },
      { name: "Kubernetes", detail: "Application deployment", state: "configured" },
      { name: "Argo CD", detail: "GitOps continuous delivery", state: "configured" }
    ]
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`nodejs-gitops-cicd listening on port ${PORT}`);
  });
}

module.exports = app;
