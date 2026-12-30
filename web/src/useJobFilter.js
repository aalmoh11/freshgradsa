import { useSearchParams } from "react-router";

// The chosen job titles live in the address (?jobs=data-analyst,accountant), so a filtered page can be shared.
export function useJobFilter(jobs) {
  const [params, setParams] = useSearchParams();
  const asked = (params.get("jobs") ?? "").split(",");
  const selected = jobs.filter((job) => asked.includes(job.id)).map((job) => job.id);

  const change = (ids) =>
    setParams(ids.length > 0 ? { jobs: ids.join(",") } : {}, { replace: true });

  return {
    selected,
    toggle: (id) =>
      change(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]),
    clear: () => change([]),
  };
}
