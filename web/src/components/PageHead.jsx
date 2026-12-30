import { formatDate } from "../format.js";

export default function PageHead({ title, updated, children }) {
  return (
    <div className="page-head">
      <h1>{title}</h1>
      {updated && (
        <p>
          آخر تحديث: <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      )}
      {children}
    </div>
  );
}
