import { Link } from "react-router";
import { formatDate } from "../format.js";
import Icon from "./Icon.jsx";
import Name from "./Name.jsx";

export function CardList({ children }) {
  return <ul className="cards">{children}</ul>;
}

// Every card has the same four rows, and cards beside each other share their heights.
function Card({ name, provider, url, jobs = [], children }) {
  return (
    <li className="card">
      <div className="card-name">
        <p className="provider">
          <Name>{provider}</Name>
        </p>
        <h3>
          <Name>{name}</Name>
        </h3>
      </div>
      <div className="card-details">{children}</div>
      <div className="card-jobs">
        {jobs.map((job) => (
          <Link key={job.id} to={`/careers/${job.id}`}>
            <Name>{job.title}</Name>
          </Link>
        ))}
      </div>
      <a
        className="official"
        href={url}
        target="_blank"
        rel="noreferrer"
        aria-label={`الصفحة الرسمية: ${name} (يفتح في صفحة جديدة)`}
      >
        الصفحة الرسمية
        <Icon name="external" />
      </a>
    </li>
  );
}

function Fact({ icon, children }) {
  return (
    <p className="fact">
      <Icon name={icon} />
      <span>{children}</span>
    </p>
  );
}

export function CertificateCard({ certificate, jobs }) {
  return (
    <Card {...certificate} jobs={jobs}>
      {certificate.note && <p>{certificate.note}</p>}
    </Card>
  );
}

export function ProgramCard({ program, jobs }) {
  const place = [program.city, program.length].filter(Boolean).join("، ");
  const bootcamp = program.type === "bootcamp";

  return (
    <Card
      name={program.name}
      provider={program.provider}
      url={program.url}
      jobs={jobs}
    >
      {program.startsOn && (
        <Fact icon="calendar">
          يبدأ <strong>{formatDate(program.startsOn)}</strong>
        </Fact>
      )}
      {program.closesOn && (
        <Fact icon="calendar">
          {bootcamp ? "آخر موعد للتسجيل" : "آخر موعد للتقديم"}{" "}
          <strong>{formatDate(program.closesOn)}</strong>
        </Fact>
      )}
      {place && <Fact icon={program.city ? "place" : "clock"}>{place}</Fact>}
      {program.majors && <p>التخصصات: {program.majors}</p>}
      {program.note && <p>{program.note}</p>}
      {!program.confirmed && <p>التفاصيل من موقع وظائف</p>}
    </Card>
  );
}
