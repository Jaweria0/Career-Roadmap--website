// src/components/CVGenerator.jsx
import React, { useState } from "react";
import "../styles/cvgenerator.css";


const CVGenerator = () => {
  const [cvData, setCvData] = useState({
    photo: null,
    name: "",
    title: "",
    email: "",
    phone: "",
    link: "",
    summary: "",
    education: [],
    experience: [],
    skills: [],
    certifications: [],
  });

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setCvData((prev) => ({
        ...prev,
        photo: URL.createObjectURL(file),
      }));
    }
  };

  const handleInput = (e, field) => {
    setCvData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleList = (e, field, delimiter = "\n") => {
    const items = field === "skills" ? e.target.value.split(",") : e.target.value.split(delimiter);
    setCvData((prev) => ({
      ...prev,
      [field]: items.filter((i) => i.trim() !== ""),
    }));
  };

  const updateContact = () => {
    // Not needed separately; handled in rendering
  };

  return (
    <div className="container">
      <div className="form">
        <h2>CV Editor</h2>

        <label>Profile Photo</label>
        <input type="file" accept="image/*" onChange={handlePhoto} />

        <label>Full Name</label>
        <input placeholder="e.g. Laiba Batool" value={cvData.name} onChange={(e) => handleInput(e, "name")} />

        <label>Title</label>
        <input placeholder="e.g. Software Engineer" value={cvData.title} onChange={(e) => handleInput(e, "title")} />

        <label>Contact Info</label>
        <input placeholder="Email Address" value={cvData.email} onChange={(e) => handleInput(e, "email")} />
        <input placeholder="Phone Number" value={cvData.phone} onChange={(e) => handleInput(e, "phone")} />
        <input placeholder="LinkedIn or Portfolio Link" value={cvData.link} onChange={(e) => handleInput(e, "link")} />

        <label>Summary</label>
        <textarea placeholder="Write a short professional bio..." value={cvData.summary} onChange={(e) => handleInput(e, "summary")}></textarea>

        <label>Education (One per line)</label>
        <textarea placeholder="Degree, University (Year)" value={cvData.education.join("\n")} onChange={(e) => handleList(e, "education")}></textarea>

        <label>Experience (One per line)</label>
        <textarea placeholder="Job Title, Company (Dates)" value={cvData.experience.join("\n")} onChange={(e) => handleList(e, "experience")}></textarea>

        <label>Skills (Comma separated)</label>
        <textarea placeholder="Java, Python, Leadership..." value={cvData.skills.join(",")} onChange={(e) => handleList(e, "skills")}></textarea>

        <label>Certifications</label>
        <textarea placeholder="Certification Name (Year)" value={cvData.certifications.join("\n")} onChange={(e) => handleList(e, "certifications")}></textarea>

        <button onClick={() => window.print()}>Download CV as PDF</button>
      </div>

      <div className="cv">
        <div className="cv-header">
          <img id="cvPhoto" src={cvData.photo || "https://via.placeholder.com/110?text=%20"} alt="Profile" />
          <div>
            <h1 id="cv-name">{cvData.name || "YOUR NAME"}</h1>
            <h4 id="cv-title">{cvData.title || "Professional Title"}</h4>
            <p id="cv-contact">
              {[cvData.email, cvData.phone, cvData.link].filter(Boolean).join(" | ") || "Email | Phone | Portfolio"}
            </p>
          </div>
        </div>

        <div className="cv-body">
          <div>
            <div className="section">
              <h3>Professional Summary</h3>
              <p id="cv-summary">{cvData.summary || "Your professional summary will appear here..."}</p>
            </div>

            <div className="section">
              <h3>Experience</h3>
              <ul id="cv-experience">
                {cvData.experience.length ? cvData.experience.map((exp, i) => <li key={i}>{exp}</li>) : <li>Your work history...</li>}
              </ul>
            </div>

            <div className="section">
              <h3>Education</h3>
              <ul id="cv-education">
                {cvData.education.length ? cvData.education.map((edu, i) => <li key={i}>{edu}</li>) : <li>Your educational background...</li>}
              </ul>
            </div>
          </div>

          <div>
            <div className="section">
              <h3>Skills</h3>
              <ul id="cv-skills">
                {cvData.skills.length ? cvData.skills.map((skill, i) => <li key={i}>{skill}</li>) : <li>Skill 1</li>}
              </ul>
            </div>

            <div className="section">
              <h3>Certifications</h3>
              <ul id="cv-certifications">
                {cvData.certifications.length ? cvData.certifications.map((cert, i) => <li key={i}>{cert}</li>) : <li>Add your certifications here</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CVGenerator;
