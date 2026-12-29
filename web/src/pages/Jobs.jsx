import { Link, useSearchParams } from "react-router";
import { CertificateCard, ProgramCard } from "../cards.jsx";
import { openPrograms } from "../format.js";

const groups = [
  { id: "tech", label: "Tech" },
  { id: "business", label: "Business and engineering" },
];

export default function Jobs({ data }) {
  const [params, setParams] = useSearchParams();
  const job = data.jobs.find((item) => item.id === params.get("job")) ?? data.jobs[0];
  const choose = (id) => setParams({ job: id }, { replace: true, preventScrollReset: true });

  const certificates = job.certificates.map((id) =>
    data.certificates.find((certificate) => certificate.id === id),
  );
  const bootcamps = openPrograms(data.programs, "bootcamp").filter((program) =>
    program.jobs.includes(job.id),
  );

  return (
    <>
      <title>خريج | Jobs</title>
      <div className="intro">
        <h1>Which job do you want?</h1>
        <p>Pick a job to see the certificates and bootcamps that help a fresh graduate get it.</p>
      </div>

      <div className="jobs">
        <label className="job-select">
          Job
          <select value={job.id} onChange={(event) => choose(event.target.value)}>
            {groups.map((group) => (
              <optgroup key={group.id} label={group.label}>
                {data.jobs
                  .filter((item) => item.group === group.id)
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="job-list">
          {groups.map((group) => (
            <div key={group.id}>
              <h2 id={`group-${group.id}`}>{group.label}</h2>
              <ul aria-labelledby={`group-${group.id}`}>
                {data.jobs
                  .filter((item) => item.group === group.id)
                  .map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={item.id === job.id}
                        onClick={() => choose(item.id)}
                      >
                        {item.title}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h2 className="job-title">{job.title}</h2>
          <p>{job.about}</p>

          <h2>Certificates</h2>
          <ul className="cards">
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                first={index === 0 && certificates.length > 1}
              />
            ))}
          </ul>

          <h2>Bootcamps</h2>
          {bootcamps.length > 0 ? (
            <ul className="cards">
              {bootcamps.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </ul>
          ) : (
            <p>
              No bootcamp for this job right now. See <Link to="/bootcamps">all bootcamps</Link>.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
