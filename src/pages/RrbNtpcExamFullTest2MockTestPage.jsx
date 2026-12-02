import React from "react";
import { rrbNtpcExamFullTest2MockData } from "../data/rrbNtpcExamFullTest2MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest2MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest2MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest2MockTestPage;
