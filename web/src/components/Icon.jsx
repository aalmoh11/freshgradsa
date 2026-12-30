const paths = {
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.500 4.500",
  close: "M6 6l12 12M18 6 6 18",
  check: "M5 12.500l4.500 4.500L19 7.500",
  menu: "M4 7h16M4 12h16M4 17h16",
  back: "M14.500 6l-6 6 6 6",
  forward: "M9.500 6l6 6-6 6",
  external: "M14 5h5v5M19 5l-8.500 8.500M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4",
  calendar: "M5 6.500h14V19H5zM5 10.500h14M9 4v4M15 4v4",
  place: "M12 20.500s6-5.500 6-10.500a6 6 0 1 0-12 0c0 5 6 10.500 6 10.500zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  clock: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.500l3 1.500",
  moon: "M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400",
};

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
