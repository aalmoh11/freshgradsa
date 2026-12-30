import { CardList, ProgramCard } from "../components/Cards.jsx";
import JobFilter from "../components/JobFilter.jsx";
import PageHead from "../components/PageHead.jsx";
import { Message } from "../components/States.jsx";
import { count, openPrograms } from "../format.js";
import { useJobFilter } from "../useJobFilter.js";
import { usePage } from "../usePage.js";

export default function Bootcamps({ data }) {
  const filter = useJobFilter(data.jobs);
  usePage(
    "المعسكرات التدريبية",
    "معسكرات وبرامج تدريبية في السعودية حسب المسمى الوظيفي، مع مواعيد البداية والتسجيل والرابط الرسمي.",
    "/bootcamps",
  );

  const shown = openPrograms(data.programs, "bootcamp").filter(
    (program) =>
      filter.selected.length === 0 || program.jobs.some((id) => filter.selected.includes(id)),
  );

  return (
    <>
      <PageHead title="المعسكرات التدريبية" updated={data.checkedOn.bootcamps} />
      <JobFilter
        data={data}
        filter={filter}
        result={shown.length > 0 ? count(shown.length, "bootcamp") : ""}
      />
      <CardList>
        {shown.map((program) => (
          <ProgramCard
            key={program.id}
            program={program}
            jobs={data.jobs.filter((job) => program.jobs.includes(job.id))}
          />
        ))}
      </CardList>
      {shown.length === 0 && (
        <Message title="لا توجد معسكرات حاليًا لما اخترته">
          <p>أضف مسمى وظيفيًا آخر، أو اعرض كل المعسكرات.</p>
          <button className="button" type="button" onClick={filter.clear}>
            عرض كل المعسكرات
          </button>
        </Message>
      )}
    </>
  );
}
