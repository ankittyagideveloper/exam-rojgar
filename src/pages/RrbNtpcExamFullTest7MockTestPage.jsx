import React from "react";
import { rrbNtpcExamFullTest7MockData } from "../data/rrbNtpcExamFullTest7MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest7MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest7MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest7MockTestPage;
