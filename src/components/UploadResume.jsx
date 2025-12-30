// src/components/UploadResume.jsx
import { useState, useRef } from "react";
import quizData from "../data/quizData";
import "../styles/UploadResume.css";

function UploadResume({ setQuiz, onUpload }) {
  const [fileName, setFileName] = useState("");
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef(null);

  // Detect quiz field based on resume file name
  const detectField = (name) => {
    const lowerName = name.toLowerCase();

    for (let field in quizData) {
      for (let keyword of quizData[field].keywords) {
        if (lowerName.includes(keyword)) {
          return {
            field,
            questions: quizData[field].questions || []
          };
        }
      }
    }

    // Default fallback if no match
    return {
      field: "Flutter Engineer",
      questions: quizData["Flutter Engineer"].questions || []
    };
  };

  const handleFiles = (file) => {
    if (!file) return;

    setFileName(file.name);

    // Detect the quiz based on file name
    const detectedQuiz = detectField(file.name);

    // Create quiz object
    const quizObj = {
      title: detectedQuiz.field,
      questions: detectedQuiz.questions
    };

    // Pass quiz to parent
    if (setQuiz) setQuiz(quizObj);

    // Notify parent upload is done
    if (onUpload) onUpload(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files[0]);
    }
  };

  return (
    <div className="upload-container">
      <div
        className={`upload-card ${dragActive ? "drag-active" : ""}`}
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
      >
        <h2>Upload Your Resume</h2>
        <p>Drag & drop your resume or click below</p>

        <input
          ref={inputRef}
          type="file"
          onChange={handleChange}
          className="file-input"
          accept=".pdf,.doc,.docx"
        />

        <button
          className="choose-btn"
          onClick={() => inputRef.current.click()}
        >
          Choose File
        </button>

        {fileName && <p className="file-name">Selected: {fileName}</p>}

        <small>PDF / DOCX supported</small>
      </div>
    </div>
  );
}

export default UploadResume;
