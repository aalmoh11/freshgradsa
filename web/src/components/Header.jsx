import { useState } from "react";
import { Link, NavLink } from "react-router";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";
import ThemeButton from "./ThemeButton.jsx";

const pages = [
  { to: "/careers", label: "المسارات المهنية" },
  { to: "/graduate-programs", label: "برامج الخريجين" },
  { to: "/certificates", label: "الشهادات" },
  { to: "/bootcamps", label: "المعسكرات" },
  { to: "/about", label: "عن خريج" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <div className="bar">
        <Link className="logo" to="/" onClick={close}>
          <Logo />
        </Link>
        <nav id="menu" className={open ? "open" : undefined} aria-label="القائمة الرئيسية">
          {pages.map((page) => (
            <NavLink key={page.to} to={page.to} onClick={close}>
              {page.label}
            </NavLink>
          ))}
        </nav>
        <ThemeButton />
        <button
          className="icon-button menu-button"
          type="button"
          aria-label="القائمة"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
