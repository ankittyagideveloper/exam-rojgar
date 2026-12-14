import React from "react";
import { rrbNtpcExamFullTest5MockData } from "../data/rrbNtpcExamFullTest5MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest5MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest5MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest5MockTestPage;
