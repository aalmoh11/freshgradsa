// Makes different spellings of a word match: أإآ and ا, ة and ه, ى and ي, capital and small letters.
export function simplify(text) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[-/،,]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Every word must start a word in the career path's names. "ال" at the start of a word is optional.
export function findJobs(jobs, query) {
  const bare = (word) => word.replace(/^ال(?=..)/, "");
  const wanted = simplify(query).split(" ").filter(Boolean).map(bare);
  if (wanted.length === 0) return jobs;
  return jobs.filter((job) => {
    const words = simplify(`${job.title} ${job.titleAr} ${job.keywords}`).split(" ").map(bare);
    return wanted.every((part) => words.some((word) => word.startsWith(part)));
  });
}
