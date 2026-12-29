import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { app } from "./app.js";

test("health check says ok", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});

test("programs list is not empty", async () => {
  const res = await request(app).get("/api/programs");
  assert.equal(res.status, 200);
  assert.ok(res.body.length > 0);
});

test("every program has a name, a closing date and a link", async () => {
  const res = await request(app).get("/api/programs");
  for (const program of res.body) {
    assert.ok(program.name);
    assert.match(program.closesOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(program.url, /^https:\/\//);
  }
});