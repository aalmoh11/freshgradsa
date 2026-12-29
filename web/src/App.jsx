import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Bootcamps from "./pages/Bootcamps.jsx";
import Certificates from "./pages/Certificates.jsx";
import GraduatePrograms from "./pages/GraduatePrograms.jsx";
import Jobs from "./pages/Jobs.jsx";

async function load(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Request failed: ${path}`);
  return res.json();
}

function Pages({ data }) {
  return (
    <Routes>
      <Route path="/" element={<Jobs data={data} />} />
      <Route path="/graduate-programs" element={<GraduatePrograms data={data} />} />
      <Route path="/certificates" element={<Certificates data={data} />} />
      <Route path="/bootcamps" element={<Bootcamps data={data} />} />
      <Route
        path="*"
        element={
          <div className="intro">
            <h1>Page not found</h1>
            <p>
              Go to the <Link to="/">home page</Link>.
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
          <Link className="logo" to="/" lang="ar" dir="rtl">
            خريج
          </Link>
          <nav aria-label="Main">
            <NavLink to="/" end>
              Jobs
            </NavLink>
            <NavLink to="/graduate-programs">Graduate Programs</NavLink>
            <NavLink to="/certificates">Certificates</NavLink>
            <NavLink to="/bootcamps">Bootcamps</NavLink>
          </nav>
        </div>
      </header>

      <main>
        {error && <p className="message">Could not load the page. Refresh it in a moment.</p>}
        {!error && !data && <p className="message">Loading...</p>}
        {data && <Pages data={data} />}
      </main>

      <footer>
        <p>Unofficial site. Check the official page before you register or pay.</p>
      </footer>
    </>
  );
}

export default App;
