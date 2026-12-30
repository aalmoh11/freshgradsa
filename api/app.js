import express from "express";
import { certificates, checkedOn, fields, jobs, programs } from "./data.js";

export const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/jobs", (req, res) => {
  res.json({ checkedOn, fields, jobs });
});

app.get("/api/certificates", (req, res) => {
  res.json(certificates);
});

app.get("/api/programs", (req, res) => {
  res.json(programs);
});

// Every address a search engine should know, with one page for each career path.
app.get("/sitemap.xml", (req, res) => {
  const pages = ["", "careers", "graduate-programs", "certificates", "bootcamps", "about"];
  const urls = [...pages, ...jobs.map((job) => `careers/${job.id}`)]
    .map((page) => `<url><loc>https://freshgradsa.com/${page}</loc></url>`)
    .join("");
  res
    .type("application/xml")
    .send(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    );
});
