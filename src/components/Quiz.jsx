import { useState } from "react";
import FinalScore from "./FinalScore";
import  "../styles/Quiz.css";
;

function Quiz({ quiz }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const question = quiz.questions[index];

  const submitAnswer = () => {
    if (question.options[selected] === question.answer) {
      setScore(score + 1);
    }
    setSelected(null);
    setIndex(index + 1);
  };

  if (index >= quiz.questions.length) {
    return <FinalScore score={score} total={quiz.questions.length} />;
  }

  return (
    <div className="quiz-container">
      <div className="quiz-card">

        {/* Progress */}
        <div className="quiz-progress">
          Question {index + 1} / {quiz.questions.length}
        </div>

        {/* Skill badge (Hybrid feature) */}
        {question.skill && (
          <div className="quiz-skill">
            {question.skill}
          </div>
        )}

        {/* Question */}
        <h2 className="quiz-question">{question.question}</h2>

        {/* Options */}
        <div className="quiz-options">
          {question.options.map((opt, i) => (
            <button
              key={i}
              className={`quiz-option ${selected === i ? "selected" : ""}`}
              onClick={() => setSelected(i)}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Submit */}
        <button
          className="quiz-submit"
          disabled={selected === null}
          onClick={submitAnswer}
        >
          Submit Answer
        </button>

      </div>
    </div>
  );
}

export default Quiz;