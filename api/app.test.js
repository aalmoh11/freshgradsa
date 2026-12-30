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

test("every certificate has a provider and an official link", async () => {
  const certificates = (await request(app).get("/api/certificates")).body;
  const ids = certificates.map((certificate) => certificate.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const certificate of certificates) {
    assert.ok(certificate.name && certificate.provider, certificate.id);
    assert.match(certificate.url, /^https:\/\//);
  }
});

test("every career path has a field, an Arabic title and skills", async () => {
  const { fields, jobs } = (await request(app).get("/api/jobs")).body;
  const ids = fields.map((field) => field.id);
  for (const job of jobs) {
    assert.ok(ids.includes(job.field), job.id);
    assert.ok(job.titleAr, job.id);
    assert.ok(job.skills.length > 0, job.id);
  }
});

test("every certificate and bootcamp belongs to a career path", async () => {
  const { jobs } = (await request(app).get("/api/jobs")).body;
  const certificates = (await request(app).get("/api/certificates")).body;
  const programs = (await request(app).get("/api/programs")).body;
  const linked = new Set(jobs.flatMap((job) => job.certificates));
  for (const certificate of certificates) assert.ok(linked.has(certificate.id), certificate.id);
  for (const program of programs.filter((p) => p.type === "bootcamp")) {
    assert.ok(program.jobs.length > 0, program.name);
  }
});

test("the sitemap lists the career paths", async () => {
  const res = await request(app).get("/sitemap.xml");
  assert.equal(res.status, 200);
  assert.match(res.text, /careers\/data-analyst/);
});
