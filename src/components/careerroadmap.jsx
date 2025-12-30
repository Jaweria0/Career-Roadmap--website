import React, { useState } from "react";
import "../styles/careerroadmap.css";
import { careerRoadmaps } from "../data/careerroadmaps";

// import matches careerroadmap.js exactly

const CareerRoadmap = () => {
  const [selectedCareer, setSelectedCareer] = useState("");

  const handleCareerChange = (e) => {
    setSelectedCareer(e.target.value);
  };

  return (
    <div className="career-container">
      <h1>Career Roadmap Generator</h1>

      <select value={selectedCareer} onChange={handleCareerChange}>
        <option value="">-- Select a Career --</option>
        {Object.keys(careerRoadmaps).map((career) => (
          <option key={career} value={career}>
            {career}
          </option>
        ))}
      </select>

      {selectedCareer &&
        careerRoadmaps[selectedCareer].map((stepObj, index) => (
          <div key={index} className="step-card">
            <h3>{stepObj.step}</h3>
            {stepObj.resources && stepObj.resources.length > 0 && (
              <ul>
                {stepObj.resources.map((res, idx) => (
                  <li key={idx}>
                    <a href={res.link} target="_blank" rel="noopener noreferrer">
                      {res.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
    </div>
  );
};

export default CareerRoadmap;
