// Demo job data
const jobs = [
  {
    logo: "💻",
    title: "Frontend Developer",
    company: "TechNova",
    location: "Hyderabad",
    salary: "₹7-10 LPA",
    type: "Full-Time",
    skills: ["React", "JavaScript", "CSS3"],
    applyLink: "#"
  },
  {
    logo: "🔐",
    title: "Cybersecurity Analyst",
    company: "SafeGuard AI",
    location: "Bangalore",
    salary: "₹9-13 LPA",
    type: "Full-Time",
    skills: ["Python", "Network Security", "SIEM"],
    applyLink: "#"
  },
  {
    logo: "📊",
    title: "Data Analyst",
    company: "FinSight",
    location: "Remote",
    salary: "₹8-11 LPA",
    type: "Remote",
    skills: ["SQL", "Tableau", "Excel"],
    applyLink: "#"
  },
  {
    logo: "🌐",
    title: "Web Designer",
    company: "PixelWorks",
    location: "Chennai",
    salary: "₹5-8 LPA",
    type: "Part-Time",
    skills: ["UI/UX", "Figma", "HTML"],
    applyLink: "#"
  }
];

const jobCards = document.getElementById("jobCards");
function renderJobs() {
  jobCards.innerHTML = "";
  jobs.forEach((job, idx) => {
    jobCards.innerHTML += `
      <div class="job-card" data-index="${idx}">
        <div class="job-header">
          <div class="job-logo">${job.logo}</div>
          <div>
            <div class="job-title">${job.title}</div>
            <div class="job-company">${job.company}</div>
          </div>
        </div>
        <div class="job-details">
          <span class="badge salary-badge">${job.salary}</span>
          <span class="badge loc-badge">${job.location}</span>
          <span class="badge">${job.type}</span>
        </div>
        <div>Skills: ${job.skills.map(s => `<span class="badge">${s}</span>`).join(" ")}</div>
        <button class="apply-card-btn" onclick="openModal(${idx})"><i class="fa-solid fa-paper-plane"></i> Apply</button>
      </div>
    `;
  });
}
renderJobs();

// Modal variables
const appModal = document.getElementById("appModal");
const closeModalBtn = document.getElementById("closeModal");

// Navbar links functionality
document.getElementById("homeLink").onclick = function(e) {
  e.preventDefault();
  document.getElementById("hero").scrollIntoView({behavior: 'smooth'});
};
document.getElementById("jobsLink").onclick = function(e) {
  e.preventDefault();
  document.getElementById("jobs").scrollIntoView({behavior: 'smooth'});
};
document.getElementById("loginLink").onclick = function(e) {
  e.preventDefault();
  appModal.style.display = "flex";
  document.querySelector(".modal-title").innerHTML = "<i class='fa-solid fa-user'></i> Login";
  document.getElementById("applyForm").style.display = "none";
  document.getElementById("appMessage").innerHTML = "<span>Login functionality coming soon!</span>";
};
document.getElementById("signupLink").onclick = function(e) {
  e.preventDefault();
  appModal.style.display = "flex";
  document.querySelector(".modal-title").innerHTML = "<i class='fa-solid fa-user-plus'></i> Sign Up";
  document.getElementById("applyForm").style.display = "none";
  document.getElementById("appMessage").innerHTML = "<span>Sign Up functionality coming soon!</span>";
};

// Modal handling
function openModal(jobIdx) {
  appModal.style.display = "flex";
  document.querySelector(".modal-title").innerHTML = "<i class='fa-solid fa-paper-plane'></i> Apply Now";
  document.getElementById("applyForm").style.display = "block";
  document.getElementById("appMessage").innerHTML = "";
  appModal.setAttribute("data-job", jobIdx);
}
closeModalBtn.onclick = function() {
  appModal.style.display = "none";
  document.querySelector(".modal-title").innerHTML = "<i class='fa-solid fa-paper-plane'></i> Apply Now";
  document.getElementById("applyForm").style.display = "block";
  document.getElementById("appMessage").innerHTML = "";
};
window.onclick = function(e) {
  if (e.target == appModal) {
    appModal.style.display = "none";
    document.querySelector(".modal-title").innerHTML = "<i class='fa-solid fa-paper-plane'></i> Apply Now";
    document.getElementById("applyForm").style.display = "block";
    document.getElementById("appMessage").innerHTML = "";
  }
};

// Application form logic
document.getElementById("applyForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("appMessage").innerHTML = "<span style='color:#ffc700;'>Application submitted! We will contact you soon.</span>";
  setTimeout(() => {
    appModal.style.display = "none";
    document.querySelector(".modal-title").innerHTML = "<i class='fa-solid fa-paper-plane'></i> Apply Now";
    document.getElementById("applyForm").style.display = "block";
    document.getElementById("appMessage").innerHTML = "";
  }, 1500);
});
