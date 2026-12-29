import { formatDate, formatPrice } from "./format.js";

const levels = { beginner: "Beginner", intermediate: "Intermediate" };

function OfficialLink({ url, name }) {
  return (
    <a
      className="official"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Official page: ${name}`}
    >
      Official page
    </a>
  );
}

export function CertificateCard({ certificate, first = false }) {
  return (
    <li className="card">
      <h3>{certificate.name}</h3>
      <p className="provider">{certificate.provider}</p>
      <p>
        {levels[certificate.level]} level. {formatPrice(certificate.price)}
      </p>
      {certificate.note && <p className="note">{certificate.note}</p>}
      {first && <p className="tag">Start with this one</p>}
      <OfficialLink url={certificate.url} name={certificate.name} />
    </li>
  );
}

export function ProgramCard({ program }) {
  const place = [program.city, program.length].filter(Boolean).join(", ");
  return (
    <li className="card">
      <h3>{program.name}</h3>
      <p className="provider">{program.provider}</p>
      {place && <p>{place}</p>}
      {program.majors && <p className="note">Majors: {program.majors}</p>}
      {program.note && <p className="note">{program.note}</p>}
      {program.closesOn ? (
        <p className="tag">Apply by {formatDate(program.closesOn)}</p>
      ) : (
        <p className="tag muted">No closing date found. Check that it is open</p>
      )}
      {!program.confirmed && (
        <p className="note">Details from a job site. Check them on the official page.</p>
      )}
      <OfficialLink url={program.url} name={program.name} />
    </li>
  );
}
