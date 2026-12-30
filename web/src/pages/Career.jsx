import { Link, useParams } from "react-router";
import { CardList, CertificateCard, ProgramCard } from "../components/Cards.jsx";
import Icon from "../components/Icon.jsx";
import Name from "../components/Name.jsx";
import { openPrograms } from "../format.js";
import { usePage } from "../usePage.js";
import NotFound from "./NotFound.jsx";

function CareerPage({ data, job }) {
  usePage(
    `${job.titleAr} (${job.title})`,
    `${job.about} المهارات والشهادات والمعسكرات المرتبطة بمسمى ${job.title} في السعودية.`,
    `/careers/${job.id}`,
  );

  const certificates = job.certificates.map((id) =>
    data.certificates.find((certificate) => certificate.id === id),
  );
  const bootcamps = openPrograms(data.programs, "bootcamp").filter((program) =>
    program.jobs.includes(job.id),
  );
  const field = data.fields.find((item) => item.id === job.field);
  const others = data.jobs.filter((item) => item.field === job.field && item !== job);

  return (
    <>
      <div className="page-head career-head">
        <Link className="up" to="/careers">
          <Icon name="forward" />
          المسارات المهنية
        </Link>
        <h1>
          <Name>{job.title}</Name>
        </h1>
        <p className="title-ar">{job.titleAr}</p>
        <p>{job.about}</p>
        <h2 id="skills">مهارات أساسية</h2>
        <ul className="skills" aria-labelledby="skills">
          {job.skills.map((skill) => (
            <li key={skill}>
              <Name>{skill}</Name>
            </li>
          ))}
        </ul>
      </div>

      <section>
        <h2>الشهادات</h2>
        <CardList>
          {certificates.map((certificate) => (
            <CertificateCard key={certificate.id} certificate={certificate} />
          ))}
        </CardList>
      </section>

      <section>
        <h2>المعسكرات</h2>
        {bootcamps.length > 0 ? (
          <CardList>
            {bootcamps.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </CardList>
        ) : (
          <p>
            لا توجد معسكرات لهذا المسار حاليًا. شاهد <Link to="/bootcamps">كل المعسكرات</Link>.
          </p>
        )}
      </section>

      {others.length > 0 && (
        <section>
          <h2>مسارات أخرى في {field.name}</h2>
          <ul className="related">
            {others.map((item) => (
              <li key={item.id}>
                <Link to={`/careers/${item.id}`}>
                  <Name>{item.title}</Name>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function Career({ data }) {
  const { id } = useParams();
  const job = data.jobs.find((item) => item.id === id);
  return job ? <CareerPage data={data} job={job} /> : <NotFound />;
}
