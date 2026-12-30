import { ProgramCard } from "../cards.jsx";
import { formatDate, openPrograms } from "../format.js";

export default function GraduatePrograms({ data }) {
  const programs = openPrograms(data.programs, "gdp");

  return (
    <>
      <title>خريج | برامج تطوير الخريجين</title>
      <div className="intro">
        <h1>برامج تطوير الخريجين</h1>
        <p>آخر تشيك: {formatDate(data.checkedOn.gdps)}</p>
      </div>
      <ul className="cards">
        {programs.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </ul>
    </>
  );
}
