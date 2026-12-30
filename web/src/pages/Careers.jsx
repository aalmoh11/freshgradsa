import { useState } from "react";
import { Link } from "react-router";
import Icon from "../components/Icon.jsx";
import Name from "../components/Name.jsx";
import PageHead from "../components/PageHead.jsx";
import { Message } from "../components/States.jsx";
import { count, openPrograms } from "../format.js";
import { findJobs } from "../search.js";
import { usePage } from "../usePage.js";

export default function Careers({ data }) {
  const [query, setQuery] = useState("");
  usePage(
    "المسارات المهنية",
    "استكشف المسميات الوظيفية وتعرّف على المهارات والشهادات والمعسكرات المرتبطة بكل مسمى.",
    "/careers",
  );

  const found = findJobs(data.jobs, query);
  const bootcamps = openPrograms(data.programs, "bootcamp");
  const groups = data.fields
    .map((field) => ({ ...field, jobs: found.filter((job) => job.field === field.id) }))
    .filter((group) => group.jobs.length > 0);

  return (
    <>
      <PageHead title="المسارات المهنية">
        <p>
          هذا القسم لاستكشاف المسميات الوظيفية وما يرتبط بها من مهارات وشهادات ومعسكرات، وليس للتقديم
          على وظائف شاغرة.
        </p>
      </PageHead>

      <div className="job-search">
        <label htmlFor="career-search">ابحث بالعربية أو الإنجليزية</label>
        <div className="search-box">
          <Icon name="search" />
          <input
            id="career-search"
            type="text"
            autoComplete="off"
            placeholder="محلل بيانات أو Data Analyst"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button className="clear" type="button" aria-label="مسح البحث" onClick={() => setQuery("")}>
              <Icon name="close" />
            </button>
          )}
        </div>
      </div>
      <p className="hidden" role="status">
        عدد المسارات: {found.length}
      </p>

      {groups.map((group) => (
        <section key={group.id} className="career-group">
          <h2>{group.name}</h2>
          <ul className="careers">
            {group.jobs.map((job) => {
              const camps = bootcamps.filter((program) => program.jobs.includes(job.id)).length;
              return (
                <li key={job.id}>
                  <Link to={`/careers/${job.id}`}>
                    <strong>
                      <Name>{job.title}</Name>
                    </strong>
                    <span>{job.titleAr}</span>
                    <small>
                      {count(job.certificates.length, "certificate")}
                      {camps > 0 && ` · ${count(camps, "bootcamp")}`}
                    </small>
                    <Icon name="back" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      {groups.length === 0 && (
        <Message title="لا يوجد مسار بهذا الاسم">
          <p>جرّب كلمة أقصر أو اسمًا آخر، مثل «محاسب» أو Cloud.</p>
          <button className="button" type="button" onClick={() => setQuery("")}>
            عرض كل المسارات
          </button>
        </Message>
      )}
    </>
  );
}
