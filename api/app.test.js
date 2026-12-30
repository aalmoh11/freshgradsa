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

test("every program has a name, a link, and a closing date or null", async () => {
  const res = await request(app).get("/api/programs");
  for (const program of res.body) {
    assert.ok(program.name);
    assert.ok(["bootcamp", "gdp"].includes(program.type));
    assert.match(program.url, /^https:\/\//);
    if (program.closesOn !== null) {
      assert.match(program.closesOn, /^\d{4}-\d{2}-\d{2}$/);
    }
  }
});

test("every page has the date it was last checked", async () => {
  const { checkedOn } = (await request(app).get("/api/jobs")).body;
  for (const page of ["bootcamps", "gdps", "certificates"]) {
    assert.match(checkedOn[page], /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("program ids are not repeated, and start dates are dates", async () => {
  const programs = (await request(app).get("/api/programs")).body;
  assert.equal(new Set(programs.map((program) => program.id)).size, programs.length);
  for (const program of programs.filter((p) => p.startsOn)) {
    assert.match(program.startsOn, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test("every job points to certificates that exist", async () => {
  const { jobs } = (await request(app).get("/api/jobs")).body;
  const certificates = (await request(app).get("/api/certificates")).body;
  const ids = certificates.map((certificate) => certificate.id);
  assert.ok(jobs.length > 0);
  for (const job of jobs) {
    assert.ok(job.certificates.length > 0, job.title);
    for (const id of job.certificates) assert.ok(ids.includes(id), id);
  }
});

test("every bootcamp points to jobs that exist", async () => {
  const { jobs } = (await request(app).get("/api/jobs")).body;
  const programs = (await request(app).get("/api/programs")).body;
  const ids = jobs.map((job) => job.id);
  for (const program of programs.filter((p) => p.type === "bootcamp")) {
    for (const id of program.jobs) assert.ok(ids.includes(id), id);
  }
});

test("every certificate has a level and an official link", async () => {
  const certificates = (await request(app).get("/api/certificates")).body;
  const ids = certificates.map((certificate) => certificate.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const certificate of certificates) {
    assert.ok(["beginner", "intermediate"].includes(certificate.level), certificate.id);
    assert.match(certificate.url, /^https:\/\//);
  }
});
