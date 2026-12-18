import React from "react";
import { rrbNtpcExamFullTest6MockData } from "../data/rrbNtpcExamFullTest6MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest6MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest6MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest6MockTestPage;
