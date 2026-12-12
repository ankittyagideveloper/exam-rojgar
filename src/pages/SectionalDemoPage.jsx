import TestSeries from "../component/TestSeriesSectional";

// Temporary page to try the section-wise pattern. Remove together with its route in App.jsx.
const makeQ = (id, section, n) => ({
  id,
  section,
  eng: `${section} - Question ${n}: what is ${n} + ${n}?`,
  hin: `${section} - प्रश्न ${n}: ${n} + ${n} क्या है?`,
  optE: [String(n), String(n * 2), String(n * 3), String(n * 4)],
  optH: [String(n), String(n * 2), String(n * 3), String(n * 4)],
  ans: 1,
  solE: `${n} + ${n} = ${n * 2}`,
  solH: `${n} + ${n} = ${n * 2}`,
});

const names = ["Mathematics", "General Intelligence", "General Awareness"];
const questions = names.flatMap((s, si) => [1, 2, 3].map((n) => makeQ(si * 10 + n, s, n)));

const demoData = {
  title: "Sectional Pattern Demo",
  paperName: "Section-wise Demo",
  subject: "RRB NTPC CBT",
  duration: 6,
  marksCorrect: 1,
  marksWrong: 0.33,
  storageKey: "ExamRojgaar_sectional_demo",
  // Remove the `duration` fields below to test a single overall timer (paper `duration` = 6 min).
  // sections: names.map((name) => ({ name, duration: 2 })),
  sections: names.map((name) => ({ name })),
  questions,
};

export default function SectionalDemoPage() {
  // Uncomment to simulate a network/server failure (AC-09): the section must stay unlocked.
  // const onSubmitSection = async () => { throw new Error("network"); };
  return (
    <div className="w-full h-screen">
      <TestSeries testData={demoData} /* onSubmitSection={onSubmitSection} */ />
    </div>
  );
}
