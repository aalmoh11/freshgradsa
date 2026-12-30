// Shows a name in its own direction, so English inside Arabic text keeps its order and punctuation.
// Short codes like (PL-300) stay on one line.
export default function Name({ children }) {
  const parts = children
    .split(/(\([^()]{1,12}\))/)
    .map((part, index) => (index % 2 ? <span key={index} className="code">{part}</span> : part));

  return /[\u0600-\u06FF]/.test(children) ? (
    <bdi>{parts}</bdi>
  ) : (
    <bdi lang="en" dir="ltr">
      {parts}
    </bdi>
  );
}
