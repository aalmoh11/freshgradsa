import express from "express";

const app = express();
const port = process.env.PORT || 3000;

const programs = [
  {
    id: 1,
    name: "AI Solutions Engineers (FDE)",
    provider: "Saudi Digital Academy",
    field: "AI",
    length: "6 weeks",
    closesOn: "2027-01-03",
    url: "https://sda.mcit.gov.sa/ar/program/11534",
  },
];

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/programs", (req, res) => {
  res.json(programs);
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});