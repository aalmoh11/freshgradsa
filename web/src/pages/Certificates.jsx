import { CardList, CertificateCard } from "../components/Cards.jsx";
import JobFilter from "../components/JobFilter.jsx";
import PageHead from "../components/PageHead.jsx";
import { count } from "../format.js";
import { useJobFilter } from "../useJobFilter.js";
import { usePage } from "../usePage.js";

export default function Certificates({ data }) {
  const filter = useJobFilter(data.jobs);
  usePage(
    "الشهادات المهنية",
    "شهادات مهنية مرتبة حسب المسمى الوظيفي، مع الجهة المقدمة والرابط الرسمي لكل شهادة.",
    "/certificates",
  );

  const all = data.certificates.map((certificate) => ({
    certificate,
    jobs: data.jobs.filter((job) => job.certificates.includes(certificate.id)),
  }));
  const shown = all.filter(
    ({ jobs }) =>
      filter.selected.length === 0 || jobs.some((job) => filter.selected.includes(job.id)),
  );

  return (
    <>
      <PageHead title="الشهادات المهنية" updated={data.checkedOn.certificates} />
      <JobFilter data={data} filter={filter} result={count(shown.length, "certificate")} />
      <CardList>
        {shown.map(({ certificate, jobs }) => (
          <CertificateCard key={certificate.id} certificate={certificate} jobs={jobs} />
        ))}
      </CardList>
    </>
  );
}
