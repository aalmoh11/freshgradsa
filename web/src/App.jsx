import { useEffect, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router";
import Header from "./components/Header.jsx";
import Icon from "./components/Icon.jsx";
import { LoadError, Loading } from "./components/States.jsx";
import About from "./pages/About.jsx";
import Bootcamps from "./pages/Bootcamps.jsx";
import Career from "./pages/Career.jsx";
import Careers from "./pages/Careers.jsx";
import Certificates from "./pages/Certificates.jsx";
import GraduatePrograms from "./pages/GraduatePrograms.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";

async function load(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Request failed: ${path}`);
  return res.json();
}

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    Promise.all([load("/api/jobs"), load("/api/certificates"), load("/api/programs")])
      .then(([{ checkedOn, fields, jobs }, certificates, programs]) =>
        setData({ checkedOn, fields, jobs, certificates, programs }),
      )
      .catch(() => setError(true));
  }, []);

  // Start each page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const page = (Page) => {
    let content = <Loading />;
    if (error) content = <LoadError />;
    if (data) content = <Page data={data} />;
    return <div className="page">{content}</div>;
  };

  return (
    <>
      <a className="skip" href="#content">
        انتقل إلى المحتوى
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home data={data} error={error} />} />
          <Route path="/careers" element={page(Careers)} />
          <Route path="/careers/:id" element={page(Career)} />
          <Route path="/graduate-programs" element={page(GraduatePrograms)} />
          <Route path="/certificates" element={page(Certificates)} />
          <Route path="/bootcamps" element={page(Bootcamps)} />
          <Route path="/about" element={<div className="page"><About /></div>} />
          <Route path="*" element={<div className="page"><NotFound /></div>} />
        </Routes>
      </main>
      <footer>
        <p>
          خريج منصة مستقلة. تأكد من التفاصيل في الصفحة الرسمية قبل التسجيل.{" "}
          <Link to="/about">عن خريج</Link>
        </p>
        <p>
          للتواصل والاقتراحات:{" "}
          <a href="mailto:at.almuhanna@gmail.com" aria-label="راسلنا على at.almuhanna@gmail.com" title="at.almuhanna@gmail.com">
            <Icon name="mail" />
          </a>
        </p>
      </footer>
    </>
  );
}

export default App;
