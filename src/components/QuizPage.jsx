// src/components/QuizPage.jsx
import React, { useState } from "react";
import UploadResume from "./UploadResume";
import Quiz from "./Quiz";

const QuizPage = () => {
  const [quiz, setQuiz] = useState(null); // store detected quiz after resume upload

  return (
    <div className="quiz-page">
      {!quiz ? (
        <>
          <h2>Upload Your Resume First</h2>
          {/* Pass setQuiz to UploadResume so it can send the quiz object */}
          <UploadResume setQuiz={setQuiz} onUpload={() => console.log("Resume uploaded")} />
        </>
      ) : (
        <>
          <h2>{quiz.title} Quiz</h2>
          {quiz.questions && quiz.questions.length > 0 ? (
            <Quiz quiz={quiz} />
          ) : (
            <p>No questions available for this resume.</p>
          )}
        </>
      )}
    </div>
  );
};

export default QuizPage;
