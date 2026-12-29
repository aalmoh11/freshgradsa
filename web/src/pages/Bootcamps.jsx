import { ProgramCard } from "../cards.jsx";
import { formatDate, openPrograms } from "../format.js";

export default function Bootcamps({ data }) {
  const bootcamps = openPrograms(data.programs, "bootcamp");

  return (
    <>
      <title>خريج | Bootcamps</title>
      <div className="intro">
        <h1>Bootcamps</h1>
        <p>
          Tech bootcamps in Saudi Arabia. Last checked on {formatDate(data.checkedOn)}. For more, see{" "}
          <a href="https://tuwaiq.edu.sa/bootcamps" target="_blank" rel="noreferrer">
            Tuwaiq Academy
          </a>
          .
        </p>
      </div>
      <ul className="cards">
        {bootcamps.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </ul>
    </>
  );
}
