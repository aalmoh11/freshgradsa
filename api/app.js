import express from "express";
import { certificates, checkedOn, jobs, programs } from "./data.js";

export const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/jobs", (req, res) => {
  res.json({ checkedOn, jobs });
});

app.get("/api/certificates", (req, res) => {
  res.json(certificates);
});

app.get("/api/programs", (req, res) => {
  res.json(programs);
});
