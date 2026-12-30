import { useEffect, useState } from "react";
import { chooseTheme, currentTheme, onDeviceChange } from "../theme.js";
import Icon from "./Icon.jsx";

export default function ThemeButton() {
  const [theme, setTheme] = useState(currentTheme);
  const next = theme === "day" ? "night" : "day";

  useEffect(() => onDeviceChange(() => setTheme(currentTheme())), []);

  return (
    <button
      className="icon-button"
      type="button"
      aria-label={next === "night" ? "تفعيل الوضع الليلي" : "تفعيل الوضع النهاري"}
      onClick={() => {
        chooseTheme(next);
        setTheme(next);
      }}
    >
      <Icon name={next === "night" ? "moon" : "sun"} />
    </button>
  );
}
