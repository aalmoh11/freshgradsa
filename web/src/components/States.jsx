// What a page shows while it loads, when loading fails, and when a search finds nothing.
export function Loading() {
  return (
    <div role="status">
      <span className="hidden">جارٍ التحميل</span>
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-search" />
      <div className="cards" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="skeleton skeleton-card" />
        ))}
      </div>
    </div>
  );
}

export function Message({ title, children }) {
  return (
    <div className="message">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function LoadError() {
  return (
    <div role="alert">
      <Message title="تعذر تحميل البيانات">
        <p>تأكد من اتصالك بالإنترنت، ثم حاول مرة أخرى.</p>
        <button className="button" type="button" onClick={() => window.location.reload()}>
          إعادة المحاولة
        </button>
      </Message>
    </div>
  );
}
