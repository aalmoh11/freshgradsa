import Icon from "./Icon.jsx";
import JobSearch from "./JobSearch.jsx";
import Name from "./Name.jsx";

export default function JobFilter({ data, filter, result }) {
  const chosen = data.jobs.filter((job) => filter.selected.includes(job.id));

  return (
    <div className="filter">
      <JobSearch
        label="المسمى الوظيفي المستهدف (يمكنك اختيار أكثر من مسمى)"
        fields={data.fields}
        jobs={data.jobs}
        selected={filter.selected}
        onPick={filter.toggle}
      />
      {chosen.length > 0 && (
        <ul className="chosen" aria-label="المسميات المختارة">
          {chosen.map((job) => (
            <li key={job.id}>
              <button
                type="button"
                aria-label={`إزالة ${job.title}`}
                onClick={() => filter.toggle(job.id)}
              >
                <Name>{job.title}</Name>
                <Icon name="close" />
              </button>
            </li>
          ))}
          <li>
            <button className="clear-all" type="button" onClick={filter.clear}>
              مسح الكل
            </button>
          </li>
        </ul>
      )}
      <p className="result" role="status">
        {result}
      </p>
    </div>
  );
}
