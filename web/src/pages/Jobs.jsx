import { Link, useSearchParams } from "react-router";
import { CertificateCard, ProgramCard } from "../cards.jsx";
import { openPrograms } from "../format.js";

const groups = [
  { id: "tech", label: "التقنية" },
  { id: "business", label: "الأعمال والهندسة والصحة" },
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
      <title>خريج | الوظائف</title>
      <div className="intro">
        <h1>ما الوظيفة التي تريدها؟</h1>
      </div>

      <div className="jobs">
        <label className="job-select">
          الوظيفة
          <select lang="en" value={job.id} onChange={(event) => choose(event.target.value)}>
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
                        lang="en"
                        dir="ltr"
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
          <h2 className="job-title" lang="en" dir="auto">{job.title}</h2>
          <p>{job.about}</p>

          <h2>الشهادات</h2>
          <ul className="cards">
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                first={index === 0 && certificates.length > 1}
              />
            ))}
          </ul>

          <h2>المعسكرات</h2>
          {bootcamps.length > 0 ? (
            <ul className="cards">
              {bootcamps.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </ul>
          ) : (
            <p>
              لا يوجد معسكر لهذه الوظيفة الآن. شاهد <Link to="/bootcamps">كل المعسكرات</Link>.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
