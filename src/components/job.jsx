import React, { useState } from "react";
import "../styles/job.css"; // import CSS
import { searchJob } from "../data/job";

const Job = () => {
  const [jobInput, setJobInput] = useState("");
  const [location, setLocation] = useState([]);
  const [platform, setPlatform] = useState("indeed");

  const handleSearch = () => {
    searchJob({
      jobInput,
      selectedLocations: location,
      platform,
    });
  };

  const handleLocationChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(opt => opt.value);
    setLocation(selectedOptions);
  };

  return (
    <div className="job-page">
      <div className="search-card">
        <h2><i className="bi bi-briefcase-fill"></i> Find Your Dream Job</h2>

        {/* Job Input */}
        <div className="input-group mb-4">
          <span className="input-group-text"><i className="bi bi-search"></i></span>
          <input
            type="text"
            className="form-control"
            placeholder="Enter job title or keyword..."
            value={jobInput}
            onChange={(e) => setJobInput(e.target.value)}
          />
        </div>

        {/* Filters Row */}
        <div className="row mb-4 g-3">
          {/* Job Type (not used in search yet) */}
          <div className="col-md-4">
            <label className="form-label"><strong>Job Type</strong></label>
            <select className="form-select" multiple>
              <option value="online">Online</option>
              <option value="onsite">Onsite</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>

          {/* Location */}
          <div className="col-md-4">
            <label className="form-label"><strong>Location</strong></label>
            <select className="form-select" multiple value={location} onChange={handleLocationChange}>
              <option value="Remote">Remote</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="India">India</option>
              <option value="Pakistan">Pakistan</option>
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Japan">Japan</option>
              <option value="Singapore">Singapore</option>
              <option value="Brazil">Brazil</option>
              <option value="Italy">Italy</option>
              <option value="Spain">Spain</option>
              <option value="Netherlands">Netherlands</option>
              <option value="Sweden">Sweden</option>
              <option value="Switzerland">Switzerland</option>
              <option value="New Zealand">New Zealand</option>
              <option value="Ireland">Ireland</option>
              <option value="South Africa">South Africa</option>
              <option value="UAE">UAE</option>
              <option value="Mexico">Mexico</option>
              <option value="China">China</option>
              <option value="Russia">Russia</option>
              <option value="South Korea">South Korea</option>
              <option value="Norway">Norway</option>
              <option value="Denmark">Denmark</option>
              <option value="Belgium">Belgium</option>
              <option value="Austria">Austria</option>
              <option value="Finland">Finland</option>
            </select>
          </div>

          {/* Platform */}
          <div className="col-md-4">
            <label className="form-label"><strong>Platform</strong></label>
            <select
              className="form-select"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              <option value="indeed">Indeed</option>
              <option value="linkedin">LinkedIn</option>
              <option value="glassdoor">Glassdoor</option>
            </select>
          </div>
        </div>

        {/* Search Button */}
        <div className="d-grid">
          <button className="btn btn-lg" onClick={handleSearch}>
            <i className="bi bi-arrow-right-circle"></i> Search Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Job;
