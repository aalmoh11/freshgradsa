import { useEffect, useId, useRef, useState } from "react";
import { findJobs } from "../search.js";
import Icon from "./Icon.jsx";
import Name from "./Name.jsx";

// A search box with a list of job titles. onPick gets the chosen title's id.
// Pass `selected` to mark chosen titles and keep the list open for more.
export default function JobSearch({ label, fields, jobs, selected, loading = false, onPick }) {
  const id = useId();
  const input = useRef(null);
  const list = useRef(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const found = findJobs(jobs, query);
  const groups = fields
    .map((field) => ({ ...field, jobs: found.filter((job) => job.field === field.id) }))
    .filter((group) => group.jobs.length > 0);
  const options = groups.flatMap((group) => group.jobs);
  const optionId = (job) => `${id}-${job.id}`;

  useEffect(() => {
    list.current?.querySelector(".active")?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function pick(job) {
    onPick(job.id);
    setQuery("");
    setActive(-1);
    if (!selected) setOpen(false);
  }

  function onKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (options.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((active + step + options.length + (active < 0 && step < 0 ? 1 : 0)) % options.length);
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      const job = options[active] ?? (query.trim() ? options[0] : null);
      if (job) pick(job);
    } else if (event.key === "Escape" && open) {
      event.stopPropagation();
      setOpen(false);
      setActive(-1);
    }
  }

  return (
    <div
      className="job-search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
          setActive(-1);
        }
      }}
    >
      <label htmlFor={`${id}-input`}>{label}</label>
      <div className="search-box">
        <Icon name="search" />
        <input
          ref={input}
          id={`${id}-input`}
          type="text"
          role="combobox"
          autoComplete="off"
          placeholder="محلل بيانات أو Data Analyst"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && options[active] ? optionId(options[active]) : undefined}
          value={query}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={onKeyDown}
        />
        {query && (
          <button
            className="clear"
            type="button"
            aria-label="مسح البحث"
            onClick={() => {
              setQuery("");
              input.current.focus();
            }}
          >
            <Icon name="close" />
          </button>
        )}
      </div>

      {open && (
        // Keep the focus in the search box while someone taps the list.
        <div className="options" ref={list} onMouseDown={(event) => event.preventDefault()}>
          <div
            id={`${id}-list`}
            role="listbox"
            aria-label="المسميات الوظيفية"
            aria-multiselectable={selected ? true : undefined}
          >
            {groups.map((group) => (
              <div key={group.id} role="group" aria-label={group.name}>
                <p aria-hidden="true">{group.name}</p>
                {group.jobs.map((job) => {
                  const chosen = selected?.includes(job.id) ?? false;
                  return (
                    <div
                      key={job.id}
                      id={optionId(job)}
                      role="option"
                      aria-selected={chosen}
                      className={options[active] === job ? "option active" : "option"}
                      onClick={() => pick(job)}
                    >
                      <Name>{job.title}</Name>
                      <span>{job.titleAr}</span>
                      {chosen && <Icon name="check" />}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          {loading && <p className="no-options">جارٍ التحميل</p>}
          {!loading && options.length === 0 && (
            <p className="no-options" role="status">
              لا يوجد مسمى وظيفي بهذا الاسم. جرّب كلمة أخرى، مثل «محاسب» أو Cloud.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
