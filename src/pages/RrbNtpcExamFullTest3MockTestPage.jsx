import React from "react";
import { rrbNtpcExamFullTest3MockData } from "../data/rrbNtpcExamFullTest3MockData";
import TestSeries from "../component/TestSeries";

const RrbNtpcExamFullTest3MockTestPage = () => {
  const handleComplete = (results) => {
    console.log("Test completed with results:", results);
  };

  return (
    <div className="w-full h-screen">
      <TestSeries testData={rrbNtpcExamFullTest3MockData} onComplete={handleComplete} />
    </div>
  );
};

export default RrbNtpcExamFullTest3MockTestPage;
