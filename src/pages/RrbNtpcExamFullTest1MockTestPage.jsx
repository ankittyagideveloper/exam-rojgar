import React from "react";
import { rrbNtpcExamFullTest1MockData } from "../data/rrbNtpcExamFullTest1MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest1MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest1MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest1MockTestPage;
