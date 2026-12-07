import React from "react";
import { rrbNtpcExamFullTest4MockData } from "../data/rrbNtpcExamFullTest4MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest4MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest4MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest4MockTestPage;
