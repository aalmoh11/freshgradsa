export default function Logo() {
  return (
    <>
      <svg className="cap" viewBox="0 0 48 48" aria-hidden="true">
        <path className="cap-band" d="M12 22v10c0 3.6 5.4 6.5 12 6.5S36 35.6 36 32V22l-12 5.500z" />
        <path className="cap-board" d="M24 7 2.5 17.5 24 28l21.5-10.500z" />
        <g className="tassel">
          <path className="tassel-cord" d="M24 17.5 41 20.500V32" />
          <path className="tassel-end" d="M41 30.500c-1.6 0-2.6 1.2-2.6 2.700L37.6 42h6.800l-.8-8.800c0-1.5-1-2.7-2.6-2.700z" />
        </g>
      </svg>
      خريج
    </>
  );
}
