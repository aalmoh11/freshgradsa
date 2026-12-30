import { formatDate } from "./format.js";

const levels = { beginner: "مبتدئ", intermediate: "متوسط" };

function OfficialLink({ url, name }) {
  return (
    <a
      className="official"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`الصفحة الرسمية: ${name}`}
    >
      الصفحة الرسمية
    </a>
  );
}

export function CertificateCard({ certificate, first = false }) {
  return (
    <li className="card">
      <p className="provider">{certificate.provider}</p>
      <h3 dir="auto">{certificate.name}</h3>
      <p>{levels[certificate.level]}</p>
      {certificate.note && <p className="note">{certificate.note}</p>}
      {first && <p className="tag gold">ابدأ بهذه</p>}
      <OfficialLink url={certificate.url} name={certificate.name} />
    </li>
  );
}

export function ProgramCard({ program }) {
  const place = [program.city, program.length].filter(Boolean).join("، ");
  return (
    <li className="card">
      <p className="provider">{program.provider}</p>
      <h3>{program.name}</h3>
      {place && <p>{place}</p>}
      {program.majors && <p className="note">التخصصات: {program.majors}</p>}
      {program.note && <p className="note">{program.note}</p>}
      {program.startsOn && <p className="tag">يبدأ {formatDate(program.startsOn)}</p>}
      {program.closesOn && <p className="tag">آخر موعد للتقديم {formatDate(program.closesOn)}</p>}
      {!program.startsOn && !program.closesOn && (
        <p className="tag muted">موعد الإغلاق غير معروف</p>
      )}
      {!program.confirmed && (
        <p className="note">التفاصيل من موقع وظائف</p>
      )}
      <OfficialLink url={program.url} name={program.name} />
    </li>
  );
}
