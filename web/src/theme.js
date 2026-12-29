// The site follows the device. A visitor's own choice is saved only while it differs from the device.
const device = window.matchMedia("(prefers-color-scheme: dark)");
const deviceTheme = () => (device.matches ? "night" : "day");

function saved() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

export function currentTheme() {
  return document.documentElement.dataset.theme ?? deviceTheme();
}

export function chooseTheme(theme) {
  const own = theme === deviceTheme() ? null : theme;
  try {
    if (own) localStorage.setItem("theme", own);
    else localStorage.removeItem("theme");
  } catch {
    // Private windows may block storage. The choice still works on this page.
  }
  if (own) document.documentElement.dataset.theme = own;
  else delete document.documentElement.dataset.theme;
}

// Calls back when the device switches between light and dark.
export function onDeviceChange(callback) {
  const update = () => {
    if (saved() === deviceTheme()) chooseTheme(deviceTheme());
    callback();
  };
  device.addEventListener("change", update);
  return () => device.removeEventListener("change", update);
}
