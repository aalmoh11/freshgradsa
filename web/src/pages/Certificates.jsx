import { useState } from "react";
import { CertificateCard } from "../cards.jsx";

const filters = [
  { id: "all", label: "All" },
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
];

export default function Certificates({ data }) {
  const [level, setLevel] = useState("all");
  const certificates = data.certificates.filter(
    (certificate) => level === "all" || certificate.level === level,
  );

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
      <div className="filters" role="group" aria-label="Level">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={filter.id === level}
            onClick={() => setLevel(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <ul className="cards">
        {certificates.map((certificate) => (
          <CertificateCard key={certificate.id} certificate={certificate} />
        ))}
      </ul>
    </>
  );
}
