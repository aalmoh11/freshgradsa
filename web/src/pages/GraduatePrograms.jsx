import { CardList, ProgramCard } from "../components/Cards.jsx";
import PageHead from "../components/PageHead.jsx";
import { openPrograms } from "../format.js";
import { usePage } from "../usePage.js";

export default function GraduatePrograms({ data }) {
  usePage(
    "برامج تطوير الخريجين",
    "برامج تطوير الخريجين وفرص تمهير في السعودية، مع مواعيد التقديم والروابط الرسمية.",
    "/graduate-programs",
  );

  const programs = openPrograms(data.programs, "gdp");
  const groups = [
    { title: "لها موعد إغلاق", programs: programs.filter((program) => program.closesOn) },
    { title: "دون موعد إغلاق معلن", programs: programs.filter((program) => !program.closesOn) },
  ].filter((group) => group.programs.length > 0);

  return (
    <>
      <PageHead title="برامج تطوير الخريجين" updated={data.checkedOn.gdps} />
      {groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <CardList>
            {group.programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </CardList>
        </section>
      ))}
    </>
  );
}
