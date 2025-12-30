// src/data/job.js
export function searchJob({ jobInput, selectedLocations, platform }) {
  const job = encodeURIComponent(jobInput.trim());

  if (!job) {
    alert("Please enter a job title!");
    return;
  }

  const locationParam = selectedLocations.map(loc => encodeURIComponent(loc)).join(",");

  let url = "";

  switch (platform) {
    case "indeed":
      url = `https://www.indeed.com/jobs?q=${job}`;
      if (locationParam) url += `&l=${locationParam}`;
      break;

    case "linkedin":
      url = `https://www.linkedin.com/jobs/search/?keywords=${job}`;
      if (locationParam) url += `&location=${locationParam}`;
      break;

    case "glassdoor":
      url = `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${job}`;
      if (locationParam) url += `&locT=C&locId=${locationParam}`;
      break;

    default:
      alert("Unknown platform selected!");
      return;
  }

  // Open the search results in a new tab
  window.open(url, "_blank");
}
