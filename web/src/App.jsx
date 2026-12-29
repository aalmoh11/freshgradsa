import { useEffect, useState } from "react";

// Today's date in Riyadh, written like 2026-12-29.
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Riyadh" });

const levels = { beginner: "للمبتدئين", intermediate: "مستوى متوسط" };

function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("ar-SA-u-ca-gregory-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatPrice(price) {
  if (price === "subscription") return "اشتراك شهري في Coursera";
  if (price === null) return "السعر في الصفحة الرسمية";
  return <bdi dir="ltr">{price}</bdi>;
}

function isClosed(program) {
  return program.closesOn !== null && program.closesOn < today;
}

// Nearest closing date first, then programs without a date.
function byClosingDate(a, b) {
  return (a.closesOn ?? "9999").localeCompare(b.closesOn ?? "9999");
}

async function load(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Request failed: ${path}`);
  return res.json();
}

function Name({ children }) {
  return (
    <h4 lang="en" dir="ltr">
      {children}
    </h4>
  );
}

function OfficialLink({ url, name }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" aria-label={`الصفحة الرسمية: ${name}`}>
      الصفحة الرسمية
    </a>
  );
}

function Certificate({ certificate, first }) {
  return (
    <li className="row">
      <div>
        <Name>{certificate.name}</Name>
        <p className="details">
          <bdi>{certificate.provider}</bdi>
          <span>{levels[certificate.level]}</span>
          <span>{formatPrice(certificate.price)}</span>
        </p>
        {certificate.note && <p className="note">{certificate.note}</p>}
        {first && <p className="tag">ابدأ بها</p>}
      </div>
      <OfficialLink url={certificate.url} name={certificate.name} />
    </li>
  );
}

function Program({ program }) {
  return (
    <li className="row">
      <div>
        <Name>{program.name}</Name>
        <p className="details">
          <bdi>{program.provider}</bdi>
          {program.city && <span>{program.city}</span>}
          {program.length && <span>{program.length}</span>}
        </p>
        {program.majors && <p className="note">التخصصات: {program.majors}</p>}
        {program.note && <p className="note">{program.note}</p>}
        {program.closesOn ? (
          <p className="tag">التقديم حتى {formatDate(program.closesOn)}</p>
        ) : (
          <p className="tag muted">لم نجد موعد إغلاق، تأكد أن التقديم مفتوح</p>
        )}
        {!program.confirmed && (
          <p className="note">المعلومات من موقع وظائف، راجعها في الصفحة الرسمية.</p>
        )}
      </div>
      <OfficialLink url={program.url} name={program.name} />
    </li>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [jobId, setJobId] = useState("software-developer");

  useEffect(() => {
    Promise.all([load("/api/jobs"), load("/api/certificates"), load("/api/programs")])
      .then(([{ checkedOn, jobs }, certificates, programs]) =>
        setData({ checkedOn, jobs, certificates, programs }),
      )
      .catch(() => setError(true));
  }, []);

  if (error) return <p className="message">تعذر تحميل الصفحة. حدّثها بعد قليل.</p>;
  if (!data) return <p className="message">جارٍ التحميل...</p>;

  const job = data.jobs.find((item) => item.id === jobId);
  const certificates = job.certificates.map((id) =>
    data.certificates.find((certificate) => certificate.id === id),
  );
  const open = data.programs.filter((program) => !isClosed(program)).sort(byClosingDate);
  const bootcamps = open.filter((p) => p.type === "bootcamp" && p.jobs.includes(jobId));
  const graduatePrograms = open.filter((p) => p.type === "gdp");

  return (
    <>
      <header>
        <h1>معسكرك</h1>
        <p>اختر الوظيفة التي تريدها، وشاهد الشهادات والمعسكرات التي تفيدك كحديث تخرج.</p>
        <nav>
          <a href="#jobs">الوظائف</a>
          <a href="#gdp">برامج تطوير الخريجين</a>
        </nav>
      </header>

      <main>
        <section id="jobs" className="jobs">
          <div className="picker">
            <h2>الوظائف</h2>
            <label className="job-select">
              اختر وظيفة
              <select value={jobId} onChange={(event) => setJobId(event.target.value)}>
                {data.jobs.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>
            <ul className="job-list">
              {data.jobs.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    lang="en"
                    aria-pressed={item.id === jobId}
                    onClick={() => setJobId(item.id)}
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <h2 lang="en" dir="ltr">
              {job.title}
            </h2>
            <p>{job.about}</p>

            <h3>الشهادات</h3>
            <ul>
              {certificates.map((certificate, index) => (
                <Certificate key={certificate.id} certificate={certificate} first={index === 0} />
              ))}
            </ul>

            <h3>المعسكرات</h3>
            {bootcamps.length > 0 ? (
              <ul>
                {bootcamps.map((program) => (
                  <Program key={program.id} program={program} />
                ))}
              </ul>
            ) : (
              <p className="empty">
                لا يوجد معسكر لهذه الوظيفة عندنا الآن. تابع{" "}
                <a href="https://tuwaiq.edu.sa/bootcamps" target="_blank" rel="noreferrer">
                  معسكرات أكاديمية طويق
                </a>
                .
              </p>
            )}
          </div>
        </section>

        <section id="gdp" className="panel">
          <h2>برامج تطوير الخريجين</h2>
          <p>
            برامج وفرص لحديثي التخرج من كل التخصصات، والأقرب إغلاقًا أولًا. راجعناها في{" "}
            {formatDate(data.checkedOn)}.
          </p>
          <ul>
            {graduatePrograms.map((program) => (
              <Program key={program.id} program={program} />
            ))}
          </ul>
        </section>
      </main>

      <footer>
        <p>
          للسعوديين: قد يعوضك{" "}
          <a
            href="https://www.hrdf.org.sa/products-and-services/programs/individuals/training/professional-certificates/"
            target="_blank"
            rel="noreferrer"
          >
            صندوق هدف
          </a>{" "}
          عن رسوم الشهادة بعد النجاح، إذا كانت في قائمته.
        </p>
        <p>
          موقع غير رسمي. آخر مراجعة للمعلومات: {formatDate(data.checkedOn)}. تأكد من الصفحة الرسمية
          قبل التسجيل أو الدفع.
        </p>
      </footer>
    </>
  );
}

export default App;
