import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Logo from "./Logo.jsx";
import { chooseTheme, currentTheme, onDeviceChange } from "./theme.js";
import About from "./pages/About.jsx";
import Bootcamps from "./pages/Bootcamps.jsx";
import Certificates from "./pages/Certificates.jsx";
import GraduatePrograms from "./pages/GraduatePrograms.jsx";
import Jobs from "./pages/Jobs.jsx";

async function load(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Request failed: ${path}`);
  return res.json();
}

function ThemeButton() {
  const [theme, setTheme] = useState(currentTheme);
  const next = theme === "day" ? "night" : "day";

  useEffect(() => onDeviceChange(() => setTheme(currentTheme())), []);

  return (
    <button
      className="theme"
      type="button"
      aria-label={next === "night" ? "التبديل إلى الألوان الليلية" : "التبديل إلى الألوان النهارية"}
      onClick={() => {
        chooseTheme(next);
        setTheme(next);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {next === "night" ? (
          <path d="M20 14.500A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.500z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.500v2M12 19.500v2M2.5 12h2M19.5 12h2M5.3 5.300l1.4 1.400M17.3 17.300l1.4 1.400M5.3 18.700l1.4-1.400M17.3 6.700l1.4-1.4" />
          </>
        )}
      </svg>
      {next === "night" ? "ليلي" : "نهاري"}
    </button>
  );
}

function Pages({ data }) {
  return (
    <Routes>
      <Route path="/" element={<Jobs data={data} />} />
      <Route path="/graduate-programs" element={<GraduatePrograms data={data} />} />
      <Route path="/certificates" element={<Certificates data={data} />} />
      <Route path="/bootcamps" element={<Bootcamps data={data} />} />
      <Route path="/about" element={<About />} />
      <Route
        path="*"
        element={
          <div className="intro">
            <h1>الصفحة غير موجودة</h1>
            <p>
              ارجع إلى <Link to="/">الصفحة الرئيسية</Link>.
            </p>
          </div>
        }
      />
    </Routes>
  );
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    Promise.all([load("/api/jobs"), load("/api/certificates"), load("/api/programs")])
      .then(([{ checkedOn, jobs }, certificates, programs]) =>
        setData({ checkedOn, jobs, certificates, programs }),
      )
      .catch(() => setError(true));
  }, []);

  // Start each page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <header>
        <div className="bar">
          <Link className="logo" to="/">
            <Logo />
          </Link>
          <nav aria-label="القائمة الرئيسية">
            <NavLink to="/" end>
              الوظائف
            </NavLink>
            <NavLink to="/graduate-programs">برامج الخريجين</NavLink>
            <NavLink to="/certificates">الشهادات</NavLink>
            <NavLink to="/bootcamps">المعسكرات</NavLink>
            <NavLink to="/about">عن الموقع</NavLink>
          </nav>
          <ThemeButton />
        </div>
      </header>

      <main>
        {error && <p className="message">تعذر تحميل الصفحة. حدّثها بعد لحظات.</p>}
        {!error && !data && <p className="message">جارٍ التحميل...</p>}
        {data && <Pages data={data} />}
      </main>

      <footer>
        <p>
          موقع غير رسمي. تأكد من الصفحة الرسمية قبل أن تسجّل أو تدفع.{" "}
          <Link to="/about">عن الموقع</Link>
        </p>
      </footer>
    </>
  );
}

export default App;
