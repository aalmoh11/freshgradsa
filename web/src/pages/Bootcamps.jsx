import { ProgramCard } from "../cards.jsx";
import { formatDate, openPrograms } from "../format.js";

export default function Bootcamps({ data }) {
  const bootcamps = openPrograms(data.programs, "bootcamp");

  return (
    <>
      <title>خريج | المعسكرات</title>
      <div className="intro">
        <h1>المعسكرات</h1>
        <p>آخر تشيك: {formatDate(data.checkedOn.bootcamps)}</p>
      </div>
      <ul className="cards">
        {bootcamps.map((program) => (
          <ProgramCard key={program.id} program={program} />
        ))}
      </ul>
    </>
  );
}
