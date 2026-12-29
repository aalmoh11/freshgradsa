import { useState } from "react";
import { ProgramCard } from "../cards.jsx";
import { formatDate, openPrograms } from "../format.js";

export default function GraduatePrograms({ data }) {
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();
  const programs = openPrograms(data.programs, "gdp").filter((program) =>
    [program.name, program.provider, program.city, program.majors, program.note]
      .join(" ")
      .toLowerCase()
      .includes(words),
  );

  return (
    <>
      <title>خريج | Graduate Development Programs</title>
      <div className="intro">
        <h1>Graduate Development Programs</h1>
        <p>
          Programs and jobs for fresh graduates of every major, with the nearest closing date first.
          Last checked on {formatDate(data.checkedOn)}. You can also look at{" "}
          <a href="https://gdps-ksa.glide.page/dl/d0a5f4" target="_blank" rel="noreferrer">
            3atabah
          </a>
          , which lists when programs usually open.
        </p>
      </div>
      <label className="search">
        Search by company, major or city
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      {programs.length > 0 ? (
        <ul className="cards">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </ul>
      ) : (
        <p>No program matches your search. Try a shorter word.</p>
      )}
    </>
  );
}
