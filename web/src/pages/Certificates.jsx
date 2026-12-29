import { useState } from "react";
import { CertificateCard } from "../cards.jsx";

const origins = [
  { id: "all", label: "All" },
  { id: "saudi", label: "Saudi" },
  { id: "international", label: "International" },
];

const levels = [
  { id: "all", label: "All" },
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
];

function Filter({ label, options, value, onChange }) {
  return (
    <div className="filter" role="group" aria-label={label}>
      <span aria-hidden="true">{label}</span>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function Certificates({ data }) {
  const [level, setLevel] = useState("all");
  const [origin, setOrigin] = useState("all");
  const certificates = data.certificates
    .filter((certificate) => level === "all" || certificate.level === level)
    .filter((certificate) => origin === "all" || (origin === "saudi") === Boolean(certificate.saudi));

  return (
    <>
      <title>خريج | Certificates</title>
      <div className="intro">
        <h1>Certificates</h1>
        <p>
          Saudi nationals may get the exam fee back from{" "}
          <a
            href="https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/"
            target="_blank"
            rel="noreferrer"
          >
            HRDF
          </a>{" "}
          after passing, if the certificate is on its list.
        </p>
      </div>
      <div className="filters">
        <Filter label="From" options={origins} value={origin} onChange={setOrigin} />
        <Filter label="Level" options={levels} value={level} onChange={setLevel} />
      </div>
      <ul className="cards">
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.id} certificate={certificate} />
        ))}
      </ul>
    </>
  );
}
