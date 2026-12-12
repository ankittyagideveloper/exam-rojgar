import React from "react";
import { rrbNtpcExamFullTest1MockDataNewPattern } from "../data/rrbNtpcExamFullTest1MockDataNewPattern";
import TestSeries from "../component/TestSeriesSectional";

const RrbNtpcExamFullTest1MockTestPageNewPattern = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest1MockDataNewPattern} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest1MockTestPageNewPattern;
