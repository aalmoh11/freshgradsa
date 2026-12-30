export function Cap() {
  return (
    <svg className="cap" viewBox="0 0 48 48" aria-hidden="true">
      <path className="cap-band" d="M12 22v10c0 3.600 5.400 6.500 12 6.500S36 35.600 36 32V22l-12 5.500z" />
      <path className="cap-board" d="M24 7 2.500 17.500 24 28l21.500-10.500z" />
      <path className="tassel-cord" d="M24 17.500 41 20.500V32" />
      <path
        className="tassel-end"
        d="M41 30.500c-1.600 0-2.600 1.200-2.600 2.700L37.600 42h6.800l-.8-8.800c0-1.500-1-2.700-2.600-2.700z"
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <>
      <Cap />
      خريج
    </>
  );
}
