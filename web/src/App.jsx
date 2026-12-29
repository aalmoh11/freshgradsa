import { useEffect, useState } from "react";

const today = new Date().toLocaleDateString("en-CA");

function App() {
  const [programs, setPrograms] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/programs")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then(setPrograms)
      .catch(() => setError("Could not load the programs."));
  }, []);

  return (
    <main>
      <h1>Moaskarak</h1>
      <p>Tech bootcamps in Saudi Arabia, in one place. Unofficial site.</p>

      {error && <p>{error}</p>}

      {programs.map((program) => (
        <article key={program.id}>
          <h2>{program.name}</h2>
          <p>{program.provider}</p>
          <p>
            {program.field}, {program.length}
          </p>
          <p>
            {program.closesOn >= today ? "Open" : "Closed"}, last day{" "}
            {program.closesOn}
          </p>
          <a href={program.url}>Official page</a>
        </article>
      ))}
    </main>
  );
}

export default App;