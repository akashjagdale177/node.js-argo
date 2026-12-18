const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../index");

test("GET /health returns healthy status", async () => {
  const server = app.listen(0);

  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, "healthy");
    assert.equal(data.app, "nodejs-gitops-cicd");
  } finally {
    server.close();
  }
});

test("GET /api/status returns pipeline information", async () => {
  const server = app.listen(0);

  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/api/status`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.app, "Node.js GitOps Dashboard");
    assert.ok(Array.isArray(data.pipeline));
    assert.ok(data.pipeline.length >= 6);
  } finally {
    server.close();
  }
});

test("GET / serves dashboard HTML", async () => {
  const server = app.listen(0);

  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /DevOps Dashboard/);
  } finally {
    server.close();
  }
});
