import { Link, Navigate, useNavigate, useSearchParams } from "react-router";
import Icon from "../components/Icon.jsx";
import JobSearch from "../components/JobSearch.jsx";
import { Cap } from "../components/Logo.jsx";
import Name from "../components/Name.jsx";
import { LoadError } from "../components/States.jsx";
import { formatDate, openPrograms } from "../format.js";
import { usePage } from "../usePage.js";

function Dates({ title, programs, to, more }) {
  if (programs.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul className="dates">
        {programs.map((program) => (
          <li key={program.id}>
            <a href={program.url} target="_blank" rel="noreferrer">
              <span className="date">
                {program.closesOn ? "يغلق" : "يبدأ"} {formatDate(program.closesOn ?? program.startsOn)}
              </span>
              <strong>
                <Name>{program.name}</Name>
              </strong>
              <span className="provider">
                <Name>{program.provider}</Name>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <Link className="more" to={to}>
        {more}
        <Icon name="back" />
      </Link>
    </section>
  );
}

export default function Home({ data, error }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  usePage(
    "خريج | المسارات المهنية والشهادات وبرامج الخريجين في السعودية",
    "اكتشف المسارات المهنية والمهارات والشهادات والمعسكرات وبرامج تطوير الخريجين في السعودية، في مكان واحد.",
    "/",
  );

  // Links from the older version of the site looked like /?job=data-analyst.
  if (params.get("job")) return <Navigate to={`/careers/${params.get("job")}`} replace />;

  const graduate = data ? openPrograms(data.programs, "gdp").filter((p) => p.closesOn) : [];
  const bootcamps = data ? openPrograms(data.programs, "bootcamp").filter((p) => p.closesOn ?? p.startsOn) : [];

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <h1>ابحث عن مسارك المهني</h1>
          <p>
            اختر المسمى الوظيفي، وتعرّف على المهارات والشهادات والمعسكرات المرتبطة به.
          </p>
          <JobSearch
            label="المسمى الوظيفي"
            fields={data?.fields ?? []}
            jobs={data?.jobs ?? []}
            loading={!data}
            onPick={(id) => navigate(`/careers/${id}`)}
          />
        </div>
        <div className="hero-art">
          <Cap />
        </div>
      </section>

      <div className="page">
        {error && <LoadError />}
        {!data && !error && (
          <div role="status">
            <span className="hidden">جارٍ التحميل</span>
            <div className="skeleton skeleton-title" />
            <div className="skeleton skeleton-table" />
          </div>
        )}
        {data && (
          <>
            <section>
              <h2>المسارات حسب المجال</h2>
              <dl className="fields">
                {data.fields.map((field) => (
                  <div key={field.id}>
                    <dt>{field.name}</dt>
                    <dd>
                      {data.jobs
                        .filter((job) => job.field === field.id)
                        .map((job) => (
                          <Link key={job.id} to={`/careers/${job.id}`}>
                            <Name>{job.title}</Name>
                          </Link>
                        ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
            <div className="date-columns">
              <Dates
                title="برامج خريجين تغلق قريبًا"
                programs={graduate.slice(0, 4)}
                to="/graduate-programs"
                more="كل برامج الخريجين"
              />
              <Dates
                title="معسكرات قريبة"
                programs={bootcamps.slice(0, 4)}
                to="/bootcamps"
                more="كل المعسكرات"
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}
